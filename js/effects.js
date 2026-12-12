(function () {
  "use strict";

  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ========================================================================
     1. Scroll Reveal & Active Nav Scroll-Spy
     ======================================================================== */
  function initScrollReveal() {
    var revealEls = document.querySelectorAll("[data-reveal]");
    if (!revealEls.length) return;

    if (reducedMotionQuery.matches || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    document.documentElement.classList.add("has-reveal");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  function initScrollSpy() {
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll('.site-nav a[href^="#"]')
    );
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    var sections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href"));
      })
      .filter(Boolean);

    var activeId = "";
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            activeId = entry.target.id;
            navLinks.forEach(function (link) {
              var matches = link.getAttribute("href") === "#" + activeId;
              link.classList.toggle("is-active", matches);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach(function (sec) {
      spy.observe(sec);
    });
  }

  /* ========================================================================
     2. Smooth Cursor-Following Ambient Light (Desktop fine pointer only)
     ======================================================================== */
  function initCursorSpotlight() {
    var spotlight = document.getElementById("cursor-spotlight");
    if (!spotlight) return;
    if (!finePointerQuery.matches || reducedMotionQuery.matches) return;

    var targetX = window.innerWidth * 0.5;
    var targetY = window.innerHeight * 0.35;
    var currentX = targetX;
    var currentY = targetY;
    var rafId = null;

    function tick() {
      var dx = targetX - currentX;
      var dy = targetY - currentY;
      currentX += dx * 0.14;
      currentY += dy * 0.14;

      spotlight.style.setProperty("--cursor-x", currentX.toFixed(1) + "px");
      spotlight.style.setProperty("--cursor-y", currentY.toFixed(1) + "px");

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function schedule() {
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    }

    window.addEventListener(
      "pointermove",
      function (event) {
        if (event.pointerType && event.pointerType !== "mouse") return;
        targetX = event.clientX;
        targetY = event.clientY;
        spotlight.classList.add("is-active");
        schedule();
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", function () {
      spotlight.classList.remove("is-active");
    });
  }

  /* ========================================================================
     3. Subtle Orthogonal PCB Trace Background
     ======================================================================== */
  function initCircuitBackground() {
    var canvas = document.getElementById("bg-circuit-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var traces = [];
    var pulses = [];
    var rafId = null;
    var lastTime = 0;

    function buildTraces() {
      traces = [];
      pulses = [];
      var count = width < 768 ? 7 : 12;
      for (var i = 0; i < count; i++) {
        var yBase = ((i + 0.5) / count) * height;
        var startLeft = i % 2 === 0;
        var x0 = startLeft ? 0 : width;
        var x1 = startLeft ? width * (0.28 + ((i * 19) % 35) / 100) : width * (0.72 - ((i * 17) % 35) / 100);
        var jog = (i % 3 === 0 ? 1 : -1) * (24 + ((i * 13) % 32));
        var x2 = startLeft ? x1 + Math.abs(jog) : x1 - Math.abs(jog);
        var x3 = startLeft ? width * (0.68 + ((i * 11) % 25) / 100) : width * (0.32 - ((i * 11) % 25) / 100);

        var pts = [
          { x: x0, y: yBase },
          { x: x1, y: yBase },
          { x: x2, y: yBase + jog },
          { x: x3, y: yBase + jog }
        ];
        traces.push(pts);

        if (i % 2 === 0) {
          pulses.push({
            traceIndex: i,
            progress: (i * 0.23) % 1,
            speed: 0.032 + (i % 3) * 0.01
          });
        }
      }
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildTraces();
      draw(0);
    }

    function pointOnPolyline(pts, t) {
      var segLengths = [];
      var total = 0;
      for (var i = 0; i < pts.length - 1; i++) {
        var dx = pts[i + 1].x - pts[i].x;
        var dy = pts[i + 1].y - pts[i].y;
        var len = Math.hypot(dx, dy);
        segLengths.push(len);
        total += len;
      }
      var dist = t * total;
      for (var j = 0; j < segLengths.length; j++) {
        if (dist <= segLengths[j] || j === segLengths.length - 1) {
          var localT = segLengths[j] > 0 ? dist / segLengths[j] : 0;
          return {
            x: pts[j].x + (pts[j + 1].x - pts[j].x) * localT,
            y: pts[j].y + (pts[j + 1].y - pts[j].y) * localT
          };
        }
        dist -= segLengths[j];
      }
      return pts[0];
    }

    function draw(dt) {
      ctx.clearRect(0, 0, width, height);

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(152, 164, 179, 0.075)";
      traces.forEach(function (pts) {
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (var i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();

        var end = pts[pts.length - 1];
        ctx.beginPath();
        ctx.arc(end.x, end.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(152, 164, 179, 0.1)";
        ctx.fill();
      });

      if (!reducedMotionQuery.matches) {
        pulses.forEach(function (pulse) {
          pulse.progress = (pulse.progress + pulse.speed * dt) % 1;
          var pos = pointOnPolyline(traces[pulse.traceIndex], pulse.progress);
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(78, 196, 162, 0.34)";
          ctx.fill();
        });
      }
    }

    function loop(now) {
      if (document.hidden || reducedMotionQuery.matches) {
        rafId = null;
        return;
      }
      var dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;
      draw(dt);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (!rafId && !reducedMotionQuery.matches && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(loop);
      }
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else {
        start();
      }
    });

    start();
  }

  /* ========================================================================
     4. Lightweight 3D QFP Microcontroller / PCB Package (Hero Canvas)
     ======================================================================== */
  function initHeroChip3D() {
    var canvas = document.getElementById("hero-chip-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var size = 320;
    var dpr = 1;
    var inView = true;
    var rafId = null;

    var baseRx = 0.62;
    var baseRy = -0.58;
    var targetOffsetX = 0;
    var targetOffsetY = 0;
    var currentOffsetX = 0;
    var currentOffsetY = 0;

    function resize() {
      var rect = canvas.getBoundingClientRect();
      size = Math.max(220, Math.min(rect.width || 320, 360));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(performance.now());
    }

    function project(x, y, z, rx, ry) {
      var cosY = Math.cos(ry);
      var sinY = Math.sin(ry);
      var x1 = x * cosY - z * sinY;
      var z1 = x * sinY + z * cosY;

      var cosX = Math.cos(rx);
      var sinX = Math.sin(rx);
      var y2 = y * cosX - z1 * sinX;
      var z2 = y * sinX + z1 * cosX;

      var fov = 440;
      var scale = fov / (fov + z2 + 120);
      return {
        x: size * 0.5 + x1 * scale,
        y: size * 0.5 + y2 * scale,
        z: z2
      };
    }

    function drawPoly(pts, strokeStyle, fillStyle, lineWidth) {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (var i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.closePath();
      if (fillStyle) {
        ctx.fillStyle = fillStyle;
        ctx.fill();
      }
      if (strokeStyle) {
        ctx.lineWidth = lineWidth || 1;
        ctx.strokeStyle = strokeStyle;
        ctx.stroke();
      }
    }

    function render(now) {
      ctx.clearRect(0, 0, size, size);

      var t = reducedMotionQuery.matches ? 0 : now * 0.00055;
      currentOffsetX += (targetOffsetX - currentOffsetX) * 0.08;
      currentOffsetY += (targetOffsetY - currentOffsetY) * 0.08;

      var rx = baseRx + currentOffsetY * 0.22 + Math.sin(t) * 0.03;
      var ry = baseRy + currentOffsetX * 0.28 + Math.cos(t * 0.8) * 0.05;
      var unit = size / 320;

      function p(x, y, z) {
        return project(x * unit, y * unit, z * unit, rx, ry);
      }

      // 1. Carrier PCB substrate plane (y = 14)
      var pcb = [p(-104, 14, -104), p(104, 14, -104), p(104, 14, 104), p(-104, 14, 104)];
      drawPoly(pcb, "rgba(52, 63, 77, 0.7)", "rgba(20, 25, 32, 0.88)", 1);

      // Subtle copper/teal traces on PCB plane
      var traceSpecs = [
        [[-52, 14, -68], [-52, 14, -92], [-78, 14, -92]],
        [[-22, 14, -68], [-22, 14, -95]],
        [[22, 14, -68], [22, 14, -90], [56, 14, -90]],
        [[68, 14, -36], [92, 14, -36], [92, 14, -68]],
        [[68, 14, 24], [94, 14, 24], [94, 14, 58]],
        [[36, 14, 68], [36, 14, 92], [68, 14, 92]],
        [[-28, 14, 68], [-28, 14, 94]],
        [[-68, 14, 30], [-92, 14, 30], [-92, 14, 66]],
        [[-68, 14, -24], [-94, 14, -24]]
      ];

      ctx.lineWidth = 1;
      traceSpecs.forEach(function (pts, idx) {
        ctx.beginPath();
        var s = p(pts[0][0], pts[0][1], pts[0][2]);
        ctx.moveTo(s.x, s.y);
        for (var i = 1; i < pts.length; i++) {
          var pt = p(pts[i][0], pts[i][1], pts[i][2]);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = idx % 3 === 0 ? "rgba(78, 196, 162, 0.3)" : "rgba(139, 150, 165, 0.22)";
        ctx.stroke();

        var last = pts[pts.length - 1];
        var pad = p(last[0], last[1], last[2]);
        ctx.beginPath();
        ctx.arc(pad.x, pad.y, 2.2 * unit, 0, Math.PI * 2);
        ctx.fillStyle = idx % 3 === 0 ? "rgba(78, 196, 162, 0.55)" : "rgba(139, 150, 165, 0.35)";
        ctx.fill();
      });

      // 2. QFP Perimeter Gull-Wing Pins (8 per side = 32 pins)
      var pinCount = 8;
      var span = 44;
      for (var k = 0; k < pinCount; k++) {
        var pos = -span + (k / (pinCount - 1)) * (span * 2);
        var pinPairs = [
          [p(pos, 5, -54), p(pos, 13, -68)],
          [p(pos, 5, 54), p(pos, 13, 68)],
          [p(-54, 5, pos), p(-68, 13, pos)],
          [p(54, 5, pos), p(68, 13, pos)]
        ];
        pinPairs.forEach(function (pair) {
          ctx.beginPath();
          ctx.moveTo(pair[0].x, pair[0].y);
          ctx.lineTo(pair[1].x, pair[1].y);
          ctx.lineWidth = 1.6 * unit;
          ctx.strokeStyle = "rgba(182, 192, 204, 0.52)";
          ctx.stroke();
        });
      }

      // 3. IC Package Body (extruded 3D box)
      var top = [p(-54, -9, -54), p(54, -9, -54), p(54, -9, 54), p(-54, -9, 54)];
      var bot = [p(-54, 9, -54), p(54, 9, -54), p(54, 9, 54), p(-54, 9, 54)];

      var sideFaces = [
        [top[0], top[1], bot[1], bot[0]],
        [top[1], top[2], bot[2], bot[1]],
        [top[2], top[3], bot[3], bot[2]],
        [top[3], top[0], bot[0], bot[3]]
      ];

      sideFaces.forEach(function (face) {
        var avgZ = (face[0].z + face[1].z + face[2].z + face[3].z) * 0.25;
        if (avgZ > -20) {
          drawPoly(face, "rgba(78, 196, 162, 0.32)", "rgba(18, 23, 30, 0.96)", 1);
        }
      });

      // Top IC face
      drawPoly(top, "rgba(78, 196, 162, 0.55)", "rgba(25, 32, 41, 0.96)", 1.2);

      // Inner silicon die outline
      var die = [p(-30, -9, -30), p(30, -9, -30), p(30, -9, 30), p(-30, -9, 30)];
      drawPoly(die, "rgba(78, 196, 162, 0.26)", "rgba(46, 168, 133, 0.05)", 1);

      // Pin-1 orientation marker
      var pin1 = p(-42, -9, -42);
      ctx.beginPath();
      ctx.arc(pin1.x, pin1.y, 2.8 * unit, 0, Math.PI * 2);
      ctx.fillStyle = "#4ec4a2";
      ctx.fill();
    }

    function loop(now) {
      if (!inView || document.hidden || reducedMotionQuery.matches) {
        rafId = null;
        return;
      }
      render(now);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (!rafId && inView && !document.hidden && !reducedMotionQuery.matches) {
        rafId = requestAnimationFrame(loop);
      }
    }

    if (finePointerQuery.matches) {
      window.addEventListener(
        "pointermove",
        function (event) {
          if (event.pointerType && event.pointerType !== "mouse") return;
          targetOffsetX = (event.clientX / window.innerWidth - 0.5) * 2;
          targetOffsetY = (event.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );
    }

    if ("IntersectionObserver" in window) {
      var visObserver = new IntersectionObserver(
        function (entries) {
          inView = entries[0].isIntersecting;
          if (inView) {
            start();
          } else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        },
        { threshold: 0.05 }
      );
      visObserver.observe(canvas);
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else {
        start();
      }
    });

    window.addEventListener("resize", resize, { passive: true });
    resize();
    start();
  }

  initScrollReveal();
  initScrollSpy();
  initCursorSpotlight();
  initCircuitBackground();
  initHeroChip3D();
})();
