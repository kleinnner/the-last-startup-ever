/* The Last Startup Ever — deck engine.
 * Full-window canvas, 14 scenes, named transitions, presenter notes, overview.
 * No dependencies. ~14 KB. Apache-2.0, Anticloud FZ LLE.
 */
(function () {
  'use strict';

  var W = 1600, H = 900;
  var DUR = 650;
  var EASE = function (x) { x = Math.max(0, Math.min(1, x)); return 1 - Math.pow(1 - x, 3); };

  var canvas, ctx, ui, progEl, idxEl, titleEl, notesEl, notesText, overEl, helpEl;
  var scenes = [], notes = [];
  var cur = 0, next = -1, t0 = 0, started = 0;
  var transStart = 0, transKind = 'fade', snap = null, newSnap = null;
  var playing = false, playTimer = null, paused = false, pausedAt = 0;
  var overview = false, help = false, showNotes = false;
  var idleTimer = null;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function dpr() { return Math.min(2, window.devicePixelRatio || 1); }

  function fit() {
    var w = window.innerWidth, h = window.innerHeight, d = dpr();
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    var s = Math.min(w / W, h / H);
    var ox = (w - W * s) / 2, oy = (h - H * s) / 2;
    ctx.setTransform(d * s, 0, 0, d * s, d * ox, d * oy);
    ctx.imageSmoothingEnabled = true;
    if (!newSnap) { newSnap = document.createElement('canvas'); }
    newSnap.width = canvas.width; newSnap.height = canvas.height;
  }

  function snapshot() {
    snap = document.createElement('canvas');
    snap.width = canvas.width;
    snap.height = canvas.height;
    snap.getContext('2d').drawImage(canvas, 0, 0);
  }

  function drawScene(i, t) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var d = dpr(), w = window.innerWidth, h = window.innerHeight;
    var s = Math.min(w / W, h / H), ox = (w - W * s) / 2, oy = (h - H * s) / 2;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.translate(ox, oy);
    ctx.scale(s, s);
    scenes[i].draw(ctx, { t: t, w: W, h: H, reduced: reduced });
    ctx.restore();
  }

  // --- transitions -----------------------------------------------------
  // Reveal transitions (line/daybreak/portal) keep the old frame underneath
  // and wipe the new one in; cover transitions keep the new frame underneath
  // and move the old one out.
  function composite(p) {
    var w = canvas.width, h = canvas.height;
    var e = EASE(Math.min(1, p));
    var reveal = (transKind === 'line' || transKind === 'daybreak' ||
                  transKind === 'portal');
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    if (reveal) {
      ctx.drawImage(snap, 0, 0);
      ctx.save();
      if (transKind === 'line') {
        ctx.beginPath(); ctx.rect(0, 0, w * e, h); ctx.clip();
      } else if (transKind === 'daybreak') {
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, Math.hypot(w, h) * e, 0, Math.PI * 2);
        ctx.clip();
      } else {
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.hypot(w, h) * 0.62 * e, 0, Math.PI * 2);
        ctx.clip();
      }
      ctx.drawImage(newSnap, 0, 0);
      ctx.restore();
      if (transKind === 'line') {
        ctx.fillStyle = 'rgba(110,168,255,.85)';
        ctx.fillRect(Math.max(0, w * e - 2), 0, 4, h);
      }
    } else if (transKind === 'fade') {
      ctx.globalAlpha = 1 - e;
      ctx.drawImage(snap, 0, 0);
      ctx.globalAlpha = 1;
    } else if (transKind === 'wash') {
      ctx.fillStyle = '#eef3ff';
      ctx.globalAlpha = Math.sin(Math.min(1, p) * Math.PI) * 0.92;
      ctx.fillRect(0, 0, w, h);
      ctx.globalAlpha = 1;
    } else if (transKind === 'fold') {
      var sh = Math.max(0.001, h * (1 - e));
      ctx.globalAlpha = 1 - e * 0.85;
      ctx.drawImage(snap, 0, (h - sh) / 2, w, sh);
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(7,9,14,' + (e * 0.55) + ')';
      ctx.fillRect(0, 0, w, h);
    } else if (transKind === 'slam') {
      var sc = 1 + e * 0.14;
      ctx.globalAlpha = 1 - e;
      ctx.translate(w / 2, h / 2);
      ctx.scale(sc, sc);
      ctx.drawImage(snap, -w / 2, -h / 2);
    } else if (transKind === 'tear') {
      var gap = h * 0.14 * e;
      ctx.globalAlpha = 1 - e * 0.15;
      ctx.drawImage(snap, 0, 0, w, h / 2, 0, -gap, w, h / 2);
      ctx.drawImage(snap, 0, h / 2, w, h / 2, 0, h / 2 + gap, w, h / 2);
    }
    ctx.restore();
  }

  // --- loop ------------------------------------------------------------
  function frame(now) {
    if (!started) started = now;
    var clock = paused ? pausedAt : now;
    var sceneT = (clock - t0) / 1000;
    if (reduced) { sceneT = 1.2; }
    var p = next >= 0 ? Math.max(0, Math.min(1, (now - transStart) / DUR)) : 1;

    if (next >= 0) {
      try { drawScene(next, (now - transStart) / 1000); } catch (err) { console.error(err); }
      if (newSnap) {
        var nc = newSnap.getContext('2d');
        nc.setTransform(1, 0, 0, 1, 0, 0);
        nc.clearRect(0, 0, newSnap.width, newSnap.height);
        nc.drawImage(canvas, 0, 0);
      }
      composite(p);
      if (p >= 1) {
        cur = next; next = -1; t0 = now; snap = null;
        chrome();
      }
    } else {
      try { drawScene(cur, sceneT); } catch (err) { console.error(err); }
    }
    requestAnimationFrame(frame);
  }

  // --- ui --------------------------------------------------------------
  function chrome() {
    progEl.style.width = ((cur + 1) / scenes.length * 100) + '%';
    idxEl.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(scenes.length).padStart(2, '0');
    titleEl.textContent = scenes[cur].title || '';
    if (showNotes) {
      notesText.textContent = scenes[cur].note || '';
      notesEl.classList.add('on');
    } else {
      notesEl.classList.remove('on');
    }
    document.body.classList.toggle('last', cur === scenes.length - 1);
    var pb = document.querySelector('[data-act="play"]');
    if (pb) { pb.textContent = playing ? 'Stop' : 'Play'; }
    if (location.hash !== '#' + (cur + 1)) {
      history.replaceState(null, '', '#' + (cur + 1));
    }
  }

  function go(i, kind) {
    if (overview) closeOverview();
    if (i < 0) i = 0;
    if (i >= scenes.length) i = scenes.length - 1;
    if (i === cur) { chrome(); return; }
    stopPlay();
    snapshot();
    transKind = kind || scenes[i].transition || 'fade';
    next = i;
    transStart = performance.now();
    if (reduced) { transStart = performance.now() - DUR; }
    chrome();
  }

  function step(d) {
    if (overview) return;
    var base = next >= 0 ? next : cur;
    go(base + d);
  }

  function toggleFull() {
    if (!document.fullscreenElement) {
      (document.documentElement.requestFullscreen || function () {}).call(document.documentElement);
    } else {
      document.exitFullscreen();
    }
  }

  function toggleNotes() {
    showNotes = !showNotes;
    chrome();
  }

  function toggleHelp() {
    help = !help;
    helpEl.classList.toggle('on', help);
  }

  function closeOverview() {
    overview = false;
    overEl.classList.remove('on');
    overEl.innerHTML = '';
  }

  function openOverview() {
    overview = true;
    overEl.innerHTML = '';
    overEl.classList.add('on');
    scenes.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      var c = document.createElement('canvas');
      c.width = 400; c.height = 225;
      var g = c.getContext('2d');
      g.save();
      g.scale(400 / W, 225 / H);
      s.draw(g, { t: 1.4, w: W, h: H, reduced: true });
      g.restore();
      b.appendChild(c);
      var lap = document.createElement('span');
      lap.className = 'lap';
      lap.textContent = String(i + 1).padStart(2, '0') + '  ' + (s.title || '');
      b.appendChild(lap);
      b.addEventListener('click', function () { go(i); });
      overEl.appendChild(b);
    });
  }

  function startPlay() {
    if (playing) { stopPlay(); return; }
    paused = false;
    go(0);
    playing = true;
    document.body.classList.add('playing');
    playTimer = setInterval(function () {
      if (cur >= scenes.length - 1) { stopPlay(); return; }
      go(cur + 1);
    }, 9000);
    chrome();
  }

  function stopPlay() {
    playing = false;
    document.body.classList.remove('playing');
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    chrome();
  }

  function togglePause() {
    if (paused) {
      t0 = performance.now() - pausedAt;
      paused = false;
      document.body.classList.remove('paused');
    } else {
      if (next >= 0) { return; }
      pausedAt = performance.now() - t0;
      paused = true;
      document.body.classList.add('paused');
    }
    var b = document.querySelector('[data-act="pause"]');
    if (b) { b.textContent = paused ? 'Resume' : 'Pause'; }
  }

  function idle() {
    document.body.classList.remove('idle');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () { document.body.classList.add('idle'); }, 2600);
  }

  // --- input -----------------------------------------------------------
  function key(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === ' ' || k === 'PageDown') { e.preventDefault(); step(1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); step(-1); }
    else if (k === 'Home') { e.preventDefault(); go(0); }
    else if (k === 'End') { e.preventDefault(); go(scenes.length - 1); }
    else if (k === 'f' || k === 'F') { toggleFull(); }
    else if (k === 'o' || k === 'O') { overview ? closeOverview() : openOverview(); }
    else if (k === 'n' || k === 'N') { toggleNotes(); }
    else if (k === 'p' || k === 'P') { startPlay(); }
    else if (k === 's' || k === 'S') { togglePause(); }
    else if (k === '?' || k === '/') { toggleHelp(); }
    else if (k === 'Escape') { stopPlay(); closeOverview(); if (help) toggleHelp(); }
    else if (k >= '1' && k <= '9') { go(parseInt(k, 10) - 1); }
  }

  function tap(e) {
    if (overview || help) return;
    var x = e.clientX / window.innerWidth;
    if (x < 0.28) step(-1);
    else if (x > 0.72) step(1);
  }

  function swipe() {
    var sx = 0, sy = 0;
    canvas.addEventListener('touchstart', function (e) {
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    canvas.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx;
      var dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  // --- boot ------------------------------------------------------------
  function init() {
    canvas = document.getElementById('stage');
    ctx = canvas.getContext('2d');
    ui = document.getElementById('ui');
    progEl = document.getElementById('prog');
    idxEl = document.getElementById('idx');
    titleEl = document.getElementById('title');
    notesEl = document.getElementById('notes');
    notesText = document.getElementById('notesText');
    overEl = document.getElementById('overview');
    helpEl = document.getElementById('help');

    scenes = window.DECK.scenes;
    fit();
    window.addEventListener('resize', fit);

    var h = parseInt((location.hash || '').replace('#', ''), 10);
    if (h >= 1 && h <= scenes.length) { cur = h - 1; }
    chrome();
    window.addEventListener('hashchange', function () {
      var n = parseInt((location.hash || '').replace('#', ''), 10);
      if (n >= 1 && n <= scenes.length && n - 1 !== cur) { go(n - 1); }
    });
    t0 = performance.now();
    requestAnimationFrame(frame);

    document.addEventListener('keydown', key);
    canvas.addEventListener('click', tap);
    swipe();
    document.addEventListener('mousemove', idle);
    ui.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var a = b.getAttribute('data-act');
      if (a === 'prev') step(-1);
      if (a === 'next') step(1);
      if (a === 'over') openOverview();
      if (a === 'notes') toggleNotes();
      if (a === 'full') toggleFull();
      if (a === 'help') toggleHelp();
      if (a === 'play') startPlay();
      if (a === 'pause') togglePause();
    });
    notesEl.addEventListener('click', function (e) {
      if (e.target.closest('[data-act="notes"]')) toggleNotes();
    });
    helpEl.addEventListener('click', toggleHelp);
    idle();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
