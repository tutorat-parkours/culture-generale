/* Parkours de culture générale — parcours de culture générale pour lycéens. Page statique, aucune dépendance.
   Étape 1 (image mystère), étape 2 (pays), étape 3 (« Le CV »), étape 4 (estimation OU frise, tirée au sort). */
(function () {
  "use strict";
  var POOL = window.POOL || [];
  var Q1 = window.Q1 || { modes: {}, names: {} };
  var Q2 = window.Q2 || {};
  var Q3 = window.Q3 || {};
  var Q4 = window.Q4 || []; // étape 4 : estimation (Fermi)
  var Q5 = window.Q5 || []; // étape 4, variante « frise » : 5 éléments à classer (dates, longueurs, nombres…)
  var M3 = window.M3 || []; // étape 3 : « Le CV » (artistes, penseurs, et œuvres : livres, films, tableaux)
  var Q1R = window.Q1R || {}; // questions de remplacement (photos dont le pays n'a pas de question drapeau)
  var OWN_FLAGS = { aboriginal: 1, qc: 1, acadie: 1, basque: 1, catalonia: 1, galicia: 1, andalusia: 1, xt: 1, ru1900: 1, su: 1, yu: 1, fr1826: 1, maori: 1, cs: 1 }; // drapeaux non disponibles sur flagcdn : toujours en local
  var app = document.getElementById("app");
  var stepsEl = document.getElementById("steps");
  var foot = document.getElementById("foot");
  var STEPS = ["Image", "Questions", "Le CV", "Estimation ou frise"]; // l'étape 4 est une estimation ou une frise (tirée au sort), voir stepManche4
  var READY = 4; // les 4 étapes sont jouables
  var HOT = /[?&]hot=1/.test(location.search); // test local : images et drapeaux pris sur internet
  var S = null; // état de la partie en cours
  var skipped = []; // photos écartées avec « Changer de photo » pendant cette séance

  /* ---------- petits outils ---------- */
  function h(tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "class") el.className = attrs[k];
      else if (k === "html") el.innerHTML = attrs[k];
      else if (k.indexOf("on") === 0) el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c != null) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  }
  /* texte avec *titres en italique* : renvoie la liste de nœuds à passer à h() */
  function rich(txt) {
    return String(txt).split(/\*([^*]+)\*/).map(function (part, i) { return i % 2 ? h("em", null, [part]) : part; });
  }
  function photoUrl(p) { return HOT ? "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(p.file) + "?width=1400" : "img/" + p.id + ".jpg"; }
  function flagUrl(code) { return HOT && !OWN_FLAGS[code] ? "https://flagcdn.com/w160/" + code + ".png" : "flags/" + code + ".png"; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function played() { try { return JSON.parse(localStorage.getItem("mt_played2") || "[]"); } catch (e) { return []; } }
  function markPlayed(id) { try { var p = played(); if (p.indexOf(id) < 0) { p.push(id); localStorage.setItem("mt_played2", JSON.stringify(p)); } } catch (e) {} }
  function playedM3() { try { return JSON.parse(localStorage.getItem("mt_played_m3") || "[]"); } catch (e) { return []; } }
  function markPlayedM3(id) { try { var p = playedM3(); if (p.indexOf(id) < 0) { p.push(id); localStorage.setItem("mt_played_m3", JSON.stringify(p)); } } catch (e) {} }
  function resetPlayed() { try { localStorage.removeItem("mt_played2"); localStorage.removeItem("mt_played_m3"); } catch (e) {} skipped = []; }
  function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " "); }

  /* ---------- score (symbolique, collectif, jamais négatif) ---------- */
  function total() { var t = 0; if (S) for (var k in S.pts) t += S.pts[k] || 0; return t; }
  function drawScore() {
    var el = document.getElementById("score");
    if (el) el.textContent = S ? "Score : " + total() + " pts" : "";
    drawChrono(); // fige le chrono dès que la dernière étape est validée
  }

  /* ---------- chrono de la partie : discret, jamais bloquant. Normal < 5 min, orange de 5 à 8 min, rouge à partir de 8 min. Démarre à la première photo, s'arrête à la fin de la dernière étape. ---------- */
  var CHRONO_WARN = 5 * 60, CHRONO_ALERT = 8 * 60;
  function drawChrono() {
    var el = document.getElementById("chrono");
    if (!el) return;
    if (!S || !S.t0) { el.textContent = ""; el.className = "chrono"; return; }
    if (!S.tEnd && (S.pts.q4 != null || S.pts.q5 != null)) S.tEnd = Date.now();
    var sec = Math.max(0, Math.floor(((S.tEnd || Date.now()) - S.t0) / 1000));
    el.textContent = Math.floor(sec / 60) + ":" + (sec % 60 < 10 ? "0" : "") + (sec % 60);
    el.className = "chrono" + (sec >= CHRONO_ALERT ? " alert" : sec >= CHRONO_WARN ? " warn" : "");
  }
  setInterval(drawChrono, 1000);

  /* ---------- barre d'étapes ---------- */
  function drawSteps() {
    stepsEl.innerHTML = "";
    var topEl = document.getElementById("top");
    if (topEl) topEl.style.display = S ? "" : "none"; // sur l'accueil, pas de bandeau : on y est déjà
    if (!S) return;
    STEPS.forEach(function (n, i) {
      var cls = "pill" + (i === S.step ? " on" : i < S.step ? " done" : "") + (i >= READY ? " soon" : "");
      stepsEl.appendChild(h("span", { class: cls }, [(i + 1) + ". " + (i === 3 ? (S.k4 === "fr" ? "Frise" : S.k4 === "est" ? "Estimation" : "Estimation ou frise") : n)]));
    });
  }

  /* ---------- accueil ---------- */
  function home() {
    S = null; drawSteps(); drawScore(); drawChrono(); foot.textContent = "";
    var done = played().length;
    var root = h("div", { class: "home" });
    root.appendChild(h("div", { class: "homehead" }, [
      h("h1", null, ["Parkours de culture générale"]),
      h("div", { class: "ver" }, ["V1"]),
      h("p", { class: "lead" }, ["Un parcours en quatre étapes, à faire ensemble."])
    ]));
    var MAN = [
      ["1", "Image mystère (histoire-géo)", "Situer une photo sur la carte et deviner son année.", "100 pts"],
      ["2", "Questions (histoire-géo)", "Trois questions sur le pays découvert : drapeau, géographie, histoire ou culture.", "100 pts"],
      ["3", "Le CV (art et culture)", "Retrouver un artiste, un penseur ou une œuvre grâce à des indices.", "100 pts"],
      ["4", "Estimation (calcul) ou frise (culture générale)", "Au choix du groupe : estimer un ordre de grandeur, ou remettre des éléments dans l'ordre.", "100 pts"]
    ];
    root.appendChild(h("div", { class: "mlist" }, MAN.map(function (m) {
      return h("div", { class: "mcard" }, [h("div", { class: "mtop" }, [h("span", { class: "mnum" }, ["Étape " + m[0]]), h("span", { class: "mpts" }, [m[3]])]), h("b", null, [m[1]]), h("span", { class: "mdesc" }, [m[2]])]);
    })));
    root.appendChild(h("div", { class: "pools" }, [
      h("button", { class: "pool", onclick: function () { start(pick()); } }, [h("b", null, ["Jouer"]), h("span", null, ["Une photo tirée au hasard."])])
    ]));
    root.appendChild(h("p", { class: "small muted" }, [
      done + " photo" + (done > 1 ? "s" : "") + " déjà jouée" + (done > 1 ? "s" : "") + " sur cet ordinateur : elles ne ressortent pas avant que toutes soient passées. ",
      h("a", { href: "#", onclick: function (ev) { ev.preventDefault(); resetPlayed(); home(); } }, ["Tout remettre à zéro"]), "."]));
    root.appendChild(h("p", { class: "signature" }, [h("s", null, ["Magic"]), " Tragic Maker"]));
    app.innerHTML = ""; app.appendChild(root);
  }
  function pick() {
    var done = played();
    var fresh = POOL.filter(function (p) { return done.indexOf(p.id) < 0 && skipped.indexOf(p.id) < 0; });
    if (!fresh.length) { skipped = []; fresh = POOL.filter(function (p) { return done.indexOf(p.id) < 0; }); }
    if (!fresh.length) fresh = POOL;
    return fresh[Math.floor(Math.random() * fresh.length)];
  }
  var pick1 = pick;
  function byId(id) { for (var i = 0; i < POOL.length; i++) if (POOL[i].id === id) return POOL[i]; return null; }

  /* ---------- partie ---------- */
  function start(p) {
    var t0 = S && S.step === 0 && S.t0 ? S.t0 : Date.now(); // « changer de photo » (étape 1) ne remet pas le chrono à zéro
    S = { t0: t0, tEnd: null, p: p, step: 0, pts: {}, year: null, loc: null, hint: false, revealed: false, r1: null, q1: null, q1opts: null, q2: null, q2opts: null, q3: null, q3opts: null, q4i: null, q4: null, q4hint: false, m3: null, q5: null, k4: chooseM4() };
    go(0);
  }
  /* Étape 4 : estimation ou frise, au choix du groupe (mêmes 100 points). Renvoie null tant que le groupe n'a pas choisi : stepManche4 affiche alors l'écran de choix. */
  function chooseM4() {
    var q = location.search;
    if (!Q4.length && !Q5.length) return "est";
    if (!Q5.length) return "est";
    if (!Q4.length) return "fr";
    if (/[?&]q5f=/.test(q)) return "fr";
    if (/[?&]q4id=/.test(q)) return "est";
    return null;
  }
  function stepManche4() { if (S.k4 === "fr") stepFrise(); else if (S.k4 === "est") stepEstim(); else stepChoixM4(); }
  function stepChoixM4() {
    foot.textContent = "";
    var last = null; try { last = localStorage.getItem("mt_last_m4"); } catch (e) {}
    function pickK(k) { S.k4 = k; try { localStorage.setItem("mt_last_m4", k); } catch (e) {} go(3); }
    content.appendChild(h("h2", null, ["Dernière étape : au choix"]));
    content.appendChild(h("p", { class: "muted" }, ["Choisissez ensemble l'épreuve du groupe. Les deux valent 100 points."]));
    content.appendChild(h("div", { class: "pools choixm4" }, [
      h("button", { class: "pool", onclick: function () { pickK("est"); } }, [h("b", null, ["Estimation (calcul)"]), h("span", null, ["Trouver un ordre de grandeur en raisonnant ensemble, puis placer le curseur. Un indice possible (−" + HINT_COST + " pts)."])]),
      h("button", { class: "pool", onclick: function () { pickK("fr"); } }, [h("b", null, ["Frise (culture générale)"]), h("span", null, ["Ranger des événements, des lieux ou des nombres dans le bon ordre. Un repère possible (−" + FR_HINT + " pts)."])])]));
    if (last) content.appendChild(h("p", { class: "small muted" }, ["Dernier choix sur cet ordinateur : " + (last === "fr" ? "la frise" : "l'estimation") + "."]));
    navbar.appendChild(h("div", { class: "nav" }, [
      h("button", { class: "big alt", onclick: function () { go(M3.length ? 2 : 1); } }, ["Retour"]),
      h("button", { class: "big alt", onclick: home }, ["Terminer"]),
      h("button", { class: "big", onclick: function () { start(pick()); } }, ["Nouvelle partie"])]));
  }
  var content, navbar;
  function go(i) {
    S.step = i; drawSteps(); drawScore(); drawChrono(); app.innerHTML = "";
    content = h("div", { class: "stepbody" }); navbar = h("div", { class: "navbar" });
    app.appendChild(content); app.appendChild(navbar);
    [stepImage, stepPays, stepArtiste, stepManche4][i]();
  }

  /* ----- 1. Image mystère ----- */
  var YMIN = 1800, YMAX = 2025;
  function fmtKm(d) { return d < 10 ? "moins de 10" : fmt(d < 100 ? Math.round(d / 5) * 5 : Math.round(d / 10) * 10); }

  /* Barème étape 1 (100 points). Si l'année est demandée : date 50 + lieu 50. Sinon : lieu 100.
     Pénalité par tranches : unité = 1 an (date) ou 100 km (lieu). Les 10 premières unités d'écart
     coûtent 1 point chacune, les 10 suivantes 2 points, les suivantes 3 points. Un indice coûte 10 points (jamais négatif). */
  var TRANCHE = 10, M1_HINT = 10;
  function penalite(u) {
    var p = Math.min(u, TRANCHE);
    if (u > TRANCHE) p += 2 * Math.min(u - TRANCHE, TRANCHE);
    if (u > 2 * TRANCHE) p += 3 * (u - 2 * TRANCHE);
    return p;
  }
  function scoreDate(y, t) { return Math.max(0, Math.round(50 - penalite(Math.abs(y - t)))); }
  function scoreLoc(km, max) { return Math.max(0, Math.round((50 - penalite(km / 100)) * (max / 50))); }

  function yearPicker() {
    var box = h("div", { class: "yearbox" });
    var label = h("div", { class: "yearval" }, ["à choisir"]);
    var input = h("input", { type: "range", min: YMIN, max: YMAX, step: 1, value: S.year || 1925, "aria-label": "Année" });
    function set(v) {
      v = Math.max(YMIN, Math.min(YMAX, v)); input.value = v; S.year = v; label.textContent = v; label.classList.add("set");
    }
    input.addEventListener("input", function () { set(+input.value); });
    if (S.year) set(S.year);
    box.appendChild(h("div", { class: "row" }, [h("b", null, ["Année"]), label]));
    box.appendChild(input);
    box.appendChild(h("div", { class: "scale" }, [h("span", null, [String(YMIN)]), h("span", null, ["1900"]), h("span", null, ["1950"]), h("span", null, [String(YMAX)])]));
    return box;
  }

  function openMapModal(onDone) {
    var m = h("div", { class: "mapmodal" });
    var holder = h("div", { class: "mapholder" });
    var okBtn = h("button", { class: "big" }, ["Valider ce lieu"]);
    okBtn.disabled = !S.loc;
    function close() { document.body.removeChild(m); }
    m.appendChild(h("div", { class: "maptop" }, [
      h("div", null, [h("b", null, ["Où cette photo a-t-elle été prise ?"]), h("div", { class: "muted small" }, ["Touche la carte pour placer l'épingle · pince ou molette pour zoomer · glisse pour déplacer"])]),
      h("div", { class: "row right" }, [
        h("button", { class: "big alt small", onclick: function () { if (map) map.zoom(1 / 1.6); } }, ["+"]),
        h("button", { class: "big alt small", onclick: function () { if (map) map.zoom(1.6); } }, ["−"]),
        h("button", { class: "big alt", onclick: close }, ["Annuler"]), okBtn])]));
    m.appendChild(holder); document.body.appendChild(m);
    var map = window.MiniMap.create(holder, { interactive: true, guess: S.loc, onPlace: function (la, lo) { S.loc = [la, lo]; okBtn.disabled = false; } });
    okBtn.addEventListener("click", function () { close(); onDone(); });
  }

  function stepImage() {
    var p = S.p;
    foot.textContent = "Photo : " + p.credit;
    var wrap = h("div", { class: "photo-wrap" });
    var vw = viewer(p);
    wrap.appendChild(vw);
    var side = h("div", { class: "side" });
    side.appendChild(h("h2", null, [p.da ? "Quand et où cette photo a-t-elle été prise ?" : "Où cette photo a-t-elle été prise ?"]));
    side.appendChild(h("p", { class: "muted" }, [p.da
      ? "Observez les détails (vêtements, véhicules, bâtiments) : placez le lieu sur la carte et choisissez l'année."
      : "Observez les détails : placez le lieu sur la carte."]));
    var guess = h("div", { class: "guessbox" });
    var locInfo = h("div", { class: "muted" }, [S.loc ? "Lieu placé" : "Aucun lieu placé"]);
    var placeBtn = h("button", { class: "big alt" }, ["Placer le lieu sur la carte"]);
    placeBtn.addEventListener("click", function () {
      if (!window.MiniMap.available()) { locInfo.textContent = "Carte indisponible : donnez le lieu à l'oral."; return; }
      openMapModal(function () { locInfo.textContent = "Lieu placé (tu peux le déplacer)"; placeBtn.textContent = "Déplacer le lieu"; });
    });
    if (S.loc) placeBtn.textContent = "Déplacer le lieu";
    guess.appendChild(h("div", { class: "row" }, [placeBtn, locInfo]));
    if (p.da) guess.appendChild(yearPicker());
    /* indice : gratuit pour l'instant */
    var hintBox = h("div", { class: "hint", style: "display:none" }, ["Indice : " + p.indice]);
    var hintBtn = h("button", { class: "big alt" }, ["Un indice (−" + M1_HINT + " pts)"]);
    hintBtn.addEventListener("click", function () { S.hint = true; hintBox.style.display = "block"; hintBtn.disabled = true; });
    if (S.hint) { hintBox.style.display = "block"; hintBtn.disabled = true; }
    var otherBtn = h("button", { class: "big alt", onclick: function () { skipped.push(p.id); start(pick()); } }, ["Changer de photo"]);
    guess.appendChild(h("div", { class: "row" }, [hintBtn, otherBtn]));
    guess.appendChild(hintBox);
    var res = h("div", { class: "when-where", style: "display:none" });
    var showBtn = h("button", { class: "big" }, [p.da ? "Valider et révéler l'année et le lieu" : "Valider et révéler le lieu"]);
    showBtn.addEventListener("click", function () { S.revealed = true; markPlayed(p.id); renderResult(); });
    guess.appendChild(showBtn);
    side.appendChild(guess);
    side.appendChild(res);
    wrap.appendChild(side);
    content.appendChild(wrap);
    var nextBtn = h("button", { class: "big", onclick: function () { go(1); } }, ["Suite : le pays"]);
    nextBtn.disabled = true;
    navbar.appendChild(h("div", { class: "nav" }, [nextBtn]));

    function renderResult() {
      showBtn.style.display = "none"; guess.style.display = "none";
      res.style.display = "flex"; res.innerHTML = "";
      side.scrollTop = 0;
      if (p.da) res.appendChild(h("div", { class: "big-answer" }, [p.anneeAff]));
      res.appendChild(h("div", { class: "big-answer", style: "font-size:1.2em;color:var(--text)" }, [p.lieu + " — " + p.pays]));
      var ptsDate = 0, ptsLoc = 0, lines = [], maxLoc = p.da ? 50 : 100;
      if (p.da) {
        if (S.year) {
          var d = Math.abs(S.year - p.annee);
          ptsDate = scoreDate(S.year, p.annee);
          lines.push("<tr><td>Date</td><td>" + S.year + " : " + (d === 0 ? "pile la bonne année" : "écart de " + d + " an" + (d > 1 ? "s" : "")) + "</td><td class='pts'>" + ptsDate + " / 50</td></tr>");
        } else lines.push("<tr><td>Date</td><td>pas de réponse</td><td class='pts'>0 / 50</td></tr>");
      }
      if (S.loc) {
        var km = window.MiniMap.distanceKm(S.loc, [p.lat, p.lon]);
        ptsLoc = scoreLoc(km, maxLoc);
        lines.push("<tr><td>Lieu</td><td>à " + fmtKm(km) + " km du vrai lieu</td><td class='pts'>" + ptsLoc + " / " + maxLoc + "</td></tr>");
      } else lines.push("<tr><td>Lieu</td><td>pas de réponse</td><td class='pts'>0 / " + maxLoc + "</td></tr>");
      var cost = S.hint ? M1_HINT : 0, pts1 = Math.max(0, ptsDate + ptsLoc - cost);
      if (S.hint) lines.push("<tr><td>Indice</td><td>utilisé</td><td class='pts'>−" + (ptsDate + ptsLoc - pts1) + "</td></tr>");
      S.pts.r1 = pts1; drawScore();
      res.appendChild(h("div", { class: "scorebox", html: "<table>" + lines.join("") + "<tr class='tot'><td colspan='2'>Total</td><td class='pts'>" + pts1 + " / 100</td></tr></table>" }));
      if (window.MiniMap.available()) {
        var mp = h("div", { class: "resmap" });
        res.appendChild(mp);
        window.MiniMap.create(mp, { interactive: false, guess: S.loc, truth: [p.lat, p.lon], highlight: p.cc, fit: true });
        res.appendChild(h("div", { class: "credit" }, ["Épingle verte : le vrai lieu · épingle bleue : ta réponse · pays en jaune : " + p.pays]));
      }
      res.appendChild(h("div", { class: "credit" }, ["Photo : " + p.credit]));
      nextBtn.disabled = false;
    }
    if (S.revealed) renderResult();
  }

  /* visionneuse zoomable (molette, pincement, glisser) */
  function viewer(p) {
    var box = h("div", { class: "viewer" });
    var img = h("img", { alt: "Photo mystère", draggable: "false", src: photoUrl(p) });
    var stage = h("div", { class: "stage" }, [img]);
    var msg = h("div", { class: "hintbar" }, ["Pince ou molette pour zoomer · glisse pour déplacer · double-touche pour recentrer"]);
    box.appendChild(stage); box.appendChild(msg);
    var s = 1, tx = 0, ty = 0, base = 1, nw = 0, nh = 0;
    function apply() { stage.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + s + ")"; }
    function fit() {
      var W = box.clientWidth, H = box.clientHeight; nw = img.naturalWidth; nh = img.naturalHeight;
      if (!nw) return; base = Math.min(W / nw, H / nh);
      stage.style.width = nw + "px"; stage.style.height = nh + "px";
      s = base; tx = (W - nw * s) / 2; ty = (H - nh * s) / 2; apply();
    }
    function zoomAt(cx, cy, f) {
      var ns = Math.min(Math.max(s * f, base * 0.9), base * 12);
      tx = cx - (cx - tx) * (ns / s); ty = cy - (cy - ty) * (ns / s); s = ns; apply();
    }
    img.addEventListener("load", fit);
    img.addEventListener("error", function () { msg.textContent = "Image indisponible (pas d'internet ?)"; msg.style.pointerEvents = "auto"; });
    window.addEventListener("resize", fit);
    if (window.ResizeObserver) new ResizeObserver(function () { fit(); }).observe(box);
    box.addEventListener("wheel", function (ev) { ev.preventDefault(); var r = box.getBoundingClientRect(); zoomAt(ev.clientX - r.left, ev.clientY - r.top, ev.deltaY < 0 ? 1.2 : 1 / 1.2); }, { passive: false });
    var ptrs = {}, lastDist = 0, lastTap = 0;
    box.addEventListener("pointerdown", function (ev) {
      if (ev.target.closest(".tools")) return;
      box.setPointerCapture(ev.pointerId); ptrs[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      var now = Date.now(); if (now - lastTap < 300 && Object.keys(ptrs).length === 1) fit(); lastTap = now;
    });
    box.addEventListener("pointermove", function (ev) {
      var q = ptrs[ev.pointerId]; if (!q) return;
      var ids = Object.keys(ptrs);
      if (ids.length === 1) { tx += ev.clientX - q.x; ty += ev.clientY - q.y; q.x = ev.clientX; q.y = ev.clientY; apply(); }
      else if (ids.length === 2) {
        q.x = ev.clientX; q.y = ev.clientY;
        var a = ptrs[ids[0]], b = ptrs[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y), r = box.getBoundingClientRect();
        if (lastDist) zoomAt((a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top, d / lastDist);
        lastDist = d;
      }
    });
    function up(ev) { delete ptrs[ev.pointerId]; lastDist = 0; }
    box.addEventListener("pointerup", up); box.addEventListener("pointercancel", up);
    var tools = h("div", { class: "tools" }, [
      h("button", { "aria-label": "Zoom avant", onclick: function () { zoomAt(box.clientWidth / 2, box.clientHeight / 2, 1.4); } }, ["+"]),
      h("button", { "aria-label": "Zoom arrière", onclick: function () { zoomAt(box.clientWidth / 2, box.clientHeight / 2, 1 / 1.4); } }, ["−"]),
      h("button", { "aria-label": "Recentrer", onclick: fit }, ["Centrer"])]);
    box.appendChild(tools);
    return box;
  }

  /* ----- 2. Pays ----- (trois questions : 1 drapeau ou remplacement · 2 ville · 3 pour aller plus loin) */
  var Q1_PTS = 30, Q2_PTS = 35, Q3_PTS = 35; // étape 2 : 30 + 35 + 35 = 100 (total du jeu : 4 × 100 = 400)
  function stepPays() {
    var p = S.p; foot.textContent = "";
    content.appendChild(h("h2", null, ["Le pays de la photo"]));
    content.appendChild(h("p", { class: "muted" }, [p.lieu + " — " + p.pays]));
    var cols = h("div", { class: "cols q2cols" });
    cols.appendChild(q1Card());
    cols.appendChild(q2Card());
    cols.appendChild(q3Card());
    content.appendChild(cols);
    var nav = h("div", { class: "nav" }, [
      h("button", { class: "big alt", onclick: function () { go(0); } }, ["Retour"]),
      h("button", { class: "big alt", onclick: home }, ["Terminer"]),
      h("button", { class: "big alt", onclick: function () { start(pick()); } }, ["Autre photo"]),
      M3.length ? h("button", { class: "big", onclick: function () { go(2); } }, ["Suite : le CV"]) : (Q4.length || Q5.length) ? h("button", { class: "big", onclick: function () { go(3); } }, ["Suite : la dernière étape"]) : null]);
    navbar.appendChild(nav);
  }

  /* ----- 4. Estimation (façon entretien) : 1 question, une seule note, barème tolérant, aucun indice ----- */
  var EST_PTS = 100, HINT_COST = 10; // étape 4 (estimation) : 100 points (total du jeu : 400) ; un indice coûte 10 points
  // Barème (26/12/2026) : on récompense la méthode, donc l'ordre de grandeur, pas la précision du calcul.
  // Plein tarif dans un facteur 1,5 ; puis 80 % (×2), 55 % (×3), 30 % (×5), 10 % (×10), 0 au-delà. Pour une année : écart en années.
  function estimFrac(g, ref, kind, tight) {
    if (tight && ref <= 300) { var dd = Math.abs(g - ref); return dd === 0 ? 1 : dd === 1 ? 0.5 : 0; } // réponse exacte et petite : écart en unités
    if (tight) { var t = g > ref ? g / ref : ref / g; return t <= 1.02 ? 1 : t <= 1.1 ? 0.6 : t <= 1.3 ? 0.3 : 0; } // casse-têtes à réponse exacte : barème serré
    if (kind === "year") { var e = Math.abs(g - ref); return e <= 15 ? 1 : e <= 30 ? 0.8 : e <= 60 ? 0.55 : e <= 120 ? 0.3 : e <= 250 ? 0.1 : 0; }
    var r = g > ref ? g / ref : ref / g; return r <= 1.5 ? 1 : r <= 2 ? 0.8 : r <= 3 ? 0.55 : r <= 5 ? 0.3 : r <= 10 ? 0.1 : 0;
  }
  function clockFmt(v) { var t = Math.floor(86400 - v), p = function (x) { return (x < 10 ? "0" : "") + x; }; return p(Math.floor(t / 3600)) + " h " + p(Math.floor(t % 3600 / 60)) + " min " + p(t % 60) + " s"; } // heure du jour pour une durée en secondes avant minuit
  function sig(v, n) { if (!v) return 0; var d = Math.pow(10, Math.floor(Math.log10(Math.abs(v))) - n + 1); return Math.round(v / d) * d; }
  function fmtBig(n) {
    var a = Math.abs(n), dec = function (x) { return String(Math.round(x * 100) / 100).replace(".", ","); };
    if (a >= 1e15) { var ex = Math.floor(Math.log10(a)), sup = String(ex).replace(/\d/g, function (d) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }); return dec(n / Math.pow(10, ex)) + " × 10" + sup; }
    if (a >= 1e12) { var mm = dec(n / 1e12); return (mm === "1" ? "" : mm + " ") + "mille milliards"; }
    if (a >= 1e9) return dec(n / 1e9) + (a >= 2e9 ? " milliards" : " milliard");
    if (a >= 1e6) return dec(n / 1e6) + (a >= 2e6 ? " millions" : " million");
    if (a >= 100) return fmt(n);
    return dec(n);
  }
  function stepEstim() {
    foot.textContent = "";
    var forced = (location.search.match(/[?&]q4id=([^&]+)/) || [])[1], F = null;
    if (forced) Q4.forEach(function (x) { if (x.id === forced) F = x; });
    var R = S.q4i || (S.q4i = F || Q4[Math.floor(Math.random() * Q4.length)]);
    var isYear = R.kind === "year";
    var show = function (n) { return isYear ? String(n) : R.clock ? clockFmt(n) : fmtBig(n) + (R.u ? " " + R.u : ""); };
    content.appendChild(h("h2", null, ["Estimation"]));
    content.appendChild(h("p", { class: "muted" }, ["Pas besoin de connaître la réponse : décomposez, comparez, calculez ensemble, puis placez le curseur. La direction compte autant que le chiffre exact."]));
    var card = h("div", { class: "reveal estimcard" });
    card.appendChild(h("div", { class: "q" }, ["Estimation · " + R.t + " (" + EST_PTS + " points)"]));
    card.appendChild(h("div", { class: "ask" }, [R.q]));
    var hintBox = h("div", { class: "hint", style: "display:none" }, ["Indice : " + (R.h || "")]);
    var hintBtn = R.h ? h("button", { class: "big alt", onclick: function () { S.q4hint = true; hintBox.style.display = "block"; hintBtn.disabled = true; } }, ["Un indice (−" + HINT_COST + " pts)"]) : null;
    if (hintBtn) { card.appendChild(h("div", { class: "estrow" }, [hintBtn])); card.appendChild(hintBox); if (S.q4hint) { hintBox.style.display = "block"; hintBtn.disabled = true; } }
    var box = h("div", { class: "yearbox" });
    var label = h("div", { class: "yearval" }, ["à choisir"]);
    var sl = h("input", { type: "range", min: "0", max: "1000", step: "1", value: "500", "aria-label": "Votre estimation" });
    var scale = h("div", { class: "estscale" }, R.clock ? [h("span", null, [show(R.max)]), h("span", null, [show(R.min)])] : [h("span", null, [show(R.min)]), h("span", null, [show(R.max)])]); // curseur d'heure : minuit à gauche, 23 h 59 à droite
    var guess = null, touched = false;
    function valAt(p) { if (R.clock) p = 1000 - p; return isYear ? Math.round(R.min + (R.max - R.min) * p / 1000) : (R.tight || R.clock) ? Math.max(1, Math.round(R.min * Math.pow(R.max / R.min, p / 1000))) : sig(R.min * Math.pow(R.max / R.min, p / 1000), 2); }
    function posOf(g) { if (R.clock) return 1000 - Math.round(1000 * Math.log(g / R.min) / Math.log(R.max / R.min)); return isYear ? Math.round(1000 * (g - R.min) / (R.max - R.min)) : Math.round(1000 * Math.log(g / R.min) / Math.log(R.max / R.min)); }
    function upd() { touched = true; guess = valAt(+sl.value); label.textContent = show(guess); label.className = "yearval set"; okBtn.disabled = false; }
    sl.addEventListener("input", upd);
    box.appendChild(label); box.appendChild(sl); box.appendChild(scale);
    card.appendChild(box);
    var okBtn = h("button", { class: "big", disabled: "disabled" }, ["Valider l'estimation"]);
    var res = h("div", { class: "estres" });
    var row = h("div", { class: "estrow" }, [okBtn]);
    card.appendChild(row); card.appendChild(res);
    function paint(g) {
      var f = estimFrac(g, R.a, R.kind, R.tight), r = g > R.a ? g / R.a : R.a / g;
      S.pts.q4 = Math.max(0, Math.round(EST_PTS * f) - (S.q4hint ? HINT_COST : 0)); drawScore();
      sl.disabled = true; okBtn.disabled = true; row.style.display = "none"; if (hintBtn) hintBtn.disabled = true;
      var gap;
      if (isYear) { var dy = Math.abs(g - R.a); gap = dy === 0 ? "pile sur la bonne année" : "à " + dy + " an" + (dy > 1 ? "s" : "") + " d'écart"; }
      else if (R.clock) { var ds = Math.round(Math.abs(g - R.a)); gap = ds === 0 ? "pile sur la bonne heure" : "à " + ds + " seconde" + (ds > 1 ? "s" : "") + " d'écart"; }
      else if (R.tight && R.a <= 300) { var du = Math.abs(g - R.a); gap = du === 0 ? "pile sur la bonne valeur" : "à " + du + " d'écart"; }
      else gap = r < (R.tight ? 1.02 : 1.05) ? "pile sur la bonne valeur" : "à un facteur " + String(Math.round(r * 10) / 10).replace(".", ",") + (g > R.a ? " au-dessus" : " en dessous");
      res.innerHTML = "";
      res.appendChild(h("div", { class: "verdict-line " + (f >= 0.8 ? "v-good" : f > 0 ? "" : "v-bad") }, [(f === 1 ? "Dans la cible ! " : f >= 0.55 ? "Très bonne direction : " : f > 0 ? "Pas loin : " : "Trop loin : ") + "vous étiez " + gap + " (" + S.pts.q4 + " / " + EST_PTS + " points" + (S.q4hint ? ", indice déduit" : "") + ")."]));
      res.appendChild(h("div", { class: "estref" }, ["Valeur de référence : " + show(R.a)]));
      res.appendChild(h("div", { class: "estref" }, ["Score de la partie : " + total() + " / 400 points."]));
      res.appendChild(h("div", { class: "estsec" }, [h("b", null, ["Démarche possible"]), h("ol", null, R.e.map(function (x) { return h("li", null, [x]); }))]));
      res.appendChild(h("div", { class: "estchain" }, [h("b", null, ["Le raisonnement"]), h("p", null, [R.c])]));
      if (R.k && R.k.length) res.appendChild(h("div", { class: "estsec" }, [h("b", null, ["À savoir"]), h("ul", null, R.k.map(function (x) { return h("li", null, [x]); }))]));
      res.appendChild(h("details", { class: "estsrc" }, [h("summary", null, ["Sources"]), h("p", null, [R.src])]));
    }
    okBtn.addEventListener("click", function () { if (touched) { S.q4 = guess; paint(guess); } });
    if (S.q4 != null) { guess = S.q4; touched = true; label.textContent = show(guess); label.className = "yearval set"; sl.value = String(posOf(guess)); paint(guess); }
    content.appendChild(card);
    navbar.appendChild(h("div", { class: "nav" }, [
      h("button", { class: "big alt", onclick: function () { go(M3.length ? 2 : 1); } }, ["Retour"]),
      h("button", { class: "big alt", onclick: home }, ["Terminer"]),
      h("button", { class: "big", onclick: function () { start(pick()); } }, ["Nouvelle partie"])]));
  }

  /* ----- 4 (variante). Frise ----- Une frise = un thème et un critère (dates, longueurs, hauteurs, nombres…). éléments FIXES (5 pour la plupart, 8 pour certaines), tous à ranger du plus petit au plus grand. 100 points.
     On compte les paires d'éléments rangées dans le bon ordre (sur P = n(n−1)/2) : toutes → 100 %, puis proportionnel jusqu'au hasard (la moitié des paires) → 0. Sur 5 cartes : 10 → 100 %, 9 → 80 %, 8 → 60 %, 7 → 40 %, 6 → 20 %, 5 ou moins → 0.
     Un repère (la valeur de l'élément du milieu) coûte 20 points. Jamais négatif. */
  var FR_PTS = 100, FR_HINT = 20; // étape 4 (variante frise) : 100 points comme l'estimation ; un repère coûte 20 points (l'indice de l'estimation reste à 10)
  function playedQ5() { try { return JSON.parse(localStorage.getItem("mt_played_q5") || "[]"); } catch (e) { return []; } }
  function markPlayedQ5(id) { try { var p = playedQ5(); if (p.indexOf(id) < 0) p.push(id); localStorage.setItem("mt_played_q5", JSON.stringify(p)); } catch (e) {} }
  function pickFrise() {
    var forced = (location.search.match(/[?&]q5f=([^&]+)/) || [])[1], F;
    if (forced) F = Q5.filter(function (f) { return f.id === forced; })[0];
    if (!F) {
      var done = playedQ5(), fresh = Q5.filter(function (f) { return done.indexOf(f.id) < 0; });
      if (!fresh.length) { try { localStorage.removeItem("mt_played_q5"); } catch (e) {} fresh = Q5.slice(); }
      F = fresh[Math.floor(Math.random() * fresh.length)];
    }
    var truthIds = F.items.slice().sort(function (p, q) { return p.v - q.v; }).map(function (x) { return x.id; }).join(), set = shuffle(F.items);
    for (var t = 0; t < 30 && set.map(function (x) { return x.id; }).join() === truthIds; t++) set = shuffle(F.items); // jamais déjà dans le bon ordre
    return { F: F, items: set };
  }
  function stepFrise() {
    foot.textContent = "";
    content.appendChild(h("h2", null, ["Frise"]));
    if (Q5.length < 1) { content.appendChild(h("p", null, ["La frise arrive bientôt."])); navbar.appendChild(h("div", { class: "nav" }, [h("button", { class: "big alt", onclick: function () { go(M3.length ? 2 : 1); } }, ["Retour"]), h("button", { class: "big", onclick: home }, ["Terminer"])])); return; }
    if (!S.q5) {
      var pk = pickFrise();
      S.q5 = { F: pk.F, items: pk.items, truth: pk.items.slice().sort(function (a, b) { return a.v - b.v; }), n: pk.items.length, slots: pk.items.map(function () { return null; }), sel: null, hint: false, done: false };
    }
    var Z = S.q5, F = Z.F, FR_N = Z.n;
    if (!Z.trayOrder) Z.trayOrder = shuffle(Z.items.map(function (x) { return x.id; }));
    content.appendChild(h("p", { class: "muted" }, [F.title + ". Pas besoin de connaître les valeurs exactes : raisonnez par repères, par « plus grand que / plus petit que »."]));
    var byid = {}; Z.items.forEach(function (x) { byid[x.id] = x; });
    var card = h("div", { class: "reveal frisecard" });
    card.appendChild(h("div", { class: "q" }, ["Thème : " + F.th + " · " + FR_N + " éléments (" + FR_PTS + " points)"]));
    var tl = h("div", { class: "friseline" });
    var trayEl = h("div", { class: "frisetray" });
    var hintBtn = h("button", { class: "big alt", onclick: function () { Z.hint = true; draw(); } }, ["Un repère (−" + FR_HINT + " pts)"]);
    var okBtn = h("button", { class: "big", onclick: validate }, ["Valider la frise"]);
    var res = h("div", { class: "estres" });
    var mid = Z.truth[Math.floor(FR_N / 2)];
    function placedCount() { return Z.slots.filter(function (x) { return x; }).length; }
    /* Placement : glisser une carte vers sa place (souris ou doigt), ou toucher la carte puis la place. Une carte déjà placée se déplace ou s'échange de la même façon. */
    function where(id) { return Z.slots.indexOf(id); }
    function place(id, i) {
      var from = where(id); if (from === i) { Z.sel = null; draw(); return; }
      var occ = Z.slots[i]; Z.slots[i] = id;
      if (from >= 0) Z.slots[from] = occ; // échange ; sinon l'ancienne carte retourne dans les cartes à placer
      Z.sel = null; draw();
    }
    function toTray(id) { var k = where(id); if (k >= 0) Z.slots[k] = null; Z.sel = null; draw(); }
    function tapCard(id) { Z.sel = Z.sel === id ? null : id; draw(); }
    function tapSlot(i) { if (Z.sel) place(Z.sel, i); else if (Z.slots[i]) { Z.sel = Z.slots[i]; draw(); } }
    function bindDrag(el, id, tap) {
      el.style.touchAction = "none";
      el.addEventListener("click", function (ev) { if (ev.detail === 0 && !Z.done) tap(); }); // clavier
      el.addEventListener("pointerdown", function (e) {
        if (Z.done || (e.pointerType === "mouse" && e.button !== 0)) return;
        var sx = e.clientX, sy = e.clientY, ghost = null, over = null, moved = false;
        try { el.setPointerCapture(e.pointerId); } catch (x) {}
        function under(ev) { var t = document.elementFromPoint(ev.clientX, ev.clientY); return t ? { slot: t.closest(".fslot"), tray: t.closest(".frisetray") } : {}; }
        function mv(ev) {
          if (!moved) { if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return; moved = true; ghost = h("div", { class: "fghost" }, []); var c = el.querySelector(".fcard"); ghost.appendChild(c.cloneNode(true)); document.body.appendChild(ghost); el.classList.add("fdrag"); }
          ghost.style.left = ev.clientX + "px"; ghost.style.top = ev.clientY + "px";
          var u = under(ev).slot || null; if (u !== over) { if (over) over.classList.remove("over"); over = u; if (over) over.classList.add("over"); }
        }
        function up(ev) {
          el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", cancel);
          if (!moved) { tap(); return; }
          if (ghost) ghost.remove(); if (over) over.classList.remove("over");
          var u = under(ev);
          if (u.slot) place(id, +u.slot.getAttribute("data-i")); else if (where(id) >= 0 && (u.tray || ev.clientY > tl.getBoundingClientRect().bottom)) toTray(id); else draw(); // lâchée sous la frise : la carte retourne dans les cartes à placer
        }
        function cancel() { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", cancel); if (ghost) ghost.remove(); if (over) over.classList.remove("over"); draw(); }
        el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", cancel);
      });
    }
    function cardEl(id) {
      var x = byid[id];
      return h("span", { class: "fcard" }, [
        h("span", { class: "flab" }, [x.l]),
        Z.hint && !Z.done && x.id === mid.id ? h("span", { class: "fhint" }, ["Repère : " + x.vl]) : null]);
    }
    function draw() {
      tl.innerHTML = ""; trayEl.innerHTML = "";
      tl.appendChild(h("div", { class: "fax" }, [h("span", null, [F.lo]), h("span", null, [F.hi])]));
      var row = h("div", { class: "frow" }); row.style.setProperty("--cols", String(FR_N <= 5 ? FR_N : Math.ceil(FR_N / 2)));
      for (var i = 0; i < FR_N; i++) (function (i) {
        var id = Z.slots[i], cls = "fslot" + (id ? " full" : "") + (id && Z.sel === id ? " sel" : "");
        if (Z.done && id) cls += byid[id].v === Z.truth[i].v ? " ok" : " ko";
        var b = h("button", { class: cls, "data-i": String(i), "aria-label": "Place " + (i + 1) }, [h("span", { class: "fnum" }, [String(i + 1)]), id ? cardEl(id) : h("span", { class: "fempty" }, [Z.sel ? "Poser ici" : "Vide"])]);
        if (id && !Z.done) bindDrag(b, id, function () { tapSlot(i); }); else b.addEventListener("click", function () { if (!Z.done) tapSlot(i); });
        row.appendChild(b);
      })(i);
      tl.appendChild(row);
      if (!Z.done) {
        var left = Z.trayOrder.filter(function (id) { return Z.slots.indexOf(id) < 0; });
        var selPlaced = Z.sel && where(Z.sel) >= 0;
        trayEl.appendChild(h("div", { class: "ftraytitle" }, [Z.sel ? "Touchez la place où poser la carte choisie, ou faites-la glisser." : (left.length ? "Faites glisser chaque carte vers sa place (ou touchez la carte, puis la place). Une carte placée se déplace ou s'échange de la même façon." : "Tout est placé. Changez des cartes de place si besoin (glisser ou toucher), puis validez.")]));
        if (selPlaced) trayEl.appendChild(h("button", { class: "ghost", onclick: function () { toTray(Z.sel); } }, ["↩ Remettre dans les cartes à placer"]));
        var wrap = h("div", { class: "ftray" });
        left.forEach(function (id) { var cb = h("button", { class: "ftraycard" + (Z.sel === id ? " sel" : "") }, [cardEl(id)]); bindDrag(cb, id, function () { tapCard(id); }); wrap.appendChild(cb); });
        trayEl.appendChild(wrap);
      }
      okBtn.disabled = Z.done || placedCount() < FR_N;
      hintBtn.disabled = Z.done || Z.hint;
      hintBtn.style.display = Z.done ? "none" : "";
      okBtn.style.display = Z.done ? "none" : "";
    }
    function validate() {
      if (Z.done || placedCount() < FR_N) return;
      Z.done = true; Z.sel = null;
      var order = Z.slots.map(function (id) { return byid[id]; }), cp = 0;
      for (var i = 0; i < FR_N; i++) for (var j = i + 1; j < FR_N; j++) if (order[i].v < order[j].v) cp++;
      var P = FR_N * (FR_N - 1) / 2, f = Math.max(0, (cp - P / 2) / (P / 2));
      S.pts.q5 = Math.max(0, Math.round(FR_PTS * f) - (Z.hint ? FR_HINT : 0)); drawScore();
      Z.cp = cp; markPlayedQ5(F.id);
      draw(); paint();
    }
    function paint() {
      var cp = Z.cp, P = FR_N * (FR_N - 1) / 2;
      res.innerHTML = "";
      res.appendChild(h("div", { class: "verdict-line " + (cp === P ? "v-good" : cp >= 0.8 * P ? "" : "v-bad") }, [(cp === P ? "Frise parfaite ! " : cp >= 0.8 * P ? "Presque : " : cp >= 0.6 * P ? "Pas loin : " : "Raté : ") + cp + " paires sur " + P + " dans le bon ordre (" + S.pts.q5 + " / " + FR_PTS + " points" + (Z.hint ? ", repère déduit" : "") + ")."]));
      var tr = h("div", { class: "ftruth" }, [h("b", null, ["Le bon ordre"])]);
      var row = h("div", { class: "frow" });
      Z.truth.forEach(function (x) { row.appendChild(h("div", { class: "ftrue" }, [h("span", { class: "fyear" }, [x.vl]), h("span", { class: "flab" }, [x.l]), x.k ? h("span", { class: "fk" }, [x.k]) : null])); });
      tr.appendChild(row); res.appendChild(tr);
      res.appendChild(h("details", { class: "estsrc" }, [h("summary", null, ["Sources"]), h("ul", null, Z.truth.map(function (x) { return h("li", null, [x.vl + " : " + x.src]); }))]));
      res.appendChild(h("div", { class: "estref" }, ["Score de la partie : " + total() + " / 400 points."]));
    }
    card.appendChild(tl); card.appendChild(trayEl);
    card.appendChild(h("div", { class: "estrow" }, [hintBtn, okBtn]));
    card.appendChild(res);
    draw(); if (Z.done) paint();
    content.appendChild(card);
    navbar.appendChild(h("div", { class: "nav" }, [
      h("button", { class: "big alt", onclick: function () { go(M3.length ? 2 : 1); } }, ["Retour"]),
      h("button", { class: "big alt", onclick: home }, ["Terminer"]),
      h("button", { class: "big", onclick: function () { start(pick()); } }, ["Nouvelle partie"])]));
  }

  /* ----- 3. Le CV ----- un artiste, un penseur ou une œuvre (livre, film, tableau) ; 5 indices du moins au plus connu, 4 noms ;
     100 points au départ ; chaque indice de plus demandé coûte 10 points ; un nom faux coûte 20 points, est barré
     et fait apparaître l'indice suivant (qui coûte aussi 10 : donc −30 au total tant qu'il reste un indice). Jamais négatif.
     Deviner à l'aveugle rapporte 55 en moyenne, moins que lire les cinq indices (60) : on récompense la lecture. Choix du 27/12 (avant : 15 / 25). */
  var M3_PTS = 100, M3_STEP = 10, M3_WRONG = 20;
  function pickArtist() {
    var cc = S.p && S.p.cc, done = playedM3();
    var ok = M3.filter(function (a) { return !(cc && a.pays.indexOf(cc) >= 0); }); // pas d'artiste du pays de la photo
    var fresh = ok.filter(function (a) { return done.indexOf(a.id) < 0; });
    if (!fresh.length) { // tous les artistes possibles sont déjà passés : on recommence
      try { var keep = done.filter(function (id) { return !ok.some(function (a) { return a.id === id; }); }); localStorage.setItem("mt_played_m3", JSON.stringify(keep)); } catch (e) {}
      fresh = ok;
    }
    return fresh[Math.floor(Math.random() * fresh.length)];
  }
  function stepArtiste() {
    foot.textContent = "";
    if (!S.m3) {
      var forced = (location.search.match(/[?&]a=([^&]+)/) || [])[1], A = null;
      if (forced) M3.forEach(function (x) { if (x.id === forced) A = x; });
      A = A || pickArtist();
      S.m3 = { a: A, opts: shuffle(A.cands), shown: 1, crossed: [], done: false, got: null };
    }
    var M = S.m3, A = M.a;
    var wrap = h("div", { class: "who" });
    content.appendChild(wrap);
    function pts() { return Math.max(0, M3_PTS - M3_STEP * (M.shown - 1) - M3_WRONG * M.crossed.length); }
    function finish(name) {
      M.done = true; M.got = name;
      S.pts.m3 = name === A.nom ? pts() : 0; markPlayedM3(A.id); drawScore(); render();
    }
    function render() {
      wrap.innerHTML = "";
      wrap.appendChild(h("h2", null, [A.oeuvre ? "Quelle est cette œuvre ?" : "Qui est-ce ?"]));
      wrap.appendChild(h("p", { class: "muted" }, [M.done ? "" : (A.oeuvre ? "Un livre, un film ou un tableau. Lisez l'indice, discutez, puis choisissez un titre. Un titre faux coûte " : "Un artiste ou un penseur. Lisez l'indice, discutez, puis choisissez un nom. Un nom faux coûte ") + M3_WRONG + " points, est barré et fait apparaître l'indice suivant (qui coûte aussi " + M3_STEP + " points). Demander un indice de plus coûte " + M3_STEP + " points."]));
      var cols = h("div", { class: "cols whocols" });
      /* indices */
      var clues = h("div", { class: "reveal whoclues" });
      clues.appendChild(h("div", { class: "q" }, [(A.oeuvre ? "Quelle œuvre ? (" : "Qui est-ce ? (") + M3_PTS + " points)"]));
      var ol = h("ol", { class: "clist" });
      var nbc = M.done ? A.clues.length : M.shown; // une fois la réponse donnée, on découvre aussi les indices qu'on n'avait pas demandés
      for (var i = 0; i < nbc; i++) { var late = i >= M.shown; ol.appendChild(h("li", { class: late ? "late" : (i === M.shown - 1 && !M.done ? "new" : "") }, [h("span", { class: "cn" }, ["Indice " + (i + 1) + (late ? " · non demandé" : "")]), h("span", { class: "ct" }, rich(A.clues[i].t))])); }
      clues.appendChild(ol);
      cols.appendChild(clues);
      /* noms */
      var pick = h("div", { class: "reveal whopick" });
      pick.appendChild(h("div", { class: "q" }, [M.done ? "La réponse" : (A.oeuvre ? "Quelle œuvre ? En jeu : " : "Qui est-ce ? En jeu : ") + pts() + " points"]));
      var grid = h("div", { class: "txtgrid whogrid" + (M.done ? " done" : "") });
      M.opts.forEach(function (name) {
        var cls = "txtopt";
        if (M.done) { if (name === A.nom) cls += " ok"; else if (name === M.got) cls += " ko"; else if (M.crossed.indexOf(name) >= 0) cls += " ko crossed"; }
        else if (M.crossed.indexOf(name) >= 0) cls += " ko crossed";
        var b = h("button", { class: cls }, [name]);
        if (M.done || M.crossed.indexOf(name) >= 0) b.disabled = true;
        b.addEventListener("click", function () {
          if (M.done) return;
          if (name === A.nom) finish(name);
          else { M.crossed.push(name); if (M.shown < A.clues.length) M.shown++; render(); }
        });
        grid.appendChild(b);
      });
      pick.appendChild(grid);
      if (!M.done) {
        var row = h("div", { class: "estrow" });
        if (M.shown < A.clues.length) row.appendChild(h("button", { class: "big alt", onclick: function () { M.shown++; render(); } }, ["Un indice de plus (−" + M3_STEP + " pts)"]));
        if (row.childNodes.length) pick.appendChild(row);
      } else {
        var ok = M.got === A.nom;
        pick.appendChild(h("div", { class: "verdict-line " + (ok ? "v-good" : "v-bad") }, [ok
          ? "Bravo ! " + A.nom + " trouvé avec " + M.shown + " indice" + (M.shown > 1 ? "s" : "") + (M.crossed.length ? " et " + M.crossed.length + " erreur" + (M.crossed.length > 1 ? "s" : "") : "") + " : " + S.pts.m3 + " / " + M3_PTS + " points."
          : "C'était " + A.nom + " (0 / " + M3_PTS + " points)."]));
        var fi = h("div", { class: "whofiche" }, [h("div", { class: "big-answer" }, [A.nom]), h("div", { class: "muted small" }, [A.dates])]);
        if (A.img) { // tableau : l'image n'apparaît qu'ici, avec le musée et le crédit
          var im = h("img", { class: "paint", src: A.img, alt: A.nom });
          im.addEventListener("error", function () { im.style.display = "none"; });
          fi.appendChild(im);
          fi.appendChild(h("div", { class: "muted small" }, [(A.musee ? "Conservé : " + A.musee + ". " : "") + (A.credit ? "Image : " + A.credit + "." : "")]));
        }
        fi.appendChild(h("p", null, rich(A.fiche)));
        pick.appendChild(fi);
      }
      cols.appendChild(pick);
      wrap.appendChild(cols);
    }
    render();
    navbar.appendChild(h("div", { class: "nav" }, [
      h("button", { class: "big alt", onclick: function () { go(1); } }, ["Retour"]),
      h("button", { class: "big alt", onclick: home }, ["Terminer"]),
      h("button", { class: "big alt", onclick: function () { start(pick1()); } }, ["Autre photo"]),
      (Q4.length || Q5.length) ? h("button", { class: "big", onclick: function () { go(3); } }, ["Suite : la dernière étape"]) : null]));
  }


  function q1Card() {
    var p = S.p, m = Q1.modes[p.cc], R = Q1R[p.id];
    var good, ask, d;
    if (m && m.mode === "flag") { good = p.cc.toLowerCase(); ask = "Quel est le drapeau de ce pays ?"; d = m.d; }
    else if (R) { good = R.a; ask = R.q; d = R.d; }
    else {
      var card0 = h("div", { class: "reveal q1card" });
      card0.appendChild(h("div", { class: "q" }, ["Question 1 · à remplacer"]));
      card0.appendChild(h("div", { class: "ask" }, ["Pas de question pour cette photo (" + (m ? m.why : "non classé") + ")."]));
      S.pts.q1 = 0;
      return card0;
    }
    var card = h("div", { class: "reveal q1card" });
    card.appendChild(h("div", { class: "q" }, ["Question 1 · " + (R && !(m && m.mode === "flag") ? "le pays" : "le drapeau") + " (" + Q1_PTS + " points)"]));
    card.appendChild(h("div", { class: "ask" }, [ask]));
    if (!S.q1opts) S.q1opts = shuffle([good].concat(d));
    var grid = h("div", { class: "flaggrid" });
    var btns = {};
    S.q1opts.forEach(function (code) {
      var b = h("button", { class: "flagopt", "aria-label": "Drapeau" }, [
        h("img", { src: flagUrl(code), alt: "Drapeau proposé" }),
        h("span", { class: "flagname" }, [Q1.names[code] || code])]);
      b.addEventListener("click", function () { if (S.q1 == null) answer(code); });
      btns[code] = b; grid.appendChild(b);
    });
    var verdict = h("div", { class: "verdict-line" });
    card.appendChild(grid); card.appendChild(verdict);
    function paint() {
      grid.classList.add("done");
      S.q1opts.forEach(function (c) { btns[c].disabled = true; });
      btns[good].classList.add("ok");
      if (S.q1 !== good) btns[S.q1].classList.add("ko");
      var flagQ = m && m.mode === "flag";
      verdict.textContent = S.q1 === good
        ? (flagQ ? "Bravo ! C'est le drapeau de " + p.pays + "." : "Bravo ! Bonne réponse.")
        : (flagQ ? "Raté : c'est le drapeau de " + p.pays + " (en vert)." : "Raté : la bonne réponse est en vert.");
      verdict.className = "verdict-line " + (S.q1 === good ? "v-good" : "v-bad");
    }
    function answer(code) {
      S.q1 = code; S.pts.q1 = code === good ? Q1_PTS : 0; drawScore(); paint();
    }
    if (S.q1 != null) paint();
    return card;
  }

  function q2Card() {
    var p = S.p, R = Q2[p.id];
    var card = h("div", { class: "reveal q2card" });
    if (!R) {
      card.appendChild(h("div", { class: "q" }, ["Question 2"]));
      card.appendChild(h("div", { class: "ask" }, ["Pas de question pour cette photo."]));
      S.pts.q2 = 0;
      return card;
    }
    card.appendChild(h("div", { class: "q" }, ["Question 2 · " + (R.t || "culture générale") + " (" + Q2_PTS + " points)"]));
    card.appendChild(h("div", { class: "ask" }, [R.q]));
    if (!S.q2opts) S.q2opts = shuffle([R.a].concat(R.d));
    var grid = h("div", { class: "txtgrid" }), btns = {};
    S.q2opts.forEach(function (v) {
      var b = h("button", { class: "txtopt" }, [v]);
      b.addEventListener("click", function () { if (S.q2 == null) answer(v); });
      btns[v] = b; grid.appendChild(b);
    });
    var verdict = h("div", { class: "verdict-line" });
    card.appendChild(grid); card.appendChild(verdict);
    function paint() {
      grid.classList.add("done");
      S.q2opts.forEach(function (v) { btns[v].disabled = true; });
      btns[R.a].classList.add("ok");
      if (S.q2 !== R.a) btns[S.q2].classList.add("ko");
      verdict.textContent = S.q2 === R.a ? "Bravo ! Bonne réponse." : "Raté : la bonne réponse est en vert.";
      verdict.className = "verdict-line " + (S.q2 === R.a ? "v-good" : "v-bad");
    }
    function answer(v) { S.q2 = v; S.pts.q2 = v === R.a ? Q2_PTS : 0; drawScore(); paint(); }
    if (S.q2 != null) paint();
    return card;
  }

  function q3Card() {
    var p = S.p, R = Q3[p.id];
    var card = h("div", { class: "reveal q3card" });
    if (!R) {
      card.appendChild(h("div", { class: "q" }, ["Question 3"]));
      card.appendChild(h("div", { class: "ask" }, ["Pas de question pour cette photo."]));
      S.pts.q3 = 0;
      return card;
    }
    card.appendChild(h("div", { class: "q" }, ["Question 3 · " + (R.t || "culture générale") + " (" + Q3_PTS + " points)"]));
    card.appendChild(h("div", { class: "ask" }, [R.q]));
    if (!S.q3opts) S.q3opts = shuffle([R.a].concat(R.d));
    var grid = h("div", { class: "txtgrid" }), btns = {};
    S.q3opts.forEach(function (v) {
      var b = h("button", { class: "txtopt" }, [v]);
      b.addEventListener("click", function () { if (S.q3 == null) answer(v); });
      btns[v] = b; grid.appendChild(b);
    });
    var verdict = h("div", { class: "verdict-line" });
    card.appendChild(grid); card.appendChild(verdict);
    function paint() {
      grid.classList.add("done");
      S.q3opts.forEach(function (v) { btns[v].disabled = true; });
      btns[R.a].classList.add("ok");
      if (S.q3 !== R.a) btns[S.q3].classList.add("ko");
      verdict.textContent = S.q3 === R.a ? "Bravo ! Bonne réponse." : "Raté : la bonne réponse est en vert.";
      verdict.className = "verdict-line " + (S.q3 === R.a ? "v-good" : "v-bad");
    }
    function answer(v) { S.q3 = v; S.pts.q3 = v === R.a ? Q3_PTS : 0; drawScore(); paint(); }
    if (S.q3 != null) paint();
    return card;
  }

  document.getElementById("btnHome").addEventListener("click", function () { home(); });
  var wanted = (location.search.match(/[?&]id=([^&]+)/) || [])[1];
  if (wanted && byId(wanted)) { start(byId(wanted)); var gotoStep = (location.search.match(/[?&]go=(\d)/) || [])[1]; if (gotoStep) { if (+gotoStep === 4) { S.k4 = "fr"; go(3); } else go(+gotoStep); } } else home();
  window.MiTemps = { POOL: POOL, start: start, byId: byId };
})();
