"""Offline M0 screening. Run from the repository root with Python 3.14."""
from snapshot import *
from pathlib import Path
from collections import Counter,defaultdict
d=read('nested')
paths={(r[1],r[2]):r[3] for r in d['placements']}
gold={(root,path) for root,path,_ in read('gold-icons')}
def contrast(a,b):
 lo,hi=sorted(lum(bytes.fromhex(c)) for c in (a,b))
 return (hi+.05)/(lo+.05)
def hexval(v):
 while 'id' in v:v=live[v['id'][11:]][3]
 assert v['a']==1
 return ''.join('%02X'%round(v[k]*255) for k in 'rgb')
tokens={v[1]:(j,hexval(v[3])) for j,v in live.items() if v[2]=='COLOR' and v[1].startswith(('color/success/','color/danger/','color/info/','color/primary/','text/black','text/low_em','text/disabled'))}
def candidate(fg,bg):
 if fg in ['FDFDFC','FFFFFF']:return 'text/black'
 if fg=='A4A4A4':return 'text/low_em'
 family={'53A354':'success','DC4C44':'danger','C8453E':'danger','3C72A6':'info','E4CF81':'primary'}[fg]
 return next(k for grade in [700,800,900,950] if contrast(tokens[k:=f'color/{family}/{grade}'][1],bg)>=4.5)
groups=defaultdict(list);log=[];count=Counter()
for r in d['pairs']:
 category,root,path=r[:3];fg,bg=r[10:12]
 if contrast(fg,bg)>=4.5:continue
 parts=path.split('/')
 chain=[root]+[paths[root,'/'.join(parts[:i])] for i in range(1,len(parts))]
 disabled=[j for j in chain if 'disabled' in nodes[j]['name'].lower()]
 status='Selected' if (root,path) in gold else 'Check inactivity' if disabled else 'Check default' if r[7]==['2003:21508'] else 'Review'
 token=None if disabled else candidate(fg,bg)
 if token:assert contrast(tokens[token][1],bg)>=4.5
 count[status]+=1
 groups[status,fg,bg,token].append(r)
 log.append(dict(category=category,root=root,text=path,ancestors=chain,disabledNames=disabled,status=status,original=fg,background=bg,trial=token,trialID=tokens[token][0] if token else None))
assert len(log)==len({(x['root'],x['text']) for x in log})==295
print(count)
Path('docs/evidence/triage.json').write_text(json.dumps(log,indent=2))
lines=['# Text contrast review · 15 December 2026','','[Saved label review](evidence/labels.html) · [Compare samples](evidence/colors.html) · [Placement records](evidence/triage.json) · [Original screening](nested-review.md)','','Of 848 eligible occurrences, 295 fell below the 4.5 screening threshold. These are repeated design placements. Rendered backgrounds, text size and inactive states require confirmation. No compliance verdict.','','|Disposition|Count|Next action|','|---|---:|---|','|Selected gold treatment|21|Validate in complete controls before any edits.|','|Disabled in variant name|109|Confirm actual inactivity and separate any instructions users still need.|','|Disabled color in default states|5|Inspect field text and pagination. Test the existing low-emphasis text role.|','|Other candidates|160|Validate the selected direction in context.|','','## Selected direction for local validation','','Preserve backgrounds. For white labels test the existing black role. For colored labels test the first same-family grade from 700 through 950 reaching 4.5. This is a screening rule, not an approved palette. Any chosen primitive needs a reviewed semantic mapping before use. Never change shared primitives to fix a single state.','','|Current / surface|Count|Trial role or primitive|Ratio change|Example root|','|---|---:|---|---|---|']
html=['''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Kraft Paper · Text contrast</title><style>body{background:#faf9f5;color:#191818;font:16px/1.5 system-ui;max-width:930px;margin:4vw auto;padding:18px}h1{font:2.8em Georgia;margin:.4em 0}article{padding:18px 0;border-top:1px solid #ccc}section{display:grid;grid-template-columns:1fr 1fr;gap:10px}div{padding:20px 6px;text-align:center;font-weight:600;border-radius:6px}small{display:block;margin:6px 0 10px}a{color:inherit}p{max-width:720px}</style><small>KRAFT PAPER　/　M0　/　INTERNAL REVIEW</small><h1>Text on color</h1><p>Original on the left, candidate on the right. Each pair keeps its original surface. Samples use system type and illustrative text to isolate contrast. The foreground direction is selected for local validation. See the saved label review for source outlines.</p>''']
for (status,fg,bg,token),rs in sorted(groups.items(),key=lambda kv:-len(kv[1])):
 if status not in ['Review','Check default']:continue
 j,new=tokens[token];before=contrast(fg,bg);after=contrast(new,bg);root=rs[0][1]
 url='https://www.figma.com/design/hn3OKlA41P5X89tS9NrmpW/Kraft-Paper?node-id='+root.replace(':','-')
 lines.append(f'|#{fg} / #{bg}|{len(rs)}|{token} · {j}|{before:.2f} → {after:.2f}|[{root}]({url})|')
 cats=', '.join(sorted(set(x[0] for x in rs)))
 html.append(f'<article><b>{cats}</b> · {len(rs)} placements · <a href="{url}">{root}</a><small>Surface #{bg}　 /　 {token}　 /　 {status}</small><section><div style="color:#{fg};background:#{bg}">Sample label</div><div style="color:#{new};background:#{bg}">Sample label</div></section><section><small>#{fg} · {before:.2f}∶1</small><small>#{new} · {after:.2f}∶1</small></section></article>')
lines+=['','## Default-state exceptions','','These use text/disabled without a disabled ancestor name. Confirm meaning and actual interactivity before any remap.','']+[f"- {x['category']} · {x['root']} · {x['text']}" for x in log if x['status']=='Check default']
lines+=['','## Method','','Run python3 -B docs/discovery/triage.py from the project root. The audit follows instance IDs to the placed variant and checks the root and nested names for disabled. It compares 8-bit sRGB pairs using unrounded relative luminance ratios. The 109 name matches include 37 nested date-picker occurrences. All 165 trial foregrounds reach 4.5 against their sampled surfaces. Validate focus, hover, disabled, pressed and adjacent content together before approval.']
Path('docs/contrast-review.md').write_text('\n'.join(lines)+'\n')
Path('docs/evidence/colors.html').write_text('\n'.join(html)+'</html>')
