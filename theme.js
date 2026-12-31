(() => {
  const header = document.createElement('header');
  header.className = 'star-nav';
  header.innerHTML = `
    <a class="brand" href="index.html" aria-label="曼天星首页"><img src="img/xiaomantou.png" width="50" height="50" alt="">曼天星</a>
    <nav aria-label="主导航">
      <a href="index.html">主页</a>
      <a href="game.html">小游戏</a>
      <a href="heart.html">金博的心</a>
      <a href="message.html">递纸条</a>
      <a data-festival-link href="birthday-countdown.html">生日倒计时</a>
    </nav>`;
  document.body.prepend(header);
  window.applyFestivalLinks();
  const page = location.pathname.split("/").pop() || "index.html";
  for (const link of header.querySelectorAll('a')) {
    if (link.getAttribute('href') === page || (page === 'birthday.html' && link.hasAttribute('data-festival-link'))) {
      link.setAttribute('aria-current', 'page');
    }
  }
})();
const visitsScript = document.createElement('script');
visitsScript.src = 'visits.js';
document.head.append(visitsScript);
