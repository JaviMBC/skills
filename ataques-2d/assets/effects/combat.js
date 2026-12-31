// The visual clock holds a pose at contact, then rejoins the gameplay clock.
function poseTime(ms, hits, total) {
  for (let i=0;i<hits.length;i++){
    const t=hits[i], window=Math.min(265,((hits[i+1]||total)-t)*.78);
    const hold=Math.min(window*.27,i===hits.length-1?54:31);
    if(ms>=t && ms<t+window)return t+Math.max(0,ms-t-hold)*window/(window-hold);
  }
  return ms;
}
function enhance(stage, id, duration, hits, kind, palette, compact) {
  const [ink,deep,accent,angle]=id==='double'?['#ffb139','#ff5623','#fff3b4',-32]:palette, fx=[];
  const el=(parent,name,attrs={})=>{
    const node=document.createElementNS(stage.namespaceURI,name);
    for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);
    parent.append(node);return node;
  };
  function animate(node,frames,delay,life,easing='linear'){
    const a=node.animate(frames,{duration:life,delay,fill:'both',easing});
    a.pause();fx.push(a);
  }
  const last=hits.at(-1), max=compact?16:32;
  const camera=el(stage,'g',{'transform-origin':'530 201'});
  for(const n of [...stage.children])if(n!==camera&&n.tagName!=='defs')camera.append(n);
  const defs=el(stage,'defs');
  const gradient=el(defs,'radialGradient',{id:'radiance'});
  for(const [offset,color,alpha] of [[0,'white',.94],[.17,accent,.68],[.47,ink,.38],[1,deep,0]])
    el(gradient,'stop',{offset,'stop-color':color,'stop-opacity':alpha});
  const filter=el(defs,'filter',{id:'spectral',x:'-20%',y:'-20%',width:'140%',height:'140%'});
  el(filter,'feFlood',{'flood-color':ink,result:'tint'});
  el(filter,'feComposite',{in:'tint',in2:'SourceAlpha',operator:'in'});
  const hero=stage.querySelector('.move'),target=stage.querySelector('.enemy');
  hero.id='hero';target.id='foe';
  const base=el(camera,'g');camera.insertBefore(base,target);
  stage.querySelector('#spray').style.display='none';
  const forecast=el(base,'g',{transform:'translate(180 270) scale(1 .24)'});
  const rune=el(forecast,'g',{fill:'none',stroke:ink});
  el(rune,'circle',{r:102,'stroke-width':3});
  el(rune,'circle',{r:91,'stroke-width':8,'stroke-dasharray':'2 9 19 6'});
  el(rune,'path',{d:'M0 -79L68 40H-68ZM0 79L68 -40H-68Z',stroke:accent,'stroke-width':3});
  animate(rune,[{opacity:0,transform:'scale(.3)'},{opacity:.88,transform:'scale(1) rotate(63deg)',offset:.6},{opacity:0,transform:'scale(1.2) rotate(128deg)'}],0,hits[0]*.94);
  const melee=['cut','petals','mirror','double'].includes(id);
  // Capture actual articulated poses once, before playback. No layout reads per frame.
  if(melee){
    const moves=hero.getAnimations({subtree:true});
    const pieces=[hero,...hero.querySelectorAll('.arm,.coat,.scarf')];
    for(let i=1;i<=3;i++){
      const when=last*(1-.043*i);
      for(const a of moves){a.pause();a.currentTime=when}
      const frozen=hero.cloneNode(true);
      const frozenPieces=[frozen,...frozen.querySelectorAll('.arm,.coat,.scarf')];
      frozenPieces.forEach((node,j)=>{
        const cs=getComputedStyle(pieces[j]);
        node.style.cssText='animation:none!important;transform:'+cs.transform+'!important;transform-origin:'+cs.transformOrigin+'!important';
      });
      frozen.querySelectorAll('.fx,ellipse').forEach(n=>n.remove());
      frozen.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
      frozen.removeAttribute('id');
      const trace=el(base,'g',{filter:'url(#spectral)'});
      trace.append(frozen);
      animate(trace,[{opacity:0},{opacity:.44/i,offset:.34},{opacity:0}],when,last*.26);
    }
    for(const a of moves)a.currentTime=0;
  }
  // Focus the fastest part of the movement with a fan of tapered lines.
  const rush=el(base,'g',{transform:'translate(615 211)'});
  const lines=el(rush,'g');
  for(let i=0;i<26;i++){
    const length=108+(i*79)%215;
    el(lines,'path',{d:'M'+length+' 0L610 -3 610 3Z',transform:'rotate('+(i*137.5)+')',fill:i%3===0?accent:ink,opacity:.18+i%4*.07});
  }
  animate(lines,[{opacity:0,transform:'scale(1.7)'},{opacity:.8,transform:'scale(.93)',offset:.74},{opacity:0,transform:'scale(.75)'}],last-175,240);
  // A local backlight preserves the outline against bright scenery.
  const shadow=el(base,'circle',{cx:615,cy:211,r:195,fill:'url(#shadeFX)'});
  const shade=el(defs,'radialGradient',{id:'shadeFX'});
  el(shade,'stop',{offset:0,'stop-color':'#0a052a'});
  el(shade,'stop',{offset:1,'stop-color':'#080628','stop-opacity':0});
  animate(shadow,[{opacity:0},{opacity:.58,offset:.68},{opacity:0}],last*.45,last*.8);
  const tilt=el(base,'g',{transform:'translate(615 211) rotate('+angle+')'});
  const arcs=el(tilt,'g',{fill:'none',stroke:accent});
  for(let j=0;j<3;j++){
    el(arcs,'ellipse',{rx:140+j*12,ry:68+j*7,'stroke-dasharray':(90+j*30)+' 55 15 68','stroke-width':j===1?2:1,transform:'rotate('+(18*j)+')'});
  }
  animate(arcs,[{opacity:0,transform:'scale(.15) rotate(-30deg)'},{opacity:.9,transform:'scale(.81) rotate(0)',offset:.23},{opacity:0,transform:'scale(1.5) rotate(31deg)'}],last-40,Math.min(390,duration-last));
  // Bend the flight without moving either endpoint or the contact time.
  const pathsById={fire:['.orb',.37,51],jade:['.beast',.39,29],bird:['.phoenix',.32,25],tide:['.whale',.38,15]};
  if(pathsById[id]){
    const [selector,launch,height]=pathsById[id];
    const object=stage.querySelector(selector);
    const arc=el(camera,'g');
    object.before(arc);arc.append(object);
    animate(arc,Array.from({length:17},(_,j)=>{
      const u=j/16;
      return {offset:u,transform:'translateY('+(-4*height*u*(1-u))+'px)'};
    }),duration*launch,last-duration*launch);
  }
  const zoom=[{offset:0,transform:'scale(1)'},{offset:last/duration*.68,transform:'scale(1.045)'}];
  const atlas=el(defs,'g',{id:'strip'});
  atlas.innerHTML=sheet.slice(sheet.indexOf('>')+1,sheet.lastIndexOf('</svg>'));
  const clip=el(defs,'clipPath',{id:'cell'});
  el(clip,'rect',{width:200,height:200});
  const paths={spark:'M-16 0L0 -1.6 6 0 0 1.6Z',petal:'M-8 0Q-1 -8 8 -4L5 0 8 4Q-1 8 -8 0',shard:'M-7 0L-1 -4 9 0 2 4Z',ember:'M-7 1Q1 -7 5 0Q1 5 -7 1',dust:'M0 -7L2 -1 6 0 1 1 0 7 -1 1 -6 0 -2 -1Z'};
  hits.forEach((hit,i)=>{
    const heavy=hit===last, weight=heavy?1:.54;
    const life=Math.min(heavy?510:245,duration-hit-5);
    const origin=el(camera,'g',{transform:'translate(615 211) rotate('+(i%2?-angle:angle)+')'});
    const smear=el(origin,'g',{fill:'url(#power)'});
    el(smear,'path',{d:'M-360 -24Q-118 -19 6 -6L58 0 -8 7Q-114 6 -300 36L-79 0ZM-280 -50L-4 -9 -63 -10Z',fill:ink});
    el(smear,'path',{d:'M-226 -9L4 -2 38 0 -6 2Z',fill:'white'});
    animate(smear,[{opacity:0,transform:'translateX(-120px) scale(.3)'},{opacity:.62,transform:'scale(1)',offset:.76},{opacity:0,transform:'scale(1.08)'}],hit-85,108);
    const punch=el(origin,'g');
    el(punch,'circle',{r:86,fill:'url(#radiance)'});
    el(punch,'path',{d:'M-141 0L-12 -4 -36 -40 -3 -12 0 -72 4 -8 22 -21 10 -3 144 0 9 3 35 38 3 8 0 66 -4 9 -34 22 -8 3Z',fill:'#fffbe5'});
    animate(punch,[{opacity:0},{opacity:weight,offset:.02},{opacity:.8*weight,offset:.47},{opacity:0}],hit-1,heavy?86:55);
    const viewport=el(origin,'g',{transform:'scale('+weight+') translate(-100 -100)','clip-path':'url(#cell)'});
    const strip=el(viewport,'use',{href:'#strip'});
    animate(strip,[{transform:'translateX(0px)'},{transform:'translateX(-1600px)'}],hit,Math.min(life,248),'steps(8,end)');
    animate(viewport,[{opacity:0},{opacity:.98,offset:.02},{opacity:.75,offset:.57},{opacity:0}],hit-1,Math.min(life,248));
    const reflection=el(base,'ellipse',{cx:615,cy:275,rx:171,ry:27,fill:'url(#radiance)'});
    animate(reflection,[{opacity:0},{opacity:.9,offset:.12},{opacity:0}],hit-10,life*.7);
    if(heavy){
      for(const [actor,strength] of [[target,1.58],[hero,melee?1.32:1.15]]){
        animate(actor,[{filter:'none'},{filter:'brightness('+strength+') drop-shadow(0 0 5px '+ink+')',offset:.17},{filter:'none'}],hit-16,180);
      }
    }
    const spray=el(camera,'g',{transform:'translate(615 211)'});
    trajectories(kind,hit*31,Math.round(max*weight),profiles[kind]).forEach(({frames,delay,life:span,size},j)=>{
      const p=el(spray,'g');
      el(p,'path',{d:paths[kind],fill:[ink,'white',accent][j%3],transform:'scale('+size+')'});
      animate(p,frames,hit+delay,(life-55)*span);
    });
  });
  const kick=compact?2:3;
  zoom.push(...[[0,'scale(1.15)'],[34,'translate('+kick+'px,-2px) scale(1.15)'],[68,'translate(-2px,1px) scale(1.13)'],[120,'scale(1.1)'],[duration-last,'scale(1)']].map(([t,transform])=>({offset:(last+t)/duration,transform})));
  if(['tide','bird','bolt','gold'].includes(id)){
    camera.setAttribute('transform-origin','420 86');
    zoom.forEach(frame=>frame.transform=frame.transform.replace(/scale\(([.0-9]+)\)/,(_,n)=>'scale('+(1+(Number(n)-1)*.52)+')'));
  }
  animate(camera,zoom,0,duration,'linear');
  return fx;
}
