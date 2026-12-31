import json,sys
G=json.load(open('/home/claude/t/keys.json'))['G'];tp=[l.split('|')[1] for l in open('/home/claude/t/L_gloss.txt')]
i=0
for f in sys.argv[1:]:
    for l in open(f).read().split('\n'):
        if not l:continue
        if l[0]=='#':
            print('ok' if tp[i].split()[0].split('/')[0]==l[1:] else f'MISALIGNED at {i}: {tp[i]} vs {l}',end=' ')
        else:i+=1
print(i,tp[i] if i<len(tp) else 'END')
