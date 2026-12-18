"""M0 offline interchange experiment. No asset extraction or production outputs."""
from snapshot import nodes, live, read, idof, path
import hashlib,json,math,re
from pathlib import Path
from copy import deepcopy
from collections import Counter

ext='com.kraftpaper.audit'
collections={k:(name,modes[0],count) for k,name,modes,count in read('overview')['collections'] if len(modes)==1}
rows=read('variables')
assert len(rows)==len(live)==215 and len(collections)==2
for k,(name,mode,count) in collections.items():
 c=nodes[k.split(':',1)[1]]
 assert c['name']==name and len(c['variableSetModes'])==1
 m=c['variableSetModes'][0]
 assert (m['name'],idof(m['id']))==(mode['name'],mode['modeId'])
 assert sum(r[5]==k for r in rows)==count

def check_fig(r):
 uid,name,kind,v,_,cid,*_=r
 x=nodes[uid.split(':',1)[1]]
 assert 'VariableCollectionId:'+idof(x['variableSetID']['guid'])==cid and x['name']==name
 entry,=x['variableDataValues']['entries']
 assert idof(entry['modeID'])==collections[cid][1]['modeId']
 data=entry['variableData']
 assert data['resolvedDataType']==kind
 val=data['value']
 if 'alias' in val:actual={'type':'VARIABLE_ALIAS','id':'VariableID:'+idof(val['alias']['guid'])}
 elif kind=='COLOR':actual=val['colorValue']
 else:actual=val['floatValue']
 assert actual==v,uid

def key(name):
 if not re.fullmatch('[a-zA-Z0-9_/-]+',name) or any(not p for p in name.split('/')):raise ValueError(name)
 return '--kp-'+re.sub('[/_]','-',name.lower())

def index(data):
 ids={r[0]:r for r in data}
 if len(ids)!=len(data) or len({key(r[1]) for r in data})!=len(data):raise ValueError('collision')
 def visit(uid,chain):
  if uid in chain:raise ValueError('cycle')
  if uid not in ids:raise ValueError('missing')
  r=ids[uid];v=r[3]
  if r[2]=='FLOAT':
   if type(v) not in (float,int) or not math.isfinite(v):raise ValueError('number')
  elif r[2]!='COLOR' or not isinstance(v,dict):raise ValueError('type')
  elif v.get('type')=='VARIABLE_ALIAS':
   target=visit(v['id'],chain+[uid])
   if target[2]!=r[2]:raise ValueError('alias type')
  elif set(v)!=set('rgba') or not all(0<=n<=1 for n in v.values()):raise ValueError('channels')
  return r
 for uid in ids:visit(uid,[])
 return ids

def encode(data):
 ids=index(data);doc={}
 for uid,name,kind,v,scope,cid,hidden,desc,syntax in data:
  group=doc;*parents,leaf=name.split('/')
  for p in parents:
   group=group.setdefault(p,{})
   if '$value' in group:raise ValueError('path conflict')
  if leaf in group:raise ValueError('path conflict')
  meta=dict(id=uid,collection=cid,collectionName=collections[cid][0],mode=collections[cid][1],scopes=scope,hidden=hidden,codeSyntax=syntax)
  if kind=='FLOAT':
   value=v;meta['unitStatus']='unspecified'
  elif 'id' in v:value='{'+ids[v['id']][1].replace('/','.')+'}'
  else:value=dict(colorSpace='srgb',components=[v[c] for c in 'rgb'],alpha=v['a'])
  group[leaf]={'$type':'number' if kind=='FLOAT' else 'color','$value':value,'$description':desc,'$extensions':{ext:meta}}
 return doc

def decode(doc):
 leaves={}
 def walk(group,prefix):
  for k,v in group.items():
   if '$value' in v:leaves[prefix+k]=v
   else:walk(v,prefix+k+'/')
 walk(doc,'')
 result=[]
 for name,t in leaves.items():
  meta=t['$extensions'][ext];value=t['$value'];cid=meta['collection']
  assert (meta['collectionName'],meta['mode'])==collections[cid][:2]
  if isinstance(value,str):
   ref=leaves[value[1:-1].replace('.','/')]
   value=dict(type='VARIABLE_ALIAS',id=ref['$extensions'][ext]['id'])
  elif isinstance(value,dict):
   assert value['colorSpace']=='srgb'
   value=dict(zip('rgba',value['components']+[value['alpha']],strict=True))
  result.append([meta['id'],name,{'number':'FLOAT','color':'COLOR'}[t['$type']],value,meta['scopes'],cid,meta['hidden'],t['$description'],meta['codeSyntax']])
 return sorted(result)
for r in rows:check_fig(r)
doc=encode(rows)
serialized=json.dumps(doc,indent=2,allow_nan=False)+'\n'
assert decode(json.loads(serialized))==sorted(rows)
aliases=[i for i,r in enumerate(rows) if isinstance(r[3],dict) and 'id' in r[3]]
numbers=[i for i,r in enumerate(rows) if r[2]=='FLOAT']
assert (len(aliases),len(numbers))==(83,11)
for case in ('missing','cycle','alias type','collision','channels'):
 copy=deepcopy(rows);a=copy[aliases[0]];b=copy[aliases[1]]
 if case=='missing':a[3]['id']='missing'
 if case=='cycle':a[3]['id']=b[0];b[3]['id']=a[0]
 if case=='alias type':a[3]['id']=copy[numbers[0]][0]
 if case=='collision':b[1]=a[1].replace('/','-')
 if case=='channels':next(r for r in copy if r[1]=='color/transparent')[3]['a']=2
 try:encode(copy)
 except ValueError as err:assert str(err)==case,(case,err)
 else:raise AssertionError(case)
out=Path('docs/evidence')
(out/'portable.tokens.json').write_text(serialized)
print('215 records verified, 83 references, 11 numeric values, five rejection tests passed')
print('source',hashlib.sha256(Path(path).read_bytes()).hexdigest())
# Inspect direct bindings only. Include internal nodes and exclude instance overrides.
bindings=[]
for node_id,node in nodes.items():
 for e in node.get('variableConsumptionMap',{}).get('entries',[]):
  g=e.get('variableData',{}).get('value',{}).get('alias',{}).get('guid')
  if not g or idof(g) not in live or live[idof(g)][2]!='FLOAT':continue
  v=live[idof(g)]
  parts=e['variableField'].lower().split('_')
  field=parts[0]+''.join(k.title() for k in parts[1:])
  actual=node.get(field)
  bindings.append([node_id,v[0],field,v[3],actual])
assert len(set(x[1] for x in bindings))==11
print(Counter((x[2],x[3]==x[4],x[4] is None) for x in bindings))
print('direct radius fields',len(bindings),'nodes',len({x[0] for x in bindings}))
(out/'radius-bindings.json').write_text(json.dumps(bindings,indent=1))
assert len(bindings)==1878 and len({x[0] for x in bindings})==526
assert sum(r[4] is None for r in bindings)==720
assert all(expected==actual or (actual is None and expected==0) for _,_,_,expected,actual in bindings)
