"""Offline diagnostic only. Run from the project root with Python 3.14."""
from snapshot import *
from pathlib import Path
from html import escape
rows=[r for r in read('nested')['pairs'] if r[7]==['2003:21499'] and r[8] in [['2054:13310'],['2003:21549']]]
assert len(rows)==21 and len({r[2].split('/')[-1] for r in rows})==18
from outlines import outline,label
def icon(x):
 parts=[]
 for child in x['derivedSymbolData']:
  for geo in child.get('fillGeometry',[]):
   t=child.get('transform') or nodes[idof(child['guidPath']['guids'][-1])]['transform']
   mat=' '.join(str(t[k]) for k in ['m00','m10','m01','m11','m02','m12'])
   rule='evenodd' if geo['windingRule']=='ODD' else 'nonzero'
   parts.append(f'<path transform="matrix({mat})" fill-rule="{rule}" d="{outline(geo["commandsBlob"])}"/>')
 assert parts
 return ''.join(parts)
cards=[];evidence=[]
for ix,r in enumerate(sorted(rows,key=lambda x:(x[0],x[11],x[1]))):
 root=r[1];j=r[2].split('/')[-1];parent=r[3].split('/')[-1];x=nodes[j]
 hidden=set()
 if '/' in r[2]:
  instance=nodes[r[2].split('/')[0]]
  hidden={idof(a['defID']) for a in instance['componentPropAssignments'] if a['value'].get('boolValue')==0}
 marks=[];icons=[]
 for q in kids[parent]:
  y=nodes[q]
  if y['name'] not in ['left_icon','right_icon']:continue
  visible=y['visible'] and not any(a['componentPropNodeField']=='VISIBLE' and idof(a['defID']) in hidden for a in y['componentPropRefs'])
  assert [idof(f['colorVar']['value']['alias']['guid']) for o in y['symbolData']['symbolOverrides'] for f in o.get('fillPaints',[])]==['2003:21499']
  icons.append([q,bool(visible)])
  if visible:marks.append(y)
 evidence.append([root,r[2],icons])
 parts=([marks[0]] if marks else [])+[x]+marks[1:]
 def width(o):
  if o is not x:return o['size']['x']
  return max(g['position']['x']+g['advance']*g['fontSize'] for g in x['derivedTextData']['glyphs'])
 w=sum(width(o) for o in parts)+8*(len(parts)-1);offset=(156-w)/2
 assert offset>=2
 pieces=[]
 for o in parts:
  cls='word' if o is x else 'mark'
  pieces.append(f'<g class="{cls}" transform="translate({offset} {(42-o["size"]["y"])/2})">{label(o) if o is x else icon(o)}</g>')
  offset+=width(o)+8
 title=escape(nodes[root]['name'].replace('size=','').replace('type=','').replace('state=','').split(', cell_content')[0])
 href='https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id='+root.replace(':','-')
 ratio=next(a[-1] for a in read('nested')['pairs'] if a[1] in ['187:2589','187:2780'] and a[11]==r[11])
 cells=''.join(f'<div class="{cls}"><svg viewBox="0 0 156 42" aria-label="{escape(x["textData"]["characters"])}"><use href="#s{ix}"/></svg><small>{caption}</small></div>' for cls,caption in [('current',f'Original · {r[-1]:.2f}∶1'),('text',f'Text · {ratio:.2f}∶1'),('both','Selected · Text + icons' if marks else 'Selected · Icons hidden')])
 cards.append(f'''<article data-cat="{r[0]}"><header><strong>{r[0]}{' / Tag' if hidden else ''}</strong> · {title} <a href="{href}">{root} ↗</a></header><svg width="0" height="0" style="position:absolute"><defs><g id="s{ix}">{''.join(pieces)}</g></defs></svg><section style="--gold:#{r[11]}">{cells}</section></article>''')
