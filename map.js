/* Carte du monde tactile.
   Fond de carte : Natural Earth (domaine public), fichiers TopoJSON du paquet « world-atlas@2.0.2 »,
   embarqués dans la page (data/countries-*.json) : aucune dépendance à internet.
     - countries-50m : affichage de la carte entière (léger) ;
     - countries-10m : affichage dès qu'on zoome, et test « est-ce de la terre ? » pour poser l'épingle.
   Projection Equal Earth (Šavrič, Patterson & Jenny, 2018 ; lon -180..180, lat -58..84), qui conserve les surfaces. Les cartes à tuiles (OpenStreetMap...) sont bloquées. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var BASE = "data/";
  var W = 900, LAT_TOP = 84, LAT_BOT = -58;
  var A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, SQ3 = Math.sqrt(3);
  function eeTheta(phi) { return Math.asin(SQ3 / 2 * Math.sin(phi)); }
  function eeY(th) { var t2 = th * th, t6 = t2 * t2 * t2; return th * (A1 + A2 * t2 + t6 * (A3 + A4 * t2)); }
  function eeD(th) { var t2 = th * th, t6 = t2 * t2 * t2; return A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2); }
  var XMAX = 2 * SQ3 * Math.PI / (3 * A1);             /* demi-largeur à l'équateur */
  var K = W / (2 * XMAX), YT = eeY(eeTheta(LAT_TOP * Math.PI / 180));
  var H = (YT - eeY(eeTheta(LAT_BOT * Math.PI / 180))) * K;
  var MIN_W = 6;      /* largeur minimale de la fenêtre (zoom maximal) */
  var DETAIL_W = 260; /* en dessous de cette largeur, on affiche le fond 10 m */

  function project(lat, lon) {
    var phi = lat * Math.PI / 180, lam = lon * Math.PI / 180, th = eeTheta(phi);
    return [W / 2 + K * 2 * SQ3 * lam * Math.cos(th) / (3 * eeD(th)), (YT - eeY(th)) * K];
  }
  function invert(x, y) {
    var Y = YT - y / K, th = Y, i;
    for (i = 0; i < 12; i++) { var d = eeD(th); th -= (eeY(th) - Y) / d; }
    var phi = Math.asin(2 * Math.sin(th) / SQ3), lam = 3 * ((x - W / 2) / K) * eeD(th) / (2 * SQ3 * Math.cos(th));
    return [phi * 180 / Math.PI, lam * 180 / Math.PI];
  }
  /* contour de la carte (méridiens ±180 entre les deux parallèles limites) */
  function outlinePath() {
    var pts = [], la;
    for (la = LAT_TOP; la >= LAT_BOT; la -= 2) pts.push(project(la, -180));
    pts.push(project(LAT_BOT, -180));
    for (la = LAT_BOT; la <= LAT_TOP; la += 2) pts.push(project(la, 180));
    pts.push(project(LAT_TOP, 180));
    return "M" + pts.map(function (p) { return p[0].toFixed(2) + " " + p[1].toFixed(2); }).join("L") + "Z";
  }
  function distanceKm(a, b) {
    var r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * 6371 * Math.asin(Math.sqrt(h));
  }
  function el(tag, attrs) { var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }

  /* code ISO2 (data/pool.js) -> nom du pays dans Natural Earth (table dans data/ne-names.js) */
  var NAMES = window.NE_NAMES || {};

  /* ---------- données ---------- */
  var geo = null, state = "loading", waiting = [];
  function finish(ok) {
    state = ok ? "ready" : "error";
    var cbs = waiting; waiting = [];
    cbs.forEach(function (f) { f(ok); });
  }

  /* Un anneau qui traverse l'antiméridien (Russie, Fidji) saute de +180 à -180 : on le « déplie » pour qu'il reste continu. */
  function unwrapRing(r) {
    var out = [[r[0][0], r[0][1]]], off = 0, i, sum = 0;
    for (i = 1; i < r.length; i++) {
      var dx = r[i][0] - r[i - 1][0];
      if (dx > 180) off -= 360; else if (dx < -180) off += 360;
      out.push([r[i][0] + off, r[i][1]]);
    }
    for (i = 0; i < out.length; i++) sum += out[i][0];
    var sh = -360 * Math.round(sum / out.length / 360);
    if (sh) for (i = 0; i < out.length; i++) out[i][0] += sh;
    return out;
  }
  function ringBox(r) {
    var a = 1e9, b = -1e9, c = 1e9, d = -1e9;
    for (var i = 0; i < r.length; i++) { if (r[i][0] < a) a = r[i][0]; if (r[i][0] > b) b = r[i][0]; if (r[i][1] < c) c = r[i][1]; if (r[i][1] > d) d = r[i][1]; }
    return [a, b, c, d];
  }
  function ringPath(r, dx) {
    var s = "M", i, p;
    for (i = 0; i < r.length; i++) { p = project(r[i][1], r[i][0] + dx); s += (i ? "L" : "") + p[0].toFixed(2) + " " + p[1].toFixed(2); }
    return s + "Z";
  }
  /* Décodage TopoJSON (arcs quantifiés en deltas) -> polygones [[anneau, ...], ...] par pays */
  function decodeArcs(topo) {
    var sc = topo.transform.scale, tr = topo.transform.translate;
    return topo.arcs.map(function (a) {
      var x = 0, y = 0;
      return a.map(function (p) { x += p[0]; y += p[1]; return [x * sc[0] + tr[0], y * sc[1] + tr[1]]; });
    });
  }
  function stitch(arcs, idx) {
    var out = [];
    idx.forEach(function (i) {
      var a = i < 0 ? arcs[~i].slice().reverse() : arcs[i];
      out = out.concat(out.length ? a.slice(1) : a);
    });
    return out;
  }
  function countries(topo) {
    var arcs = decodeArcs(topo), res = [];
    topo.objects.countries.geometries.forEach(function (g) {
      if (!g.arcs) return;
      var P = g.type === "Polygon" ? [g.arcs] : g.arcs;
      res.push({ name: (g.properties || {}).name, polys: P.map(function (poly) { return poly.map(function (r) { return stitch(arcs, r); }); }) });
    });
    return res;
  }

  /* topologie -> { feats: [{name, d}], polys: [{box, rings, name}] }
     Natural Earth range la Crimée avec la Russie ; on suit ici les frontières internationalement reconnues (Ukraine). */
  function prepare(topo) {
    var ds = {}, order = [], polys = [];
    countries(topo).forEach(function (ft) {
      if (ft.name === "Antarctica") return;
      ft.polys.forEach(function (poly) {
        var rings = poly.map(unwrapRing), box = ringBox(rings[0]), name = ft.name;
        if (name === "Russia" && box[0] > 32 && box[1] < 37.5 && box[2] > 44 && box[3] < 46.5) name = "Ukraine";
        polys.push({ box: box, rings: rings, name: name });
        if (!(name in ds)) { ds[name] = ""; order.push(name); }
        [0, -360, 360].forEach(function (dx) {
          if (dx === 0 || (dx < 0 && box[1] > 180) || (dx > 0 && box[0] < -180)) rings.forEach(function (r) { ds[name] += ringPath(r, dx); });
        });
      });
    });
    return { feats: order.map(function (n) { return { name: n, d: ds[n] }; }), polys: polys };
  }
  function inRing(x, y, r) {
    var c = false;
    for (var i = 0, j = r.length - 1; i < r.length; j = i++) {
      var xi = r[i][0], yi = r[i][1], xj = r[j][0], yj = r[j][1];
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
    }
    return c;
  }
  /* nom du pays si le point (lat, lon) est sur la terre (fond 10 m), sinon null */
  function landAt(lat, lon) {
    if (!geo) return null;
    var shifts = [0, -360, 360];
    for (var i = 0; i < geo.fine.polys.length; i++) {
      var q = geo.fine.polys[i];
      if (lat < q.box[2] || lat > q.box[3]) continue;
      for (var s = 0; s < 3; s++) {
        var x = lon + shifts[s];
        if (x < q.box[0] || x > q.box[1]) continue;
        if (!inRing(x, lat, q.rings[0])) continue;
        var hole = false;
        for (var k = 1; k < q.rings.length; k++) if (inRing(x, lat, q.rings[k])) { hole = true; break; }
        if (!hole) return q.name;
      }
    }
    return null;
  }

  function loadJson(file) { return fetch(BASE + file).then(function (r) { if (!r.ok) throw new Error(file); return r.json(); }); }
  function load() {
    Promise.all([loadJson("countries-50m.json"), loadJson("countries-10m.json")]).then(function (t) {
      geo = { coarse: prepare(t[0]), fine: prepare(t[1]) };
      finish(true);
    }).catch(function () { finish(false); });
  }
  load();

  /* ---------- carte ---------- */
  var uid = 0;
  /* opts : interactive, guess [lat,lon], truth [lat,lon], highlight (code pays), onPlace(lat,lon), fit */
  function create(container, opts) {
    container.innerHTML = "";
    var inner = null;
    var api = {
      zoom: function (f) { if (inner) inner.zoom(f); },
      reset: function () { if (inner) inner.reset(); },
      getGuess: function () { return inner ? inner.getGuess() : (opts.guess || null); }
    };
    function mount(ok) {
      container.innerHTML = "";
      if (!ok) { container.appendChild(document.createTextNode("Carte indisponible (internet ?).")); return; }
      inner = build(container, opts);
    }
    if (state === "ready") mount(true);
    else if (state === "error") mount(false);
    else { container.appendChild(document.createTextNode("Chargement de la carte…")); waiting.push(mount); }
    return api;
  }

  function build(container, opts) {
    var id = "mt-clip-" + (++uid), hl = NAMES[opts.highlight] || null;
    container.style.position = "relative";
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "xMidYMid meet" });
    svg.style.cssText = "width:100%;height:100%;display:block;touch-action:none;background:#ece4d3;cursor:" + (opts.interactive ? "crosshair" : "default");
    var defs = el("defs", {}), cp = el("clipPath", { id: id });
    var outline = outlinePath();
    cp.appendChild(el("path", { d: outline })); defs.appendChild(cp); svg.appendChild(defs);
    svg.appendChild(el("path", { d: outline, fill: "#cfdad8" }));
    function layer(set, sw) {
      var g = el("g", { "clip-path": "url(#" + id + ")" });
      set.feats.forEach(function (f) {
        g.appendChild(el("path", { d: f.d, fill: f.name === hl ? "#e3a73f" : "#f6f0e2", stroke: "#a89b7c", "stroke-width": sw, "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke" }));
      });
      svg.appendChild(g); return g;
    }
    var coarse = layer(geo.coarse, "0.8"), fine = layer(geo.fine, "0.7");
    fine.style.display = "none";
    var overlay = el("g", {});
    svg.appendChild(overlay);
    var toast = document.createElement("div");
    toast.style.cssText = "position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:#16324a;color:#fff;padding:8px 16px;border-radius:999px;font-size:.9em;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap";
    container.appendChild(svg); container.appendChild(toast);

    var vb = { x: 0, y: 0, w: W, h: H }, toastTimer = null;
    var guess = opts.guess || null, truth = opts.truth || null;
    function say(t) { toast.textContent = t; toast.style.opacity = "1"; clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.style.opacity = "0"; }, 2200); }
    function setVB() {
      svg.setAttribute("viewBox", vb.x + " " + vb.y + " " + vb.w + " " + vb.h);
      var detail = vb.w < DETAIL_W; fine.style.display = detail ? "" : "none"; coarse.style.display = detail ? "none" : "";
      drawPins();
    }
    function clamp() {
      vb.w = Math.max(MIN_W, Math.min(W, vb.w)); vb.h = vb.w * H / W;
      vb.x = Math.max(0, Math.min(W - vb.w, vb.x)); vb.y = Math.max(0, Math.min(H - vb.h, vb.y));
    }
    function pin(pt, fill, s) {
      var g = el("g", {});
      g.appendChild(el("circle", { cx: pt[0], cy: pt[1], r: 7 * s, fill: fill, stroke: "#fff", "stroke-width": 2 * s }));
      g.appendChild(el("circle", { cx: pt[0], cy: pt[1], r: 2.2 * s, fill: "#fff" }));
      return g;
    }
    function drawPins() {
      var s = vb.w / W; overlay.innerHTML = "";
      var g = guess && project(guess[0], guess[1]), t = truth && project(truth[0], truth[1]);
      if (g && t) overlay.appendChild(el("line", { x1: g[0], y1: g[1], x2: t[0], y2: t[1], stroke: "#16324a", "stroke-width": 2.2 * s, "stroke-dasharray": (6 * s) + " " + (4 * s) }));
      if (t) overlay.appendChild(pin(t, "#3f7a4f", s));
      if (g) overlay.appendChild(pin(g, "#16324a", s));
    }
    function fitPins() {
      var pts = [guess, truth].filter(Boolean).map(function (q) { return project(q[0], q[1]); });
      if (!pts.length) return;
      var xs = pts.map(function (q) { return q[0]; }), ys = pts.map(function (q) { return q[1]; });
      var minx = Math.min.apply(null, xs), maxx = Math.max.apply(null, xs), miny = Math.min.apply(null, ys), maxy = Math.max.apply(null, ys);
      var w = Math.max((maxx - minx) * 1.7, (maxy - miny) * 1.7 * W / H, 40);
      vb.w = w; vb.h = w * H / W; vb.x = (minx + maxx) / 2 - vb.w / 2; vb.y = (miny + maxy) / 2 - vb.h / 2; clamp();
    }
    if (opts.fit) fitPins();
    setVB();

    function toSvg(cx, cy) {
      var m = svg.getScreenCTM(); if (!m) return [0, 0];
      var pt = svg.createSVGPoint(); pt.x = cx; pt.y = cy; var q = pt.matrixTransform(m.inverse()); return [q.x, q.y];
    }
    function zoomAt(cx, cy, f) {
      var p = toSvg(cx, cy), nw = Math.max(MIN_W, Math.min(W, vb.w * f)), k = nw / vb.w;
      vb.x = p[0] - (p[0] - vb.x) * k; vb.y = p[1] - (p[1] - vb.y) * k; vb.w = nw; vb.h = nw * H / W; clamp(); setVB();
    }
    svg.addEventListener("wheel", function (ev) { ev.preventDefault(); zoomAt(ev.clientX, ev.clientY, ev.deltaY < 0 ? 1 / 1.25 : 1.25); }, { passive: false });

    /* Épingle : uniquement sur la terre. Si le doigt tombe à quelques pixels d'une côte, on colle l'épingle à la terre la plus proche. */
    function landPoint(cx, cy) {
      var m = svg.getScreenCTM(), unit = m ? 1 / m.a : 1, p = toSvg(cx, cy), radii = [0, 4, 8, 12], ang, r, ll;
      for (var i = 0; i < radii.length; i++) {
        var n = radii[i] ? 8 : 1;
        for (var k = 0; k < n; k++) {
          ang = k * Math.PI / 4; r = radii[i] * unit;
          ll = invert(p[0] + r * Math.cos(ang), p[1] + r * Math.sin(ang));
          if (ll[0] > LAT_BOT && ll[0] < LAT_TOP && Math.abs(ll[1]) <= 180 && landAt(ll[0], ll[1])) return ll;
        }
      }
      return null;
    }

    var ptrs = {}, lastDist = 0, moved = 0;
    svg.addEventListener("pointerdown", function (ev) {
      svg.setPointerCapture(ev.pointerId); ptrs[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      if (Object.keys(ptrs).length === 1) moved = 0;
    });
    svg.addEventListener("pointermove", function (ev) {
      var q = ptrs[ev.pointerId]; if (!q) return;
      var ids = Object.keys(ptrs);
      if (ids.length === 1) {
        var m = svg.getScreenCTM(), dx = ev.clientX - q.x, dy = ev.clientY - q.y;
        moved += Math.abs(dx) + Math.abs(dy); q.x = ev.clientX; q.y = ev.clientY;
        if (moved > 8) { vb.x -= dx / m.a; vb.y -= dy / m.d; clamp(); setVB(); }
      } else if (ids.length === 2) {
        moved += 99; q.x = ev.clientX; q.y = ev.clientY;
        var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (lastDist) zoomAt((a.x + b.x) / 2, (a.y + b.y) / 2, lastDist / d);
        lastDist = d;
      }
    });
    function up(ev) {
      var wasSingle = Object.keys(ptrs).length === 1 && ptrs[ev.pointerId];
      delete ptrs[ev.pointerId]; lastDist = 0;
      if (wasSingle && moved <= 8 && opts.interactive && ev.type === "pointerup") {
        var ll = landPoint(ev.clientX, ev.clientY);
        if (ll) { guess = ll; drawPins(); if (opts.onPlace) opts.onPlace(ll[0], ll[1]); }
        else say("Place l'épingle sur la terre (zoome pour viser une île)");
      }
    }
    svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up);

    return {
      zoom: function (f) { var r = svg.getBoundingClientRect(); zoomAt(r.left + r.width / 2, r.top + r.height / 2, f); },
      reset: function () { vb = { x: 0, y: 0, w: W, h: H }; setVB(); },
      getGuess: function () { return guess; }
    };
  }

  window.MiniMap = {
    create: create, project: project, invert: invert, distanceKm: distanceKm, landAt: landAt,
    available: function () { return state !== "error"; },
    status: function () { return state; },
    whenReady: function (f) { if (state === "loading") waiting.push(f); else f(state === "ready"); }
  };
})();
