"""Compare the macOS diagnostic with the pinned local snapshot, independent of generated CSS."""
from snapshot import nodes, read
from collections import Counter
from math import isclose

report=read('native')
tokens={row[0]:row for row in read('variables')}
assert len(report['colors'])==204 and len(report['radii'])==11
for key,(_,name,kind,value,*_) in tokens.items():
    if kind=='FLOAT':
        assert report['radii'][key]==value
        continue
    while 'id' in value:
        value=tokens[value['id']][3]
    assert all(isclose(a,value[channel],abs_tol=1e-7) for a,channel in zip(report['colors'][key],'rgba',strict=True))

styles={s['node']:s for s in read('type-map')}
rows={(r['node'],r['scale']):r for r in report['metrics']}
assert len(rows)==len(report['metrics'])==288
assert rows.keys()=={(k,s) for k in styles for s in (1,1.25,2)}
samples={}
for k,n in nodes.items():
    if n.get('textData',{}).get('characters')!='Abc':
        continue
    faces=n.get('derivedTextData',{}).get('fontMetaData',[])
    if len(faces)!=1 or faces[0]['key']['family']!='Fraunces':
        continue
    style,=[s for s in styles.values() if s['font']['family']=='Fraunces' and
            s['font']['style']==faces[0]['key']['style'] and s['size']==n['fontSize']
            and s['case']==n.get('textCase','ORIGINAL') and s['tracking']['value']==n['letterSpacing']['value']
            and s['tracking']['unit']==n['letterSpacing']['units']]
    line,=n['derivedTextData']['baselines']
    samples[style['node']]=(k,line)
assert len(samples)==48
diffs=[]
checks=[]
for (key,scale),r in rows.items():
    s=styles[key]
    assert r['size']==s['size']*scale and r['leading']==s['lineHeight']['value']*scale
    tracking=s['tracking']
    expected=tracking['value']*(s['size']/100 if tracking['unit']=='PERCENT' else 1)
    assert isclose(r['tracking'],expected*scale,abs_tol=1e-8)
    if key not in samples:
        assert 'wraps' not in r and 'face' not in r
        continue
    assert r['face']=='Fraunces-'+s['font']['style']
    node,line=samples[key]
    if scale==1:
        diff=r['width']-line['width']
        diffs.append((key,diff,diff-expected,r['baseline']-line['position']['y']))
    assert [(w['sample'],w['width']) for w in r['wraps']]==[(0,280),(0,560),(1,280),(1,560)]
    for w in r['wraps']:
        assert 0<w['widest']<=w['width']+.01 and w['lines']>=1
        checks.append((key,scale,w))
assert len(checks)==576
for i,label in enumerate(['raw width','adjusted width','baseline'],1):
    print(label,max(diffs,key=lambda d:abs(d[i])),sum(abs(d[i])<=.1 for d in diffs))
assert max(abs(d[2]) for d in diffs)<.08 and max(abs(d[3]) for d in diffs)<.001
for sample in range(2):
    cases=[(k,s,w) for k,s,w in checks if w['sample']==sample]
    print('Sample',sample,'lines',sum(w['lines'] for k,s,w in cases),'outside',sum(w['outside'] for k,s,w in cases),
          'minGap',min(w['minGap'] for k,s,w in cases if w['minGap'] is not None),
          'negative gaps',sum(w['minGap'] is not None and w['minGap']<0 for k,s,w in cases),
          'risk styles',sorted({k for k,s,w in cases if w['outside']}))
    assert all(rows[k,1]['wraps'][sample*2]['lines']==rows[k,2]['wraps'][sample*2+1]['lines'] for k in samples)
print('Layouts',len(checks),'lines',sum(w['lines'] for _,_,w in checks))
print('Overflow',Counter(k for k,s,w in checks if w['outside']),'lines',sum(w['outside'] for _,_,w in checks))
for name in ['above','below','minGap']:
    values=[(w[name],k,s,w['width']) for k,s,w in checks if w[name]!=None]
    print(name,min(values) if name=='minGap' else max(values))
collisions=[(k,s,w) for k,s,w in checks if w['collisions']]
print('Intersecting layouts',len(collisions),'adjacent pairs',sum(len(w['collisions']) for k,s,w in collisions))
print('Alternate layouts',sum(bool(w['alternateCollisions']) for k,s,w in checks))
assert all(w['sample']==1 for k,s,w in collisions)
assert len(collisions)==32 and {k for k,s,w in collisions}=={'3:903','3:904','3:905','3:906','3:910','3:911','3:912'}
assert all(not w['alternateCollisions'] for k,s,w in checks)
print('Native comparison passed')
