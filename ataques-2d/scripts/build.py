"""Rebuild the offline viewer from the five reference demos."""
import json,re,math
from pathlib import Path
root=Path(__file__).resolve().parents[1]
assets=root/'assets'
def sheet():
    out=['<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="200" viewBox="0 0 1600 200">']
    for i,r in enumerate([38,63,80,87,91,94,96,98]):
        out.append(f'<g transform="translate({100+i*200} 100)" opacity="{[1,1,1,.91,.74,.5,.31,.14][i]}">')
        for k in range(13):
            angle=k*360/13+i*1.6
            w=(8-i)*(.35 if k%2 else .65)
            end=r*(.64+.35*abs(math.cos(k*11)))
            start=end*(i/8)**.65
            out.append(f'<path fill="white" transform="rotate({angle:.2f})" d="M{start:.2f} 0L{(end+start)/2:.2f} {-w:.2f} {end:.2f} 0 {(end+start)/2:.2f} {w:.2f}Z"/>')
        out.append(f'<circle r="{r*.61:.2f}" fill="none" stroke="white" stroke-width="{(8-i)*.54}" stroke-dasharray="31 7 11 8"/></g>')
    return ''.join(out)+'</svg>'
sprites=sheet()
(assets/'sprites/impact.svg').write_text(sprites)
scenes=[]
for name in ['demo','artes-celestes','doble-filo','ritos-del-eclipse']:
    html=(assets/(name+'.html')).read_text()
    css=html.split('<style>')[1].split('</style>')[0]
    svg=html[html.index('<svg id="arena"'):html.index('<nav')].strip()
    js=html.split('<script>')[1].split('const seek=')[0].split('const model=')[0]
    js=js.replace('document.querySelector(s)','root.querySelector(s)')
    if name=='doble-filo':js+="const colors={cut:['#42efea','#215efb','#ffca54',-32]};"
    scenes.append('function(root){root.innerHTML='+json.dumps('<style>'+css+'</style>'+svg)+';\n'+js+'\nreturn {stage,emit,times,colors}}')
# Reuse the standalone ranged demo's scene and timeline, without its transport controls.
ranged=(assets/'arsenal-astral.html').read_text()
markup=ranged[ranged.index('<style>'):ranged.index('<nav')].replace('<main>','')
source=ranged.split('<script>')[1]
init=source[:source.index('const sheet=')].replace('document.querySelector(s)','root.querySelector(s)')
weapons=source[source.index('const weapons='):source.index('const motion=')]
rig=source[source.index('const make='):source.index('function updateClock(')]
scenes.append('function(root,improved,index){root.innerHTML='+json.dumps(markup)+';\n'+init+weapons+"""
const model=weapons[index], updateClock=()=>{};
let ms=0,tracks=[],fx=[],hits=[];
"""+rig+"""
setup();
return {render,tracks,effects:fx,hits,duration:model.duration,shots:model.shots};
}""")
def read(path):return (root/path).read_text()
page=read('scripts/viewer.html')
for token,data in [('SCENES',',\n'.join(scenes)),('PROFILES',read('assets/particles/profiles.json')),('GENERATOR',read('scripts/particle-generator.js')),('SHEET',json.dumps(sprites)),('EFFECTS',read('assets/effects/combat.js'))]:
    page=page.replace('/*'+token+'*/',data)
(assets/'comparador.html').write_text(page)
