from pathlib import Path
from html.parser import HTMLParser
import hashlib, json, subprocess, tarfile, gzip

root = Path('/workspace/sites/geoeasy')
scratch = Path('/workspace/work/lesson-media-20261207')
assert not subprocess.check_output(['git', 'status', '--porcelain'], cwd=root, text=True).strip()
commit = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=root, text=True).strip()
manifest = root / '.openai/hosting.json'
assert manifest.read_bytes() == subprocess.check_output(['git', 'show', 'HEAD:.openai/hosting.json'], cwd=root)
hosting = json.loads(manifest.read_text())
assert hosting['project_id'] == 'appgprj_6aeec6a1ed588191b4da481f7385b56e'
directory = hosting['static']['directory']
assert directory == 'dist'
dist = root / directory

class References(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        value = attrs.get('src') if tag == 'script' else attrs.get('href') if tag == 'link' else None
        if value and value.startswith('/'):
            self.paths.append(value.split('?', 1)[0].lstrip('/'))

parser = References()
parser.feed((dist / 'index.html').read_text())
assert parser.paths and all((dist / p).is_file() for p in parser.paths), parser.paths
files = [manifest] + sorted(p for p in dist.rglob('*') if p.is_file())
archive = scratch / 'site-artifact.tar.gz'
assert not archive.exists(), 'Keep an existing archive unchanged until publication succeeds'
with archive.open('wb') as output:
    with gzip.GzipFile(fileobj=output,mode='wb',filename='',mtime=0,compresslevel=9) as stream:
        with tarfile.open(fileobj=stream,mode='w',format=tarfile.USTAR_FORMAT) as tar:
            for path in files:
                info=tar.gettarinfo(str(path),arcname=str(path.relative_to(root)))
                assert info.isfile()
                info.uid=info.gid=info.mtime=0
                info.uname=info.gname=''
                info.mode=0o644
                info.pax_headers={}
                with path.open('rb') as payload:tar.addfile(info,payload)
assert archive.stat().st_size < 32 * 1024 * 1024
with tarfile.open(archive) as tar:
    names = tar.getnames()
    assert len(names) == len(files)
    assert set(names) == {str(p.relative_to(root)) for p in files}
    for path in files:
        assert tar.extractfile(str(path.relative_to(root))).read() == path.read_bytes()
metadata = {
    'sourceCommit': commit,
    'archivePath': str(archive),
    'archiveSha256': hashlib.sha256(archive.read_bytes()).hexdigest(),
    'sizeBytes': archive.stat().st_size,
    'fileCount': len(files),
    'manifestAndBuildOnly': True,
    'archiveFileHashesVerified': len(files),
    'buildFileHashes': {str(p.relative_to(root)): hashlib.sha256(p.read_bytes()).hexdigest() for p in files},
    'entryReferences': {'present': len(parser.paths), 'missing': 0},
}
(scratch / 'artifact.json').write_text(json.dumps(metadata, indent=2) + '\n')
print(json.dumps({k: metadata[k] for k in ['sourceCommit','archivePath','archiveSha256','sizeBytes','fileCount','archiveFileHashesVerified']}))
