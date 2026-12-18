"""Compare pinned fill curves with circular corners in local design coordinates."""
from snapshot import nodes, read, m
from outlines import outline
from collections import defaultdict, Counter
from pathlib import Path
import json, math, struct

def points(index, steps):
    data=m['blobs'][index]['bytes']
    pos=0
    while pos<len(data):
        op=data[pos]
        pos+=1
        if op==0:
            continue
        assert op in (1,2,4)
        size=6 if op==4 else 2
        coords=struct.unpack_from('<'+'f'*size,data,pos)
        pos+=4*size
        if op==4:
            a,b,c,d,e,f=coords
            for i in range(1,steps):
                t=i/steps
                u=1-t
                yield (x*u**3+3*a*t*u*u+3*c*u*t*t+e*t**3,
                       y*u**3+3*b*t*u*u+3*d*u*t*t+f*t**3)
        x,y=coords[-2:]
        yield x,y

def distance(x,y,w,h,radii):
    # In the nearest quadrant the fitted circular corner has center (r,r).
    r=radii[(x>w/2)+2*(y>h/2)]
    a=r-min(x,w-x)
    b=r-min(y,h-y)
    return abs(math.hypot(max(a,0),max(b,0))+min(max(a,b),0)-r)

fields=['rectangle'+side+'CornerRadius' for side in ('TopLeft','TopRight','BottomLeft','BottomRight')]
bindings=defaultdict(dict)
for key,_,field,value,_ in read('radius-bindings'):
    bindings[key][field]=value
rows=[]
examples={}
for key,values in sorted(bindings.items()):
    if not any(values.values()):
        continue
    n=nodes[key]
    w,h=n['size']['x'],n['size']['y']
    smoothing=round(n.get('cornerSmoothing',0),3)
    assert len(values)==4 or key=='30:515'
    raw=[values.get(field) for field in fields]
    radii=[min(r or 0,w/2,h/2) for r in raw]
    assert len(set(raw))==1 or max(values.values())<=min(w,h)/2
    row=dict(node=key,size=[w,h],smoothing=smoothing,radii=raw,peak=None)
    rows.append(row)
    if not n.get('fillGeometry'):
        continue
    shape,=n['fillGeometry']
    index=shape['commandsBlob']
    path=outline(index)
    if key=='30:515':
        assert 'L24 24L0 24' in path  # unbound lower corners are square in the outline
    def peak(steps):
        return max(distance(x,y,w,h,radii) for x,y in points(index,steps))
    value=peak(128)
    assert abs(peak(64)-value)<.002
    row['peak']=round(value,6)
    if radii[0] and path.startswith('M0 '):
        group=(max(values.values()),smoothing,round(value,2))
        examples.setdefault(group,dict(**row,path=path,r=radii[0]))
assert len(rows)==295
base=Path('docs/evidence')
(base/'corners.json').write_text(json.dumps(rows,indent=2)+'\n')
print('Measured',sum(r['peak'] is not None for r in rows))
print('Groups',Counter((r['smoothing'],max(x or 0 for x in r['radii']),round(r['peak'],2) if r['peak'] is not None else None) for r in rows))
print('Examples',[(k,v['node']) for k,v in examples.items()])
print('Largest',max(rows,key=lambda r:r['peak'] or 0))

cards=[]
for group,item in sorted(examples.items(),key=lambda p:-p[1]['peak']):
    token,smooth,_=group
    key=item['node']
    r=item['r']
    w,h=item['size']
    span=min(2*r,min(w,h)/2+.05*r)
    cards.append(f'''<article><h2>Radius {token} · {smooth:.0%} smoothing</h2>
    <p>{w:g} × {h:g} · <a href="https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id={key.replace(':','-')}">{key}</a></p>
    <svg role="img" aria-label="Top left corner comparison for {key}" viewBox="{-r*.05} {-r*.05} {span} {span}">
    <path class="source" d="{item['path']}"/>
    <path class="round" d="M0 {h/2}V{r}A{r} {r} 0 0 1 {r} 0H{w/2}"/>
    </svg><strong>{item['peak']:.3f} units</strong> peak across node</article>''')
(base/'corners.html').write_text('''<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Kraft Paper · Corner comparison</title>
<style>
body{margin:auto;padding:clamp(16px,4vw,64px);max-width:1160px;background:#faf9f4;color:#201e1b;font:16px/1.5 system-ui}
h1{font:500 clamp(32px,6vw,66px)/1.1 Fraunces,Georgia,serif;letter-spacing:-.04em;margin:12px 0}
header{background:#f7e59a;padding:24px;border-radius:20px}p{max-width:68ch;margin:6px 0}
main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:20px}
article{border-top:1px solid #ada99b;padding:18px 0}h2{font-size:18px;margin:0}a{color:inherit}
svg{display:block;width:100%;background:white;margin:16px 0;overflow:hidden}
path{fill:none;vector-effect:non-scaling-stroke;stroke-width:2.5}
.source{stroke:#241b49}.round{stroke:#b43e13;stroke-dasharray:6 4}
body:has(#source:not(:checked)) .source,body:has(#round:not(:checked)) .round{display:none}
nav{display:flex;flex-wrap:wrap;gap:12px;background:#faf9f4;position:sticky;top:0;padding:12px 0}
label{padding:8px 0;cursor:pointer}label:last-child{color:#a13510}
</style><header><small>KRAFT PAPER / M1 · INTERNAL</small><h1>Corner comparison</h1>
<p>13 examples from 284 measured outlines. Each view magnifies the top left corner to fit. Compare the peak values in design units across sizes.</p></header>
<nav aria-label="Visible outlines"><label><input id="source" type="checkbox" checked> Figma · solid</label>
<label><input id="round" type="checkbox" checked> Circular · dashed</label></nav><main>''' + ''.join(cards)+'</main></html>')
