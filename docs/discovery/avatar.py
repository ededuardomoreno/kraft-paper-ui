"""M0 diagnostic using source geometry with simulated frame clips."""
from snapshot import *
from outlines import outline,label
from pathlib import Path
root,frame,base,initials,tag,org=[nodes[f'31:{j}'] for j in range(360,366)]
assert kids['31:360']==['31:361','31:364'] and not root.get('stackReverseZIndex')
assert tag['parentIndex']['position']>frame['parentIndex']['position']
assert frame['size']==base['size']==dict(x=30,y=27)
assert not frame['frameMaskDisabled'] and frame['rectangleCornerRadiiIndependent']
assert tag['transform']['m12']==23 and tag['size']==dict(x=30,y=9)
assert not any(x.get('symbolData',{}).get('symbolID')==root['guid'] for x in nodes.values())
def geometry(x,field='fillGeometry'):
 g,=x[field]
 return outline(g['commandsBlob'])
def ink(x):return '#'+bytes(color(x)).hex()
def text(x):
 t=x['transform']
 return f'<g fill="{ink(x)}" transform="translate({t["m02"]} {t["m12"]})">{label(x)}</g>'
assert base['strokeAlign']=='INSIDE' and base['strokeWeight']==2
stroke='#'+bytes(round(base['strokePaints'][0]['color'][k]*255) for k in 'rgb').hex()
assert ink(tag)==stroke and tag['opacity']==1
bindings={r[2]:r[3] for r in read('radius-bindings') if r[0]=='31:361'}
assert sorted(bindings.values())==[0,0,6,6] and bindings['rectangleBottomLeftCornerRadius']==bindings['rectangleBottomRightCornerRadius']==0
for bottom in (0,4,6):
 clip='M0 6A6 6 0 0 1 6 0H24A6 6 0 0 1 30 6'
 clip+=f'V{27-bottom}A{bottom} {bottom} 0 0 1 {30-bottom} 27H{bottom}A{bottom} {bottom} 0 0 1 0 {27-bottom}Z' if bottom else 'V27H0Z'
 front=f'<g transform="translate(0 23)"><path fill="{ink(tag)}" d="{geometry(tag)}"/>{text(org)}</g>'
 for mode in ('base','full'):
  doc=f'''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="640" viewBox="0 0 30 32">
<defs><clipPath id="frame"><path d="{clip}"/></clipPath><clipPath id="shape"><path d="{geometry(base)}"/></clipPath></defs>
<g clip-path="url(#frame)"><path d="{geometry(base)}" fill="{ink(base)}"/><path clip-path="url(#shape)" d="{geometry(base,'strokeGeometry')}" fill="{stroke}"/>{text(initials)}</g>
{front if mode=='full' else ''}</svg>'''
  Path(f'docs/evidence/avatar-{mode}-{bottom}.svg').write_text(doc)
