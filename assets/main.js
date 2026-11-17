// モバイルメニューの開閉のみ。JS無効時はCSS側でナビを常時表示する。
(function () {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('global-nav');
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // ページ内リンクを選んだら閉じる
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // PC幅に戻ったら開閉状態をリセット
  window.matchMedia('(min-width: 1081px)').addEventListener('change', function (mq) {
    if (mq.matches) setOpen(false);
  });
})();
