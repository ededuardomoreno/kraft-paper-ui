"""Run from project root with Python 3.14. Evidence only, no design writes."""
from snapshot import *
from itertools import groupby
from pathlib import Path
from collections import Counter
def fonts(n):
 return [[v['key']['family'],v['key']['style']] for v in n.get('derivedTextData',{}).get('fontMetaData',[])]
old=read('offline')
assert all([a for a,b in fonts(nodes[r[2]])]==[r[-1]] for r in old['fontDifferences'])
def pathkey(r):return tuple(map(idof,r['guidPath']['guids']))
def target(g):return idof(g) if g else None
def rgb(c):return ''.join('%02X'%v for v in c)
def bound(n):
 return [target(f.get('colorVar',{}).get('value',{}).get('alias',{}).get('guid')) for f in n.get('fillPaints',[]) if f.get('visible',1)]
def names(j):return live[j][1] if j in live else None
def levels(n):
 return {idof(a['defID']):a['value'] for a in n.get('componentPropAssignments',[])}
summary=[];pairs=[];mixed=[];unresolved=[];refs=[];unused=[];placements=[]
def walk(j,chain=(),layers=(),assign=None,bg=None,visible=True,stack=()):
 x=nodes[j].copy()
 for prefix,over,used in reversed(layers):
  k=prefix+(j,)
  if k in over:x.update(over[k]);used.add(k)
 for ref in x.get('componentPropRefs',[]):
  val=(assign or {}).get(idof(ref['defID']),{})
  if 'boolValue' in val and ref['componentPropNodeField']=='VISIBLE':x['visible']=val['boolValue']
  if 'guidValue' in val:x['overriddenSymbolID']=val['guidValue']
 visible=visible and x.get('visible',1) and x.get('opacity',1)==1
 key='/'.join(chain+(j,))
 if x['type']=='INSTANCE':
  sd=x['symbolData'];sym=idof(x.get('overriddenSymbolID',sd['symbolID']))
  placements.append([page,root,key,sym,len(sd['symbolOverrides']),bool(visible)])
  count[0]+=1;count[1]+=bool(chain)
  if sym not in nodes or sym in stack:unresolved.append(key);return
  over={}
  for row in sd['symbolOverrides']+x['derivedSymbolData']:
   over.setdefault(pathkey(row),{}).update(row)
  used=set()
  inner=[(pr+(j,),o,u) for pr,o,u in layers]+[((),over,used)]
  walk(sym,chain+(j,),inner,levels(x),bg,visible,stack+(sym,))
  for row in sd['symbolOverrides']:
   if pathkey(row) not in used:unused.append([page,key,pathkey(row)])
  return
 c=color(x)
 if x['type']=='TEXT':
  count[2]+=1
  if chain:count[3]+=1
  td=x.get('textData',{});ids=td.get('characterStyleIDs',[])
  if ids:
   mixed.append([page,root,key,[[a,len(list(g))] for a,g in groupby(ids)],fonts(x)])
  if visible and c and bg:
   a,b=sorted([lum(c),lum(bg[1])]);ratio=(b+.05)/(a+.05)
   pairs.append([page,root,key,bg[0],rgb(c),rgb(bg[1]),round(ratio,3),bound(x),bg[2],fonts(x)])
   count[4]+=1;count[5]+=ratio<4.5
 if c is not None:bg=(key,c,bound(x)) if c else None
 for child in kids[j]:walk(child,chain,layers,assign,bg,visible,stack)
for pid,sets,singles,*_ in p[10:33]:
 page=dict(read('overview')['pages'])[pid].strip('↪ ');count=[0]*6
 for root in [m[0] for s in sets for m in s[4]]+[s[0] for s in singles]:walk(root)
 summary.append([page,*count])
actions=[]
for j,x in nodes.items():
 for r in x.get('prototypeInteractions',[]):
  if r.get('isDeleted'):continue
  for a in r.get('actions',[]):
   t=target(a.get('transitionNodeID'))
   actions.append([j,r['event']['interactionType'],t,t in nodes,a.get('navigationType'),a.get('transitionType'),a.get('transitionDuration'),r['event'].get('transitionTimeout')])
