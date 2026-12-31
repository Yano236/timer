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
    let lastEvent=0, pageLoaded=false;
    async function activity(){
      const now=Date.now();
      if(document.hidden || localStorage.getItem(exclude) || now-lastEvent<10000) return;
      lastEvent=now;
      const prev=Number(localStorage.getItem(last));
      const day=new Date(now+28800000).toISOString().slice(0,10);
      const first = localStorage.getItem(dayKey)!==day;
      const view = !pageLoaded;
      pageLoaded = true;
      const active = !first && prev && now>=prev && now-prev<interval;
      const session = !active && now-Number(localStorage.getItem(pending))>=12000;
      if(active) localStorage.setItem(last,String(now));
      if(!session && !view) return;
      if(session) localStorage.setItem(pending,String(now));
      const params = new URLSearchParams({view:view?'1':'0',session:session?'1':'0',first:first && session?'1':'0'});
      try {
        const res=await fetch(endpoint+'/visit?'+params,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true});
        if(res.ok && session){localStorage.setItem(last,String(now));localStorage.setItem(dayKey,day)}
      } catch {} finally {
        if(session && localStorage.getItem(pending)===String(now))localStorage.removeItem(pending);
      }
    }
    for(const event of ['pageshow','focus','pointerdown','keydown','scroll','visibilitychange']) window.addEventListener(event,activity,{passive:true});
    activity();
  } catch {opt.textContent='本机未启用统计';opt.disabled=true}
})();
