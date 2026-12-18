// Read-only comparison of pinned consumer values and the local foundations.
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const read=path=>JSON.parse(readFileSync(path,'utf8'))
const {colors,labels,commit}=read('docs/evidence/mobile-source.json')
const {tokens,typography}=read('foundations/foundations.json')
const layouts=read('docs/evidence/mobile-fit.json')
assert.equal(commit,'cc629eb8760409acf261d74ff8329962733e47ff')
const body=typography.find(s=>s.node==='3:888')
assert.deepEqual([body.size,body.lineHeight.value,body.font.variationSettings.wght],[16,24,800])
const ids=new Map(tokens.map(t=>[t.id,t]))
function rgba(t){
 while(t.reference)t=ids.get(t.reference)
 return ['r','g','b','a'].map(k=>Math.round(t.value[k]*255))
}
function parse(s){
 if(s==='transparent')return [0,0,0,0]
 if(s.startsWith('#')){
  const raw=s.length===4?s.slice(1).split('').map(x=>x+x).join(''):s.slice(1)
  return [...Buffer.from(raw.length===6?raw+'ff':raw,'hex')]
 }
 assert.match(s,/^rgba\([\d,. ]+\)$/)
 const [r,g,b,a]=s.slice(5,-1).split(',').map(Number)
 return [r,g,b,Math.round(a*255)]
}
const index=tokens.filter(t=>t.type==='color').map(t=>({name:t.name,rgba:rgba(t)}))
const mappings=Object.entries(colors).map(([key,value])=>{
 const channels=parse(value)
 assert.equal(channels.length,4)
 return {key,value,matches:index.filter(t=>t.rgba.every((c,i)=>channels[i]===c)).map(t=>t.name)}
})
function lum([r,g,b,a]){
 assert.equal(a,255)
 const channels=[r,g,b].map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 return channels.reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0)
}
function ratio(a,b){
 const [l,h]=[lum(a),lum(b)].sort((x,y)=>x-y)
 return (h+.05)/(l+.05)
}
const pairs=[['green','white','green1'],['white','black1','white'],['redBGRedText','red1','red5']].map(([type,fg,bg])=>{
 const surface=parse(colors[bg])
 const choices=index.filter(t=>['text/black','text/danger_em','text/danger','text/success_em','text/high_em','color/danger/700'].includes(t.name)&&t.rgba[3]===255)
 return {type,fg,bg,ratio:ratio(parse(colors[fg]),surface),candidates:choices.map(t=>[t.name,ratio(t.rgba,surface)])}
})
assert.equal(layouts.length,36)
for(const key of Object.keys(labels)){
 for(const scale of [1,1.25,2]){
  const rows=layouts.filter(x=>x.key===key&&x.scale===scale)
  assert.deepEqual(rows.map(r=>r.width),[240,280,320])
  for(const r of rows)assert.equal(r.needed,24*scale*r.lines+(key==='handed_to_customer'?4:0))
  console.log(key,scale,rows.map(r=>r.needed).join('/'))
 }
}
console.log(mappings.length,'individual color entries',mappings.filter(t=>t.matches.length).length,'matches')
console.log(mappings.filter(t=>pairs.some(p=>[p.fg,p.bg].includes(t.key))))
console.log(JSON.stringify(pairs))
console.log(layouts.filter(r=>r.needed>48).length,'over budget')
writeFileSync('docs/evidence/mobile-check.json',JSON.stringify({commit,mappings,pairs},null,2)+'\n')
const proposals=['text/high_em',null,'color/danger/700']
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function swatch(pair,proposal){
 const current=colors[pair.fg]
 const fg=proposal?'rgb('+index.find(t=>t.name===proposal).rgba.slice(0,3).join(',')+')':current
 const score=proposal?pair.candidates.find(([name])=>name===proposal)[1]:pair.ratio
 if(proposal)assert(score>=4.5)
 return '<div><div class="sample" style="background:'+colors[pair.bg]+';color:'+fg+'">Aa · 123</div><p>'+(proposal??current)+' · '+score.toFixed(2)+':1</p></div>'
}
assert.equal(mappings.length,72)
assert.equal(mappings.filter(t=>t.matches.length).length,34)
assert.deepEqual(pairs.map(p=>p.ratio<4.5),[true,false,true])
assert.equal(layouts.filter(r=>r.needed>48).length,11)
const examples=pairs.map((pair,i)=>'<article><h3>'+pair.type+' · '+colors[pair.bg]+'</h3><div class="pair">'+swatch(pair,null)+swatch(pair,proposals[i])+'</div></article>').join('')
const grid=Object.keys(labels).map(key=>'<article><h3>'+escape(labels[key])+'</h3><table><thead><tr><th>Scale</th><th>240</th><th>280</th><th>320</th></tr></thead><tbody>'+[1,1.25,2].map(scale=>'<tr><th>'+scale*100+'%</th>'+layouts.filter(r=>r.key===key&&r.scale===scale).map(r=>'<td class="'+(r.needed>48?'over':'')+'">'+r.needed+(r.needed>48?' ↑':'')+'</td>').join('')+'</tr>').join('')+'</tbody></table></article>').join('')
writeFileSync('docs/evidence/mobile-review.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Kraft Paper · Mobile label review</title>
<style>
body{font:16px/1.5 system-ui;color:#100c20;background:#fdfdfc;margin:auto;padding:clamp(16px,4vw,56px);max-width:1000px}
header{padding:22px;background:#fae48e;border-radius:20px}h1{font:500 clamp(32px,6vw,60px)/1 Fraunces,Georgia,serif;letter-spacing:-.04em;margin:12px 0}
h2{margin:36px 0 6px}h3{margin:12px 0;font-size:16px}p{margin:6px 0 16px;max-width:72ch}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:16px 30px}
article{border-top:1px solid #aaa}.pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;font-size:13px;overflow-wrap:anywhere}
.sample{font-size:22px;font-weight:700;text-align:center;padding:22px 0;border:1px solid #0002}
table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:7px;border-bottom:1px solid #ddd;font-variant-numeric:tabular-nums}
.over{background:#fcedec;color:#9c3630;font-weight:700}
</style><header><small>KRAFT PAPER / M1 · INTERNAL</small><h1>Mobile label review</h1>Open Courier · source ${commit.slice(0,8)} · proposals only</header>
<h2>Foreground contrast</h2><p>Current colors on the left. Candidates on the right keep the same surface. White is unchanged. The screening target is 4.5:1.</p><section>${examples}</section>
<h2>Room for scaled labels</h2><p>Each column gives a control width in logical units. Cells show the height needed for text and borders. An arrow marks values above the current height of 48. A value of 48 leaves no vertical space to spare.</p>
<section>${grid}</section><p>macOS system font simulation with room for existing icons. Actual iOS and Android wrapping remains unverified. No extra padding is included.</p></html>`)
