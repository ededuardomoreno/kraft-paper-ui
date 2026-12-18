// Independent of Figma APIs at build time. Read only the reviewed local snapshot.
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
const root = new URL('../',import.meta.url)
const read = name => JSON.parse(readFileSync(new URL('docs/evidence/'+name+'.json',root),'utf8'))
export function snapshot(){
  return {variables:read('variables'),styles:read('type-map'),collections:read('overview').collections,
    digest:read('source-check').canvasSHA256,review:read('triage'),gold:read('gold-scope')}
}
function requireValid(ok,message){if(!ok) throw new Error(message)}
const slug = raw => raw.trim().toLowerCase().replace(/[ _/]+/g,'-')
const json = data => JSON.stringify(data,null,2)+'\n'
export function compile({variables,styles,collections,digest,review,gold}){
  const reserved=new Set(), byId=new Map(), names=new Set()
  function unique(raw){
    const key=slug(raw)
    requireValid(/^[a-z][a-z0-9-]*$/.test(key)&&!reserved.has(key),'Invalid or duplicate name '+raw)
    reserved.add(key)
    return 'kp-'+key
  }
  const tokens=variables.map(([id,name,type,value,scopes,collection])=>{
    const group=collections.find(c=>c[0]===collection)
    requireValid(group?.[2].length===1,'Expected one mode for '+name)
    requireValid(!byId.has(id),'Duplicate ID '+id)
    const token={id,name,key:unique(name),collection,mode:group[2][0].modeId,scopes}
    if(type==='FLOAT'){
      requireValid(name.startsWith('radius/')&&Number.isFinite(value)&&value>=0,'Invalid radius '+name)
      Object.assign(token,{type:'number',unit:null,value})
    }else if(type==='COLOR'&&value?.type==='VARIABLE_ALIAS'){
      Object.assign(token,{type:'color',reference:value.id})
    }else{
      requireValid(type==='COLOR'&&['r','g','b','a'].every(k=>Number.isFinite(value?.[k])&&value[k]>=0&&value[k]<=1),'Invalid color '+name)
      Object.assign(token,{type:'color',space:'srgb',value})
    }
    byId.set(id,token)
    return token
  })
  function follow(t,seen=new Set()){
    requireValid(t?.type==='color','Missing or non-color alias target')
    requireValid(!seen.has(t.id),'Alias cycle '+t.id)
    seen.add(t.id)
    return t.reference?follow(byId.get(t.reference),seen):t.value
  }
  const css=['/* Kraft Paper UI | internal M1 | generated | no fonts embedded */',':root, [data-kp-foundations] {']
  for(const t of tokens){
    let val=t.value
    if(t.type==='color'){
      const {r,g,b,a}=follow(t)
      val=t.reference?'var(--'+byId.get(t.reference).key+')':'color(srgb '+[r,g,b].join(' ')+' / '+a+')'
    }
    css.push('  --'+t.key+': '+val+';')
  }
  css.push('}')
  const faces={Medium:500,SemiBold:600,Bold:700,ExtraBold:800}
  const typography=styles.map(({node,styleID,name,font,size,lineHeight,tracking,case:letterCase,decoration})=>{
    requireValid(!names.has(styleID)&&!names.has(node),'Duplicate style '+name)
    names.add(node);names.add(styleID)
    const key=unique('type/'+name.replace(/^web\s*\/\s*font_/,''))
    const axes=font.variationSettings??{}
    const weight=axes.wght??faces[font.style]
    requireValid(['Manrope','Fraunces','Roboto Flex'].includes(font.family)&&Object.hasOwn(faces,font.style)&&weight===faces[font.style],'Unexpected face '+name)
    requireValid(Object.entries(axes).every(([k,v])=>/^[A-Za-z0-9]{4}$/.test(k)&&Number.isFinite(v)),'Invalid axes')
    requireValid(size>0&&Number.isFinite(size)&&lineHeight.unit==='PIXELS'&&lineHeight.value>0&&Number.isFinite(lineHeight.value)&&['PIXELS','PERCENT'].includes(tracking.unit)&&Number.isFinite(tracking.value)&&['UPPER','ORIGINAL'].includes(letterCase)&&decoration==='NONE','Unsupported metrics '+name)
    const spacing=tracking.unit==='PERCENT'?tracking.value/100+'em':tracking.value/16+'rem'
    const variations=Object.entries(axes).filter(([k])=>k!=='wght').map(([k,v])=>'"'+k+'" '+v).join(', ')||'normal'
    css.push('', '/* '+node+' */','.'+key+' {',
      '  font-family: "'+font.family+'", '+(font.family==='Fraunces'?'serif':'sans-serif')+';',
      '  font-size: '+size/16+'rem;', '  font-weight: '+weight+';', '  font-style: normal;',
      '  font-variation-settings: '+variations+';', '  line-height: '+lineHeight.value/size+';',
      '  letter-spacing: '+spacing+';', '  text-transform: '+(letterCase==='UPPER'?'uppercase':'none')+';', '}')
    return {node,styleID,key,name,font,size,lineHeight,tracking,case:letterCase,decoration}
  })
  const mapped=review.filter(r=>r.trial).map(r=>{
    const t=byId.get('VariableID:'+r.trialID)
    requireValid(t?.name===r.trial&&t.type==='color','Unresolved review '+r.text)
    return {root:r.root,textPath:r.text,foreground:t.id,backgroundSample:r.background,checkMeaning:r.status==='Check default'}
  })
  requireValid(gold.changes.every(c=>c.uses.every(root=>mapped.some(m=>m.root===root&&m.textPath.split('/').at(-1)===c.text&&m.foreground==='VariableID:'+gold.toText))),'Unmatched gold scope')
  const source={fileKey:'hn3OKlA41P5X89tS9NrmpW',canvasSHA256:digest}
  return {'foundations.json':json({formatVersion:1,source,collections:collections.map(([id,name,modes])=>({id,name,modes})),tokens,typography}),
    'foundations.css':css.join('\n')+'\n',
    'review-map.json':json({source,labels:mapped,icons:gold.changes.flatMap(c=>c.icons.map(icon=>({root:c.variant,...icon,foreground:'VariableID:'+gold.toText})))})}
}
export function outputs(){
  const files=compile(snapshot())
  const template=readFileSync(new URL('scripts/preview.html',root),'utf8')
  files['preview.html']=template.replace('/* STYLES */',()=>files['foundations.css']).replace('/* DATA */',()=>files['foundations.json'].replaceAll('<','\\u003c'))
  return files
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const files=outputs()
  mkdirSync(new URL('foundations/',root),{recursive:true})
  for(const [file,content] of Object.entries(files)){
    const path=new URL('foundations/'+file,root)
    if(process.argv.includes('--check'))requireValid(readFileSync(path,'utf8')===content,'Stale '+file)
    else writeFileSync(path,content)
  }
  console.log('Verified '+Object.keys(files).join(', '))
}
