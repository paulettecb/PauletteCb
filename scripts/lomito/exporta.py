# Prepara las piezas del constructor de lomitos (proyectos/casas-perrunas/beta/bases/p).
# Uso: python3 scripts/lomito/exporta.py CARPETA_CON_LOS_PNG CARPETA_DE_SALIDA  (piezas de 768 px del zip KYN-bases)
import sys
import numpy as np,scipy.ndimage as ndi
from PIL import Image
P=sys.argv[1].rstrip('/')+'/'
L3=np.array([.3,.59,.11])
def ab(n,t):return np.asarray(Image.open(P+f'{n}-{t}-body.png')).astype(float)
def cabeza(t):
  a=ab('merle',t)[...,3]>128;w=a.sum(1);ys=np.where(w>8)[0];t0,b=ys[0],ys[-1];hy=t0+int(np.argmax(w[t0:t0+int((b-t0)*.27)]));x=np.where(a[hy])[0];return t0,b,x[-1]-x[0],(x[0]+x[-1])/2
def pelo(a): # peso de pelo miel (0 en ojos, nariz, lengua)
  c=a[...,:3]/255;r,g,b=c[...,0],c[...,1],c[...,2];mx=c.max(-1);mn=c.min(-1);s=(mx-mn)/(mx+1e-6);h=(g-b)/(mx-mn+1e-6)*60
  h=np.where(mx-mn>1e-3,(g-b)/(mx-mn+1e-6)*60,0)
  return h,s,mx
def rasgos(t,W=768): # elipses de ojos, nariz y boca
  t0,b,w,cx=cabeza(t);y,x=np.mgrid[0:W,0:W]
  e=lambda dx,dy,rx,ry:((x-(cx+dx*w))/(rx*w))**2+((y-(t0+dy*w))/(ry*w))**2
  return e,w
def campo(n,t):
  a=ab(n,t);e,w=rasgos(t);al=a[...,3]/255
  feo=np.zeros(al.shape,bool)
  for q in[(-.13,.50,.135,.13),(.275,.445,.125,.13),(.14,.665,.125,.10),(.14,.85,.10,.075)]:feo|=e(*q)<1
  if n=='mascara':pass
  k=(al>.9)&~feo;k=ndi.binary_erosion(k,iterations=2)
  s=w*.012
  num=np.stack([ndi.gaussian_filter(a[...,i]*k,s) for i in range(3)],-1);den=ndi.gaussian_filter(k.astype(float),s)[...,None]
  f=np.where(den>.02,num/np.maximum(den,.02),0)
  # rellena rasgos y exterior con el color más cercano, y suaviza ahí
  bad=den[...,0]<=.3;idx=ndi.distance_transform_edt(bad,return_distances=False,return_indices=True);f=f[idx[0],idx[1]]
  g=np.stack([ndi.gaussian_filter(f[...,i],w*.05) for i in range(3)],-1);f=np.where(bad[...,None],g,f)
  return f

import os
from multiprocessing import Pool
OUT=sys.argv[2].rstrip('/')+'/'
def suave(al):return np.clip((ndi.gaussian_filter(al/255,.9)-.32)/.6,0,1)*255
def panel(rgb,al,m,k,f,q=82):
  H=al.shape[0];o=np.zeros((H,H*3,4),'uint8');A=suave(al).astype('uint8')
  o[:,:H,:3]=rgb.clip(0,255);o[:,H:2*H,:3]=(m*255).clip(0,255)[...,None];o[:,2*H:,:3]=(k*127).clip(0,255)[...,None]
  for i in range(3):o[:,i*H:(i+1)*H,3]=A
  Image.fromarray(o,'RGBA').save(OUT+f,quality=q,method=5)
def detalle(rgb,al,s):
  L=rgb@L3;x=al/255;return L/np.maximum(ndi.gaussian_filter(L*x,s)/np.maximum(ndi.gaussian_filter(x,s),.05),30)
