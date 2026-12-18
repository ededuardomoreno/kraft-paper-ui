"""Private review of saved glyph positions and corner geometry. No font installation."""
from snapshot import nodes, read, idof, m, kids
from outlines import outline, label
from collections import Counter
from pathlib import Path
import json, struct, math

base=Path('docs/evidence')
primary=read('primary')['specimens']
styles={s['node']:s for s in read('type-map')}
measured={}
for key,record in primary.items():
    if not record['linked']:
        continue
    style=styles[key]
    node=nodes[record['node']]
    glyphs=node['derivedTextData']['glyphs']
    assert len(glyphs)==3 and node['size']['y']==style['lineHeight']['value']
    space=style['tracking']
    target=space['value']*(style['size']/100 if space['unit']=='PERCENT' else 1)
    gaps=[b['position']['x']-a['position']['x']-a['advance']*a['fontSize'] for a,b in zip(glyphs,glyphs[1:])]
    measured[key]=dict(node=record['node'],height=node['size']['y'],expected=target,gaps=gaps)
assert len(measured)==47
worst=max(abs(g-row['expected']) for row in measured.values() for g in row['gaps'])
print('Maximum spacing residual',worst)
assert worst<.052

def verticals(blob):
    # Evaluate endpoints and roots of the vertical derivative of each Bezier.
    buf=m['blobs'][blob]['bytes']
    i=0
    while i<len(buf):
        op=buf[i]
        i+=1
        if op==0:
            continue
        count=[0,2,2,4,6][op]
        ys=struct.unpack_from('<'+'f'*count,buf,i)[1::2]
        i+=count*4
        if op>=3:
            if op==3:
                control,end=ys
                b=(y+2*control)/3
                c=(end+2*control)/3
            else:
                b,c,end=ys
            A=-y+3*b-3*c+end
            B=2*(y-2*b+c)
            C=b-y
            disc=B*B-4*A*C
            roots=[]
            if abs(A)<1e-12:
                if abs(B)>1e-12:
                    roots=[-C/B]
            elif disc>=0:
                roots=[(-B+sign*math.sqrt(disc))/(2*A) for sign in (-1,1)]
            for t in roots:
                if 0<t<1:
                    u=1-t
                    yield u**3*y+3*u*u*t*b+3*u*t*t*c+t**3*end
        y=ys[-1]
        yield y

def bounds(key):
    n=nodes[key]
    ys=[g['position']['y']-g['fontSize']*v for g in n['derivedTextData']['glyphs']
        if 'commandsBlob' in g for v in verticals(g['commandsBlob'])]
    return dict(top=min(ys),bottom=max(ys),height=n['size']['y'])

titles={k:bounds(k) for k,n in nodes.items() if k in ('3:882','3:885') or
        (n.get('styleIdForText',{}).get('guid') and idof(n['styleIdForText']['guid']) in ('3:882','3:885'))}
print('Ink',titles)
assert len(titles)==12
# Snapshot regressions. A newly overflowing title or changed source needs review.
assert {k for k,v in titles.items() if v['top']<0 or v['bottom']>v['height']}=={'3:882'}
assert math.isclose(titles['3:882']['bottom']-titles['3:882']['height'],2.001953125)
assert all(abs(x+1.5)<.01 for x in measured['3:882']['gaps'])
assert all(abs(x+1.25)<.01 for x in measured['3:885']['gaps'])

missing={}
for row in read('corners'):
    if row['peak'] is not None:
        continue
    k=row['node']
    n=nodes[k]
    assert not n.get('fillGeometry') and not n.get('strokeGeometry')
    assert not any(p.get('visible',1) for field in ('fillPaints','strokePaints','effects') for p in n.get(field,[]))
    missing[k]=dict(clips=not n['frameMaskDisabled'],children=kids[k],radii=row['radii'])
assert len(missing)==11 and {k for k,v in missing.items() if v['clips']}=={'31:346','31:361'}
assert missing['31:346']['radii']==[4]*4 and missing['31:346']['children']==['31:347','31:348']
assert missing['31:361']['radii']==[6,6,0,0]
avatar,tag=[nodes['31:'+i] for i in ('347','348')]
assert avatar['size']==dict(x=30,y=25) and tag['size']==dict(x=30,y=9)
assert avatar['transform']['m12']==0 and tag['transform']['m12']==23
avatar_path,tag_path=[outline(n['fillGeometry'][0]['commandsBlob']) for n in (avatar,tag)]
assert avatar_path.startswith('M0 5C') and tag_path.startswith('M0 2C')
def mask_demo(radius):
    return f'''<figure><svg width="120" height="128" viewBox="0 0 30 32" role="img" aria-label="Parent radius {radius}">
    <defs><clipPath id="mask{radius}"><rect width="30" height="32" rx="{radius}"/></clipPath></defs>
    <g clip-path="url(#mask{radius})"><path fill="#f7e59a" d="{avatar_path}"/>
    <path transform="translate(0 23)" d="{tag_path}"/></g></svg><figcaption>Radius {radius}</figcaption></figure>'''

