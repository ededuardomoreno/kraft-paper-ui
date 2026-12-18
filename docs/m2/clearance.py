"""Screen direct placements for proposed focus clearance in design units."""
import json, sys
from pathlib import Path
from collections import Counter
sys.path.insert(0, 'docs/discovery')
from snapshot import nodes, kids, read, idof

types = {k: name for key, name in [('187:2588','button'), ('206:1852','icon'),
                                   ('153:632','input'), ('343:4966','checkbox')]
         for k in kids[key]}

def box(n, sibling=False):
    t = n['transform']
    if sibling:
        w,h = n['size']['x'], n['size']['y']
        a,b = t['m00']*w, t['m01']*h
        c,d = t['m10']*w, t['m11']*h
        return (t['m02']+min(0,a)+min(0,b), t['m12']+min(0,c)+min(0,d),
                abs(a)+abs(b), abs(c)+abs(d))
    assert (t['m00'], t['m01'], t['m10'], t['m11']) == (1,0,0,1)
    return t['m02'], t['m12'], n['size']['x'], n['size']['y']

rows = []
for page, root, key, sym, _, visible in read('nested')['placements']:
    if sym not in types or not visible:
        continue
    row = dict(page=page, root=root, path=key, variant=sym, kind=types[sym])
    rows.append(row)
    if '/' in key:
        row['deferred'] = 'nested overrides'
        continue
    j = key
    x,y,w,h = box(nodes[j])
    extra = 5
    if types[sym] == 'checkbox':
        if w != 24 or h != 24:
            row["deferred"] = [w,h]
            continue
        extra = 2
    row.update(size=[w,h], extra=extra, neighbors=[], edges=[])
    while j != root:
        parent = idof(nodes[j]['parentIndex']['guid'])
        frame = nodes[parent]
        for sibling in kids[parent]:
            n = nodes[sibling]
            if sibling == j or not n['visible'] or not n['opacity']:
                continue
            a,b,c,d = box(n, sibling=True)
            gap = max(a-x-w, x-a-c, b-y-h, y-b-d)
            if gap < extra:
                row['neighbors'].append([sibling, gap])
        margin = min(x,y,frame['size']['x']-x-w,frame['size']['y']-y-h)
        if margin < extra and frame.get('frameMaskDisabled') == 0:
            row['edges'].append([parent,margin])
        j = parent
        if j != root:
            dx,dy,_,_ = box(frame)
            x += dx
            y += dy
assert len(rows) == 420
print(Counter((r['page'],bool(r.get('neighbors')),bool(r.get('edges'))) for r in rows))
print(Counter((r['kind'],r['size'][1]) for r in rows if 'size' in r))
Path('docs/evidence/m2-clearance.json').write_text(json.dumps(rows,indent=2)+'\n')
