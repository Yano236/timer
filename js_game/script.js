const sun = document.querySelector('#mainImage');
const question = document.querySelector('#question');
const yes = document.querySelector('#yes');
const no = document.querySelector('#no');
const invitation = question.textContent;
const reactions = [
  ['满怀期待', invitation],
  ['惊讶地睁大眼睛', '诶？一颗星星也不看吗？'],
  ['有点失落', '那……只看五分钟呢？'],
  ['委屈地撇嘴', '我连要许的愿都想好了。'],
  ['眼里泛起泪光', '小太阳今天有点多云。'],
  ['掉了一滴眼泪', '咦，太阳底下怎么下雨了？'],
  ['两行眼泪', '糟糕，变成太阳雨了。'],
  ['哇哇大哭', '好吧，今晚我替你多看两颗。'],
  ['开心得笑弯了眼', '我抽到头等蒋啦！']
];
const noTexts = ['？你认真的吗…', '要不再想想？', '不许选这个！', '我会很伤心…', '不行:('];
let refusals = 0;
function showSun(index) {
  const [expression, line] = reactions[index];
  sun.style.backgroundPosition = (index % 3 * 50) + '% ' + (Math.floor(index / 3) * 50) + '%';
  sun.setAttribute('aria-label', expression + '的小太阳');
  question.textContent = line;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sun.getAnimations().forEach(animation => animation.cancel());
    sun.animate([{ transform: 'scale(.92) rotate(-5deg)' }, { transform: 'scale(1.04) rotate(3deg)' },
      { transform: 'none' }], {duration: 360, easing: 'ease-out'});
  }
}
no.addEventListener('click', () => {
  refusals++;
  showSun(Math.min(refusals, reactions.length - 2));
  no.textContent = noTexts[Math.min(refusals, noTexts.length) - 1];
  // 表情停在大哭，按钮独立增长。后期放慢增速，给小屏幕留空间。
  const growth = Math.min(refusals, 12) + Math.log2(1 + Math.max(0, refusals - 12));
  yes.style.setProperty('--growth', growth);
});
yes.addEventListener('click', () => {
  showSun(reactions.length - 1);
  document.querySelector('.sender').textContent = '小太阳放晴啦';
  document.querySelector('.buttons').hidden = true;
  document.querySelector('.return-home').hidden = false;
});
