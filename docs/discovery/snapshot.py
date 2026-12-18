import zipfile,os,struct,zlib,hashlib
from compression import zstd
path=os.path.expanduser('~/Downloads/Kraft Paper.fig')
f=zipfile.ZipFile(path);b=f.read('canvas.fig');n=int.from_bytes(b[12:16],'little');d=zlib.decompress(b[16:16+n],-15);raw=zstd.decompress(b[20+n:])
i=0
def u():
 global i
 a=0;s=0
 while True:
  x=d[i];i+=1;a|=(x&127)<<s
  if x<128:return a
  s+=7
def z():
 x=u();return (x>>1)^-(x&1)
def st():
 global i
 j=d.index(0,i);s=d[i:j].decode(errors='replace');i=j+1;return s
defs=[]
for _ in range(u()):
 name=st();k=u();fields={}
 for _ in range(u()):
  a=st();t=z();ar=u();key=u();fields[key]=(a,t,ar)
 defs.append((name,k,fields))
assert i==len(d)
d=raw;i=0
def dec(t):
 global i
 if t in [-1,-2]:i+=1;return d[i-1]
 if t in [-3,-7]:return z()
 if t in [-4,-8]:return u()
 if t==-6:return st()
 if t==-5:
  if d[i]==0:i+=1;return 0
  x=int.from_bytes(d[i:i+4],'little');i+=4;return struct.unpack('<f',((x>>9)|((x&511)<<23)).to_bytes(4,'little'))[0]
 name,k,fields=defs[t]
 if k==0:return fields[u()][0]
 r={}
 for key in (fields if k==1 else iter(u,0)):
  a,y,ar=fields[key]
  if ar and y==-2:
   count=u();i+=count;v=d[i-count:i]
  else:v=[dec(y) for _ in range(u())] if ar else dec(y)
  r[a]=v
 return r
m=dec(next(j for j,x in enumerate(defs) if x[0]=='Message'))
assert i==len(d)
def idof(g):return str(g['sessionID'])+':'+str(g['localID'])
nodes={idof(x['guid']):x for x in m['nodeChanges']}
import collections,json
def read(k):return json.load(open('docs/evidence/'+k+'.json'))
p=read('pages');vs=[m[0] for x in p for s in x[1] for m in s[4]]
# Offline review of the original snapshot. No image extraction or network access.
assert hashlib.sha256(open(path,'rb').read()).hexdigest()=='3286ae7cac3031e30385042948c7f7ad0c7634796691d29627999cd71150c7a1'
assert len(vs)==1064 and set(vs)<=nodes.keys()
live={x[0][11:]:x for x in read('variables')}
assert len(live)==215 and all(nodes[j]['name']==x[1] for j,x in live.items())
assert nodes['844:12856']['isSoftDeleted']
kids=collections.defaultdict(list)
for j,x in nodes.items():
 if 'parentIndex' in x:kids[idof(x['parentIndex']['guid'])].append(j)
def color(x):
 ps=[y for y in x.get('fillPaints',[]) if y.get('visible',1)]
 if not ps:return None
 if len(ps)!=1 or ps[0]['type']!='SOLID' or ps[0].get('opacity',1)!=1 or ps[0]['color']['a']!=1:return False
 return tuple(round(ps[0]['color'][c]*255) for c in 'rgb')
def lum(rgb):
 return sum(w*(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for w,x in zip([.2126,.7152,.0722],[v/255 for v in rgb]))
def hx(c):return '#'+bytes(c).hex().upper()
