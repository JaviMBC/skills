// Fixed seed per attack keeps replay, seeking and slow motion identical.
function trajectories(kind, seed, count, profile) {
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  return Array.from({length:count}, (_,i)=>{
    const a=2*Math.PI*i/count + random()*.23;
    const v=75+random()*151, vx=Math.cos(a)*v;
    const vy=Math.sin(a)*v*profile.spread+profile.lift+vx*profile.slope;
    const frames=Array.from({length:9},(_,j)=>{
      const t=j/8, x=vx*t, y=vy*t+profile.gravity*t*t;
      const rotation=kind==='spark'? Math.atan2(vy+2*profile.gravity*t,vx)*180/Math.PI : a*57+profile.spin*t;
      return {offset:t,opacity:j===0?0:Math.min(1,2.1*(1-t)),
        transform:'translate('+x.toFixed(2)+'px,'+y.toFixed(2)+'px) rotate('+rotation.toFixed(2)+'deg) scale('+(1-t*.84)+')'};
    });
    return {frames,delay:Math.floor(random()*55),life:.58+random()*.42,size:.55+random()*.84};
  });
}
