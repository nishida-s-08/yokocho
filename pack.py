"""uv run --with pillow --with numpy python -I pack.py：assets/ の画像を縮めて src/tex.bin と、縦横が半分の src/tex_s.bin へ。R,G=法線 B=粗さ、AO は色に掛ける"""
import json,struct,io,pathlib
import numpy as np
from PIL import Image,ImageFilter
R=pathlib.Path(__file__).resolve().parent;A=R/'assets';M=A/'mod'
op=lambda p,s,m='RGB':np.asarray(Image.open(p).convert(m).resize((s,s),Image.LANCZOS),np.float32)/255
def enc(a,q,alpha=None):
    im=Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8))
    if alpha is not None: im.putalpha(Image.fromarray((np.clip(alpha,0,1)*255).astype(np.uint8)))
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,exact=True);return b.getvalue()
blobs=[];off=0;H={'big':[],'small':[]};bs=[];os_=0;Hs={'big':[],'small':[]}
half=lambda a:(a[0::2,0::2]+a[1::2,0::2]+a[0::2,1::2]+a[1::2,1::2])/4
def add(k,name,c,n,r,ao,alpha=None,qc=80,qn=76):
    global off,os_
    c=c*(.35+.65*ao[...,None]);nr=np.dstack([n[...,0],n[...,1],r]);e=[]
    w=np.ones(c.shape[:2]) if alpha is None else (alpha>.5)+1e-6
    mean=[float((c[...,i]**2.2*w).sum()/w.sum()) for i in range(3)]
    for b in(enc(c,qc,alpha),enc(nr,qn)):blobs.append(b);e+=[off,len(b)];off+=len(b)
    H[k].append({'n':name,'m':[round(x,4) for x in mean],'b':e,'a':alpha is not None});
    e=[]
    for b in(enc(half(c),qc,None if alpha is None else half(alpha)),enc(half(nr),qn)):bs.append(b);e+=[os_,len(b)];os_+=len(b)
    Hs[k].append({**H[k][-1],'b':e});print(k,name,[x//1024 for x in e[1::2]],'KB')
for t in 'asphalt_02 grey_plaster_02 concrete_wall_003 old_planks_02 dark_wooden_planks corrugated_iron_02 factory_brick red_plaster_weathered green_metal_rust tiled_floor_001 concrete_floor_worn_001 corrugated_iron'.split():
    d=A/'tex'/t;arm=op(d/'arm.jpg',1024);add('big',t,op(d/'Diffuse.jpg',1024),op(d/'nor_gl.jpg',1024),arm[...,1],arm[...,0],qc=74,qn=66)
def mod(name,m,base,s=512,alpha=None,fix=None):
    d=M/m/'textures';f=lambda k:next(iter(sorted(d.glob(f'{base}_{k}_1k.*'))),None)
    c=op(f('diff'),s);n=op(f('nor_gl'),s);p=f('arm')
    if p:a=op(p,s);r,ao=a[...,1],a[...,0]
    else:r=op(f('rough'),s,'L');ao=np.ones_like(r)
    if fix:c=fix(c)
    add('big' if s==1024 else 'small',name,c,n,r,ao,None if alpha is None else op(M/m/alpha,s,'L'))
def tank(c):
    s=c.shape[0];y,x=int(.44*s),int(.25*s);h=int(.18*s);w=int(.16*s);c=c.copy();c[y:y+h,x:x+w]=c[y+h:y+2*h,x:x+w]
    g=c.mean(2,keepdims=True);g=np.clip(g*1.5+.18,0,1);rust=np.clip((c[...,1:2]/(c[...,0:1]+.02)-.35)*2.2,0,1);return g*np.array([.94,.95,.92])*(1-rust*.35)
mod('aircon','exterior_aircon_unit','exterior_aircon_unit_01',1024);mod('aircon_r','exterior_aircon_unit','exterior_aircon_unit_rusted_01',1024)
g=op(M/'exterior_aircon_unit/textures/exterior_aircon_unit_01_opacity_1k.jpg',512,'L');nn=op(M/'exterior_aircon_unit/textures/exterior_aircon_unit_02_nor_gl_1k.jpg',512)
add('small','grille',np.full((512,512,3),.42),nn,np.full((512,512),.5),np.ones((512,512)),g)
mod('crate2','plastic_crate_02','plastic_crate_02',alpha='alpha.png');mod('crate3','plastic_crate_03','plastic_crate_03');mod('leaf','potted_plant_02','potted_plant_02_leaves',alpha='alpha.png');mod('pot','potted_plant_02','potted_plant_02_pot')
mod('shutter','rollershutter_door','rollershutter_door',1024);mod('bag','trashbag','trashbag');mod('can','metal_trash_can','metal_trash_can_rust');mod('card','cardboard_box_01','cardboard_box_01');mod('tank','propane_tank','propane_tank',fix=tank)
mod('stool','folding_wooden_stool','folding_wooden_stool');mod('hose','garden_hose_wall_mounted_01','garden_hose_wall_mounted_01');mod('bucket','wooden_bucket_01','wooden_bucket_01');mod('lamp','industrial_wall_lamp','industrial_wall_lamp');mod('cable','modular_electric_cables','modular_electric_cables');mod('cbox','modular_electric_cables','modular_electric_cables_boxes');mod('bin','industrial_pastic_container','industrial_pastic_container');mod('clay','planter_pot_clay','planter_pot_clay')
# small は大きさがまちまちなので 512 にそろえる（エアコンとシャッターだけ 1024 の絵を big 側へ）
for f,H,bl in(('tex',H,blobs),('tex_s',Hs,bs)):
    h=json.dumps(H,separators=(',',':')).encode();h+=b' '*(-len(h)%4);d=struct.pack('<I',len(h))+h+b''.join(bl);(R/f'src/{f}.bin').write_bytes(d);print(f,round(len(d)/1e6,2),'MB')
