(() => {
  const endpoint = 'https://mantianxing-visits.yano236-mtx.workers.dev';
  window.visitEndpoint = endpoint;
  if (!endpoint) return;
  const exclude = 'mtx.exclude';
  const dayKey = 'mtx.day';
  const last = 'mtx.activity';
  const pending = 'mtx.pending';
  const interval = 1800000;
  const isAdmin = location.pathname.endsWith('/stats.html');
  const opt = document.createElement('button');
  opt.className = 'privacy';
  opt.type = 'button';
  document.body.append(opt);
  try {
    if(navigator.globalPrivacyControl || navigator.doNotTrack==='1') localStorage.setItem(exclude,'1');
    const label = () => {
      opt.textContent = localStorage.getItem(exclude) ? '本机不计入访问 · 恢复统计' : '匿名访问统计 · 本机退出';
    };
    label();
    opt.onclick = () => {
      if(localStorage.getItem(exclude)) localStorage.removeItem(exclude);
      else localStorage.setItem(exclude,'1');
      label();
    };
    window.addEventListener('storage',label);
    if(isAdmin || !endpoint || !['jiangmanman.love','www.jiangmanman.love'].includes(location.hostname)) return;
    let lastEvent=0;
    async function activity(){
      const now=Date.now();
      if(document.hidden || localStorage.getItem(exclude) || now-lastEvent<10000) return;
      lastEvent=now;
      const prev=Number(localStorage.getItem(last));
      const day=new Date(now+28800000).toISOString().slice(0,10);
      const first = localStorage.getItem(dayKey)!==day;
      if(!first && prev && now-prev>=0 && now-prev<interval){ localStorage.setItem(last,String(now));return; }
      if(now-Number(localStorage.getItem(pending))<12000) return;
      localStorage.setItem(pending,String(now));
      try {
        const res=await fetch(endpoint+'/visit'+(first?'?first=1':''),{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,signal:AbortSignal.timeout(9000)});
        if(res.ok){localStorage.setItem(last,String(now));localStorage.setItem(dayKey,day)}
      } catch {} finally {localStorage.removeItem(pending)}
    }
    for(const event of ['pageshow','focus','pointerdown','keydown','scroll','visibilitychange']) window.addEventListener(event,activity,{passive:true});
    activity();
  } catch {opt.textContent='本机未启用统计';opt.disabled=true}
})();
