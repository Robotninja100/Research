"""Bouwstenen voor de tekeningen van maakronde. Zie "Tekenen" in SKILL.md.

    import sys; sys.path.insert(0, '.claude/skills/maakronde')
    import teken; from teken import *
    teken.OUT = '<map>'            # moet al bestaan
    svg('1-website', venster(50, 36, 300, 228, R(72, 80, 130, 16)))

N donkerblauw, B blauw, L lichtblauw, W wit, O oranjerood, G grijs. Vlak: 400 bij 300.
R rechthoek, C cirkel, P lijn, F gevuld pad, T tekst, G_ verplaatsen en schalen,
venster, pagina (soort 0-3), ballon, regels, pijl, cursor, vink, kruis.
"""
OUT='.'
N,B,L,W,O,G='#0b1b3b','#1d4ed8','#9dbbff','#ffffff','#ff5a36','#c9d5ea'
BG='#e6edfb'
def R(x,y,w,h,f=W,r=4,s=None,sw=0,e=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}"'+(f' stroke="{s}" stroke-width="{sw}"' if s else '')+f'{e}/>'
def C(x,y,r,f=B,s=None,sw=0): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{f}"'+(f' stroke="{s}" stroke-width="{sw}"' if s else '')+'/>'
def P(d,s=N,sw=6,f='none'): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"/>'
def F(d,f): return f'<path d="{d}" fill="{f}"/>'
def T(x,y,t,z=20,f=N,a='middle',w=800): return f'<text x="{x}" y="{y}" font-family="Arial,Helvetica,sans-serif" font-weight="{w}" font-size="{z}" fill="{f}" text-anchor="{a}">{t}</text>'
def G_(inh,x=0,y=0,k=1,rot=0): return f'<g transform="translate({x} {y}) scale({k}) rotate({rot})">{inh}</g>'
def cursor(x,y,k=1): return G_(P('M0 0 L0 46 L11 36 L19 55 L30 50 L22 32 L37 31 Z',N,5,W),x,y,k)
def pijl(x1,x2,y,f=N): return P(f'M{x1} {y} H{x2} M{x2-13} {y-13} L{x2} {y} L{x2-13} {y+13}',f,7)
def vink(x,y,r=22,f=B): return C(x,y,r,f)+P(f'M{x-r*.42} {y+r*.02} L{x-r*.1} {y+r*.34} L{x+r*.45} {y-r*.32}',W,r*.24)
def kruis(x,y,r=22,f=O): return C(x,y,r,f)+P(f'M{x-r*.35} {y-r*.35} L{x+r*.35} {y+r*.35} M{x+r*.35} {y-r*.35} L{x-r*.35} {y+r*.35}',W,r*.24)
def venster(x,y,w,h,inh='',kop=N): return R(x,y,w,h,W,10)+f'<path d="M{x} {y+22} V{y+10} a10 10 0 0 1 10 -10 H{x+w-10} a10 10 0 0 1 10 10 V{y+22} Z" fill="{kop}"/>'+''.join(C(x+14+i*13,y+11,4,c) for i,c in enumerate([O,L,W]))+inh
def regels(x,y,ws,f=G,h=8,d=16): return ''.join(R(x,y+i*d,w,h,f,h/2) for i,w in enumerate(ws))
def ballon(x,y,w,h,f=B,kant='l'):
    p=f'M{x+26} {y+h-4} L{x+20} {y+h+20} L{x+52} {y+h-4} Z' if kant=='l' else f'M{x+w-26} {y+h-4} L{x+w-20} {y+h+20} L{x+w-52} {y+h-4} Z'
    return R(x,y,w,h,f,14)+F(p,f)
def pagina(x,y,k=1,soort=0,hoofd=B,acc=O):
    v=[R(0,0,90,120,W,6)+R(8,8,74,44,hoofd,4)+R(16,20,40,8,W,3)+R(16,33,22,8,acc,4)+regels(8,62,[74,62,70],G,6,12)+R(8,100,34,12,hoofd,3),
       R(0,0,90,120,hoofd,6)+R(12,14,50,10,W,3)+R(12,30,36,10,W,3)+C(56,78,26,acc)+R(12,100,30,10,W,5),
       R(0,0,90,120,W,6)+''.join(R(8+(i%2)*39,8+(i//2)*36,35,32,[hoofd,G,G,acc,hoofd,G][i],3) for i in range(6)),
       R(0,0,90,120,N,6)+R(10,12,70,8,W,3)+R(10,26,44,8,W,3)+P('M10 96 L30 70 L48 84 L80 48',acc,5)+R(10,104,70,5,hoofd,2)][soort%4]
    return G_(v,x,y,k)
def svg(naam,inh,bg=BG):
    open(f'{OUT}/{naam}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300"><rect width="400" height="300" fill="{bg}"/>{inh}</svg>')
