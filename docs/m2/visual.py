"""Private visual review using the pinned canvas and resolved variable references."""
import sys, json
from pathlib import Path
from collections import Counter
sys.path.insert(0,'docs/discovery')
from snapshot import nodes,kids,idof,live,lum,hx,read
from outlines import outline,label
base=Path('docs/evidence')
def rgb(c): return tuple(round(c[k]*255) for k in 'rgb')
def rgba(name):
    value=tokens[name]
    while 'id' in value:value=live[value['id'][11:]][3]
    return value
def resolve(name):
    value=rgba(name)
    assert value['a'] == 1
    return rgb(value)
tokens={v[1]:v[3] for v in live.values()}
def role(p):return live[idof(p['colorVar']['value']['alias']['guid'])][1]
def fills(n):return [p for p in n.get('fillPaints',[]) if p.get('visible',1)]
def fill(n):
    paint,=fills(n)
    return resolve(role(paint))
def iconpaint(n):
    paint,=[p for o in n['symbolData']['symbolOverrides'] for p in fills(o)]
    return paint
def ratio(a,b):
    l,h=sorted((lum(a),lum(b)))
    return (h+.05)/(l+.05)
paper=resolve('surface/surface_0')
dark=resolve('text/high_em')
black=resolve('text/black')
rows=[]
for k in kids['206:1852']:
    n=nodes[k]
    child,=kids[k]
    icon=nodes[child]
    assert icon['visible'] and icon['opacity']==1 and n['opacity']==1
    p=iconpaint(icon)
    assert p.get('opacity',1)==1
    fg=role(p)
    bg=role(fills(n)[0]) if fills(n) else None
    row=dict(node=k,instance=child,variant=n['name'],fg=fg,bg=bg)
    if 'state=disabled' in n['name']:status='disabled'
    elif bg is None:status='host-dependent'
    else:
        assert len(fills(n))==1 and fills(n)[0]['opacity']==1
        score=ratio(resolve(fg),resolve(bg))
        row['ratio']=round(score,4)
        status='below 3' if score<3 else 'at least 3'
    if status=='below 3':
        candidate=('text/black' if fg=='text/white' else
                   'color/danger/700' if 'danger' in fg else 'color/success/800')
        trial=ratio(resolve(candidate),resolve(bg))
        assert trial>=3
        row.update(proposal=candidate,trial=round(trial,4))
    rows.append(dict(row,status=status))
assert len(rows)==len({r['node'] for r in rows})==192
assert Counter(r['status'] for r in rows)=={'below 3':52,'at least 3':80,'disabled':48,'host-dependent':12}
assert not {r['node'] for r in rows if 'proposal' in r}.intersection(
    item['root'] for item in json.loads(Path('foundations/review-map.json').read_text())['icons'])
print('Candidate minimum',min(r['trial'] for r in rows if 'trial' in r))
print(Counter(r['status'] for r in rows))
print(Counter((r['fg'],r['bg'],r['ratio']) for r in rows if r['status']=='below 3'))
def geo(n,field='fillGeometry'):
    return ''.join(f'<path fill-rule="{"evenodd" if g["windingRule"]=="ODD" else "nonzero"}" d="{outline(g["commandsBlob"])}"/>' for g in n.get(field,[]))
# State names alone obscure which disabled marks are actually drawn.
for normal, disabled in [('2530:23134','2530:23138'), ('2530:23130','2530:23149')]:
    assert nodes[disabled]['visible'] and geo(nodes[normal])
    assert geo(nodes[normal]) == geo(nodes[disabled])
def pos(n,content):
    t=n['transform']
    mat=' '.join(str(t[a]) for a in ['m00','m10','m01','m11','m02','m12'])
    return f'<g transform="matrix({mat})">{content}</g>'
def paint(c,body):return f'<g fill="{hx(c)}">{body}</g>'
def shell(n,focus=False):
    path=geo(n)
    assert path
    layers=''
    halo=[x for x in n.get('effects',[]) if x['visible'] and x['spread']>0]
    if focus:layers+=f'<g stroke="{hx(dark)}" stroke-width="10">{path}</g><g stroke="{hx(paper)}" stroke-width="6">{path}</g>'
    if halo:
        e,=halo
        assert e['radius']==0 and e['spread']==3
        layers+=f'<g stroke="{hx(rgb(e["color"]))}" stroke-width="6">{path}</g>'
    layers+=paint(fill(n),path)
    for p in n.get('strokePaints',[]):
        if p['visible'] and n.get('strokeGeometry'):
            stroke=rgba(role(p)) if 'colorVar' in p else p['color']
            c=rgb(stroke)
            layers+=f'<g opacity="{p["opacity"]*stroke["a"]}">{paint(c,geo(n,"strokeGeometry"))}</g>'
    return layers
def image(key,trial=False):
    n=nodes[key]
    body=shell(n,trial)
    if n['type']=='SYMBOL':
        for child in kids[key]:
            x=nodes[child]
            if not x['visible']:continue
            if x['type']=='TEXT':body+=pos(x,paint(fill(x),label(x)))
            else:
                c=black if trial else resolve(role(iconpaint(x)))
                art=''.join(pos(a,geo(a)) for a in x['derivedSymbolData'] if a.get('fillGeometry'))
                assert art
                body+=pos(x,paint(c,art))
    if key.startswith('2530:'):
        mark=nodes['2530:23130']
        body+=pos(mark,paint(resolve('color/success/800') if trial else fill(mark),geo(mark)))
    w,h=n['size']['x'],n['size']['y']
    return f'<svg aria-hidden="true" width="{w+16}" height="{h+16}" viewBox="-8 -8 {w+16} {h+16}">{body}</svg>'
