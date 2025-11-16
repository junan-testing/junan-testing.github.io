/* 轻量增强：给外部链接加标识，保持简洁不引入依赖 */
(function () {
  function tagExternalLinks() {
    document.querySelectorAll('.markdown-body a[href^="http"]').forEach(function (a) {
      if (a.hostname !== window.location.hostname) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      }
    });
  }
  document.addEventListener('DOMContentLoaded', tagExternalLinks);
  document.addEventListener('swup:pageView', tagExternalLinks);
})();
