(function () {
  var root = document.documentElement;
  root.classList.add('js');

  // Phone menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    var setMenu = function (open) {
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close' : 'Menu';
      nav.classList.toggle('open', open);
    };
    btn.addEventListener('click', function () {
      setMenu(btn.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('header.top')) setMenu(false);
    });
  }

  // Ease content in as it scrolls into view. Anything already on screen is left alone,
  // and anything above the bottom of the screen always shows, even after a big jump.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var waiting = [];
    document.querySelectorAll('main section > .wrap > *:not(.log):not(.projects), .log > *, .projects > *, .next > .wrap').forEach(function (el) {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('ease'); waiting.push(el); }
    });
    var reveal = function () {
      waiting = waiting.filter(function (el) {
        if (el.getBoundingClientRect().top > innerHeight - 30) return true;
        el.classList.add('in');
        return false;
      });
    };
    addEventListener('scroll', reveal, { passive: true });
    addEventListener('resize', reveal);
    addEventListener('load', reveal);
  }

  // Section bar on the project page: highlight where you are
  var jump = document.querySelector('.jump');
  if (jump) {
    var row = jump.querySelector('.wrap');
    var links = Array.prototype.slice.call(jump.querySelectorAll('a'));
    var parts = links.map(function (a) { return document.querySelector(a.hash); });
    var now = null;
    var mark = function () {
      var hit = null;
      parts.forEach(function (p, i) { if (p.getBoundingClientRect().top < 200) hit = links[i]; });
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) hit = links[links.length - 1];
      if (hit === now) return;
      if (now) now.removeAttribute('aria-current');
      if (hit) {
        hit.setAttribute('aria-current', 'true');
        row.scrollTo({ left: hit.offsetLeft - (row.clientWidth - hit.offsetWidth) / 2 });
      }
      now = hit;
    };
    addEventListener('scroll', mark, { passive: true });
    addEventListener('hashchange', mark);
    mark();
  }

  // Click a screenshot to see it full size. Without JS the link just opens the image.
  var shots = document.querySelectorAll('a.shot');
  if (!shots.length || !window.HTMLDialogElement) return;
  var box = document.createElement('dialog');
  box.className = 'viewer';
  box.setAttribute('aria-label', 'Screenshot');
  box.innerHTML = '<button type="button" class="viewer-close">Close</button><div class="viewer-pan"><img alt=""></div>';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  shots.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var small = a.querySelector('img');
      big.src = a.href;
      big.alt = small.alt;
      var w = Number(small.getAttribute('width')), h = Number(small.getAttribute('height'));
      big.classList.toggle('wide', w > 1000);
      big.classList.toggle('tall', h > w * 2);
      box.showModal();
      root.classList.add('viewing');
      box.querySelector('.viewer-pan').scrollTo(0, 0);
    });
  });
  var unlock = function () { root.classList.remove('viewing'); };
  var shut = function () { box.close(); unlock(); };
  box.querySelector('.viewer-close').addEventListener('click', shut);
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.className === 'viewer-pan') shut();
  });
  box.addEventListener('close', unlock); // Esc key
})();