def limpia(n,t):
  a=np.asarray(Image.open(P+f'{n}-{t}-robe.png')).astype(float);r,g,b,A=[a[...,i] for i in range(4)]
  lila=((b-g>11)&(r-g>2)&(a[...,:3].mean(-1)>212))|((np.minimum(r,b)-g>55)&(b>100)) # restos de fondo y de magenta
  if n=='slytherin':lila&=ndi.distance_transform_edt(A>60)<3 # su plata se parece al fondo
  A=np.where(ndi.binary_dilation(lila,iterations=1),0,A)
  gris=(a[...,:3].max(-1)-a[...,:3].min(-1)<28);luz=a[...,:3].mean(-1)
  if n=='slytherin': # las franjas plateadas venían agujeradas: se cierran con su propio gris
    _,_,w,cx=cabeza(t);yy,xx=np.mgrid[0:768,0:768];y0=np.where((A>60).sum(1)>8)[0][0]
    zona=(yy<y0+.40*w)|((xx>cx+.22*w)&(yy<y0+1.02*w))
    r=int(w*.07);Y,X=np.ogrid[-r:r+1,-r:r+1];lleno=ndi.binary_closing(A>200,structure=X*X+Y*Y<=r*r)&zona&(A<=200)
    plata=(A>200)&gris&(luz>95)&(luz<215)&zona;j=ndi.distance_transform_edt(~plata,return_distances=False,return_indices=True)
    c0=a[...,:3][j[0],j[1]];c0=np.stack([ndi.gaussian_filter(c0[...,i],1.5) for i in range(3)],-1);a=a.copy();a[lleno,:3]=c0[lleno];A=np.where(lleno,255,A)
  else:A=np.where(gris&(luz>165)&(ndi.distance_transform_edt(A>60)<7),0,A) # puntitos claros en la orilla
  dentro=ndi.binary_erosion(A>240,iterations=1 if n=='slytherin' else 2);idx=ndi.distance_transform_edt(~dentro,return_distances=False,return_indices=True)
  c=np.where(dentro[...,None],a[...,:3],a[...,:3][idx[0],idx[1]]);lab,k=ndi.label(A>60);z=ndi.sum_labels(np.ones_like(lab),lab,range(k+1));A=np.where(z[lab]<60,0,A)
  return Image.fromarray(np.dstack([c,suave(A)]).clip(0,255).astype('uint8'),'RGBA')
def uno(t):
  e,w=rasgos(t)
  for c in['miel','esponjado','chino','ondulado','rizado','chato','barba']:
    a=ab(c,t);h,s,mx=pelo(a);m=np.clip((h-20)/5,0,1)*np.clip((s-.06)/.07,0,1)*np.clip((mx-.2)/.15,0,1)
    cerca=np.minimum.reduce([e(-.13,.50,.16,.17),e(.275,.445,.15,.17),e(.14,.665,.16,.13),e(.14,.86,.13,.11)])
    if c=='chato':cerca=np.minimum.reduce([e(-.13,.50,.14,.15),e(.275,.445,.13,.15),e(.09,.56,.15,.14),e(.09,.80,.15,.15)])
    iris=np.zeros(m.shape,bool);yy,xx=np.mgrid[0:768,0:768]
    for q in[(-.13,.50,.11,.12),(.265,.445,.11,.12)]:
      z=(e(*q)<1)&(mx<.16);lb,nn=ndi.label(ndi.binary_opening(z,iterations=1))
      if nn:
        g=int(np.argmax(ndi.sum_labels(z,lb,range(1,nn+1))))+1;cy,cx=ndi.center_of_mass(lb==g);iris|=((xx-cx)**2+(yy-cy)**2<(.092*w)**2)&(s>.62)
    m=np.where(iris,0,m)
    m=ndi.gaussian_filter(np.where(cerca>1.05,1,m),.6);panel(a[...,:3],a[...,3],m,detalle(a[...,:3],a[...,3],w*.14),f'c-{c}-{t}.webp')
  for n in['border','merle','fuego','mascara','pecas','atigrado']:
    Image.fromarray(campo(n,t).clip(0,255).astype('uint8')).resize((384,384),Image.LANCZOS).save(OUT+f'f-{n}-{t}.webp',quality=82,method=5)
  for n in['punta','doblada','lab','cocker','galgo','frances']:
    for z in['orejas','cola']:
      a=np.asarray(Image.open(P+f'{n}-{t}-{z}.png')).astype(float);rgb=a[...,:3].copy()
      if z=='orejas':
        c=ndi.gaussian_filter(rgb,(2,2,0));r,g,b=c[...,0],c[...,1],c[...,2]
        rosa=np.clip((b-g+30)/26,0,1)*np.clip((r-g-24)/20,0,1)*np.clip((g-85)/30,0,1)
        rosa*=ndi.gaussian_filter(ndi.binary_erosion(a[...,3]>200,iterations=3).astype(float),1.2) # la orilla nunca es interior
        if n in('lab','cocker'):rosa*=0
        m=1-np.clip(rosa*1.6,0,1)
      else:m=np.ones(a.shape[:2])
      panel(rgb,a[...,3],m,detalle(rgb,a[...,3],w*.14),f"{'o' if z=='orejas' else 'q'}-{n}-{t}.webp")
  for n in['gryffindor','hufflepuff','ravenclaw','slytherin']:limpia(n,t).save(OUT+f'k-{n}-{t}.webp',quality=84,method=5)
if __name__=='__main__':
  os.makedirs(OUT,exist_ok=True)
  with Pool(4) as p:p.map(uno,range(5))
