// Sembunyikan tombol "Reservasi" melayang saat tombol reservasi utama terlihat,
// supaya tidak ada dua tombol yang sama di layar.
(function () {
  var fab = document.querySelector('.fab');
  var targets = document.querySelectorAll('.btn--yellow, .btn--felt');
  if (!fab || !targets.length || !('IntersectionObserver' in window)) return;

  var visible = new Set();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) visible.add(e.target); else visible.delete(e.target);
    });
    fab.classList.toggle('is-hidden', visible.size > 0);
  });
  targets.forEach(function (t) { io.observe(t); });
})();
