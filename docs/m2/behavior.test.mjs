// Executable specification only. No DOM, component code or network operations.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const plan=readFileSync(new URL('acceptance.md',import.meta.url),'utf8')
const example=(ids,title,run)=>{
 for(const id of ids.split(' ')) assert(plan.includes('|'+id+'|'),id)
 test(ids+' · '+title,run)
}

// Each instance represents one logical action, including all routes to submit it.
function action(){
 let available=true, pending=null, count=0
 const events=[]
 return {
  snapshot:()=>({available,pending,count,events:[...events]}),
  setAvailable(value){available=value},
  activate(route){
   if(!available || pending!==null)return
   pending=++count
   events.push([pending,'started',route])
   return pending
  },
  settle(id,result){
   if(pending===null || pending!==id)return
   pending=null
   events.push([id,result])
  }
 }
}
const routes=['pointer','Enter','Space','assistive action','implicit submit']
example('B02 B04','all 25 pairs of submission routes share a single pending operation',()=>{
 for(const first of routes)for(const next of routes){
  const a=action()
  assert.equal(a.activate(first),1)
  assert.equal(a.activate(next),undefined)
  assert.deepEqual(a.snapshot(),{available:true,pending:1,count:1,events:[[1,'started',first]]})
 }
})
example('B03 B04','availability changes cannot bypass pending work',()=>{
 const a=action()
 a.setAvailable(false)
 for(const route of routes)a.activate(route)
 assert.equal(a.snapshot().count,0)
 a.setAvailable(true)
 const id=a.activate('Enter')
 a.setAvailable(false)
 a.setAvailable(true)
 a.activate('Space')
 a.setAvailable(false)
 a.settle(id,'success')
 a.activate('pointer')
 assert.deepEqual(a.snapshot(),{available:false,pending:null,count:1,events:[[1,'started','Enter'],[1,'success']]})
})
example('B05','retry requires a new activation and obsolete results are silent',()=>{
 for(const end of ['failure','superseded']){
  const a=action()
  const old=a.activate('pointer')
  a.settle(old,end)
  assert.equal(a.snapshot().pending,null)
  assert.equal(a.snapshot().count,1)
  const retry=a.activate('Enter')
  const pending=a.snapshot()
  a.settle(old,'success')
  assert.deepEqual(a.snapshot(),pending)
  a.settle(retry,'success')
  a.settle(retry,'failure')
  assert.deepEqual(a.snapshot().events,[[1,'started','pointer'],[1,end],[2,'started','Enter'],[2,'success']])
 }
})
example('B04 B05','unrelated actions do not block each other',()=>{
 const save=action(),remove=action()
 save.activate('Enter')
 const other=remove.activate('pointer')
 remove.settle(other,'success')
 assert.equal(save.snapshot().pending,1)
 assert.equal(remove.snapshot().pending,null)
})

// Tokens below are opaque request identities, even when a user repeats the same value.
function field(initial=''){
 let value=initial, composing=false, current=null, error=null
 function edit(next){value=next;current=null;error=null}
 return {
  edit,
  begin(){composing=true;current=null},
  end(next){composing=false;edit(next)},
  reset(){composing=false;edit(initial)},
  validate(){
   if(composing)return
   current={value}
   return current
  },
  finish(request,message){
   if(current===null || request!==current)return false
   current=null
   error=message
   return true
  },
  state:()=>({value,composing,error})
 }
}
example('F02 F04','composition invalidates an old request and pauses validation',()=>{
 const f=field('a')
 const old=f.validate()
 f.begin()
 f.edit('あ')
 assert.equal(f.validate(),undefined)
 f.finish(old,'Invalid')
 assert.deepEqual(f.state(),{value:'あ',composing:true,error:null})
 f.end('あい')
 assert.equal(f.validate().value,'あい')
})
example('F03 F04','a correction clears the error and a late rejection cannot restore it',()=>{
 const f=field()
 f.finish(f.validate(),'Enter a reference')
 assert.equal(f.state().error,'Enter a reference')
 const old=f.validate()
 f.edit('A')
 assert.equal(f.state().error,null)
 const current=f.validate()
 f.finish(current,null)
 f.finish(old,'Enter a reference')
 assert.deepEqual(f.state(),{value:'A',composing:false,error:null})
})
example('F04','returning to the same text does not revive the first validation',()=>{
 const f=field('A')
 const old=f.validate()
 f.edit('B')
 f.edit('A')
 const latest=f.validate()
 f.finish(old,'Obsolete')
 assert.equal(f.state().error,null)
 f.finish(latest,'Already in use')
 f.finish(latest,null)
 assert.equal(f.state().error,'Already in use')
})
example('F02 F04','a reset discards in-flight results even when the original text matches',()=>{
 const f=field('A')
 const request=f.validate()
 f.reset()
 f.finish(request,'Obsolete')
 assert.deepEqual(f.state(),{value:'A',composing:false,error:null})
})

