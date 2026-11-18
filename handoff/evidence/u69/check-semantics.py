from pathlib import Path
from html.parser import HTMLParser
from collections import Counter
import json,re

w=Path('/workspace/work/u69');r=Path('/workspace/sites/geoeasy')
class Node:
    def __init__(self,tag,attrs=(),parent=None):self.tag=tag;self.attrs=dict(attrs);self.parent=parent;self.children=[]
class Tree(HTMLParser):
    def __init__(self,html):
        super().__init__(convert_charrefs=True);self.root=Node('root');self.stack=[self.root];self.nodes=[];self.feed(html)
    def handle_starttag(self,tag,attrs):
        n=Node(tag,attrs,self.stack[-1]);self.stack[-1].children.append(n);self.nodes.append(n)
        if tag not in ['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']:self.stack.append(n)
    def handle_endtag(self,tag):
        for i in range(len(self.stack)-1,0,-1):
            if self.stack[i].tag==tag:self.stack=self.stack[:i];break
    def handle_data(self,data):self.stack[-1].children.append(data)
def hidden(n):
    while n:
        if 'hidden' in n.attrs or 'inert' in n.attrs or n.attrs.get('aria-hidden')=='true':return True
        n=n.parent
    return False
def text(n):
    if n.attrs.get('aria-hidden')=='true' or n.tag in ['svg','script','style']:return ''
    if n.tag=='img':return n.attrs.get('alt','')
    return ' '.join(c if isinstance(c,str) else text(c) for c in n.children).strip()
def audit(html):
    tree=Tree(html);nodes=tree.nodes;ids={n.attrs['id']:n for n in nodes if 'id' in n.attrs};labels=[n for n in nodes if n.tag=='label'];issues=[];counts=Counter();idcounts=Counter(n.attrs['id'] for n in nodes if 'id' in n.attrs)
    for key,num in idcounts.items():
        if num>1:issues.append({'kind':'duplicate-id','id':key,'count':num})
    def name(n):
        if n.attrs.get('aria-label'):return n.attrs['aria-label']
        if n.attrs.get('aria-labelledby'):return ' '.join(text(ids[i]) for i in n.attrs['aria-labelledby'].split() if i in ids)
        lab=' '.join(text(l) for l in labels if l.attrs.get('for')==n.attrs.get('id') and n.attrs.get('id'))
        p=n.parent
        while p:
            if p.tag=='label':lab+=' '+text(p)
            p=p.parent
        return lab.strip() or text(n) or n.attrs.get('title','')
    for n in nodes:
        if hidden(n):continue
        for attr in ['aria-labelledby','aria-describedby']:
            for ref in n.attrs.get(attr,'').split():
                if ref not in ids:issues.append({'kind':'missing-aria-reference','tag':n.tag,'attr':attr,'id':ref})
        if n.tag in ['button','select','textarea'] or n.tag=='input' and n.attrs.get('type')!='hidden' or n.tag=='a' and 'href' in n.attrs:
            counts[n.tag]+=1
            if not name(n):issues.append({'kind':'missing-control-name','tag':n.tag,'id':n.attrs.get('id'),'class':n.attrs.get('class'),'type':n.attrs.get('type')})
        if n.tag=='img' and 'alt' not in n.attrs:issues.append({'kind':'missing-image-alt','src':n.attrs.get('src')})
    focusable=[n for n in nodes if not hidden(n) and (n.tag in ['a','button','input','select','textarea'] or n.attrs.get('tabindex')=='0')]
    if any(n.tag=='main' for n in nodes):
        if sum(n.tag=='main' for n in nodes)!=1:issues.append({'kind':'main-count'})
        if not focusable or focusable[0].attrs.get('href')!='#main-content':issues.append({'kind':'skip-not-first-in-dom'})
    return {'counts':dict(counts),'h1':sum(n.tag=='h1' for n in nodes),'issues':issues}
j=json.loads((w/'semantic-markup.json').read_text());rows=[]
for row in j['pages']:
    result=audit(row['html']);rows.append({k:row[k] for k in ['url','theme','motion']}|result)
dialog=audit(j['dialogMarkup'])
result={'method':j['method']+'; HTML attribute/name/reference checks approximate accessible names and do not execute an accessibility tree','states':len(rows),'pages':rows,'dialogSnapshot':dialog,'issueCount':sum(len(row['issues']) for row in rows)+len(dialog['issues'])}
(w/'semantic-results.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
unique={json.dumps(issue,sort_keys=True,ensure_ascii=False) for row in rows for issue in row['issues']}
print(json.dumps({'states':len(rows),'issueCount':result['issueCount'],'uniqueIssues':[json.loads(s) for s in sorted(unique)],'dialog':dialog},ensure_ascii=False,indent=2))

css=(r/'src/styles/theme.css').read_text();palette={}
for theme,selector in [('light',r':root\s*\{([^}]+)\}'),('dark',r'\.dark\s*\{([^}]+)\}')]:
    palette[theme]=dict(re.findall(r'(--[\w-]+):\s*(#[\da-fA-F]{6})',re.search(selector,css).group(1)))
def luminance(hex):
    v=[int(hex[i:i+2],16)/255 for i in [1,3,5]];v=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v];return sum(a*b for a,b in zip(v,[.2126,.7152,.0722]))
pairs=[('text','bg',4.5),('text','surface',4.5),('heading','bg',4.5),('heading','surface',4.5),('muted','bg',4.5),('muted','surface',4.5),('on-primary','primary',4.5),('on-action','action',4.5),('success','success-subtle',4.5),('warning','warning-subtle',4.5),('danger','danger-subtle',4.5),('control-border','surface',3),('focus','bg',3)]
contrast=[]
for theme,colors in palette.items():
    for fg,bg,minimum in pairs:
        a,b=sorted([luminance(colors['--color-'+fg]),luminance(colors['--color-'+bg])]);ratio=(b+.05)/(a+.05);contrast.append({'theme':theme,'foreground':fg,'background':bg,'ratio':round(ratio,3),'minimum':minimum,'pass':ratio>=minimum})
(w/'token-contrast.json').write_text(json.dumps({'method':'WCAG sRGB arithmetic for explicit canonical token pairs only; no computed CSS, alpha blending, poster/diagram/hover states or visual/screen-reader certification','pairs':contrast,'failures':sum(not x['pass'] for x in contrast)},indent=2)+'\n')
print(json.dumps({'contrastPairs':len(contrast),'failures':[x for x in contrast if not x['pass']]}))