def pair(a,b):return f'{ratio(a,b):.2f}:1'
def halo(k):return rgb(next(e['color'] for e in nodes[k]['effects'] if e['spread']>0))
for k in ['206:1973','152:640','175:893','2530:23141','2530:23145']:print(k,hx(halo(k)),pair(halo(k),paper))
for k in ['2530:23142','2530:23130']:print(k,pair(fill(nodes[k]),fill(nodes['2530:'+str(int(k.split(':')[1])-1)])))
print('proposal',pair(dark,paper),pair(resolve('color/success/800'),fill(nodes['2530:23129'])))
cards=[]
def card(title,left,right,detail):
    def cell(k,trial):
        link='https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id='+k.replace(':','-')
        kind='Proposal based on' if trial else 'Source layers'
        return f'<figure><figcaption>{kind} <a href="{link}">{k}</a></figcaption><div>{image(k,trial)}</div></figure>'
    cards.append(f'<article><h2>{title}</h2><section>{cell(left,False)}{cell(right,True)}</section><p>{detail}</p></article>')
card('Labeled action · focus','191:1684','191:1684','Hover and focus share the gold fill. Add an outer line for keyboard focus. Keep the label during loading. No spinner artwork is proposed here.')
card('Icon action · focus','206:1973','206:1973','The icon changes from '+pair(resolve('text/white'),fill(nodes['206:1973']))+' to '+pair(black,fill(nodes['206:1973']))+' against the same gold. The existing lavender halo stays inside the new line.')
card('Input · error with focus','175:893','175:893','Preserve the danger surface and pink halo. Add the outer focus line and associate a visible correction message. These crops isolate the field shell.')
card('Checkbox · mixed with focus','2530:23129','2530:23129','Retain the mixed mark. Darkening it to success/800 yields '+pair(resolve('color/success/800'),fill(nodes['2530:23129']))+' against the green base. The proposed focus line surrounds the mark and base.')
(base/'m2-icons.json').write_text(json.dumps(rows,indent=2)+'\n')
page='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kraft Paper · Focus review</title><style>
body{margin:auto;max-width:900px;padding:clamp(12px,4vw,44px);background:#fdfdfc;color:#100c20;font:16px/1.5 system-ui}
header{background:#fae48e;border-radius:20px;padding:24px}h1{font:500 clamp(36px,6vw,62px)/1 Fraunces,Georgia,serif;letter-spacing:-.04em;margin:12px 0}
article{margin:24px 0;border-top:1px solid #c9c8c2}h2{font-size:20px;margin:18px 0 10px}p{max-width:72ch;margin:8px 0}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px}
figure{margin:0;border:1px solid #ddd;border-radius:12px}figure div{display:grid;place-items:center;min-height:100px}
figcaption{font-size:14px;padding:8px 12px;background:#f3f1eb;border-radius:12px 12px 0 0}a{color:inherit}
</style><header><small>KRAFT PAPER / M2 · DESIGN REVIEW</small><h1>Keyboard focus</h1>
<p>Compare exported layers with a proposed two-unit dark line. View at 100% for natural size. Each source ID opens Figma.</p></header>
<p>Static studies on the light surface. Paths and marks come from the saved export. Soft shadows, surrounding text and unrelated layers are omitted. Spread effects are approximated with strokes.</p>'''+''.join(cards)+'</html>'
(base/'m2-focus.html').write_text(page)

# Hypothetical hosts. Keep the contrast of the proposed outer line separate.
transparent = [r for r in rows if r['status'] == 'host-dependent']
targets = {r['node'] for r in transparent}
placements = read('nested')['placements']
assert len(placements) == 3076 and not any(p[3] in targets for p in placements)
assert not any(n['type'] == 'INSTANCE' and idof(n['symbolData']['symbolID']) in targets
               for n in nodes.values())
trials = {'text/high_em': 'text/high_em', 'text/danger': 'color/danger/700',
          'text/success': 'color/success/800'}
assert Counter(r['fg'] for r in transparent) == {k: 4 for k in trials}
hosts = sorted(k for k in tokens if k.startswith('surface/'))
assert len(hosts) == 39
matrix = []
for host in hosts:
    surface = resolve(host)
    for fg, candidate in trials.items():
        source = ratio(resolve(fg), surface)
        trial = ratio(resolve(candidate), surface)
        ring = ratio(dark, surface)
        line = 'text/high_em' if ring >= 3 else 'text/white'
        line_score = ratio(resolve(line), surface)
        assert line_score >= 3
        matrix.append(dict(host=host, hex=hx(surface), foreground=fg,
                           lineCandidate=line, lineTrial=round(line_score, 4),
                           nodes=[r['node'] for r in transparent if r['fg'] == fg],
                           source=round(source, 4), candidate=candidate, trial=round(trial, 4),
                           outerLine=round(ring, 4), sourceMeets=source >= 3,
                           trialMeets=trial >= 3, lineMeets=ring >= 3))
(base/'m2-hosts.json').write_text(json.dumps(matrix, indent=2)+'\n')
for fg in trials:
    group = [m for m in matrix if m['foreground'] == fg]
    print(fg, sum(m['sourceMeets'] for m in group), sum(m['trialMeets'] for m in group),
          [m['host'] for m in group if not m['trialMeets']])
