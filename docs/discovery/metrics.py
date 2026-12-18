"""Build a private, offline browser measurement page from the reviewed export."""
from snapshot import nodes, read, b
from outlines import outline
from pathlib import Path
from collections import Counter
import hashlib, json, html

data = json.loads(Path('foundations/foundations.json').read_text())
assert hashlib.sha256(b).hexdigest() == data['source']['canvasSHA256']
styles = [t for t in data['typography'] if t['font']['family']=='Fraunces']
samples, matched, files = [], set(), {}
for key, node in nodes.items():
    derived = node.get('derivedTextData', {})
    fonts = derived.get('fontMetaData', [])
    if not any(m['key']['family']=='Fraunces' for m in fonts):
        continue
    face, = fonts
    line, = derived['baselines']
    style = face['key']['style']
    digest = face['fontDigest'].hex()
    assert files.setdefault(style, digest) == digest
    spacing = node['letterSpacing']
    assert spacing['units']=='PERCENT'
    size, weight = node['fontSize'], face['fontWeight']
    case = node.get('textCase','ORIGINAL')
    text = node['textData']['characters']
    if text == 'Abc':
        t, = [t for t in styles if t['size']==size and t['font']['style']==style
              and t['tracking']==dict(value=spacing['value'],unit='PERCENT') and t['case']==case]
        assert t['node'] not in matched
        matched.add(t['node'])
        attr = f'class="{t["key"]}"'
        group = 'specimens'
    else:
        attr = f'style="font:{weight} {size}px Fraunces,serif;letter-spacing:{spacing["value"]/100}em"'
        group = 'other'
    samples.append(f'<span {attr} data-group="{group}" data-node="{key}" data-width="{line["width"]}">{html.escape(text)}</span>')
assert len(matched)==len(styles)==48
for style, digest in files.items():
    path = Path.home()/'Library/Fonts'/f'Fraunces-{style}.ttf'
    print(style, digest, 'match' if path.exists() and hashlib.sha1(path.read_bytes()).hexdigest()==digest else 'missing or different')
positive = {k for k,_,_,v,_ in read('radius-bindings') if v>0}
print('Smoothing', Counter(round(nodes[k].get('cornerSmoothing',0),3) for k in positive))
for k in sorted(positive):
    node=nodes[k]
    size=node.get('size')
    corners=[v for key,_,_,v,_ in read('radius-bindings') if key==k]
    if size and len(corners)==4 and len(set(corners))==1 and min(size.values())<2*corners[0]:
        r=min(size.values())/2
        path=outline(node['fillGeometry'][0]['commandsBlob'])
        assert path.startswith(f'M0 {r:g}C')
        print(k,size,corners[0],r)
page = '''<!doctype html><meta charset="utf-8"><title>Kraft Paper width comparison</title>
<style>''' + Path('foundations/foundations.css').read_text() + '''
span{display:block;width:max-content;white-space:pre;font-synthesis:none}
</style><h1>Fraunces width comparison</h1><pre>Measuring</pre><main>''' + ''.join(samples) + '''</main>
<script>
document.fonts.ready.then(()=>{
 const result=[]
 for(const rendering of ['auto','geometricPrecision']){
 document.querySelector('main').style.textRendering=rendering
 result.push(rendering)
 for(const group of ['specimens','other']){
  const rows=Array.from(document.querySelectorAll('[data-group="'+group+'"]'),el=>{
   const actual=el.getBoundingClientRect().width
   const diff=actual-Number(el.dataset.width)
   const spacing=parseFloat(getComputedStyle(el).letterSpacing)||0
   return {node:el.dataset.node,delta:Math.abs(diff),adjusted:Math.abs(diff-spacing)}
  }).sort((a,b)=>b.delta-a.delta)
  result.push(group+' '+rows.length+' · within 0.1px '+rows.filter(r=>r.delta<=.1).length+
   ' · within 0.5px '+rows.filter(r=>r.delta<=.5).length+' · max '+rows[0].delta.toFixed(4)+'px at '+rows[0].node+
   ' · excluding final tracking max '+Math.max(...rows.map(r=>r.adjusted)).toFixed(4))
 }
 document.querySelector('main').style.textRendering='auto'
 }
 document.querySelector('pre').textContent=result.join('\\n')
})
</script>'''
Path('docs/evidence/metrics.html').write_text(page)
