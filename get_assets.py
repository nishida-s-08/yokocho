"""python3 get_assets.py：Poly Haven（CC0）の素材を assets/ へ。大きさと md5 を確かめる"""
import json,urllib.request,hashlib,pathlib
from concurrent.futures import ThreadPoolExecutor
A=pathlib.Path(__file__).parent/'assets';H={'User-Agent':'texture-fetch/1.0'}
TEX='asphalt_02 grey_plaster_02 concrete_wall_003 old_planks_02 dark_wooden_planks corrugated_iron corrugated_iron_02 factory_brick red_plaster_weathered green_metal_rust tiled_floor_001 concrete_floor_worn_001'.split()
MOD='exterior_aircon_unit plastic_crate_02 plastic_crate_03 potted_plant_02 rollershutter_door trashbag metal_trash_can cardboard_box_01 propane_tank folding_wooden_stool garden_hose_wall_mounted_01 wooden_bucket_01 industrial_wall_lamp modular_electric_cables industrial_pastic_container planter_pot_clay'.split()
get=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=60).read()
def one(j):
    u,p,m=j
    if p.exists() and hashlib.md5(p.read_bytes()).hexdigest()==m:return 0
    b=get(u);assert hashlib.md5(b).hexdigest()==m,u;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b);return len(b)
J=[]
def files(n):return n,json.loads(get('https://api.polyhaven.com/files/'+n))
with ThreadPoolExecutor(8) as ex:
    for n,d in ex.map(files,TEX+MOD):
        if n in TEX:
            for k in('Diffuse','nor_gl','arm'):f=d[k]['1k']['jpg'];J.append((f['url'],A/'tex'/n/(k+'.jpg'),f['md5']))
        else:
            g=d['gltf']['1k']['gltf'];J.append((g['url'],A/'mod'/n/'m.gltf',g['md5']));J+=[(v['url'],A/'mod'/n/k,v['md5']) for k,v in g['include'].items() if '..' not in k]
            for k in('Alpha','leaves_alpha'):
                if k in d and n in('plastic_crate_02','potted_plant_02'):f=d[k]['1k'].get('png') or d[k]['1k']['jpg'];J.append((f['url'],A/'mod'/n/('alpha.'+f['url'].split('.')[-1]),f['md5']))
    print(len(J),'個',round(sum(ex.map(one,J))/1e6,1),'MB')
