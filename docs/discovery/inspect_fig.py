from snapshot import *
refs=collections.defaultdict(set);pairs=[];fonts=[];mixed=[];summary=[];runs=[]
def walk(j,bg=None,shown=True):
 x=nodes[j];shown=shown and x.get('visible',1) and x.get('opacity',1)==1
 for entry in x.get('variableConsumptionMap',{}).get('entries',[]):
  g=entry['variableData'].get('value',{}).get('alias',{}).get('guid')
  if g and idof(g) not in live:refs[idof(g)].add((page,root,j))
 c=color(x)
 if x['type']=='INSTANCE':stats[0]+=1
 if x['type']=='TEXT':
  stats[1]+=1
  tg=x.get('styleIdForText',{}).get('guid')
  fam=x.get('fontName',{}).get('family')
  if tg and idof(tg) in nodes:
   other=nodes[idof(tg)].get('fontName',{}).get('family')
   if other and fam and fam!=other:fonts.append([page,root,j,fam,idof(tg),other]);stats[2]+=1
  td=x.get('textData',{});ids=td.get('characterStyleIDs',[])
  if ids:
   import itertools
   spans=[[a,len(list(group))] for a,group in itertools.groupby(ids)]
   runs.append([page,root,j,spans]);stats[3]+=1
  if shown and c and bg and not ids:
   a,b=sorted([lum(c),lum(bg[1])]);r=(b+.05)/(a+.05)
   pairs.append([page,root,j,bg[0],hx(c),hx(bg[1]),round(r,3)]);stats[4]+=1
   if r<4.5:stats[5]+=1
 if c is not None:bg=(j,c) if c else None
 for child in kids[j]:walk(child,bg,shown)
for pid,sets,singles,*_ in p[10:33]:
 page=dict(read('overview')['pages'])[pid].strip('↪ ')
 stats=[0]*6
 roots=[m[0] for s in sets for m in s[4]]+[s[0] for s in singles]
 for root in roots:walk(root)
 summary.append([page,len(roots),*stats])
print(summary)
for key,rows in sorted(refs.items()):
 x=nodes[key];print(key,x['name'],len(rows),[j for j,y in live.items() if y[1]==x['name']])
print(collections.Counter((x[3],x[-1]) for x in fonts),len(runs))
print([r for r in pairs if r[2] in ['214:2564','218:2956']])
print(collections.Counter(idof(x['variableSetID']['guid']) for x in nodes.values() if x['type']=='VARIABLE'))
mapping=[]
for key,rows in sorted(refs.items()):
 x=nodes[key];value=x['variableDataValues']['entries'][0]['variableData']['value']['floatValue']
 match,=[j for j,y in live.items() if y[1]==x['name'] and y[3]==value]
 mapping.append([key,x['name'],value,match,len(rows)])
data=dict(sha256=hashlib.sha256(open(path,'rb').read()).hexdigest(),summary=summary,mapping=mapping,references={k:sorted(v) for k,v in refs.items()},fontDifferences=fonts,pairs=pairs,runs=runs)
with open('docs/evidence/offline.json','w') as out:json.dump(data,out,indent=1)
def table(headers,rows):
 return ['| '+' | '.join(headers)+' |','|'+'---|'*len(headers)]+['| '+' | '.join(map(str,row))+' |' for row in rows]
totals=['Total']+[sum(c) for c in list(zip(*summary))[1:]]
print(totals,len({r[2] for v in refs.values() for r in v}),len({r[1] for v in refs.values() for r in v}))
lines=['# Local export review · 15 December 2026','','Read-only snapshot of Kraft Paper.fig in Downloads. [Source observations](evidence/offline.json) include the SHA-256 digest. Run python3 docs/discovery/inspect_fig.py from the project root with Python 3.14 and the same copy to regenerate. The decoder targets this snapshot only.','','All 1,064 variant IDs and 215 active variable IDs and names match the earlier inventory. The archive also retains 125 soft-deleted colors and six radii in a soft-deleted collection. Keep these outside the active count.','','## Radius bindings','','Tokens (844:12856) is marked soft-deleted. Each referenced radius has a same-name, same-value Token X candidate. These are proposed mappings only. Validate effective corners in Figma before any migration. Counts deduplicate repeated corners on each node per variable.','']+table(['Old ID','Name','Value','Candidate ID','Nodes'],mapping)+['','## Component definitions','','Direct traversal of all category variants and standalone components. Instance counts are placements. Nested instance contents, overrides, inherited paints and mixed runs inside instances are outside this pass. The earlier live sample expanded instances, so counts cannot be added. Zero pairs means insufficient evidence.','']+table(['Category','Roots','Instances','Text','Family differences','Styled runs (nodes)','Pairs','Below 4.5'],summary+[totals])+['','## Interpretation','','551 text records store a different family from the linked Roboto Flex style. The stored families are General Sans (249), Stabil Grotesk Trial (176), Manrope (122) and Inter (4). A difference could reflect cached data or an override. Confirm rendered type and licensing before shipping any fonts. Tag text 214:2564 references style 3:893.','','Pairs use visible opaque solid fills and nearest filled ancestor within the component. Rounded sRGB relative luminance gives 1.193 to 1 for tag 214:2564 and navigation 218:2956, corroborating the original screen. These are stored colors. Review effective aliases, overlays, inactive controls, actual size and runtime behavior before declaring failures.','','Evidence rows use page, component ID and node ID first. Font rows append stored family, style ID and linked family. Pair rows append ancestor ID, foreground, background and ratio. References are grouped by old radius ID. No assets were extracted.']
open('docs/local-review.md','w').write('\n'.join(lines)+'\n')
