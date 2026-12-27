/* 星喵网页桌宠
   站立=待机/互动，坐姿=被点/打盹/贴边；不说话，只冒像素表情气泡。
   点击坐下冒气泡，双击小跳冒爱心，可拖动，贴边自动坐下，闲置打盹。 */
(function () {
  'use strict';
  if (window.__xmPet) return;
  window.__xmPet = true;

  var STAND = '/images/xingmiao-stand.png';
  var SIT = '/images/xingmiao-sit.png';
  var SYMBOLS = ['♥', '★', '♪', '♥♥', '★♪', '!?', '♥★'];
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init() {
    var recall = document.createElement('button');
    recall.id = 'xm-recall';
    recall.textContent = '🐾';
    recall.title = '叫星喵回来';
    recall.setAttribute('aria-label', '叫星喵回来');
    document.body.appendChild(recall);

    var pet = document.createElement('div');
    pet.id = 'xm-pet';
    pet.setAttribute('role', 'button');
    pet.setAttribute('aria-label', '星喵桌宠，点一点试试');
    pet.innerHTML =
      '<div class="xm-bubble"></div>' +
      '<div class="xm-bob"><img alt="星喵" draggable="false"></div>' +
      '<div class="xm-shadow"></div>' +
      '<button class="xm-close" aria-label="让星喵去休息">×</button>';
    document.body.appendChild(pet);

    var img = pet.querySelector('img');
    var bubble = pet.querySelector('.xm-bubble');
    var closeBtn = pet.querySelector('.xm-close');
    img.src = STAND;
    new Image().src = SIT; // 预载坐姿，切换不闪

    var state = 'stand'; // stand | sit | doze
    var bubbleTimer = null, sitTimer = null, idleTimer = null;
    var pos = null; // {x,y} 左上角；null=默认右下角

    try {
      var saved = JSON.parse(localStorage.getItem('xm-pet') || 'null');
      if (saved && saved.hidden) { pet.style.display = 'none'; recall.style.display = 'block'; }
      if (saved && typeof saved.x === 'number') pos = saved;
    } catch (e) { /* 忽略 */ }

    function save() {
      try {
        localStorage.setItem('xm-pet', JSON.stringify({
          hidden: pet.style.display === 'none',
          x: pos ? pos.x : undefined, y: pos ? pos.y : undefined
        }));
      } catch (e) { /* 忽略 */ }
    }

    function clampPos() {
      if (!pos) return;
      pos.x = Math.max(0, Math.min(pos.x, window.innerWidth - pet.offsetWidth));
      pos.y = Math.max(0, Math.min(pos.y, window.innerHeight - pet.offsetHeight));
    }
    function applyPos() {
      if (!pos) return;
      clampPos();
      pet.style.left = pos.x + 'px';
      pet.style.top = pos.y + 'px';
      pet.style.right = 'auto';
      pet.style.bottom = 'auto';
    }
    applyPos();

    function setState(next) {
      state = next;
      pet.classList.toggle('sitting', next !== 'stand');
      img.src = next === 'stand' ? STAND : SIT;
    }

    function showBubble(text, ms) {
      bubble.textContent = text;
      bubble.classList.add('show');
      clearTimeout(bubbleTimer);
      bubbleTimer = setTimeout(function () { bubble.classList.remove('show'); }, ms || 1600);
    }

    function hearts(n) {
      if (reduced) return;
      for (var i = 0; i < n; i++) {
        var h = document.createElement('span');
        h.className = 'xm-heart';
        h.textContent = i % 3 === 2 ? '★' : '♥';
        h.style.setProperty('--dx', (Math.random() * 56 - 28).toFixed(0) + 'px');
        h.style.setProperty('--rot', (Math.random() * 40 - 20).toFixed(0) + 'deg');
        h.style.animationDelay = (i * 90) + 'ms';
        pet.appendChild(h);
        setTimeout(function (el) { el.remove(); }, 1600 + i * 90, h);
      }
    }

    function armIdle() {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () {
        if (state === 'stand') { setState('doze'); showBubble('Z z z', 2600); }
      }, 25000);
    }
    armIdle();

    function interact() {
      clearTimeout(sitTimer);
      setState('sit');
      showBubble(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
      hearts(3);
      sitTimer = setTimeout(function () { setState('stand'); }, 2400);
      armIdle();
    }

    function hop() {
      if (reduced) { interact(); return; }
      clearTimeout(sitTimer);
      setState('stand');
      pet.classList.add('hopping');
      var start = performance.now(), dur = 460;
      var baseY = pos ? pos.y : null;
      function frame(t) {
        var p = Math.min(1, (t - start) / dur);
        var lift = Math.sin(p * Math.PI) * 34;
        pet.style.transform = 'translateY(' + (-lift).toFixed(1) + 'px)';
        if (p < 1) requestAnimationFrame(frame);
        else {
          pet.style.transform = '';
          pet.classList.remove('hopping');
          interact();
        }
      }
      requestAnimationFrame(frame);
      hearts(6);
    }

    /* 点击 / 双击 / 拖动 */
    var drag = null, moved = false, lastClick = 0;
    pet.addEventListener('pointerdown', function (e) {
      if (e.target === closeBtn) return;
      var r = pet.getBoundingClientRect();
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top, x0: e.clientX, y0: e.clientY };
      moved = false;
      pet.setPointerCapture(e.pointerId);
    });
    pet.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (!moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return;
      moved = true;
      pet.classList.add('dragging');
      if (state !== 'stand') setState('stand');
      pos = { x: e.clientX - drag.dx, y: e.clientY - drag.dy };
      applyPos();
    });
    pet.addEventListener('pointerup', function () {
      if (!drag) return;
      drag = null;
      pet.classList.remove('dragging');
      if (moved) {
        /* 贴边吸附 + 落地坐下 */
        var r = pet.getBoundingClientRect();
        if (r.left < 24) pos.x = 6;
        if (window.innerWidth - r.right < 24) pos.x = window.innerWidth - pet.offsetWidth - 6;
        if (window.innerHeight - r.bottom < 30) pos.y = window.innerHeight - pet.offsetHeight - 8;
        applyPos();
        setState('sit');
        showBubble('♪');
        clearTimeout(sitTimer);
        sitTimer = setTimeout(function () { setState('stand'); }, 2000);
        armIdle();
        save();
        return;
      }
      var now = Date.now();
      if (now - lastClick < 320) { lastClick = 0; hop(); }
      else { lastClick = now; interact(); }
    });
    pet.addEventListener('pointercancel', function () {
      drag = null;
      pet.classList.remove('dragging');
    });

    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      showBubble('Z z', 700);
      setTimeout(function () {
        pet.style.display = 'none';
        recall.style.display = 'block';
        save();
      }, 650);
    });
    recall.addEventListener('click', function () {
      pet.style.display = '';
      recall.style.display = 'none';
      setState('sit');
      showBubble('♥');
      hearts(4);
      clearTimeout(sitTimer);
      sitTimer = setTimeout(function () { setState('stand'); }, 2000);
      armIdle();
      save();
    });

    window.addEventListener('resize', applyPos);
    /* 页面切换（swup）后保持状态，不重复创建 */
    document.addEventListener('swup:contentReplaced', armIdle);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
