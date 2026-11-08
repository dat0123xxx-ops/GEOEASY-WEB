"""Rebuild bundled Earth lab vectors from the attributed original data services."""
import collections
import datetime
import json
import pathlib
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
USGS = 'https://earthquake.usgs.gov/arcgis/rest/services/eq/map_plateboundaries/MapServer/1/query'
LAND = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson'

def get(url):
    with urllib.request.urlopen(url, timeout=45) as response:
        return json.load(response)

def query(**kwargs):
    return get(USGS + '?' + urllib.parse.urlencode({'where':'1=1', **kwargs}))

def rounded(line):
    return [[round(float(point[0]), 4), round(float(point[1]), 4)] for point in line]

def main():
    count = query(returnCountOnly='true', f='json')['count']
    features = []
    for offset in range(0, count, 1000):
        batch = query(outFields='OBJECTID,NAME,LABEL', returnGeometry='true', outSR='4326', f='geojson', orderByFields='OBJECTID', resultOffset=offset, resultRecordCount=1000)
        features.extend(batch['features'])
    assert len(features) == count and len({f['properties']['OBJECTID'] for f in features}) == count, 'Incomplete or duplicate USGS pagination'
    kinds = {'Convergent Boundary':'convergent', 'Divergent Boundary':'divergent', 'Transform Boundary':'transform', 'Other':'other'}
    boundaries = []
    for feature in features:
        p, g = feature['properties'], feature['geometry']
        lines = [g['coordinates']] if g['type'] == 'LineString' else g['coordinates']
        assert g['type'] in ['LineString', 'MultiLineString']
        boundaries.append({'id':p['OBJECTID'], 'plates':[name.strip() for name in (p['NAME'] or '').split(':') if name.strip()], 'kind':kinds[p['LABEL']], 'lines':[rounded(line) for line in lines]})
    land = []
    for feature in get(LAND)['features']:
        g = feature['geometry']
        polygons = [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']
        assert g['type'] in ['Polygon', 'MultiPolygon']
        land.extend(rounded(polygon[0]) for polygon in polygons)
    data = {'boundaries':boundaries, 'land':land, 'metadata':{'retrievedAt':datetime.date.today().isoformat(), 'boundaryCount':count, 'sources':[
        {'title':'USGS Tectonic Plate Boundaries · Plates layer 1', 'url':USGS.removesuffix('/1/query'), 'note':'Complete paginated query in EPSG:4326. Source service credits Bird (2003), DOI 10.1029/2001GC000252, and DeMets et al. (2010), DOI 10.1111/j.1365-246X.2009.04491.x. Coordinates rounded to four decimal places for this global educational display. Boundary classification retained from LABEL; no invented direction or speed.'},
        {'title':'Natural Earth · ne_110m_land', 'url':LAND, 'note':'Public domain; https://www.naturalearthdata.com/about/terms-of-use/ . Outer polygon rings used for generalized land silhouettes; no administrative borders.'}
    ]}}
    target = ROOT / 'src/content/data/earth-geography.json'
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(data, ensure_ascii=False, separators=(',',':'))+'\n')
    print({'file':str(target), 'boundaries':len(boundaries), 'landRings':len(land), 'types':dict(collections.Counter(b['kind'] for b in boundaries)), 'bytes':target.stat().st_size})

if __name__ == '__main__':
    main()
