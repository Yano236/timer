// A fixed seed keeps the same sky on resize.
function paintSky() {
  const canvas = document.getElementById('night-sky');
  const ctx = canvas.getContext('2d');
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = w * scale;
  canvas.height = h * scale;
  ctx.scale(scale, scale);
  let seed = 1228;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < w*h/1800; i++) {
    const x = random()*w, y = random()*h*.88;
    const r = random()**4*1.4+.45;
    ctx.fillStyle = i%4 ? '#fff8e8' : '#ffcf95';
    ctx.globalAlpha = (.25+random()*.75)*(Math.abs(x-w/2)<w*.25 ? .46 : 1);
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
    if (r>1.68) {
      ctx.beginPath();
      ctx.moveTo(x,y-8);
      ctx.quadraticCurveTo(x+1,y,x+6,y);
      ctx.quadraticCurveTo(x,y,x,y+8);
      ctx.quadraticCurveTo(x-1,y,x-6,y);
      ctx.quadraticCurveTo(x,y,x,y-8);
      ctx.fill();
    }
  }
  ctx.globalAlpha=1;
  for(const [u,v] of [[.16,.35],[.94,.23],[.85,.62]]) {
    const x=w*u,y=h*v,len=Math.min(120,w*.15);
    const trail=ctx.createLinearGradient(x,y,x-len,y+len*.55);
    trail.addColorStop(0,'#fff0'); trail.addColorStop(1,'#ffebca');
    ctx.fillStyle=trail;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-len,y+len*.55);
    ctx.lineTo(x-len+4,y+len*.55);ctx.fill();
  }
  const horizon=h*.88;
  for(let layer=0;layer<3;layer++){
    if(layer===1){
      const lake=ctx.createLinearGradient(0,horizon,0,h);
      lake.addColorStop(0,'#ffbdac');lake.addColorStop(1,'#414779');
      ctx.fillStyle=lake;
      ctx.fillRect(0,horizon,w,h);
      for(let i=0;i<95;i++){
        ctx.fillStyle='#ffe6ae60';
        ctx.fillRect(w*(.5+(random()-.5)*random()*.45),horizon+random()*h*.12,random()*w*.06,1);
      }
    }
    ctx.fillStyle=['#706093','#484575','#24294f'][layer];
    ctx.beginPath();ctx.moveTo(0,h);
    for(let x=0;x<=w+2;x+=2){
      const t=x/w;
      const ridge=Math.abs(t-.5)*(.24+.09*layer)+.022*Math.sin(17*t+layer*4)+.009*Math.cos(38*t+layer);
      ctx.lineTo(x,horizon+h*(.092*layer-.02-ridge)+random()*3);
    }
    ctx.lineTo(w,h);ctx.fill();
  }
  // Silhouettes of the pines along the near shore.
  ctx.fillStyle='#151c3d';
  for(let i=0;i<Math.min(w/3,360);i++){
    const x=w*random(), size=h*(.09+random()*.27)*Math.abs(x/w-.5);
    for(let j=0;j<5;j++){
      const y=h-size*(1-j*.16), r=size*(.06+j*.025);
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-r,y+size*.4);
      ctx.lineTo(x+r,y+size*.4);ctx.fill();
    }
  }
}
paintSky();
window.addEventListener('resize',paintSky);
