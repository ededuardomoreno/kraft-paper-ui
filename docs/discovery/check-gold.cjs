const fs=require('fs'),sharp=require('sharp'),assert=require('assert');
const html=fs.readFileSync('docs/evidence/gold.html','utf8');
const rows=[...html.matchAll(/<article .*?<section style="--gold:#(\w+)">(.*?)<\/section>/g)];
assert.equal(rows.length,21);
(async()=>{
const layers=[];
for(const [i,[,bg,body]] of rows.entries()){
const art=[...body.matchAll(/<svg .*?>(.*?)<\/svg>/g)];
for(const [k,[,svg]] of art.entries()){
const data=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="624" height="168" viewBox="0 0 156 42"><style>.word{fill:${k?'black':'#fdfdfc'}}.mark{fill:${k===2?'black':'#fdfdfc'}}</style><rect width="156" height="42" fill="#${bg}"/>${svg}</svg>`);
const buf=await sharp(data).removeAlpha().raw().toBuffer();
let black=0,white=0;
for(let p=0;p<buf.length;p+=3){if(buf[p]===0)black++;if(buf[p]===253&&buf[p+1]===253&&buf[p+2]===252)white++}
assert.equal(black>0,k>0);assert.equal(white>0,k===0||k===1&&svg.includes('class="mark"'));
for(let y=0;y<168;y++)for(const x of [0,623])assert.equal(buf[(y*624+x)*3],parseInt(bg.slice(0,2),16));
layers.push({input:await sharp(data).resize(234,63).png().toBuffer(),top:66*i,left:238*k})
}}
await sharp({create:{width:710,height:1386,channels:3,background:'white'}}).composite(layers).png().toFile(require('path').join(fs.mkdtempSync(require('path').join(require('os').tmpdir(),'kraft-')), 'grid.png'));console.log(layers.length)
})()
