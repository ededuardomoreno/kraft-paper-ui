"""Run with Python 3.14 at the project root after triage.py."""
from snapshot import *
from outlines import label
from pathlib import Path
from html import escape
from collections import Counter
import math
def colorhex(j):
 v=live[j][3]
 while 'id' in v:v=live[v['id'][11:]][3]
 assert v['a']==1
 return ''.join('%02X'%round(v[k]*255) for k in 'rgb')
def ratio(a,b):
 lo,hi=sorted(lum(bytes.fromhex(c)) for c in (a,b))
 return (hi+.05)/(lo+.05)
def resolve(path):
 ids=path.split('/')
 x=nodes[ids[-1]].copy()
 for k in reversed(range(len(ids)-1)):
  inst=nodes[ids[k]]
  for layer in inst['symbolData']['symbolOverrides']+inst['derivedSymbolData']:
   if list(map(idof,layer['guidPath']['guids']))==ids[k+1:]:x.update(layer)
 return x
rows=sorted([r for r in read('triage') if r['status'] in ['Review','Check default']],key=lambda r:(r['category'],r['trial'],r['root']))
assert len(rows)==165
cards=[];counts=Counter();selections={}
for index,r in enumerate(rows):
 root=r['root'];path=r['text'];category=r['category'];counts[category]+=1
 n=resolve(path);fg=r['original'];bg=r['background'];new=colorhex(r['trialID'])
 assert ratio(fg,bg)<4.5<=ratio(new,bg)
 selections[root,path]=new
 g=n['derivedTextData']['glyphs']
 assert g and all(v['rotation']==0 for v in g)
 width=max(n['derivedTextData']['layoutSize']['x'],max(v['position']['x']+v['fontSize']*v['advance'] for v in g))
 height=n['derivedTextData']['layoutSize']['y']
 art=label(n);assert art
 title=escape(n['textData']['characters'])
 w=max(172,math.ceil(width)+32);h=max(44,math.ceil(height)+16)
 def draw(ink):
  return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w*3}" height="{h*3}" viewBox="0 0 {w} {h}" role="img" aria-label="{title}"><rect width="{w}" height="{h}" fill="#{bg}"/><g fill="#{ink}" transform="translate({(w-width)/2} {(h-height)/2})">{art}</g></svg>'
 href='https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id='+root.replace(':','-')
 name=escape(nodes[root]['name'])
 note=' · Verify placeholder meaning' if r['status']=='Check default' else ''
 cards.append(f'<article data-category="{category}"><b>{category}</b> · {name} · <a href="{href}">{root} ↗</a><p>{path} · {r["trial"]} · #{bg} surface{note}</p><section><div>{draw(fg)}Original · #{fg} · {ratio(fg,bg):.2f}∶1</div><div>{draw(new)}Selected · #{new} · {ratio(new,bg):.2f}∶1</div></section></article>')
options=''.join(f'<option value="{k}">{k} ({v})</option>' for k,v in counts.items())
doc='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kraft Paper · Label review</title>
<style>body{font:16px/1.5 system-ui;color:#211f19;max-width:900px;margin:4vw auto;padding:16px;background:#fbfaf6}h1{font:clamp(38px,6vw,64px) Georgia;letter-spacing:-.04em;margin:10px 0}aside{font:12px monospace;letter-spacing:.1em}nav{position:sticky;top:0;padding:14px 0;background:#fbfaf6}article{border-top:1px solid #cec9bc;padding:22px 0}article p{margin:4px 0 16px;color:#57534b;font-size:14px;overflow-wrap:anywhere}section{display:grid;grid-template-columns:1fr 1fr;gap:14px;text-align:center;font-size:14px}select{padding:8px;font:inherit}svg{width:100%;height:auto;display:block;border-radius:6px;margin-bottom:8px}a{color:inherit}@media(max-width:540px){section{grid-template-columns:1fr}nav{position:static}}</style>
<aside>KRAFT PAPER　 /　 M0　 /　 INTERNAL REVIEW</aside><h1>Label contrast</h1>
<p>Compare saved label outlines on their sampled backgrounds. The selected colors preserve the surface. Padding and scale are normalized for inspection. These samples omit surrounding controls and effects.</p>
<nav><label>Filter by category <select><option value="">All placements (165)</option>'''+options+'''</select></label></nav>'''+''.join(cards)+'''<script>document.querySelector('select').onchange=function(){for(const a of document.querySelectorAll('article'))a.hidden=!!this.value&&a.dataset.category!==this.value}</script></html>'''
Path('docs/evidence/labels.html').write_text(doc)
for root,path,_ in read('gold-icons'):selections[root,path]='000000'
assert len(selections)==186
pairs=read('nested')['pairs']
after={(r[1],r[2]) for r in pairs if ratio(selections.get((r[1],r[2]),r[10]),r[11])<4.5}
assert after=={(r['root'],r['text']) for r in read('triage') if r['status']=='Check inactivity'}
print(counts,len(after),len(doc))
actions=read('nested')['actions']
external=[a for a in actions if a[0] in vs and idof(nodes[a[2]]['parentIndex']['guid'])=='0:2']
assert len(external)==32
inactive={x['root'] for x in read('triage') if x['status']=='Check inactivity'}
assert len([a for a in external if a[0] in inactive])==8
report=['# Button prototype review · 15 December 2026','','Of 136 recorded variant-root actions, 32 point to symbols on the internal canvas (0:2). The target IDs exist, but their presence does not verify that the prototype switches to a current local variant. Eight of the sources are marked disabled. Their six hover and two press transitions all point to targets named for danger hover, including four success sources. No submitted action or runtime defect is established.','','**Recommendation** Preserve disabled styling during pointer and press events. Verify these transitions in a Figma prototype before changing links. Confirm the intended expiry states with Edu. Do not automatically redirect success variants to danger.','','|Source|Variant|Trigger|Target|Target name|','|---|---|---|---|---|']
for a in sorted(external,key=lambda a:a[0] not in inactive):
 j,event,t=a[:3]
 report.append(f'|[{j}](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id={j.replace(":","-")})|{nodes[j]["name"]}|{event}|{t}|{nodes[t]["name"]}|')
Path('docs/prototype-review.md').write_text('\n'.join(report)+'\n')
