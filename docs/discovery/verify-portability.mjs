// Independent consumer simulation. No browser, app runtime or packages required.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const load = name => JSON.parse(readFileSync(new URL('../evidence/'+name+'.json',import.meta.url)))
const source = load('variables')
const records = new Map()
function read(group,path=[]) {
  for (const [key,item] of Object.entries(group)) {
    if (key.startsWith('$')) continue
    const parts = [...path,key]
    if ('$value' in item) records.set(parts.join('.'),item)
    else read(item,parts)
  }
}
read(load('portable.tokens'))
assert.equal(records.size,215)
const name = key => '--kp-'+key.toLowerCase().replace(/[._]/g,'-')
const css = new Map(), native = new Map()
function resolve(key,trail=[]) {
  assert(!trail.includes(key))
  const item = records.get(key)
  assert(item)
  const value = item.$value
  if (typeof value==='string') {
    assert(/^\{[^{}]+\}$/.test(value))
    return resolve(value.slice(1,-1),[...trail,key])
  }
  assert.equal(item.$type,'color')
  assert.equal(value.colorSpace,'srgb')
  return [...value.components,value.alpha]
}
for (const [key,item] of records) {
  if (item.$type==='number') {
    assert(key.startsWith('radius.'))
    assert.equal(typeof item.$value,'number')
    continue
  }
  const v = item.$value
  const channels = resolve(key)
  css.set(name(key), typeof v==='string' ? 'var('+name(v.slice(1,-1))+')' :
    'color(srgb '+channels.slice(0,3).join(' ')+' / '+channels[3]+')')
  native.set(key,channels)
}
assert.equal(css.size,204)
assert.equal(native.size,204)
const byId = new Map(source.map(row=>[row[0],row]))
let aliases=0, numeric=0
for(const [id,path,type,val] of source){
  const key=path.replaceAll('/','.')
  const item=records.get(key)
  assert.equal(item.$extensions['com.kraftpaper.audit'].id,id)
  if(type==='FLOAT') {
    assert.equal(item.$value,val)
    assert(!css.has(name(key)) && !native.has(key))
    numeric++
    continue
  }
  let expr=css.get(name(key)), expected=val
  if(val.type==='VARIABLE_ALIAS'){
    const ref=byId.get(val.id)
    const refName=name(ref[1].replaceAll('/','.'))
    assert.equal(expr,'var('+refName+')')
    expr=css.get(refName)
    expected=ref[3]
    aliases++
  }
  const rgba=['r','g','b','a'].map(k=>expected[k])
  assert.deepEqual(native.get(key),rgba)
  assert.equal(expr,'color(srgb '+rgba.slice(0,3).join(' ')+' / '+rgba[3]+')')
}
assert.equal(aliases,83)
assert.equal(numeric,11)
assert.deepEqual(native.get('color.transparent'),[1,1,1,0])
console.log('204 CSS expressions and native channel arrays verified, 83 aliases preserved in CSS, 11 radii withheld')
