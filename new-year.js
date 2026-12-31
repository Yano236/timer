(() => {
  const midnight = Date.parse('2027-01-01T00:00:00+08:00');
  const $ = selector => document.querySelector(selector);
  const clock = $('#clock'), letter = $('dialog'), sky = $('#fireworks');
  const ctx = sky.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width, height, particles = [], running = false, last = 0, started = false;
  function resize() {
    width = sky.clientWidth;
    height = sky.clientHeight;
    const dpr = Math.min(devicePixelRatio,2);
    sky.width = width*dpr;
    sky.height = height*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  resize();
  window.addEventListener('resize',resize);
  const colors = ['#ffd48b','#ffa1a8','#a8dbff','#d8aaff','#9effdc'];
  function bloom(x,y,color,heart=false) {
    const scale = Math.min(width*.24,height*.16,145);
    for(let i=0;i<105;i++){
      const a = i/105*Math.PI*2, s = (i%3 ? .82+Math.random()*.18 : .24+Math.random()*.48)*scale*1.95;
      let vx = Math.cos(a)*s, vy = Math.sin(a)*s;
      if(heart){
        vx = Math.sin(a)**3*s;
        vy = -(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*s/16;
      }
      particles.push({x,y,vx,vy,age:0,life:1.35+Math.random()*.85,color:i%5===0?'#fff8d7':color});
    }
    if(particles.length>1600) particles.splice(0,particles.length-1600);
    if(!running){running=true;last=performance.now();requestAnimationFrame(frame)}
  }
  function frame(now) {
    const dt = Math.min(.05,(now-last)/1000);
    last = now;
    ctx.clearRect(0,0,width,height);
    ctx.globalCompositeOperation='lighter';
    for(const p of particles){
      p.age+=dt;
      const drag = Math.exp(-1.6*dt);
      p.vx*=drag;
      p.vy=p.vy*drag+48*dt;
      p.x+=p.vx*dt; p.y+=p.vy*dt;
      ctx.globalAlpha=Math.max(0,1-p.age/p.life)**1.4;
      ctx.strokeStyle=ctx.fillStyle=p.color;
      ctx.lineWidth=1.3;
      ctx.beginPath(); ctx.moveTo(p.x,p.y);
      ctx.lineTo(p.x-p.vx*.095,p.y-p.vy*.095);ctx.stroke();
      ctx.fillRect(p.x-1,p.y-1,2,2);
      ctx.globalAlpha*=.15;
      ctx.beginPath();ctx.arc(p.x,p.y,4,0,2*Math.PI);ctx.fill();
    }
    particles=particles.filter(p=>p.age<p.life);
    running=particles.length>0;
    if(running) requestAnimationFrame(frame);
    else ctx.clearRect(0,0,width,height);
  }
  let count=0;
  function launch(heart=false){
    const x=width*(count%2 ? .84 : .16), y=height*(.23+Math.random()*.34);
    bloom(x,y,colors[count++%colors.length],heart);
  }
  const wishes=['愿小曼头每天都能睡个好觉。','这朵叫「头等蒋」，只放给你看。','愿你想见的人，刚好也想见你。','小曼酱，下一朵给你许愿。','把今年最后一点好运分给你。'];
  let wish=0;
  $('#light').onclick=()=>{
    launch(true);
    $('#hint').textContent=wishes[wish++%wishes.length];
  };
  $('#read').onclick=()=>letter.showModal();
  document.addEventListener('click',event=>{
    if(!event.target.closest('button,a,dialog,header')) bloom(event.clientX,event.clientY,colors[count++%colors.length]);
  });
  function celebrate(){
    started=true;
    document.body.classList.add('done');
    $('h1').textContent='小曼头，新年快乐！';
    $('#line').textContent='今年的第一朵烟花，送给蒋曼。';
    clock.textContent='2027';
    $('#read').hidden=false;
    $('#hint').textContent='去年认识的你，今年也想见。';
    wishes[4]='新年的好运，分给你一大半。';
    applyFestivalLinks();
    if(!calm) for(let i=0;i<12;i++) setTimeout(()=>launch(i%3===0),i*260);
    setTimeout(()=>{if(!letter.open && !document.hidden)letter.showModal()},calm?0:3850);
  }
  function tick(){
    const n=Math.ceil((midnight-Date.now())/1000);
    if(n<=0){if(!started)celebrate();return}
    const units = [Math.floor(n/3600),Math.floor(n/60)%60,n%60];
    const value = n<=10 ? String(n) : units.map(v=>String(v).padStart(2,'0')).join(':');
    if(clock.textContent!==value){
      clock.textContent=value;
      if(n<=10){
        $('#line').textContent='一起倒数，迎接 2027';
        if(!calm) launch();
      }
    }
  }
  tick();
  const timer=setInterval(()=>{tick();if(started) clearInterval(timer)},200);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
  if(!calm){
    if(!started){launch();setTimeout(()=>launch(),500)}
    setInterval(()=>{if(!document.hidden && !letter.open)launch()},2700);
  }
})();
