const sharp=require('sharp'),assert=require('node:assert/strict'),fs=require('node:fs')
async function run(){
 const counts={}, tiles=[]
 for (const [i,mode] of ['base','full'].entries()){
  let ref
  for (const [j,r] of [0,4,6].entries()){
   const img=sharp('docs/evidence/avatar-'+mode+'-'+r+'.svg')
   const buf=await img.clone().ensureAlpha().raw().toBuffer()
   assert.equal(buf.length,600*640*4)
   if(!r)ref=buf
   let delta=0
   for(let p=0;p<buf.length;p+=4)if(buf.readUInt32LE(p)!==ref.readUInt32LE(p))delta++
   counts[mode+r]=delta
   tiles.push({input:await img.resize(150,160).png().toBuffer(),left:170*j+10,top:180*i+10})
  }
 }
 console.log(counts)
 assert.equal(counts.full4,0)
 assert(counts.full6>0 && counts.base6>counts.full6)
 await sharp({create:{width:510,height:360,channels:3,background:'#f7f6f2'}}).composite(tiles).png().toFile('docs/evidence/avatar-check.png')
 fs.writeFileSync('docs/evidence/avatar-deltas.json',JSON.stringify(counts))
}
run().catch(e=>{console.error(e);process.exitCode=1})
