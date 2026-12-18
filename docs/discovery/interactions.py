"""Read-only interaction checks against the pinned M0 export."""
from snapshot import *
from pathlib import Path
from collections import Counter
def parent(j):return idof(nodes[j]['parentIndex']['guid'])
def axes(j):return dict(part.split('=',1) for part in nodes[j]['name'].split(', '))
def matches(a,b):
 x,y=axes(a),axes(b)
 return x['state']=='default' and y['state']=='hover' and {**x,'state':'hover'}==y
def tracker(j):return [k for k in kids[j] if nodes[k]['name']=='expiring_tracker']
def link(j):
 return f'[{j}](https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id={j.replace(":","-")})'
rows=[];counts=Counter();exceptions=[]
for j,event,t,exists,nav,transition,seconds,delay in read('nested')['actions']:
 assert exists and nav=='SWAP_STATE'
 if event=='AFTER_TIMEOUT':
  counts['timed']+=1
 elif nodes[j]['type']=='INSTANCE':
  assert matches(idof(nodes[j]['symbolData']['symbolID']),t)
  counts['instance']+=1
 elif parent(j)=='0:2':
  assert parent(t)=='0:2'
  counts['internal']+=1
 elif parent(t)!='0:2':
  assert parent(j)==parent(t) and matches(j,t)
  counts['same_set']+=1
  if event=='ON_PRESS':exceptions.append(j)
 else:
  assert parent(j)=='187:2588'
  x=axes(j);size=x['size'];state=x['state']
  assert nodes[t]['name']==f'button/{size}/expiring_danger/hover'
  assert tracker(j) and not tracker(t)
  assert event==('ON_PRESS' if size=='xs' else 'ON_HOVER')
  dest,=[k for k in kids[parent(j)] if axes(k)=={**x,'state':'hover'}]
  assert tracker(dest)
  counts['expiry']+=1
  rows.append(dict(source=j,**x,trigger=event,target=t,tracker=tracker(j)[0],hoverReference=dest,proposedDestination=dest if state=='default' else None))
assert counts==dict(timed=12,instance=335,internal=4,same_set=96,expiry=32)
assert set(exceptions)=={'612:6577','7637:5023'}
assert len({r['source'] for r in rows})==32
assert len({r['target'] for r in rows})==4
assert Counter(r['state'] for r in rows)==dict(default=8,hover=8,focus=8,disabled=8)
Path('docs/evidence/expiry.json').write_text(json.dumps(rows,indent=2))
lines=['# Expiring buttons · Source map','','15 December 2026 · Offline snapshot · Proposed behavior pending review','','Each row groups four variants in button set 187:2588. All four currently reference the same internal destination. The hover column is a visual reference for enabled pointer hover only. The original spelling expring_success is preserved.','','|Type|Size|Default|Hover|Focus|Disabled|Current target|Trigger|','|---|---|---|---|---|---|---|---|']
for variant in ['expiring_danger','expring_success']:
 for size in ['lg','md','sm','xs']:
  group={r['state']:r for r in rows if r['type']==variant and r['size']==size}
  assert len(group)==4 and len({r['target'] for r in group.values()})==1
  d=group['default']
  lines.append('|'+ '|'.join([variant,size]+[link(group[s]['source']) for s in ['default','hover','focus','disabled']]+[d['target'],d['trigger']])+'|')
lines+=['','[Per-node evidence](evidence/expiry.json) · [Interaction specification](interactions.md)','','Reproduce with python3 -B docs/discovery/interactions.py from the repository root. Checks compare source IDs and variant axes in the pinned export. No prototype was executed.']
Path('docs/expiry-map.md').write_text('\n'.join(lines)+'\n')
print(counts)
