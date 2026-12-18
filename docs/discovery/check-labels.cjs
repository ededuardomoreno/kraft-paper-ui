// Optional local QA for the isolated label swatches. Requires sharp.
const fs=require('node:fs'),assert=require('node:assert/strict'),sharp=require('sharp')
const html=fs.readFileSync('docs/evidence/labels.html','utf8')
const rows=[...html.matchAll(/<article data-category="([^"]+)">(.*?)<\/article>/gs)]
assert.equal(rows.length,165)
async function run(){
 const sheet=[],seen=new Set()
 for(const [,category,body] of rows){
  const samples=body.match(/<svg .*?<\/svg>/gs)
  assert.equal(samples.length,2)
  assert.equal(...samples.map(s=>s.replace(/<g fill="#\w+"/,'<g')))
  for(const [k,svg] of samples.entries()){
   const colors=[...svg.matchAll(/fill="#(\w+)"/g)].map(m=>parseInt(m[1],16))
   const img=sharp(Buffer.from(svg))
   const {data,info:{width:w,height:h}}=await img.clone().removeAlpha().raw().toBuffer({resolveWithObject:true})
   let ink=0
   for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const c=data.readUIntBE((y*w+x)*3,3)
    if(!x||!y||x===w-1||y===h-1)assert.equal(c,colors[0])
    if(c===colors[1])ink++
   }
   assert(ink>0,category)
   if(!seen.has(category))sheet.push({input:await img.resize(224,60,{fit:'contain',background:'#ffffff'}).png().toBuffer(),left:k*228,top:seen.size*64})
  }
  seen.add(category)
 }
 assert.equal(seen.size,11)
 await sharp({create:{width:452,height:704,channels:3,background:'white'}}).composite(sheet).png().toFile('docs/evidence/label-samples.png')
 console.log('330 swatches checked')
}
run().catch(e=>{console.error(e);process.exitCode=1})
