from snapshot import m,struct
def outline(index):
 data=m['blobs'][index]['bytes'];pos=0;seq=[]
 while pos<len(data):
  op=data[pos];pos+=1
  size=[0,2,2,4,6][op]
  vals=struct.unpack_from('<'+'f'*size,data,pos);pos+=size*4
  if op or seq:seq.append('ZMLQC'[op]+' '.join(f'{v:.6g}' for v in vals))
 return ''.join(seq)
def label(x):
 paths=[]
 for g in x['derivedTextData']['glyphs']:
  if 'commandsBlob' not in g:continue
  a=g['position'];s=g['fontSize']
  paths.append(f'<path transform="translate({a["x"]} {a["y"]}) scale({s} -{s})" d="{outline(g["commandsBlob"])}"/>')
 return ''.join(paths)
