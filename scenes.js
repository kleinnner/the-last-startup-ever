/* The Last Startup Ever — scenes.
 * Thirteen procedural scenes, no images, no libraries. Apache-2.0.
 */
(function () {
  'use strict';

  var INK = '#f4f7fd', MUT = '#93a0b5', DIM = '#5b677a';
  var BLUE = '#6ea8ff', VIOLET = '#b18cff', CORAL = '#ff9f7a';
  var FONT = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
  var MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  var WORLD = new Image();
  WORLD.src = 'world.jpg';

  function ease(x) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 3); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  function text(ctx, s, x, y, size, weight, color, align, track) {
    ctx.save();
    ctx.font = (weight || 400) + ' ' + size + 'px ' + FONT;
    ctx.fillStyle = color || INK;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    if (track && 'letterSpacing' in ctx) { ctx.letterSpacing = track + 'px'; }
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  function mono(ctx, s, x, y, size, color, align) {
    ctx.save();
    ctx.font = '600 ' + size + 'px ' + MONO;
    ctx.fillStyle = color || MUT;
    ctx.textAlign = align || 'left';
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  function line(ctx, x1, y1, x2, y2, color, width) {
    ctx.save();
    ctx.strokeStyle = color || 'rgba(147,160,181,.25)';
    ctx.lineWidth = width || 1;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function bg(ctx, w, h, a, b) {
    var g = ctx.createRadialGradient(w * 0.2, -h * 0.1, 0, w * 0.2, -h * 0.1, w);
    g.addColorStop(0, a || '#16233c');
    g.addColorStop(0.55, '#0a0e16');
    g.addColorStop(1, '#07090e');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    if (b) {
      var g2 = ctx.createRadialGradient(w * 0.92, 0, 0, w * 0.92, 0, w * 0.7);
      g2.addColorStop(0, b);
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function grain(ctx, w, h, t) {
    ctx.save();
    ctx.globalAlpha = 0.04;
    for (var i = 0; i < 140; i++) {
      var x = rnd(i * 3.1) * w;
      var y = (rnd(i * 7.7) * h + t * (6 + rnd(i) * 14)) % h;
      ctx.fillStyle = i % 3 ? '#ffffff' : '#6ea8ff';
      ctx.fillRect(x, y, 1.2, 1.2);
    }
    ctx.restore();
  }

  function kicker(ctx, s, x, y, color) {
    text(ctx, s.toUpperCase(), x, y, 13, 700, color || MUT, 'left', 3.4);
  }

  function gradientText(ctx, s, x, y, size, weight, align) {
    var g = ctx.createLinearGradient(x - 400, y - size, x + 500, y + size * 0.2);
    g.addColorStop(0, BLUE);
    g.addColorStop(0.55, VIOLET);
    g.addColorStop(1, CORAL);
    ctx.save();
    ctx.font = weight + ' ' + size + 'px ' + FONT;
    ctx.fillStyle = g;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '-2px';
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  // 1 -------------------------------------------------------------------
  function SceneTitle() {}
  SceneTitle.prototype = {
    title: 'The Last Startup Ever',
    transition: 'fade',
    note: 'Open cold. No throat-clearing. This is the estate, the models and the ask, in fourteen scenes.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#182742', 'rgba(120,80,220,.18)');
      // starfield
      for (var i = 0; i < 90; i++) {
        var x = rnd(i) * w, y = rnd(i + 99) * h;
        var a = 0.15 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.8 + i));
        ctx.fillStyle = 'rgba(200,220,255,' + a * 0.5 + ')';
        ctx.fillRect(x, y, 1.4, 1.4);
      }
      kicker(ctx, 'Anticloud · Dubai · 2026', 120, 120);
      var p = ease(clamp(t / 1.2, 0, 1));
      ctx.globalAlpha = p;
      text(ctx, 'The Last', 116, 330, 132, 800, INK, 'left', -6);
      gradientText(ctx, 'Startup', 112, 470, 168, 800, 'left');
      text(ctx, 'Ever.', 116, 610, 132, 800, INK, 'left', -6);
      ctx.globalAlpha = 1;
      var lw = ease(clamp(t / 1.6, 0, 1)) * 420;
      line(ctx, 120, 660, 120 + lw, 660, 'rgba(110,168,255,.7)', 2);
      text(ctx, 'A public data estate, three model lines, and the press to prove it.', 120, 716, 24, 400, MUT);
      mono(ctx, '13 scenes · press P to play', 120, 792, 14, DIM);
      grain(ctx, w, h, t);
    }
  };

  // 2 -------------------------------------------------------------------
  function SceneRented() {}
  SceneRented.prototype = {
    title: 'Data is rented',
    transition: 'tear',
    note: 'The problem is not that data is expensive. It is that access can be repriced, rate-limited or withdrawn after you have built on it.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#241726', 'rgba(255,120,90,.10)');
      kicker(ctx, 'The problem', 120, 140);
      text(ctx, 'Data is rented.', 116, 300, 104, 800, INK, 'left', -4);
      text(ctx, 'So is the model.', 116, 396, 104, 800, 'rgba(244,247,253,.22)', 'left', -4);
      var rows = [
        ['per seat', '$ / month'],
        ['per query', 'rate limit'],
        ['per 1M tokens', 'contract'],
        ['annual', 'renewal'],
        ['export', 'not included']
      ];
      var y0 = 500;
      rows.forEach(function (r, i) {
        var y = y0 + i * 58;
        var off = Math.sin(t * 0.7 + i) * 6;
        ctx.save();
        ctx.globalAlpha = 0.9 - i * 0.1;
        roundRect(ctx, 820, y + off, 640, 44, 10);
        ctx.fillStyle = 'rgba(255,255,255,.035)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.09)';
        ctx.stroke();
        mono(ctx, r[0], 844, y + 29 + off, 15, MUT);
        mono(ctx, r[1], 1140, y + 29 + off, 15, 'rgba(255,120,90,.8)');
        line(ctx, 1140, y + 22 + off, 1400, y + 22 + off, 'rgba(255,120,90,.5)', 2);
        ctx.restore();
      });
      text(ctx, 'Every dataset you do not own can be repriced, rate-limited', 120, 730, 26, 400, MUT);
      text(ctx, 'or switched off after you have built on it.', 120, 764, 26, 400, MUT);
      grain(ctx, w, h, t);
    }
  };

  // 3 -------------------------------------------------------------------
  function SceneEstate() {}
  SceneEstate.prototype = {
    title: 'The estate',
    transition: 'wash',
    note: 'Four hundred and twenty-four million records across sixty-two origins, read-only, each with a source and a licence. The count is measured, not projected.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#14243a', 'rgba(60,140,255,.10)');
      for (var gx = 0; gx < 16; gx++) line(ctx, gx * 110, 0, gx * 110, h, 'rgba(110,168,255,.045)');
      for (var gy = 0; gy < 9; gy++) line(ctx, 0, gy * 110, w, gy * 110, 'rgba(110,168,255,.045)');
      kicker(ctx, 'What we built', 120, 140);
      text(ctx, 'So we built the estate.', 116, 240, 68, 750, INK, 'left', -3);
      var p = ease(clamp(t / 2.2, 0, 1));
      var n = 424 * p;
      gradientText(ctx, (n < 424 ? n.toFixed(0) : '424') + 'M', 108, 520, 220, 800, 'left');
      text(ctx, '424,250,507 records across 62 read-only origins, each with a source and a licence', 120, 580, 22, 400, MUT);
      var stats = [['62', 'services'], ['245', 'countries'], ['30', 'lanes'], ['383', 'papers']];
      stats.forEach(function (s, i) {
        var x = 120 + i * 300;
        text(ctx, s[0], x, 730, 54, 800, INK);
        text(ctx, s[1], x, 764, 17, 500, MUT);
      });
      mono(ctx, 'measured 2026-11-29 · live row counts, not projections', 120, 830, 13, DIM);
      grain(ctx, w, h, t);
    }
  };

  // 3b ------------------------------------------------------------------
  function SceneChart() {}
  SceneChart.prototype = {
    title: 'Records by origin',
    transition: 'wash',
    note: 'Nine origins, one bar each. The number is the live row count, the word after it is what one record is. Read the long bars first: Git and patents are the two the estate is built on.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#0e1a2c', 'rgba(110,168,255,.10)');
      kicker(ctx, 'What we serve', 120, 120);
      text(ctx, 'Records served, by origin.', 116, 210, 58, 750, INK, 'left', -3);
      text(ctx, 'Bar length is the live row count on 2026-11-29. The word after each number is what one record is.', 120, 252, 20, 400, MUT);
      var rows = [
        ['Git', '100,081,302 repositories', 100.081302],
        ['Patents', '93,406,537 patent records', 93.406537],
        ['Defense', '47,541,105 awards', 47.541105],
        ['PubMed', '39,984,988 citations', 39.984988],
        ['Codex', '34,449,765 documents', 34.449765],
        ['EDGAR', '17,694,076 filings', 17.694076],
        ['Research', '17,069,235 papers', 17.069235],
        ['Books', '15,833,390 volumes', 15.833390],
        ['Geo', '13,731,715 places', 13.731715]
      ];
      var x0 = 470, x1 = 1060, top = 322, gap = 50, max = 100;
      var base = top + rows.length * gap;
      [0, 25, 50, 75, 100].forEach(function (v) {
        var x = x0 + (x1 - x0) * v / max;
        line(ctx, x, top - 22, x, base - 18, v ? 'rgba(147,160,181,.13)' : 'rgba(147,160,181,.38)', 1);
        mono(ctx, v === 0 ? '0' : v + 'M', x, base + 28, 12, DIM, 'center');
      });
      var p = ease(clamp((t - 0.25) / 1.7, 0, 1));
      rows.forEach(function (r, i) {
        var y = top + i * gap;
        text(ctx, r[0], 412, y + 19, 20, 600, INK, 'right');
        var bw = Math.max(2, (r[2] / max) * (x1 - x0) * p);
        roundRect(ctx, x0, y, bw, 26, 6);
        ctx.fillStyle = i < 4 ? BLUE : 'rgba(110,168,255,.42)';
        ctx.fill();
        text(ctx, r[1], x0 + bw + 16, y + 20, 17, 600, i < 4 ? INK : MUT);
      });
      text(ctx, 'Every bar is one read-only origin with its own sitemap, llms.txt and record route.', 120, 858, 20, 400, MUT);
      mono(ctx, '62 origins · 424,250,507 records · measured 2026-11-29', 120, 884, 13, DIM);
      grain(ctx, w, h, t);
    }
  };

  // 4 -------------------------------------------------------------------
  function SceneDoors() {}
  SceneDoors.prototype = {
    title: '62 doors',
    transition: 'fold',
    note: 'Each corpus is a separate origin: its own sitemap, its own llms.txt, its own record route. One host can fail without taking the estate down.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#101b2e');
      kicker(ctx, 'The surface', 120, 120);
      text(ctx, '62 doors. One key.', 116, 216, 64, 750, INK, 'left', -3);
      var names = ['patents','pubmed','pmc','research','space','defense','interpol','eas','passport','git','rfc','hn','edgar','entity','arxiv','drugs','congress','markets','trademarks','trials','unvotes','insider','corpora','matrix','mdn','manifesto','verify','crosscheck','repair','rebuild','codex','dictionary','gutenberg','doi','wikidata','sanctions','geo','infra','treaty','health','education','food','water','energy','trade','labor','finance','business','tourism','migration','remittances','conflict','arms','prison','investment','connectivity','agriculture','environment','science','crime','housing','budget'];
      var cols = 10, cw = 128, ch = 48, x0 = 120, y0 = 268;
      for (var i = 0; i < names.length; i++) {
        var r = Math.floor(i / cols), c = i % cols;
        var x = x0 + c * (cw + 12), y = y0 + r * (ch + 12);
        var on = (Math.sin(t * 1.4 - i * 0.22) + 1) / 2;
        ctx.save();
        ctx.globalAlpha = 0.35 + on * 0.65;
        roundRect(ctx, x, y, cw, ch, 9);
        ctx.fillStyle = i % 7 === 0 ? 'rgba(110,168,255,.16)' : 'rgba(255,255,255,.035)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(110,168,255,' + (0.08 + on * 0.25) + ')';
        ctx.stroke();
        mono(ctx, names[i], x + 10, y + 30, 12, on > 0.6 ? INK : MUT);
        ctx.restore();
      }
      text(ctx, 'Every door has a sitemap, an llms.txt and a record route.', 120, 790, 22, 400, MUT);
      grain(ctx, w, h, t);
    }
  };

  // 5 -------------------------------------------------------------------
  function SceneCountries() {}
  SceneCountries.prototype = {
    title: '245 countries, 30 lanes',
    transition: 'daybreak',
    note: 'Countries are the join key. Thirty indicator lanes, each with its observation year and source. Missing country-years are published as no-data.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#101a2c', 'rgba(80,200,180,.08)');
      if (WORLD.complete && WORLD.naturalWidth) {
        var sc = 1.05 + 0.02 * Math.sin(t * 0.18);
        var iw = 1720 * sc, ih = 860 * sc;
        ctx.save();
        ctx.globalAlpha = 0.95;
        ctx.drawImage(WORLD, (w - iw) / 2, 90 + (740 - ih) / 2, iw, ih);
        ctx.restore();
        var fade = ctx.createLinearGradient(0, 0, 860, 0);
        fade.addColorStop(0, 'rgba(7,9,14,.96)');
        fade.addColorStop(0.55, 'rgba(7,9,14,.62)');
        fade.addColorStop(1, 'rgba(7,9,14,0)');
        ctx.fillStyle = fade;
        ctx.fillRect(0, 0, 920, h);
        var bot = ctx.createLinearGradient(0, h - 220, 0, h);
        bot.addColorStop(0, 'rgba(7,9,14,0)');
        bot.addColorStop(1, 'rgba(7,9,14,.92)');
        ctx.fillStyle = bot;
        ctx.fillRect(0, h - 220, w, 220);
      } else {
        for (var i = 0; i < 245; i++) {
          var r = Math.floor(i / 25), c = i % 25;
          var on = (Math.sin(t * 1.1 - (r + c) * 0.25) + 1) / 2;
          ctx.beginPath();
          ctx.arc(120 + c * 54, 380 + r * 40, 4 + on * 1.6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(110,168,255,' + (0.12 + on * 0.55) + ')';
          ctx.fill();
        }
      }
      kicker(ctx, 'The join key', 120, 120);
      text(ctx, '245 countries.', 116, 214, 64, 750, INK, 'left', -3);
      text(ctx, '30 lanes.', 116, 288, 64, 750, 'rgba(244,247,253,.45)', 'left', -3);
      text(ctx, '13.7M place records drawn as light. One page per country.', 120, 782, 20, 400, MUT);
      text(ctx, '30 lanes, each with its observation year and source.', 120, 812, 20, 400, MUT);
      grain(ctx, w, h, t);
    }
  };

  // 6 -------------------------------------------------------------------
  function SceneGit() {}
  SceneGit.prototype = {
    title: '100,080,896 repositories',
    transition: 'line',
    note: 'The git corpus is the largest single table. One hundred million repositories, each one page, each with owner, description and canonical URL.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#0d1524', 'rgba(60,120,255,.10)');
      var repos = ['pytorch/pytorch', 'microsoft/vscode', 'rust-lang/rust',
        'tensorflow/tensorflow', 'home-assistant/core', 'flutter/flutter',
        'vercel/next.js', 'denoland/deno', 'golang/go', 'kubernetes/kubernetes',
        'nodejs/node', 'python/cpython', 'obsidianmd/obsidian-releases',
        'ollama/ollama', 'langchain-ai/langchain', 'huggingface/transformers'];
      ctx.save();
      ctx.font = '600 13px ' + MONO;
      for (var c = 0; c < 26; c++) {
        var x = 80 + c * 58;
        var speed = 26 + rnd(c) * 54;
        var off = (t * speed) % 220;
        for (var k = 0; k < 15; k++) {
          var y = -60 + k * 70 + off;
          var s = repos[(c * 7 + k) % repos.length];
          ctx.fillStyle = 'rgba(110,168,255,' + (0.05 + 0.14 * rnd(c + k)) + ')';
          ctx.fillText(s.slice(0, 11), x, y);
        }
      }
      ctx.restore();
      var p = ease(clamp(t / 1.6, 0, 1));
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = 'rgba(7,9,14,.55)';
      ctx.fillRect(0, 300, w, 300);
      ctx.restore();
      kicker(ctx, 'The largest table', 120, 330);
      text(ctx, '100,080,896', 108, 470, 132, 800, INK, 'left', -5);
      text(ctx, 'repositories, each with its own page.', 120, 530, 26, 400, MUT);
      text(ctx, 'Verified twice, sitemapped 1:1.', 120, 566, 20, 500, 'rgba(52,211,153,.9)');
      grain(ctx, w, h, t);
    }
  };

  // 7 -------------------------------------------------------------------
  function SceneRecord() {}
  SceneRecord.prototype = {
    title: 'The record is the product',
    transition: 'slam',
    note: 'Eight corpora carry most of the mass. Every bar is a measured row count, not a market estimate.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#141a24');
      kicker(ctx, 'Measured', 120, 120);
      text(ctx, 'The record is the product.', 116, 210, 56, 750, INK, 'left', -3);
      var data = [
        ['Git', 100080896], ['Patents', 70564224], ['Defense', 47541105],
        ['PubMed', 39984988], ['Research', 17069235], ['Books', 15833390],
        ['Encyclopedia', 8456821], ['arXiv', 3261655]
      ];
      var max = data[0][1], x0 = 120, y0 = 300, bw = 900, bh = 42;
      data.forEach(function (d, i) {
        var y = y0 + i * 68;
        var p = ease(clamp((t - i * 0.09) / 1.1, 0, 1));
        var ww = (d[1] / max) * bw * p;
        text(ctx, d[0], x0, y + 28, 20, 600, INK);
        roundRect(ctx, x0 + 220, y, Math.max(2, ww), bh, 6);
        var g = ctx.createLinearGradient(x0 + 220, 0, x0 + 220 + bw, 0);
        g.addColorStop(0, 'rgba(110,168,255,.85)');
        g.addColorStop(1, 'rgba(177,140,255,.55)');
        ctx.fillStyle = g;
        ctx.fill();
        mono(ctx, fmt(d[1] * p), x0 + 240 + ww, y + 28, 15, MUT);
      });
      mono(ctx, 'row counts · live_count.json · 2026-11-28', x0, 860, 13, DIM);
      grain(ctx, w, h, t);
    }
  };

  // 8 -------------------------------------------------------------------
  function ScenePapers() {}
  ScenePapers.prototype = {
    title: '383 papers. Two DOIs.',
    transition: 'portal',
    note: 'One working paper per service, lane and country. The corpus index and the series are deposited on Zenodo with DOIs, so the estate can be cited.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#171426', 'rgba(177,140,255,.12)');
      kicker(ctx, 'Research', 120, 120);
      text(ctx, '383 papers.', 116, 216, 68, 750, INK, 'left', -3);
      text(ctx, 'One per service, lane and country.', 116, 272, 30, 400, MUT);
      // paper stack
      for (var i = 0; i < 34; i++) {
        var x = 120 + i * 9, y = 360 + i * 2.2;
        ctx.save();
        ctx.globalAlpha = 0.10 + 0.5 * (i / 34);
        roundRect(ctx, x, y, 380, 250, 6);
        ctx.fillStyle = '#f4f7fd';
        ctx.fill();
        ctx.restore();
      }
      mono(ctx, 'go-v.org/papers/series', 120, 700, 15, MUT);
      var doi1 = '10.5281/zenodo.24636624', doi2 = '10.5281/zenodo.24636783';
      [doi1, doi2].forEach(function (d, i) {
        var x = 800, y = 400 + i * 120;
        roundRect(ctx, x, y, 560, 86, 12);
        ctx.fillStyle = 'rgba(255,255,255,.045)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(177,140,255,.35)';
        ctx.stroke();
        mono(ctx, i === 0 ? 'CORPUS INDEX' : 'PAPER SERIES', x + 24, y + 30, 12, VIOLET);
        mono(ctx, 'https://doi.org/' + d, x + 24, y + 60, 15, INK);
      });
      text(ctx, 'Citable by URL. Deposited with a DOI. Licensed for reuse.', 800, 690, 18, 400, MUT);
      grain(ctx, w, h, t);
    }
  };

  // 9 -------------------------------------------------------------------
  function SceneSecurity() {}
  SceneSecurity.prototype = {
    title: 'Security you can run',
    transition: 'fade',
    note: 'Kaptcha and the passkey service are small, auditable and Apache 2.0. They protect the forms without a third-party script.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#0d1a1c', 'rgba(52,211,153,.08)');
      kicker(ctx, 'Tools', 120, 120);
      text(ctx, 'Security you can run.', 116, 214, 60, 750, INK, 'left', -3);
      var cards = [
        ['Kaptcha', 'Text-first CAPTCHA.\nProof of work.\nApache 2.0.'],
        ['Passkeys', 'WebAuthn.\nFace ID / Touch ID.\nNo password stored.'],
        ['Games', 'Daily Sudoku and Word.\nStatic, deterministic.\nNo tracking.']
      ];
      cards.forEach(function (c, i) {
        var x = 120 + i * 456, y = 320;
        roundRect(ctx, x, y, 420, 360, 18);
        ctx.fillStyle = 'rgba(255,255,255,.035)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(52,211,153,.18)';
        ctx.stroke();
        // glyph
        ctx.save();
        ctx.strokeStyle = 'rgba(52,211,153,.75)';
        ctx.lineWidth = 2;
        if (i === 0) {
          for (var k = 0; k < 4; k++) line(ctx, x + 40 + k * 18, y + 56 + k * 8, x + 40 + k * 18, y + 88, 'rgba(52,211,153,.6)', 2);
          ctx.beginPath(); ctx.arc(x + 72, y + 50, 22, Math.PI, 0); ctx.stroke();
        } else if (i === 1) {
          for (var r = 0; r < 4; r++) {
            ctx.beginPath();
            ctx.arc(x + 72, y + 70, 14 + r * 8, Math.PI * 0.15, Math.PI * 1.35);
            ctx.stroke();
          }
        } else {
          for (var gx = 0; gx < 4; gx++) for (var gy = 0; gy < 4; gy++) {
            ctx.strokeRect(x + 44 + gx * 14, y + 44 + gy * 14, 10, 10);
          }
        }
        ctx.restore();
        text(ctx, c[0], x + 40, y + 180, 32, 700, INK);
        c[1].split('\n').forEach(function (s, j) {
          text(ctx, s, x + 40, y + 220 + j * 28, 18, 400, MUT);
        });
        mono(ctx, 'open source', x + 40, y + 330, 12, 'rgba(52,211,153,.8)');
      });
      grain(ctx, w, h, t);
    }
  };

  // 10 ------------------------------------------------------------------
  function ScenePax() {}
  ScenePax.prototype = {
    title: 'PAX',
    transition: 'wash',
    note: 'Two model lines: PAX One 27B, the flagship, and PAX Raison for no-HIL operations. Sovereign inference, run by the operator.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#1a1526', 'rgba(255,159,122,.08)');
      kicker(ctx, 'Models', 120, 120);
      text(ctx, 'PAX.', 116, 240, 120, 800, INK, 'left', -6);
      text(ctx, 'Sovereign inference, in-house.', 120, 300, 26, 400, MUT);
      var cx = 1080, cy = 470;
      for (var r = 0; r < 4; r++) {
        ctx.beginPath();
        ctx.arc(cx, cy, 90 + r * 60, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,159,122,' + (0.22 - r * 0.04) + ')';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      for (var i = 0; i < 2; i++) {
        var a = t * (0.5 + i * 0.18) + i * 2.1;
        var rr = 90 + i * 60;
        var x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
        ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = [BLUE, VIOLET][i];
        ctx.fill();
      }
      var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 120);
      g.addColorStop(0, 'rgba(255,159,122,.55)');
      g.addColorStop(1, 'rgba(255,159,122,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, 120, 0, Math.PI * 2); ctx.fill();
      text(ctx, 'PAX', cx, cy + 12, 34, 800, '#1a1010', 'center');
      var labels = [['PAX One 27B', 'flagship · Apache 2.0'], ['PAX Raison', 'no-HIL operations']];
      labels.forEach(function (l, i) {
        var y = 640 + i * 64;
        text(ctx, l[0], 120, y, 26, 700, INK);
        mono(ctx, l[1], 420, y, 14, MUT);
      });
      grain(ctx, w, h, t);
    }
  };

  // 11 ------------------------------------------------------------------
  function ScenePress() {}
  ScenePress.prototype = {
    title: 'The press already wrote it',
    transition: 'line',
    note: 'Three hundred and thirty-six outlets, six hundred and sixty releases. The distribution index is public and every release is dated.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#151a22');
      kicker(ctx, 'Distribution', 120, 120);
      text(ctx, 'The press already', 116, 214, 58, 750, INK, 'left', -3);
      text(ctx, 'wrote it.', 116, 282, 58, 750, 'rgba(244,247,253,.35)', 'left', -3);
      var outlets = ['Business Insider', 'The Globe and Mail', 'Yahoo Finance',
        'Financial Post', 'National Post', 'Toronto Sun', 'Ottawa Citizen',
        'Vancouver Sun', 'Calgary Herald', 'Edmonton Journal', 'StreetInsider',
        'Apple News', 'Dow Jones Newswires', 'Reuters', 'Bloomberg',
        'Associated Press', 'MarketWatch', 'LexisNexis'];
      var y = 400;
      outlets.forEach(function (o, i) {
        var row = Math.floor(i / 3), col = i % 3;
        var x = 120 + col * 500;
        var yy = y + row * 64;
        var on = (Math.sin(t * 1.2 - i * 0.3) + 1) / 2;
        text(ctx, o, x, yy, 24, 600, 'rgba(244,247,253,' + (0.35 + on * 0.6) + ')');
      });
      text(ctx, '336 outlets · 660 releases · one public index', 120, 810, 20, 500, MUT);
      grain(ctx, w, h, t);
    }
  };

  // 12 ------------------------------------------------------------------
  function SceneAsk() {}
  SceneAsk.prototype = {
    title: 'The ask',
    transition: 'slam',
    note: 'Five million for ten percent at fifty million post. That closes now. The ten million at a hundred million post is the next tier, and it only opens when the ex-frontier hires sign.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#101a2a', 'rgba(60,120,255,.12)');
      kicker(ctx, 'The round', 120, 120);
      text(ctx, 'The ask.', 116, 214, 72, 750, INK, 'left', -4);
      var p = ease(clamp(t / 1.4, 0, 1));
      gradientText(ctx, '$5M', 108, 390, 150, 800, 'left');
      text(ctx, 'for 10% at $50M post', 120, 448, 40, 700, INK);
      text(ctx, '— $45M pre. This is the round that closes now.', 120, 492, 22, 400, MUT);
      text(ctx, '$10M for 10% at $100M post', 120, 556, 24, 700, INK);
      text(ctx, 'activates when the ex-frontier hires sign.', 120, 590, 20, 400, MUT);
      var uses = [['Ingest', 0.4], ['Serving', 0.25], ['Models', 0.2], ['Go-to-market', 0.15]];
      uses.forEach(function (u, i) {
        var y = 340 + i * 74;
        text(ctx, u[0], 820, y + 20, 18, 600, INK);
        roundRect(ctx, 820, y + 32, 560 * u[1] * p, 10, 5);
        ctx.fillStyle = i === 0 ? BLUE : i === 1 ? VIOLET : i === 2 ? CORAL : '#34d399';
        ctx.fill();
        mono(ctx, Math.round(u[1] * 100) + '%', 1400, y + 42, 13, MUT);
      });
      mono(ctx, 'use of funds: planning assumption', 820, 660, 12, DIM);
      grain(ctx, w, h, t);
    }
  };

  // 13 ------------------------------------------------------------------
  function SceneAZ() {}
  SceneAZ.prototype = {
    title: 'A → Z',
    transition: 'daybreak',
    note: 'Close on the alphabet: the whole estate in twenty-six doors. Send them to /intro/ and let them play it.',
    draw: function (ctx, e) {
      var w = e.w, h = e.h, t = e.t;
      bg(ctx, w, h, '#1a1530', 'rgba(110,168,255,.16)');
      kicker(ctx, 'The estate in 26 letters', 120, 120);
      var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      var cols = 13, cw = 100, x0 = 120, y0 = 260;
      for (var i = 0; i < 26; i++) {
        var r = Math.floor(i / cols), c = i % cols;
        var x = x0 + c * cw, y = y0 + r * 150;
        var on = (Math.sin(t * 2 - i * 0.28) + 1) / 2;
        ctx.save();
        ctx.globalAlpha = 0.25 + on * 0.75;
        ctx.font = '800 84px ' + FONT;
        ctx.fillStyle = on > 0.7 ? BLUE : INK;
        ctx.textAlign = 'center';
        ctx.fillText(letters[i], x + 40, y + 80);
        ctx.restore();
      }
      gradientText(ctx, 'A → Z', 108, 640, 120, 800, 'left');
      text(ctx, 'go-v.org/intro', 120, 720, 26, 600, INK);
      text(ctx, 'Tap a letter. Play the alphabet. Open a new window.', 120, 762, 20, 400, MUT);
      grain(ctx, w, h, t);
    }
  };

  window.DECK = {
    scenes: [
      new SceneTitle(), new SceneRented(), new SceneEstate(), new SceneChart(), new SceneDoors(),
      new SceneCountries(), new SceneGit(), new SceneRecord(), new ScenePapers(),
      new SceneSecurity(), new ScenePax(), new ScenePress(), new SceneAsk(),
      new SceneAZ()
    ]
  };
}());
