// Build a private, offline CSS interoperability test. Only selected declaration data
// is imported from consumer snapshots. No app code or framework is executed.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=p=>readFileSync(p,'utf8')
const hosts=JSON.parse(read('docs/evidence/web-hosts.json'))
const css=read('foundations/foundations.css')
const {tokens}=JSON.parse(read('foundations/foundations.json'))
assert.deepEqual(hosts.adminweb.root,hosts['request-web'].root)
assert.deepEqual(hosts.adminweb.dark,hosts['request-web'].dark)
for(const h of Object.values(hosts)){
 assert.deepEqual(h.kpNames,[])
 assert.equal(h.radius,'calc(var(--radius) - 2px)')
 for(const [scope,count] of [['root',20],['dark',19]]){
  assert.equal(Object.keys(h[scope]).length,count)
  for(const [name,value] of Object.entries(h[scope])){
   assert.match(name,/^--[a-z-]+$/)
   assert.match(value,/^[0-9. %]+(rem)?$/)
   assert(!css.includes(name+':'))
  }
 }
}
function run(hosts,tokens,css){
 const out=document.querySelector('tbody')
 const status=document.querySelector('output')
 const styles=document.createElement('style')
 const host=document.createElement('style')
 const probe=document.createElement('div')
 probe.hidden=true
 document.body.append(probe)
 const root=document.documentElement
 const results=[]
 const vars=obj=>Object.entries(obj).map(([k,v])=>k+':'+v+';').join('')
 const get=(el,name)=>getComputedStyle(el).getPropertyValue(name).trim()
 const color=(value,el=probe)=>{el.style.backgroundColor=value;return get(el,'background-color')}
 const ids=new Map(tokens.map(t=>[t.id,t]))
 function literal(t){
  while(t.reference)t=ids.get(t.reference)
  const {r,g,b,a}=t.value
  return 'color(srgb '+[r,g,b].join(' ')+' / '+a+')'
 }
 const expected=tokens.map(t=>t.type==='color'?color(literal(t)):String(t.value))
 function check(condition,label){if(!condition)throw new Error(label)}
 const hostValues=h=>Object.keys(h.root).map(k=>get(root,k))
 const nativeColors=['primary','primary-foreground','background','foreground','ring']
 const ink=k=>color('hsl(var(--'+k+'))')
 const fmt=c=>c.match(/[\d.]+/g).slice(0,3).map(n=>Math.round(Number(n)).toString(16).padStart(2,'0')).join('')
 for(const [name,h] of Object.entries(hosts)){
  for(const dark of [false,true])for(const size of [16,20,32])for(const first of [true,false]){
   const tr=out.insertRow()
   const title=[name,dark?'Dark':'Light',size+' px',first?'Kraft first':'Host first']
   title.forEach(s=>tr.insertCell().textContent=s)
   try{
    host.textContent=':root{'+vars(h.root)+'}.dark{'+vars(h.dark)+'}'
    root.classList.toggle('dark',dark)
    root.style.fontSize=size+'px'
    document.head.append(host)
    const before=hostValues(h),colors=nativeColors.map(ink)
    const active=dark?{...h.root,...h.dark}:h.root
    check(before.every((v,i)=>v===active[Object.keys(h.root)[i]]),'host fixture')
    styles.textContent=css
    if(first)host.before(styles);else host.after(styles)
    check(hostValues(h).every((v,i)=>v===before[i]),'host variables changed')
    check(nativeColors.every((k,i)=>ink(k)===colors[i]),'host colors changed')
    probe.style.borderRadius=h.radius
    check(parseFloat(get(probe,'border-top-left-radius'))===size*.5-2,'host radius')
    for(const [i,t] of tokens.entries()){
     const k='--'+t.key
     const actual=t.type==='color'?color('var('+k+')'):get(probe,k)
     check(actual===expected[i],t.key)
    }
    const scope=document.createElement('div')
    scope.dataset.kpFoundations=''
    scope.style.setProperty('--kp-color-primary-500','rgb(12, 34, 56)')
    probe.append(scope)
    check(color('var(--kp-surface-primary)',scope)==='rgb(12, 34, 56)','scoped alias')
    check(color('var(--kp-surface-primary)')===expected[tokens.findIndex(t=>t.name==='surface/primary')],'override leaked')
    scope.style.setProperty('--primary','var(--kp-surface-primary)')
    check(color('hsl(var(--primary))',scope)==='rgba(0, 0, 0, 0)','invalid HSL control')
    check(color('var(--kp-surface-primary)',scope)==='rgb(12, 34, 56)','direct color')
    scope.remove()
    probe.className='kp-type-primary-body-2-bold'
    check(get(probe,'font-size')===size+'px'&&get(probe,'line-height')===size*1.5+'px','type scaling')
    probe.className=''
    tr.insertCell().textContent='Pass'
    results.push(true)
    if(size===16&&first&&name==='adminweb'){
     const kraft=document.querySelector('#kraft')
     kraft.style.backgroundColor=color('var(--kp-surface-primary)')
     kraft.style.color=color('var(--kp-text-black)')
     const tile=document.querySelector(dark?'#dark':'#light')
     tile.style.backgroundColor=colors[0]
     tile.style.color=colors[1]
     tile.textContent=tile.id+' host · #'+fmt(colors[0])
    }
   }catch(e){tr.insertCell().textContent=e.message;results.push(false)}
   finally{host.remove();styles.remove();root.classList.remove('dark');root.style.fontSize='';probe.replaceChildren();probe.className=''}
  }
 }
 probe.remove()
 status.textContent=results.filter(Boolean).length+' of '+results.length+' scenarios passed'
}
const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Kraft Paper · Web compatibility</title>
<style>
body{font:16px/1.5 system-ui;color:#100c20;background:#fdfdfc;margin:auto;max-width:880px;padding:clamp(14px,4vw,48px)}
h1{font:500 clamp(32px,5vw,60px)/1 Fraunces,Georgia,serif;letter-spacing:-.04em;margin:12px 0}
output{font-weight:700}section{display:flex;flex-wrap:wrap;gap:10px;margin:20px 0}
section span{padding:18px;flex:1 1 160px;border-radius:12px;font-weight:600;border:1px solid #0002}
main{overflow:auto}table{width:100%;text-align:left;border-collapse:collapse}td,th{padding:7px;border-bottom:1px solid #ccc;white-space:nowrap}th{background:#f3f1eb}
</style><small>KRAFT PAPER / M1 · INTERNAL</small><h1>Web compatibility</h1>
<output>Running browser checks…</output>
<p>Admin and Request share primary colors. Kraft Paper stays in its original light palette in both host themes.</p>
<section><span id="light">Light host</span><span id="dark">Dark host</span><span id="kraft">Kraft Paper · light</span></section>
<p>Each row checks the selected host variables, 215 Kraft Paper values, scoped overrides, color syntax and Body 2 Bold sizing. These isolated checks do not run either application.</p>
<details><summary>Inspect all 24 results</summary><main><table><thead><tr><th>Host</th><th>Theme</th><th>Root</th><th>CSS order</th><th>Result</th></tr></thead><tbody></tbody></table></main></details>
<script>(${run.toString()})(${JSON.stringify(hosts)},${JSON.stringify(tokens)},${JSON.stringify(css)})</script></html>`
writeFileSync('docs/evidence/web-review.html',html)
