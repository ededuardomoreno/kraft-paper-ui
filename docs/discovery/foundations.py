"""Offline cross-check of two local exports against the read-only integration records."""
import math
from snapshot import *
from pathlib import Path
from collections import Counter
base=Path('docs/evidence')
second=Path.home()/'Downloads/Kraft-Paper-M0-recheck.fig'
with zipfile.ZipFile(second) as fresh:
 assert sorted(f.namelist())==sorted(fresh.namelist())
 changed=[k for k in f.namelist() if f.read(k)!=fresh.read(k)]
 assert set(changed)<= {'meta.json'},changed
 first,last=[json.loads(z.read('meta.json')) for z in [f,fresh]]
 dates=[o.pop('exported_at') for o in (first,last)]
 assert first==last
 (base/'source-check.json').write_text(json.dumps(dict(exported=dates,canvasSHA256=hashlib.sha256(f.read('canvas.fig')).hexdigest(),archiveEntries=len(f.namelist()),changed=changed),indent=2))
styles={n['name']:(j,n) for j,n in nodes.items() if n.get('styleType')=='TEXT'}
assert len(styles)==len(read('text'))==96
uses=Counter(idof(x['styleIdForText']['guid']) for x in nodes.values() if x.get('styleIdForText',{}).get('guid'))
records=[]
for sid,name,font,size,line,tracking,case,decoration,bindings in read('text'):
 j,x=styles[name]
 assert x['fontName']['family']==font['family'] and x['fontName']['style']==font['style'],name
 assert x['fontSize']==size and x.get('textCase','ORIGINAL')==case and x.get('textDecoration','NONE')==decoration,name
 for k,v in [('lineHeight',line),('letterSpacing',tracking)]:
  assert x[k]['units']==v['unit'] and math.isclose(x[k]['value'],v['value'],abs_tol=.00001),name
 cache=x['derivedTextData']['fontMetaData'][0]['key']['family']
 records.append(dict(node=j,styleID=sid,name=name,font=font,size=size,lineHeight=line,tracking=tracking,case=case,decoration=decoration,cachedFamily=cache,directLinks=uses[j]))
assert len({r['node'] for r in records})==96
print('styles',Counter((r['font']['family'],r['cachedFamily']) for r in records))
print('uses',Counter(r['font']['family'] for r in records for _ in range(r['directLinks'])))
(base/'type-map.json').write_text(json.dumps(records,indent=2))
lines=['# Typography · 15 December 2026','','96 local styles matched by exact name across the integration and both saved exports. Source IDs and variable axes are in the [full mapping](evidence/type-map.json). Direct links count explicit references in the file. Repeated instance expansion is excluded.','','|Node|Source path|Declared face|Weight axis|Size / line px|Tracking|Case|Links|','|---|---|---|---:|---:|---|---:|']
for r in records:
 font=r['font'];w=font.get('variationSettings',{}).get('wght','—');t=r['tracking'];unit='%' if t['unit']=='PERCENT' else 'px'
 lines.append(f"|{r['node']}|{r['name']}|{font['family']} {font['style']}|{w}|{r['size']} / {r['lineHeight']['value']}|{t['value']}{unit}|{r['case']}|{r['directLinks']}|")
Path('docs/typography.md').write_text('\n'.join(lines)+'\n')
def segments(n):
 for geo in n.get('fillGeometry',[]):
  data=m['blobs'][geo['commandsBlob']]['bytes'];i=0
  while i<len(data):
   op=data[i];i+=1
   count=[0,2,2,4,6][op]
   points=struct.unpack_from('<'+'f'*count,data,i);i+=4*count
   if points:yield points[-2:]
corners=[]
for j,token,k,value,raw in read('radius-bindings'):
 if raw is not None:continue
 x=nodes[j];assert value==0 and x['rectangleCornerRadiiIndependent']
 target=(x['size']['x'] if 'Right' in k else 0,x['size']['y'] if 'Bottom' in k else 0)
 points=list(segments(x))
 if not points:result='no fill path'
 elif any(math.dist(point,target)<.001 for point in points):result='corner endpoint'
 else:result='inspect'
 corners.append([j,k,result])
print(Counter(r[2] for r in corners),Counter(nodes[r[0]]['name'] for r in corners if r[2]!='corner endpoint'))
(base/'zero-corners.json').write_text(json.dumps(corners,indent=1))
assert Counter(r[2] for r in corners)=={'corner endpoint':682,'no fill path':38}
assert len({r[0] for r in corners})==241
missing=sorted({j for j,_,result in corners if result=='no fill path'})
assert len(missing)==10 and [j for j in missing if not nodes[j].get('frameMaskDisabled')]==['31:361']
for j in missing:
 assert not any(nodes[j].get(k) for k in ['fillPaints','strokeGeometry','effects'])
byid={r['node']:r for r in records}
assert all(not r['directLinks'] for r in records if r['font']['family']=='Fraunces')
assert {j for j,r in byid.items() if r['font'].get('variationSettings',{}).get('wght')==800}=={'3:873','3:888'}
assert {j for j,r in byid.items() if r['tracking']['unit']=='PIXELS'}=={'3:882','3:885'}
usage=[]
for j,x in nodes.items():
 ref=x.get('styleIdForText',{}).get('guid')
 if not ref or idof(ref) not in ['3:873','3:882','3:885','3:888']:continue
 n=x;root=None
 while n['type']!='CANVAS':
  if n['type']=='SYMBOL':root=idof(n['guid'])
  n=nodes[idof(n['parentIndex']['guid'])]
 usage.append([idof(ref),idof(n['guid']),root,j])
assert Counter(r[1] for r in usage)=={'2054:12361':56,'2057:28051':8,'0:2':7,'158:977':4}
(base/'type-exceptions.json').write_text(json.dumps(usage,indent=1))
print(Counter(nodes[r[2]]['name'].split(',')[0] for r in usage if r[1]=='2054:12361'))