for j in sorted({r[2] for group in old['references'].values() for r in group}):
 x=nodes[j]
 for e in x['variableConsumptionMap']['entries']:
  v=target(e['variableData']['value'].get('alias',{}).get('guid'))
  if v not in old['references']:continue
  k=e['variableField'].lower().split('_');field=k[0]+''.join(w.title() for w in k[1:])
  stored=x.get(field);expected=nodes[v]['variableDataValues']['entries'][0]['variableData']['value']['floatValue']
  refs.append([j,v,field,stored,expected])
data=dict(summary=summary,pairs=pairs,placements=placements,mixed=mixed,unused=unused,unresolved=unresolved,actions=actions,corners=refs)
def resolved(ids,stored):
 if not ids[0]:return stored
 v=live[ids[0]][3]
 while 'id' in v:v=live[v['id'][11:]][3]
 assert v['a']==1
 return rgb([round(v[k]*255) for k in 'rgb'])
byid={};diff=Counter()
for r in pairs:
 a,b=[resolved(r[k+7],r[k+4]) for k in range(2)]
 lo,hi=sorted(lum(bytes.fromhex(x)) for x in [a,b]);ratio=(hi+.05)/(lo+.05)
 r.extend([a,b,round(ratio,3)])
 byid[r[1],r[2]]=r
 diff[(r[4:6]!=[a,b],r[6]<4.5,ratio<4.5)]+=1
matches=Counter()
for entry in read('checks'):
 for key,root,j,bg,label in entry[4]:
  c=[rgb(map(int,x.split(','))) for x in key.split('|')[:2]]
  row=byid.get((root,j.replace(';','/').lstrip('I')))
  matches['absent' if not row else (row[4:6]==c,row[10:12]==c)]+=1
assert matches=={(True,True):181,(False,True):5}
for pid,stats,*_ in read('checks'):
 s=next(row for row in summary if row[0]==dict(read('overview')['pages'])[pid].strip('↪ '))
 assert [s[3],s[5]]==[stats[3],stats[5]]
assert len(refs)==3752 and all(r[3]==r[4] for r in refs)
assert not unresolved and len(actions)==479 and all(r[3] for r in actions)
assert len(pairs)==848 and sum(r[-1]<4.5 for r in pairs)==295
for j in ['214:2564','218:2956']:
 x=nodes[j];parent=idof(x['parentIndex']['guid'])
 left=x['transform']['m02'];right=left+x['size']['x']
 for sibling in kids[parent]:
  if sibling==j:continue
  s=nodes[sibling];pos=s['transform']['m02']
  assert pos>=right or pos+s['size']['x']<=left
for row in summary:row.append(sum(r[0]==row[0] and r[-1]<4.5 for r in pairs))
Path('docs/evidence/nested.json').write_text(json.dumps(data,ensure_ascii=False))
lines=['|Category|Instances|Nested|Text|Inherited text|Pairs|Stored below 4.5|Resolved below 4.5|','|---|---:|---:|---:|---:|---:|---:|---:|']
for row in summary+[['Total']+[sum(v) for v in zip(*(s[1:] for s in summary))]]:
 lines.append('|'+'|'.join(map(str,row))+'|')
lines+=['','## Lowest resolved pair per category with a screening flag','','Each example excludes roots named disabled. Nested controls may still be inactive. Paths use instance IDs followed by the text node.','','|Category|Root|Text path|Text / background|Ratio|','|---|---|---|---|---:|']
for s in summary:
 candidates=[r for r in pairs if r[0]==s[0] and r[-1]<4.5 and 'disabled' not in nodes[r[1]]['name'].lower()]
 if candidates:
  r=min(candidates,key=lambda x:x[-1])
  lines.append(f'|{r[0]}|{r[1]}|{r[2]}|#{r[10]} / #{r[11]}|{r[-1]:.3f}|')
Path('docs/nested-matrix.md').write_text('# Nested component screening · 15 December 2026\n\nSee [method and limits](nested-review.md). Counts include repeated placements. Zero pairs means no eligible sample.\n\n'+'\n'.join(lines)+'\n')
