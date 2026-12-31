(() => {
  const intro = document.querySelector('#intro');

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tunnel = intro.querySelector('.tunnel');
  const star = intro.querySelector('.secret');
  let finished = false;
  let started = false;

  function revealHeart() {
    if (started) return;
    started = true;
    document.body.classList.add('revealing');
    if (typeof renderer !== 'undefined') renderer.setAnimationLoop(render);
  }

  function finish() {
    if (finished) return;
    finished = true;
    revealHeart();
    document.body.classList.remove('entering','playing','revealing');
    intro.remove();
    if (typeof heartSpin !== 'undefined') heartSpin.play();
    heartMessages.enabled = true;
  }

  if (reduced) return finish();
  document.querySelector('#skip').onclick = finish;
  for (let i=0; i<96; i++) {
    const streak = document.createElement('i');
    streak.style.setProperty('--angle', (i*137.5)+'deg');
    streak.style.setProperty('--radius', (30+Math.random()*180)+'px');
    streak.style.setProperty('--delay', (1.45+Math.random()*.75)+'s');
    tunnel.append(streak);
  }
  const sun = new Image();
  sun.src = 'img/sun-emotions.png';
  Promise.allSettled([sun.decode(),star.decode()]).then(() => {
    if (finished) return;
    document.body.classList.add('playing');
    setTimeout(revealHeart, 2630);
    star.addEventListener('animationend',finish,{once:true});
    setTimeout(finish,4700);
  });
})();
