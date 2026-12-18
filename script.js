// タブの光と影を、カーソル（スマホは指）の位置に合わせて動かす。
// やっていること: タブの中のどこを触っているかを CSS の変数（--x / --y / --sx / --sy）に入れるだけ。外と通信しない・何も記録しない。
const tabs = document.querySelectorAll('.tab');

// 光の中心（--x / --y）と、影の向き（--sx / --sy。光と反対側へ伸ばす）
function move(tab, clientX, clientY) {
  const box = tab.getBoundingClientRect();
  const x = clientX - box.left;
  const y = clientY - box.top;
  tab.style.setProperty('--x', x + 'px');
  tab.style.setProperty('--y', y + 'px');
  tab.style.setProperty('--sx', ((box.width / 2 - x) / box.width * 24).toFixed(1) + 'px');
  tab.style.setProperty('--sy', (8 + (box.height / 2 - y) / box.height * 16).toFixed(1) + 'px');
}

tabs.forEach((tab) => {
  tab.addEventListener('pointermove', (e) => move(tab, e.clientX, e.clientY));

  // スマホ: 触れたタブを 1.2 秒だけ光らせる（.on）
  tab.addEventListener('touchstart', (e) => {
    const p = e.touches[0];
    move(tab, p.clientX, p.clientY);
    document.querySelectorAll('.tab.on').forEach((other) => other.classList.remove('on'));
    tab.classList.add('on');
    clearTimeout(tab.offTimer);
    tab.offTimer = setTimeout(() => tab.classList.remove('on'), 1200);
  }, { passive: true });
});