function aggregate(items){
 const enabled=items.filter(item=>!item.disabled)
 if(!enabled.length)return 'unavailable'
 if(enabled.every(item=>item.checked))return 'checked'
 return enabled.some(item=>item.checked)?'mixed':'unchecked'
}
function activateParent(items){
 const next=aggregate(items)!=='checked'
 return items.map(item=>item.disabled?item:{...item,checked:next})
}
const submitted=items=>items.filter(x=>x.name&&!x.disabled&&x.checked).map(x=>x.name)
example('C02 C03','all 64 combinations of three checked and disabled choices',()=>{
 const counts={unavailable:0,checked:0,mixed:0,unchecked:0}
 for(let bits=0;bits<64;bits++){
  const items=[0,1,2].map(i=>({name:String(i),checked:Boolean(bits&(1<<i)),disabled:Boolean(bits&(8<<i))}))
  const initial=structuredClone(items)
  const before=aggregate(items)
  const eligibleMask=7&~(bits>>3)
  const selected=eligibleMask&bits
  const expected=eligibleMask===0?'unavailable':selected===0?'unchecked':selected===eligibleMask?'checked':'mixed'
  assert.equal(before,expected)
  counts[before]++
  const first=activateParent(items)
  const second=activateParent(first)
  const enabled=initial.filter(x=>!x.disabled).map(x=>x.name)
  assert.deepEqual(submitted(first),before==='checked'?[]:enabled)
  assert.deepEqual(submitted(second),before==='checked'?enabled:[])
  for(const [i,item] of initial.entries())if(item.disabled){
   assert.deepEqual(first[i],item)
   assert.deepEqual(second[i],item)
  }
  assert.deepEqual(items,initial)
 }
 assert.deepEqual(counts,{unavailable:8,checked:19,mixed:18,unchecked:19})
})
example('C02 C03','reset restores a mixed selection and omits unnamed and disabled values',()=>{
 const initial=[{name:'a',checked:true},{name:'b',checked:false},{name:'c',disabled:true,checked:true},{checked:true}]
 let items=activateParent(initial)
 assert.equal(aggregate(items),'checked')
 assert.deepEqual(submitted(items),['a','b'])
 items=structuredClone(initial)
 assert.equal(aggregate(items),'mixed')
 assert.deepEqual(submitted(items),['a'])
})
example('C04','independent consent requires an explicit checked value',()=>{
 const accepted=value=>value===true
 for(const value of [false,null,undefined,'mixed'])assert.equal(accepted(value),false)
 assert.equal(accepted(true),true)
})

example('B02 B04 F03 F04','only the latest valid submission can start the form action',()=>{
 const save=action(),reference=field('old')
 function submit(route){
  const request=reference.validate()
  return message=>{
   if(!request || !reference.finish(request,message) || message)return
   save.activate(route)
  }
 }
 const stale=submit('implicit submit')
 reference.edit('new')
 const invalid=submit('Enter')
 invalid('Reference already in use')
 stale(null)
 assert.equal(save.snapshot().count,0)
 assert.equal(reference.state().error,'Reference already in use')
 reference.edit('corrected')
 const valid=submit('pointer')
 valid(null)
 valid(null)
 submit('implicit submit')(null)
 assert.deepEqual(save.snapshot().events,[[1,'started','pointer']])
})
example('C02','no eligible children is distinct from an unchecked group',()=>{
 assert.equal(aggregate([]),'unavailable')
 const items=[{name:'a',disabled:true,checked:true},{name:'b',disabled:true,checked:false}]
 assert.equal(aggregate(items),'unavailable')
 assert.deepEqual(activateParent(items),items)
 items[1].disabled=false
 assert.equal(aggregate(items),'unchecked')
 items[0].disabled=false
 assert.equal(aggregate(items),'mixed')
})
