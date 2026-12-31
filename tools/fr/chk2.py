import json,sys
L=[l.rstrip('\n').split('|',2) for l in open('/home/claude/t/L_lines.txt')]
i=0;bad=0
for f in sys.argv[1:]:
    for l in open(f).read().split('\n'):
        if not l:continue
        if l[0]=='#':
            if not L[i][1].startswith(l[1:]):print('MIS',i,L[i][1],'<>',l);bad+=1
        else:i+=1
print(i,L[i][1] if i<len(L) else 'END','bad',bad)
