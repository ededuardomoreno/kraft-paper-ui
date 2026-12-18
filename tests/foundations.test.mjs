import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {snapshot,compile,outputs} from '../scripts/foundations.mjs'
const files=outputs()
const source=snapshot()
const {tokens,typography}=JSON.parse(files['foundations.json'])
const css=files['foundations.css']
const map=JSON.parse(files['review-map.json'])
const byId=new Map(tokens.map(t=>[t.id,t]))
test('All checked-in outputs reproduce byte for byte',()=>{
 for(const [name,data] of Object.entries(files))
  assert.equal(readFileSync(new URL('../foundations/'+name,import.meta.url),'utf8'),data)
})
test('All source values and aliases survive CSS and JSON conversion',()=>{
 assert.equal(tokens.length,215)
 assert.equal(tokens.filter(t=>t.reference).length,83)
 assert.equal(tokens.filter(t=>t.unit===null).length,11)
 for(const [id,name,type,value,scopes,collection] of source.variables){
  const t=byId.get(id)
  assert.equal(t.name,name);assert.equal(t.collection,collection);assert.deepEqual(t.scopes,scopes)
  const line=css.split('\n').find(l=>l.startsWith('  --'+t.key+': '))
  if(value?.id){
   assert.equal(t.reference,value.id)
   assert(line.endsWith('var(--'+byId.get(value.id).key+');'))
  }else{
   assert.deepEqual(t.value,value)
   const expected=type==='FLOAT'?value:'color(srgb '+[value.r,value.g,value.b].join(' ')+' / '+value.a+')'
   assert(line.endsWith(expected+';'))
  }
 }
})
test('Typeface IDs, units, weights and exceptions remain intact',()=>{
 assert.equal(typography.length,96)
 for(const {node,key,...metrics} of typography){
  const {directLinks,cachedFamily,...expected}=source.styles.find(t=>t.node===node)
  assert.deepEqual({node,...metrics},expected)
  const rule=css.split('.'+key+' {')[1].split('}')[0]
  const weight=metrics.font.variationSettings?.wght??500
  assert(rule.includes('font-weight: '+weight+';'))
  assert(rule.includes('font-size: '+metrics.size/16+'rem;'))
  assert(rule.includes('line-height: '+metrics.lineHeight.value/metrics.size+';'))
 }
 assert.equal((css.match(/font-weight: 800;/g)||[]).length,2)
 assert.equal((css.match(/text-transform: uppercase;/g)||[]).length,6)
 assert(css.includes('letter-spacing: -0.09375rem;'))
 assert(css.includes('letter-spacing: -0.078125rem;'))
 assert(css.includes('"WONK" 1, "SOFT" 0'))
})
test('Scoped foreground map leaves inactive candidates untouched',()=>{
 const paths=new Set(map.labels.map(x=>x.root+'@'+x.textPath))
 assert.equal(paths.size,186);assert.equal(map.labels.length,186)
 assert.equal(new Set(map.icons.map(x=>x.instance)).size,36)
 assert.equal(map.labels.filter(m=>m.checkMeaning).length,5)
 for(const x of source.review)assert.equal(paths.has(x.root+'@'+x.text),x.status!=='Check inactivity')
 const lum=rgb=>rgb.map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4).reduce((v,c,i)=>v+c*[.2126,.7152,.0722][i],0)
 for(const x of map.labels){
  let t=byId.get(x.foreground)
  while(t.reference)t=byId.get(t.reference)
  assert.equal(t.value.a,1)
  const a=lum([t.value.r,t.value.g,t.value.b])
  const b=lum([...Buffer.from(x.backgroundSample,'hex')].map(v=>v/255))
  assert((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5)
 }
})
test('Preview embeds exact data with no remote font or script dependencies',()=>{
 const doc=files['preview.html']
 assert.deepEqual(JSON.parse(doc.split('id="data">')[1].split('</script>')[0]),JSON.parse(files['foundations.json']))
 assert(doc.includes(css));assert(!/@import|@font-face|<script src/.test(doc))
})
for(const [name,mutate,expected] of [
 ['missing alias',s=>s.variables.find(r=>r[3]?.id)[3].id='unknown',/alias target/],
 ['alias cycle',s=>{const a=s.variables.find(r=>r[3]?.id);a[3].id=a[0]},/cycle/],
 ['alias to number',s=>s.variables.find(r=>r[3]?.id)[3].id=s.variables.find(r=>r[2]==='FLOAT')[0],/alias target/],
 ['CSS collision',s=>s.variables[1][1]=s.variables[0][1].replace('/','-'),/duplicate name/],
 ['invalid alpha',s=>s.variables[0][3].a=2,/Invalid color/],
 ['unmapped units',s=>s.styles[0].tracking.unit='unknown',/metrics/],
 ['unexpected mode',s=>s.collections[0][2].push({}),/one mode/],
 ['missing review target',s=>s.review.find(r=>r.trial).trialID='missing',/review/]
])test('Reject '+name,()=>{const s=structuredClone(source);mutate(s);assert.throws(()=>compile(s),expected)})
test('CSS text metrics agree with a logical-unit model at three text scales',()=>{
 for(const t of typography){
  const block=css.split('.'+t.key+' {')[1].split('}')[0]
  const prop=name=>block.split('  '+name+': ')[1].split(';')[0]
  const spacing=prop('letter-spacing')
  assert.match(prop('font-size'),/rem$/)
  assert.match(spacing,t.tracking.unit==='PIXELS'?/rem$/:/[^r]em$/)
  for(const scale of [1,1.25,2]){
   const root=16*scale
   const size=parseFloat(prop('font-size'))*root
   const leading=Number(prop('line-height'))*size
   const tracking=parseFloat(spacing)*(spacing.endsWith('rem')?root:size)
   const logical=t.tracking.value*(t.tracking.unit==='PIXELS'?1:t.size/100)
   assert.equal(size,t.size*scale,t.node)
   assert(Math.abs(leading-t.lineHeight.value*scale)<1e-8,t.node)
   assert(Math.abs(tracking-logical*scale)<1e-8,t.node)
  }
 }
})
test('Bound uniform pill corners fit the box while the source token remains 100',()=>{
 const bindings=JSON.parse(readFileSync(new URL('../docs/evidence/radius-bindings.json',import.meta.url)))
 for(const [id,w,h,expected] of [['2034:199508',354,88,44],['2034:199510',163,72,36]]){
  const corners=bindings.filter(row=>row[0]===id)
  assert.equal(new Set(corners.map(row=>row[2])).size,4)
  for(const [,ref,,value,stored] of corners){
   const token=byId.get(ref)
   assert.equal(token.unit,null)
   assert.equal(token.value,100)
   assert.equal(value,token.value)
   assert.equal(stored,value)
   assert.equal(Math.min(token.value,w/2,h/2),expected)
  }
 }
})
