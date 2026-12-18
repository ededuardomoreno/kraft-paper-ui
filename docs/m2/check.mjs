// Validate documentation coverage against the reviewed local export. No UI runtime.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8')
const pages=JSON.parse(read('../evidence/pages.json'))
const sets=pages.flatMap(page=>page[1])
const spec=read('primitives.md')
const plan=read('acceptance.md')
const selected=[
 ['187:2588','button','size=md, type=primary, ',4],
 ['206:1852','icon_button','size=md, type=primary, ',4],
 ['153:632','input_field','',6],
 ['343:4966','checkbox','size=md, shape=square, ',8]
]
const seen=new Set()
for(const [id,name,prefix,count] of selected){
 const set=sets.find(s=>s[0]===id)
 assert.equal(set[1],name)
 assert(spec.includes('node-id='+id.replace(':','-')))
 const rows=set[4].filter(([,name])=>name.startsWith(prefix+'state='))
 assert.equal(rows.length,count)
 for(const [node,variant,width,height] of rows){
  const state=variant.slice(prefix.length+6)
  const entry='|'+[name,state,node,width+' × '+height].join('|')+'|'
  assert.equal(spec.split(entry).length,2,entry)
  assert(!seen.has(node))
  seen.add(node)
 }
}
assert.equal(seen.size,22)
const cases=plan.split('\n').filter(line=>/^\|[A-Z]\d\d\|/.test(line))
const ids=cases.map(row=>row.split('|')[1])
assert.equal(new Set(ids).size,cases.length)
for(const line of cases){
 const [,id,trigger,result,status]=line.split('|')
 assert(trigger.trim()&&result.trim(),id)
 assert(['Pending','Pass','Fail','Blocked'].includes(status),id)
 assert(spec.includes('['+id+']'),id+' missing contract link')
}
for(const id of spec.matchAll(/\[([A-Z]\d\d)\]/g))assert(ids.includes(id[1]),id[1])
assert(cases.length>=20)
console.log('Verified 4 sets, 22 variant records and',cases.length,'acceptance case references.')
console.log('Documentation only. Pending UI checks:',cases.filter(r=>r.endsWith('|Pending|')).length)