assert sum(v for _,_,icons in evidence for _,v in icons)==36
Path('docs/evidence/gold-icons.json').write_text(json.dumps(evidence,indent=2))
Path('docs/evidence/gold.html').write_text('''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kraft Paper · Gold label review</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;max-width:1050px;padding:4vw;background:#fcfbf8;color:#201e18;font:16px/1.5 system-ui}
h1{font:normal clamp(38px,6vw,66px)/1.05 Georgia;margin:20px 0;letter-spacing:-.04em}p{max-width:720px}small,aside{font:13px/1.5 ui-monospace,monospace}aside{letter-spacing:.08em}
nav{position:sticky;top:0;background:#fcfbf8;padding:16px 0;z-index:1}select{font:inherit;padding:7px;border:1px solid #888;border-radius:6px;background:white;color:inherit}
article{border-top:1px solid #d8d4c9;padding:20px 0;break-inside:avoid}header{margin-bottom:12px}a{float:right;color:inherit}section{display:grid;grid-template-columns:repeat(3,1fr);gap:1vw;text-align:center}section svg{display:block;background:var(--gold);border-radius:6px;width:100%;fill:#fdfdfc;margin-bottom:6px}.word{fill:var(--ink,#fdfdfc)}.text,.both{--ink:black}.both svg{fill:black}.both small{font-weight:700}
@media(max-width:600px){section{grid-template-columns:1fr}section svg{max-height:70px}a{float:none}nav{position:static}}
</style><aside>KRAFT PAPER　 /　 M0　 /　 INTERNAL REVIEW</aside><h1>Labels on gold</h1>
<p>The selected treatment pairs black text and visible black icons. Compare it with the original and the text-only alternative. The gold stays unchanged. Ratios refer to text. Each link opens its source variant.</p>
<p>These swatches use saved glyph and icon outlines with normalized spacing. They isolate foreground contrast and omit surrounding controls, effects and focus rings. Keep this review local.</p>
<nav><label>Show <select id="filter"><option value="">All 21 placements</option><option>Tags</option><option>List items</option><option>Top Navigation</option></select></label></nav>'''+''.join(cards)+'''<script>document.querySelector('select').onchange=function(){document.querySelectorAll('article').forEach(a=>a.hidden=!!this.value&&a.dataset.cat!==this.value)}</script></html>''')
# Inline outlines so the comparison also works in viewers without SVG cross-references.
import re,xml.etree.ElementTree as ET
file=Path('docs/evidence/gold.html')
html=file.read_text()
defs_by_id=dict(re.findall(r'<defs><g id="(s\d+)">(.*?)</g></defs>',html))
assert len(defs_by_id)==21
html=re.sub(r'<svg width="0".*?</svg>','',html)
html=re.sub(r'<use href="#(s\d+)"/>',lambda v:defs_by_id[v[1]],html)
html=html.replace('.word{fill:var(--ink,#fdfdfc)}.text,.both{--ink:black}', '.text .word{fill:black}')
samples=re.findall('<svg .*?</svg>',html)
assert len(samples)==63 and html.count('Icons hidden')==3
for svg in samples:
 tree=ET.fromstring(svg)
 assert tree.find('.//path') is not None
for i in range(0,63,3):assert samples[i]==samples[i+1]==samples[i+2]
file.write_text(html)
# Check source-level coverage separately from inherited uses.
changes={}
for root,text_path,icons in evidence:
 source=text_path.split('/')[-1]
 record=changes.setdefault(source,dict(text=source,uses=[],icons=[]))
 record['uses'].append(root)
 if '/' not in text_path:
  record['variant']=root
  for q,visible in icons:
   assert visible
   paints=[o for o in nodes[q]['symbolData']['symbolOverrides'] if o.get('fillPaints')]
   assert len(paints)==1
   record['icons'].append(dict(instance=q,overridePath=list(map(idof,paints[0]['guidPath']['guids']))))
 else:assert not any(v for q,v in icons)
assert len({i['instance'] for c in changes.values() for i in c['icons']})==36
assert all(len(c['icons'])==2 and c['variant'] in c['uses'] for c in changes.values())
assert live['2003:21498'][1]=='text/black'
Path('docs/evidence/gold-scope.json').write_text(json.dumps(dict(source=read('offline')['sha256'],fromText='2003:21499',toText='2003:21498',iconColor='#000000',changes=list(changes.values())),indent=2))
