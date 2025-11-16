/* 酷炫层交互：卡片入场浮现 + 鼠标聚光（无依赖，兼容 swup 页面切换） */
(function () {
  function init() {
    var cards = document.querySelectorAll(
      '.home-article-item, .home-sidebar-container .sidebar-content, .home-sidebar-container .sidebar-links'
    );
    cards.forEach(function (card, i) {
      if (!card.classList.contains('cool-reveal')) {
        card.classList.add('cool-reveal');
        card.style.transitionDelay = Math.min(i * 70, 420) + 'ms';
      }
      if (!card.dataset.coolSpot) {
        card.dataset.coolSpot = '1';
        card.addEventListener('pointermove', function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
          card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
        });
      }
    });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('cool-in');
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.08 });
      cards.forEach(function (c) { io.observe(c); });
    } else {
      cards.forEach(function (c) { c.classList.add('cool-in'); });
    }
  }
  document.addEventListener('DOMContentLoaded', init);
  document.addEventListener('swup:pageView', init);
  if (document.readyState !== 'loading') init();
})();
