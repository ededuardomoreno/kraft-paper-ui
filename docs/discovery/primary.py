"""Compare primary specimen metadata and local font digests. Never copy fonts."""
from snapshot import nodes, idof, b
from pathlib import Path
from collections import Counter, defaultdict
import json, hashlib

data = json.loads(Path('foundations/foundations.json').read_text())
assert hashlib.sha256(b).hexdigest() == data['source']['canvasSHA256']
primary = {s['node']:s for s in data['typography'] if s['font']['family'] in ('Manrope','Roboto Flex')}
evidence = {}
digests = defaultdict(Counter)
for key, node in nodes.items():
    fonts = node.get('derivedTextData',{}).get('fontMetaData',[])
    for face in fonts:
        family = face['key']['family']
        if family in ('Manrope','Roboto Flex'):
            digests[face['fontDigest'].hex()][family+' '+face['key']['style']] += 1
    if node.get('textData',{}).get('characters') != 'Abc' or len(fonts)!=1:
        continue
    face = fonts[0]
    if face['key']['family'] not in ('Manrope','Roboto Flex'):
        continue
    guid = node.get('styleIdForText',{}).get('guid')
    link = idof(guid) if guid else None
    def matches(s):
        f = s['font']
        return (face['key']['family']==f['family'] and face['fontWeight']==f['variationSettings']['wght']
            and node['fontSize']==s['size'] and node.get('textCase','ORIGINAL')==s['case']
            and node['lineHeight']==dict(units=s['lineHeight']['unit'],value=s['lineHeight']['value'])
            and node['letterSpacing']==dict(units=s['tracking']['unit'],value=s['tracking']['value']))
    candidates = [k for k,s in primary.items() if matches(s)]
    if link is None or link not in candidates:
        print('Review',key,link,candidates)
    if not link:
        assert key=='73:1092' and set(candidates)=={'3:884','3:887'}
        # Both candidates have identical metrics. Keep the record unassigned.
        evidence[key]=dict(node=key,linked=False,candidates=candidates,digest=face['fontDigest'].hex(),
                           width=node['derivedTextData']['baselines'][0]['width'])
        continue
    style = link
    assert style in primary and style not in evidence
    expected, = nodes[style]['derivedTextData']['fontMetaData']
    assert expected['fontDigest']==face['fontDigest']
    line, = node['derivedTextData']['baselines']
    evidence[style] = dict(node=key,linked=bool(link),metrics=matches(primary[style]), rawTracking=node['letterSpacing'], rawLeading=node['lineHeight'],
                           digest=face['fontDigest'].hex(),width=line['width'],lineHeight=line['lineHeight'])
assert len(primary)==48 and primary.keys()-evidence.keys()=={'3:887'} and len(evidence)==48
print('References',Counter((v['linked'],v.get('metrics')) for v in evidence.values()))
print('Leading',[(k,v['lineHeight']) for k,v in evidence.items() if k in primary and abs(primary[k]['lineHeight']['value']-v['lineHeight'])>.01])
print('Specimens',Counter(v['digest'] for v in evidence.values()))
print('All records',dict(digests))
count = errors = 0
found = set()
for base in (Path.home()/'Library/Fonts',Path('/Library/Fonts'),Path('/System/Library/Fonts')):
    for file in base.rglob('*'):
        if file.suffix.lower() not in ('.ttf','.otf','.ttc','.woff','.woff2','.otc') or not file.is_file():
            continue
        try:
            with file.open('rb') as stream:
                digest = hashlib.file_digest(stream,'sha1').hexdigest()
        except OSError:
            errors += 1
            continue
        count += 1
        if digest in digests:
            found.add(digest)
print('Scanned',count,'unreadable',errors,'matched',sorted(found))
Path('docs/evidence/primary.json').write_text(json.dumps(dict(specimens=evidence,records=digests,
    scanned=count,errors=errors,matches=sorted(found)),indent=2,sort_keys=True)+'\n')
