/* SMR Portfolio — "Piccoit Island" 3D world.
   Three.js (pinned 0.160.0 via import map), low-poly paper diorama.
   Drag to orbit, scroll/pinch to zoom, tap a building to open its case
   study. Graceful fallback to the plain hero when WebGL is unavailable
   or the CDN fails. Static site, no build step. */
(function () {
  "use strict";

  var stage = document.getElementById("worldStage");
  var canvas = document.getElementById("worldCanvas");
  var fallback = document.getElementById("worldFallback");
  var hint = document.getElementById("worldHint");
  if (!stage || !canvas) return;

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch =
    "ontouchstart" in window || (window.navigator && window.navigator.maxTouchPoints > 0);
  if (isTouch && hint) {
    hint.textContent =
      "👆 Drag to look around · Tap a building to open it · Pinch to zoom";
  }

  function showFallback() {
    stage.classList.add("no-webgl");
    if (fallback) fallback.hidden = false;
    if (hint) hint.style.display = "none";
    var chips = stage.querySelector(".world-chips");
    if (chips) chips.style.display = "none";
  }

  function webglOK() {
    try {
      var c = document.createElement("canvas");
      return !!(
        window.WebGLRenderingContext &&
        (c.getContext("webgl") || c.getContext("experimental-webgl"))
      );
    } catch (e) {
      return false;
    }
  }

  if (!webglOK()) {
    showFallback();
    return;
  }

  /* Load Three.js with a timeout — a stuck CDN must never leave a
     blank hero. */
  var threeReady = new Promise(function (resolve, reject) {
    var timer = window.setTimeout(function () {
      reject(new Error("three.js load timed out"));
    }, 9000);
    import("three")
      .then(function (m) {
        window.clearTimeout(timer);
        resolve(m);
      })
      .catch(function (err) {
        window.clearTimeout(timer);
        reject(err);
      });
  });

  threeReady
    .then(function (THREE) {
      init(THREE);
    })
    .catch(function (err) {
      if (window.console) console.warn("3D world disabled:", err);
      showFallback();
    });

  /* ------------------------------------------------------------------ */
  var PLACES = [
    {
      key: "talk2air",
      name: "Talk2Air",
      sub: "Voice & text chat",
      color: 0xea580c,
      roof: 0xc2410c,
      angle: -Math.PI / 2,
      article: 0
    },
    {
      key: "itinventory",
      name: "IT Inventory",
      sub: "Business system",
      color: 0x2563eb,
      roof: 0x1d4ed8,
      angle: -Math.PI / 2 + (Math.PI * 2) / 5,
      article: 1
    },
    {
      key: "clipmaker",
      name: "Clipmaker",
      sub: "Video → Shorts",
      color: 0x7c3aed,
      roof: 0x5b21b6,
      angle: -Math.PI / 2 + (Math.PI * 4) / 5,
      article: 2
    },
    {
      key: "tools",
      name: "Free Tools",
      sub: "13 tools, no sign-up",
      color: 0x16a34a,
      roof: 0x15803d,
      angle: -Math.PI / 2 + (Math.PI * 6) / 5,
      article: 3
    },
    {
      key: "madestore",
      name: "Made Store",
      sub: "Client shop · Rangpur",
      color: 0xe11d48,
      roof: 0xbe123c,
      angle: -Math.PI / 2 + (Math.PI * 8) / 5,
      article: 4
    }
  ];

  function init(THREE) {
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
      });
    } catch (e) {
      showFallback();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    var scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xfbeed3, 30, 62);

    var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 120);

    scene.add(new THREE.HemisphereLight(0xfff8e6, 0xd9c8a4, 1.05));
    var sun = new THREE.DirectionalLight(0xfff2d9, 1.25);
    sun.position.set(8, 14, 6);
    scene.add(sun);

    function lambert(color) {
      return new THREE.MeshLambertMaterial({ color: color });
    }

    /* ---------- Island ---------- */
    var island = new THREE.Mesh(
      new THREE.CylinderGeometry(9.5, 7.4, 2.2, 48),
      lambert(0xe6d7b8)
    );
    island.position.y = -1.1;
    scene.add(island);

    var islandTop = new THREE.Mesh(
      new THREE.CylinderGeometry(9.5, 9.5, 0.22, 48),
      lambert(0xf2e8d0)
    );
    islandTop.position.y = -0.05;
    scene.add(islandTop);

    var water = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 90),
      lambert(0xa9cfd6)
    );
    water.rotation.x = -Math.PI / 2;
    water.position.y = -2.25;
    scene.add(water);

    /* ---------- Center plaza + Piccoit HQ tower ---------- */
    var plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(2.7, 2.7, 0.12, 32),
      lambert(0xfff8ea)
    );
    plaza.position.y = 0.08;
    scene.add(plaza);

    var tower = new THREE.Group();
    var towerBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 2.2, 1.1),
      lambert(0x1c1a17)
    );
    towerBase.position.y = 1.25;
    tower.add(towerBase);
    var towerRoof = new THREE.Mesh(
      new THREE.ConeGeometry(1.05, 0.9, 4),
      lambert(0xea580c)
    );
    towerRoof.position.y = 2.8;
    towerRoof.rotation.y = Math.PI / 4;
    tower.add(towerRoof);
    var pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 1.1, 6),
      lambert(0x1c1a17)
    );
    pole.position.y = 3.7;
    tower.add(pole);
    var flag = new THREE.Mesh(
      new THREE.PlaneGeometry(0.75, 0.45),
      new THREE.MeshLambertMaterial({ color: 0xea580c, side: THREE.DoubleSide })
    );
    flag.position.set(0.42, 3.85, 0);
    tower.add(flag);
    scene.add(tower);

    /* ---------- Labels (canvas sprites) ---------- */
    function makeLabel(text, sub) {
      var c = document.createElement("canvas");
      c.width = 512;
      c.height = sub ? 160 : 112;
      var ctx = c.getContext("2d");
      var r = 28;
      var w = c.width - 16;
      var h = c.height - 16;
      ctx.fillStyle = "rgba(28,26,23,0.92)";
      ctx.beginPath();
      ctx.moveTo(8 + r, 8);
      ctx.arcTo(8 + w, 8, 8 + w, 8 + h, r);
      ctx.arcTo(8 + w, 8 + h, 8, 8 + h, r);
      ctx.arcTo(8, 8 + h, 8, 8, r);
      ctx.arcTo(8, 8, 8 + w, 8, r);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 58px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, c.width / 2, sub ? 52 : c.height / 2);
      if (sub) {
        ctx.fillStyle = "#f5c9a8";
        ctx.font = "600 34px system-ui, sans-serif";
        ctx.fillText(sub, c.width / 2, 116);
      }
      var tex = new THREE.CanvasTexture(c);
      tex.anisotropy = 4;
      var sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: tex, transparent: true })
      );
      var scale = sub ? 1.05 : 0.85;
      sprite.scale.set(3.2 * scale, (3.2 * scale * c.height) / c.width, 1);
      return sprite;
    }

    /* ---------- Buildings ---------- */
    var clickables = [];
    var hoverMats = [];
    var R = 5.9;

    function fakeShadow(x, z, r) {
      var s = new THREE.Mesh(
        new THREE.CircleGeometry(r, 24),
        new THREE.MeshBasicMaterial({
          color: 0x1c1a17,
          transparent: true,
          opacity: 0.1
        })
      );
      s.rotation.x = -Math.PI / 2;
      s.position.set(x, 0.02, z);
      scene.add(s);
    }

    function buildPlace(place) {
      var a = place.angle;
      var x = Math.sin(a) * R;
      var z = Math.cos(a) * R;
      var g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = a + Math.PI; // front faces the plaza
      g.userData.place = place;

      fakeShadow(x, z, 2.1);

      var body = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 1.9, 2.3),
        lambert(place.color)
      );
      body.position.y = 1.0;
      body.userData.place = place;
      g.add(body);
      hoverMats.push({ mesh: body, mat: body.material });

      var roof = new THREE.Mesh(
        new THREE.ConeGeometry(1.95, 1.2, 4),
        lambert(place.roof)
      );
      roof.position.y = 2.55;
      roof.rotation.y = Math.PI / 4;
      roof.userData.place = place;
      g.add(roof);

      var door = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 1.0, 0.1),
        lambert(0x1c1a17)
      );
      door.position.set(0, 0.55, 1.18);
      door.userData.place = place;
      g.add(door);

      [-0.62, 0.62].forEach(function (wx) {
        var win = new THREE.Mesh(
          new THREE.PlaneGeometry(0.5, 0.5),
          new THREE.MeshLambertMaterial({ color: 0xfff7d6 })
        );
        win.position.set(wx, 1.35, 1.16);
        win.userData.place = place;
        g.add(win);
      });

      if (place.key === "madestore") {
        // shop awning: alternating stripes
        for (var i = 0; i < 4; i++) {
          var stripe = new THREE.Mesh(
            new THREE.BoxGeometry(0.58, 0.08, 0.7),
            lambert(i % 2 === 0 ? 0xffffff : 0xe11d48)
          );
          stripe.position.set(-0.87 + i * 0.58, 1.62, 1.35);
          stripe.rotation.x = 0.35;
          stripe.userData.place = place;
          g.add(stripe);
        }
      }

      var label = makeLabel(place.name, place.sub);
      label.position.y = 3.95;
      g.add(label);

      scene.add(g);
      clickables.push(g);
      return g;
    }

    PLACES.forEach(buildPlace);

    /* ---------- Paths from plaza to each building ---------- */
    PLACES.forEach(function (place) {
      var a = place.angle;
      var path = new THREE.Mesh(
        new THREE.BoxGeometry(1.25, 0.06, 2.9),
        lambert(0xf7efdd)
      );
      path.position.set(Math.sin(a) * 3.9, 0.05, Math.cos(a) * 3.9);
      path.rotation.y = a;
      scene.add(path);
    });

    /* ---------- Trees ---------- */
    function tree(x, z, s) {
      var t = new THREE.Group();
      var trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.13, 0.17, 0.8, 6),
        lambert(0x8a6b46)
      );
      trunk.position.y = 0.4;
      t.add(trunk);
      var c1 = new THREE.Mesh(
        new THREE.ConeGeometry(0.85, 1.5, 7),
        lambert(0x5b8c5a)
      );
      c1.position.y = 1.4;
      t.add(c1);
      var c2 = new THREE.Mesh(
        new THREE.ConeGeometry(0.6, 1.1, 7),
        lambert(0x6fa05e)
      );
      c2.position.y = 2.25;
      t.add(c2);
      t.position.set(x, 0, z);
      t.scale.setScalar(s);
      fakeShadow(x, z, 0.9 * s);
      scene.add(t);
    }
    var treeSpots = [
      [-0.94, 7.9, 1.1],
      [0.31, 8.1, 0.9],
      [1.57, 7.7, 1.2],
      [2.83, 8.0, 1.0],
      [4.08, 7.8, 1.15],
      [-2.2, 7.9, 0.85]
    ];
    treeSpots.forEach(function (s) {
      tree(Math.sin(s[0]) * s[1], Math.cos(s[0]) * s[1], s[2]);
    });

    /* ---------- Clouds ---------- */
    var clouds = [];
    function cloud(x, y, z, s) {
      var c = new THREE.Group();
      var m = lambert(0xffffff);
      [
        [0, 0, 0, 1.25],
        [1.25, -0.15, 0.2, 0.9],
        [-1.2, -0.1, -0.15, 0.85]
      ].forEach(function (p) {
        var b = new THREE.Mesh(new THREE.SphereGeometry(p[3], 12, 10), m);
        b.position.set(p[0], p[1], p[2]);
        c.add(b);
      });
      c.position.set(x, y, z);
      c.scale.setScalar(s);
      c.userData.speed = 0.12 + Math.random() * 0.12;
      scene.add(c);
      clouds.push(c);
    }
    cloud(-11, 7.2, -6, 1.1);
    cloud(9, 8.4, -9, 1.3);
    cloud(12, 6.8, 5, 0.9);
    cloud(-9, 8.8, 8, 1.0);

    /* ---------- Camera orbit state ---------- */
    var isSmall = window.innerWidth < 720;
    var view = {
      theta: 0.85,
      phi: 0.98,
      // Portrait band is narrow: pull back so the whole island fits
      radius: isSmall ? 34 : 21
    };
    var HOME = { theta: 0.85, phi: 0.98, radius: isSmall ? 34 : 21 };
    var MIN_R = 11;
    var MAX_R = 27;
    var MIN_PHI = 0.55;
    var MAX_PHI = 1.28;
    var TARGET = new THREE.Vector3(0, 1.1, 0);
    var HOME_TARGET = new THREE.Vector3(0, 1.1, 0);
    var clock = new THREE.Clock();

    function applyCamera() {
      var sp = Math.sin(view.phi);
      camera.position.set(
        TARGET.x + view.radius * sp * Math.sin(view.theta),
        TARGET.y + view.radius * Math.cos(view.phi),
        TARGET.z + view.radius * sp * Math.cos(view.theta)
      );
      camera.lookAt(TARGET);
    }

    function resize() {
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Shift the rendered image so the island sits clear of the text:
      // desktop — right of the left-hand copy column. Mobile uses a
      // stacked layout (copy above, island band below), so no shift.
      var small = w < 720;
      camera.setViewOffset(
        w,
        h,
        small ? 0 : -0.24 * w,
        small ? 0 : 0.05 * h,
        w,
        h
      );
      camera.updateProjectionMatrix();
    }
    resize();
    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(stage);
    } else {
      window.addEventListener("resize", resize);
    }

    /* ---------- Render loop (pauses off-screen) ---------- */
    var rafId = null;
    var inView = true;
    var lastInteract = 0;
    var flying = null;

    function render() {
      applyCamera();
      renderer.render(scene, camera);
    }

    function tick() {
      rafId = null;
      if (!inView || document.hidden) return;
      var dt = Math.min(clock.getDelta(), 0.05);
      var now = performance.now();

      if (flying) {
        var p = Math.min((now - flying.start) / flying.dur, 1);
        var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        view.theta = flying.from.theta + (flying.to.theta - flying.from.theta) * e;
        view.phi = flying.from.phi + (flying.to.phi - flying.from.phi) * e;
        view.radius = flying.from.radius + (flying.to.radius - flying.from.radius) * e;
        TARGET.lerpVectors(flying.fromTarget, flying.toTarget, e);
        if (p >= 1) {
          var done = flying.onDone;
          flying = null;
          if (done) done();
        }
      } else if (!reducedMotion && now - lastInteract > 4000) {
        view.theta += dt * 0.05; // slow idle drift
      }

      clouds.forEach(function (c) {
        c.position.x += c.userData.speed * dt;
        if (c.position.x > 20) c.position.x = -20;
      });

      render();
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (rafId === null && inView && !document.hidden) {
        clock.getDelta();
        rafId = window.requestAnimationFrame(tick);
      }
    }
    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) startLoop();
        else stopLoop();
      }).observe(stage);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    if (reducedMotion) {
      render(); // one static frame; interactions re-render on demand
    } else {
      startLoop();
    }

    function rerender() {
      if (reducedMotion) render();
    }

    function flyTo(target, onDone, lookAt) {
      // shortest angular path
      var dTheta = target.theta - view.theta;
      while (dTheta > Math.PI) dTheta -= Math.PI * 2;
      while (dTheta < -Math.PI) dTheta += Math.PI * 2;
      var toTarget = lookAt ? lookAt.clone() : HOME_TARGET.clone();
      flying = {
        start: performance.now(),
        dur: reducedMotion ? 0 : 800,
        from: { theta: view.theta, phi: view.phi, radius: view.radius },
        to: { theta: view.theta + dTheta, phi: target.phi, radius: target.radius },
        fromTarget: TARGET.clone(),
        toTarget: toTarget,
        onDone: onDone
      };
      lastInteract = performance.now();
      if (reducedMotion) {
        view.theta = flying.to.theta;
        view.phi = flying.to.phi;
        view.radius = flying.to.radius;
        TARGET.copy(toTarget);
        flying = null;
        rerender();
        if (onDone) onDone();
      } else {
        startLoop();
      }
    }

    /* ---------- Picking (tap / hover) ---------- */
    var raycaster = new THREE.Raycaster();
    var pointerNDC = new THREE.Vector2();

    function pickAt(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      pointerNDC.set(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointerNDC, camera);
      var hits = raycaster.intersectObjects(clickables, true);
      for (var i = 0; i < hits.length; i++) {
        var o = hits[i].object;
        while (o) {
          if (o.userData && o.userData.place) return o.userData.place;
          o = o.parent;
        }
      }
      return null;
    }

    function setHover(place) {
      hoverMats.forEach(function (h) {
        h.mat.emissive.setHex(
          place && h.mesh.userData.place === place ? 0x332211 : 0x000000
        );
      });
      canvas.style.cursor = place ? "pointer" : "grab";
      rerender();
    }

    /* ---------- Case-study modal (content cloned from the page) ---------- */
    var modal = document.getElementById("caseModal");
    var modalBody = document.getElementById("caseModalBody");
    var modalClose = document.getElementById("caseModalClose");
    var modalBackdrop = document.getElementById("caseModalBackdrop");
    var articles = Array.prototype.slice.call(
      document.querySelectorAll(".cases .case")
    );
    var lastOpener = null;

    function openCase(place, opener) {
      var article = articles[place.article];
      if (!article) return;
      lastOpener = opener || null;
      var clone = article.cloneNode(true);
      clone.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.remove("reveal");
        el.classList.add("in");
      });
      var h3 = clone.querySelector("h3");
      if (h3) h3.id = "caseModalTitle";
      modalBody.innerHTML = "";
      modalBody.appendChild(clone);
      var jump = document.createElement("button");
      jump.type = "button";
      jump.className = "btn btn-ghost btn-block modal-jump";
      jump.textContent = "See the full case study ↓";
      jump.addEventListener("click", function () {
        closeCase();
        article.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
        article.classList.add("case-flash");
        window.setTimeout(function () {
          article.classList.remove("case-flash");
        }, 2200);
      });
      modalBody.appendChild(jump);
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (modalClose) modalClose.focus();
    }

    function closeCase() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastOpener && lastOpener.focus) lastOpener.focus();
    }

    if (modalClose) modalClose.addEventListener("click", closeCase);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeCase);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("open")) closeCase();
    });

    /* ---------- Pointer controls ---------- */
    var pointers = new Map();
    var downInfo = null;
    var pinchStart = 0;

    canvas.style.touchAction = "none";

    canvas.addEventListener("pointerdown", function (e) {
      // Capture can throw for synthetic/expired pointers — never let it
      // kill the rest of the handler (downInfo must always be recorded).
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (err) {
        /* no capture; drag still works via window-level moves */
      }
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size === 1) {
        downInfo = { x: e.clientX, y: e.clientY, t: performance.now() };
      } else if (pointers.size === 2) {
        var pts = Array.from(pointers.values());
        pinchStart = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        downInfo = null;
      }
      flying = null;
      lastInteract = performance.now();
      canvas.style.cursor = "grabbing";
    });

    canvas.addEventListener("pointermove", function (e) {
      var prev = pointers.get(e.pointerId);
      if (!prev) {
        // hover (mouse only)
        if (e.pointerType === "mouse") setHover(pickAt(e.clientX, e.clientY));
        return;
      }
      var dx = e.clientX - prev.x;
      var dy = e.clientY - prev.y;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 2) {
        var pts = Array.from(pointers.values());
        var dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (pinchStart > 0 && dist > 0) {
          view.radius = Math.min(
            MAX_R,
            Math.max(MIN_R, view.radius * (pinchStart / dist))
          );
          pinchStart = dist;
          rerender();
        }
        return;
      }

      if (downInfo) {
        view.theta -= dx * 0.0055;
        view.phi = Math.min(
          MAX_PHI,
          Math.max(MIN_PHI, view.phi - dy * 0.004)
        );
        lastInteract = performance.now();
        rerender();
      }
    });

    function endPointer(e) {
      var wasDown = downInfo;
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinchStart = 0;
      canvas.style.cursor = "grab";
      if (wasDown && pointers.size === 0) {
        var moved = Math.hypot(e.clientX - wasDown.x, e.clientY - wasDown.y);
        var dt = performance.now() - wasDown.t;
        if (moved < 8 && dt < 450) {
          var place = pickAt(e.clientX, e.clientY);
          if (place) {
            lastInteract = performance.now();
            openCase(place, canvas);
          }
        }
      }
      downInfo = null;
    }
    canvas.addEventListener("pointerup", endPointer);
    canvas.addEventListener("pointercancel", endPointer);

    canvas.addEventListener(
      "wheel",
      function (e) {
        e.preventDefault();
        flying = null;
        view.radius = Math.min(
          MAX_R,
          Math.max(MIN_R, view.radius * Math.exp(e.deltaY * 0.0011))
        );
        lastInteract = performance.now();
        rerender();
      },
      { passive: false }
    );

    /* ---------- Chips: fly to a building, then open it ---------- */
    var chips = document.querySelectorAll(".world-chips [data-place]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var key = chip.getAttribute("data-place");
        if (key === "reset") {
          closeCase();
          flyTo(HOME, null);
          return;
        }
        var place = null;
        PLACES.forEach(function (p) {
          if (p.key === key) place = p;
        });
        if (!place) return;
        // Aim the camera AT the building so it ends up centered in frame
        var bx = Math.sin(place.angle) * R;
        var bz = Math.cos(place.angle) * R;
        flyTo(
          { theta: place.angle + 0.35, phi: 1.12, radius: 15 },
          function () {
            openCase(place, chip);
          },
          new THREE.Vector3(bx, 1.6, bz)
        );
      });
    });

    applyCamera();
    render();

    // Debug handle (read-only): lets diagnostics inspect the camera,
    // project a place to screen coords, and test picking.
    window.__world = {
      THREE: THREE,
      camera: camera,
      view: view,
      target: TARGET,
      places: PLACES,
      pickAt: pickAt,
      project: function (key) {
        var place = null;
        PLACES.forEach(function (p) {
          if (p.key === key) place = p;
        });
        if (!place) return null;
        var v = new THREE.Vector3(
          Math.sin(place.angle) * R,
          1.6,
          Math.cos(place.angle) * R
        );
        v.project(camera);
        var rect = canvas.getBoundingClientRect();
        return {
          x: (v.x * 0.5 + 0.5) * rect.width + rect.left,
          y: (-v.y * 0.5 + 0.5) * rect.height + rect.top,
          behind: v.z > 1
        };
      }
    };
  }
})();
