/* Build Your Own Agent landing page */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Hero orbit: scale the fixed 756px canvas to its box ---------- */
  var box = document.getElementById('orbitBox');
  var orbit = document.getElementById('orbit');
  var svg = document.getElementById('orbitLines');

  if (box && orbit) {
    var fit = function () { orbit.style.transform = 'scale(' + (box.clientWidth / 756) + ')'; };
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(box);
    else window.addEventListener('resize', fit);
  }

  /* ---------- Hero orbit: animated connector lines ---------- */
  if (orbit && svg) {
    var NS = 'http://www.w3.org/2000/svg';
    var tools = [].slice.call(orbit.querySelectorAll('.hub-tool'));
    var core = orbit.querySelector('.hub-core');
    var els = tools.map(function () {
      var g = document.createElementNS(NS, 'path'); g.setAttribute('class', 'glow');
      var p = document.createElementNS(NS, 'path');
      var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '3');
      svg.appendChild(g); svg.appendChild(p); svg.appendChild(c);
      return [g, p, c];
    });
    var visible = true;
    var running = false;

    var draw = function (t) {
      var ob = orbit.getBoundingClientRect();
      var cb = core.getBoundingClientRect();
      var cx = cb.left - ob.left + cb.width / 2;
      var cy = cb.top - ob.top + cb.height / 2;
      var r = cb.width / 2 + 8;
      svg.setAttribute('viewBox', '0 0 ' + ob.width + ' ' + ob.height);
      tools.forEach(function (el, i) {
        var dy = reduceMotion ? 0 : Math.sin(t / 1400 + i * 1.3) * 3.5;
        el.style.transform = 'translateY(calc(-50% + ' + dy.toFixed(2) + 'px))';
        var b = el.getBoundingClientRect();
        var left = el.classList.contains('l');
        var ex = left ? b.right - ob.left : b.left - ob.left;
        var ey = b.top - ob.top + b.height / 2;
        var a = Math.atan2(ey - cy, ex - cx);
        var sx = cx + Math.cos(a) * r;
        var sy = cy + Math.sin(a) * r;
        var mx = (sx + ex) / 2;
        var d = 'M' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
          ' C' + mx.toFixed(1) + ' ' + (sy + (ey - sy) * 0.15).toFixed(1) + ' ' +
          (mx + (left ? 12 : -12)).toFixed(1) + ' ' + ey.toFixed(1) + ' ' +
          ex.toFixed(1) + ' ' + ey.toFixed(1);
        els[i][0].setAttribute('d', d);
        els[i][1].setAttribute('d', d);
        els[i][2].setAttribute('cx', ex.toFixed(1));
        els[i][2].setAttribute('cy', ey.toFixed(1));
      });
    };

    var loop = function (t) {
      if (!visible) { running = false; return; }
      draw(t);
      requestAnimationFrame(loop);
    };
    var start = function () {
      if (running || reduceMotion) return;
      running = true;
      requestAnimationFrame(loop);
    };

    requestAnimationFrame(draw);
    if (reduceMotion) {
      window.addEventListener('resize', function () { draw(0); });
    } else if ('IntersectionObserver' in window) {
      // Only animate while the hero is on screen
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
      }).observe(orbit);
    } else {
      start();
    }
  }

  /* ---------- Google reviews: read more / show less ---------- */
  document.querySelectorAll('.gr-more').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.parentElement;
      var open = card.classList.toggle('open');
      btn.textContent = open ? 'Show less' : 'Read more';
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* ---------- Video testimonials: load YouTube only when clicked ---------- */
  document.querySelectorAll('.vt[data-yt]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (card.classList.contains('is-playing')) return;
      e.preventDefault();
      var link = card.querySelector('.vt-thumb');
      var frame = document.createElement('iframe');
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(card.dataset.yt) +
        '?autoplay=1&rel=0&playsinline=1';
      frame.title = card.dataset.title || 'Video testimonial';
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allowFullscreen = true;
      var holder = document.createElement('div');
      holder.className = 'vt-thumb';
      holder.appendChild(frame);
      link.replaceWith(holder);
      card.classList.add('is-playing');
      frame.focus();
    });
  });
})();