large={}
for row in read('corners'):
    if (row['peak'] or 0)<=.5:
        continue
    k=row['node']
    n=nodes[k]
    ref=n.get('symbolData',{}).get('symbolID')
    large[k]=dict(name=n['name'],source=idof(ref) if ref else k,peak=row['peak'])
assert len(large)==39 and sum(v['source']=='2034:199566' for v in large.values())==30
print('Sources',Counter(v['source'] for v in large.values()))
(base/'render-review.json').write_text(json.dumps(dict(spacing=measured,ink=titles,corners=large,unpainted=missing),indent=2)+'\n')

cards=[]
for k in ['2034:199566','2034:200554','2338:1538','11:5534']:
    row=next(r for r in read('corners') if r['node']==k)
    r,=set(row['radii'])
    path=outline(nodes[k]['fillGeometry'][0]['commandsBlob'])
    cards.append(f'''<article><h3>Radius {r} · {k}</h3><div class="pair">
    <figure><svg width="128" height="128" aria-label="Figma outline"><path d="{path}"/></svg><figcaption>Figma</figcaption></figure>
    <figure><div class="css" style="border-top-left-radius:{r}px"></div><figcaption>CSS</figcaption></figure>
    </div>Peak difference · {row['peak']:.3f} units</article>''')

def stack(key):
    n=nodes[key]
    h=n['size']['y']
    paths=label(n)
    ink=titles[key]
    return f'''<article><h3>{n['textData']['characters']} · {key}</h3>
    <svg role="img" aria-label="Repeated text with line boundaries" width="264" height="230" viewBox="-3 -4 66 57.5">
    <defs><clipPath id="clip{key.replace(':','')}"><rect width="60" height="{h}"/></clipPath></defs>
    <path fill="none" stroke="#b04424" stroke-width=".22" d="M0 0h60M0 {h}h60M0 {2*h}h60"/>
    <g style="--box:url(#clip{key.replace(':','')})"><g class="line">{paths}</g><g transform="translate(0 {h})"><g class="line">{paths}</g></g></g>
    </svg><div>Ink {ink['top']:.2f}–{ink['bottom']:.2f} · box {h:g}</div></article>'''

page='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kraft Paper · Rendering review</title><style>
*{box-sizing:border-box}body{margin:0 auto;max-width:1100px;padding:clamp(14px,3vw,40px);background:#faf9f4;color:#211e1a;font:16px/1.5 system-ui}
header{padding:24px;background:#f7e59a;border-radius:20px}h1{font:500 clamp(32px,5vw,62px)/1 Fraunces,Georgia,serif;letter-spacing:-.04em;margin:12px 0}
h2{margin:30px 0 4px}h3{margin:12px 0;font-size:16px}p{margin:4px 0 16px;max-width:72ch}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:20px}
article{border-top:1px solid #ada99b;font-size:14px}.pair{display:flex;gap:12px}figure{margin:0 0 10px}
svg,.css{display:block;fill:#241b49;background:white}.css{width:128px;height:128px;background:#241b49}figure{background:white}
figcaption{background:#faf9f4;padding-top:6px}label{display:block;padding:12px 0}input{width:18px;height:18px;vertical-align:middle}
#clip:checked~section .line{clip-path:var(--box)}#clip{float:left;margin:16px 10px 0 0}
</style><header><small>KRAFT PAPER / M1 · INTERNAL</small><h1>Rendering review</h1>
One design unit per CSS pixel at 100% zoom. The comparison uses a common ink color.</header>
<h2>Corner profiles</h2><p>Each pair shows a 128 × 128 crop. The left uses the saved fill path. The right uses the same numeric radius in CSS.</p>
<section>'''+''.join(cards)+'''</section>
<h2>Title line boxes · 4×</h2><p>Each saved line repeats at the declared line height. Red rules mark line boundaries. Toggle clipping to see where ink would be lost in a fixed-height container.</p>
<input id="clip" type="checkbox"><label for="clip">Clip each line to its box</label><section>'''+''.join(stack(k) for k in ['3:882','73:1097','3:885','73:1094'])+'''</section>
<h2>Avatar mask · 4×</h2><p>Node 31:346 clips the image and tag together at radius 4. Compare the same child outlines with no rounding or with the outer wrapper’s radius 6. Flat colors isolate geometry. The original image is omitted.</p>
<section>'''+''.join(mask_demo(r) for r in (0,4,6))+'''</section></html>'''
(base/'render-review.html').write_text(page)
