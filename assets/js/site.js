/* ==========================================================================
   Unravelling the Self — site behaviour
   Eastern Visayas State University · BSIT-1C Final Collaborative Output
   --------------------------------------------------------------------------
   01. Boot: GSAP + ScrollTrigger + Lenis
   02. Header, mobile menu, dropdown, progress
   03. Entrance + reveal motion
   04. Budget / screen-time bars
   05. Chapter widgets
   06. Small utilities
   ========================================================================== */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 01. Boot -------------------------------------------------------------- */

  var lenis = null;

  if (window.Lenis) {
    lenis = new window.Lenis({
      autoRaf: false,
      lerp: 0.09,
      wheelMultiplier: 1,
      touchMultiplier: 1.4
    });
  }

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    if (lenis) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    }
  }

  /* 02. Header, mobile menu, dropdown, progress --------------------------- */

  var header = document.querySelector(".site-head");
  var progress = document.querySelector(".progress i");
  var doc = document.documentElement;

  function onScrollFrame() {
    var y = window.scrollY || doc.scrollTop || 0;
    if (header) header.classList.toggle("is-scrolled", y > 24);

    if (progress) {
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(y / max, 1) : 0;
      progress.style.transform = "scaleX(" + ratio + ")";
    }
  }

  onScrollFrame();
  window.addEventListener("scroll", onScrollFrame, { passive: true });
  window.addEventListener("resize", onScrollFrame);

  var burger = document.querySelector("[data-menu-btn]");
  var menu = document.querySelector("[data-menu]");

  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    menu.hidden = !open;
    doc.classList.toggle("is-locked", open);
    if (lenis) {
      if (open) lenis.stop();
      else lenis.start();
    }
    if (open) {
      var first = menu.querySelector("a");
      if (first) first.focus();
    }
  }

  if (burger && menu) {
    burger.addEventListener("click", function () {
      setMenu(burger.getAttribute("aria-expanded") !== "true");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        burger.focus();
      }
    });
  }

  var drop = document.querySelector("[data-drop]");
  if (drop) {
    var dropBtn = drop.querySelector("[data-drop-btn]");
    var dropMenu = drop.querySelector("[data-drop-menu]");

    function setDrop(open) {
      if (!dropBtn || !dropMenu) return;
      dropBtn.setAttribute("aria-expanded", open ? "true" : "false");
      drop.classList.toggle("is-open", open);
      dropMenu.hidden = !open;
    }

    if (dropBtn && dropMenu) {
      dropBtn.addEventListener("click", function () {
        setDrop(dropBtn.getAttribute("aria-expanded") !== "true");
      });

      document.addEventListener("click", function (event) {
        if (!drop.contains(event.target)) setDrop(false);
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setDrop(false);
      });
    }
  }

  /* In-page anchors, Lenis aware ----- */
  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    var id = link.getAttribute("href");
    if (!id || id === "#") return;
    var target = document.querySelector(id);
    if (!target) return;
    event.preventDefault();
    var offset = header ? -(header.offsetHeight - 6) : 0;
    if (lenis) lenis.scrollTo(target, { offset: offset });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", id);
  });

  /* 03. Entrance + reveal motion ----------------------------------------- */

  var gsap = window.gsap;
  var motionOn = gsap && !reducedMotion;

  if (motionOn) {
    var heroLines = document.querySelectorAll("[data-enter] .line > span");
    var heroFade = document.querySelectorAll("[data-enter] [data-enter-fade]");
    var heroSeal = document.querySelector("[data-enter] .seal");

    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (heroLines.length) {
      gsap.set(heroLines, { yPercent: 108 });
      tl.to(heroLines, {
        yPercent: 0,
        duration: 1.05,
        stagger: 0.08
      }, 0.1);
    }

    if (heroFade.length) {
      gsap.set(heroFade, { autoAlpha: 0, y: 22 });
      tl.to(heroFade, {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        stagger: 0.07
      }, 0.35);
    }

    if (heroSeal) {
      gsap.set(heroSeal, { autoAlpha: 0, scale: 0.92 });
      tl.to(heroSeal, {
        autoAlpha: 1,
        scale: 1,
        duration: 1.4,
        ease: "power2.out"
      }, 0.3);
    }
  }

  var revealEls = document.querySelectorAll("[data-reveal]");
  if (motionOn && revealEls.length && window.ScrollTrigger) {
    revealEls.forEach(function (el) {
      gsap.set(el, { autoAlpha: 0, y: 26 });
      window.ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: function () {
          gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" });
        }
      });
    });
  }

  /* 04. Budget / screen-time bars ---------------------------------------- */

  document.querySelectorAll(".budget__fill[data-w]").forEach(function (fill) {
    fill.style.setProperty("--w", fill.getAttribute("data-w") + "%");
  });

  var budgetBlocks = document.querySelectorAll(".budget");
  if (budgetBlocks.length) {
    if (motionOn && window.ScrollTrigger) {
      budgetBlocks.forEach(function (block) {
        window.ScrollTrigger.create({
          trigger: block,
          start: "top 86%",
          once: true,
          onEnter: function () {
            block.classList.add("is-in");
          }
        });
      });
    } else {
      budgetBlocks.forEach(function (block) {
        block.classList.add("is-in");
      });
    }
  }

  /* 05. Chapter widgets --------------------------------------------------- */

  /* Toggle / segmented panels */
  document.querySelectorAll("[data-toggle]").forEach(function (root) {
    var states = root.querySelectorAll("[data-state]");
    var panels = root.querySelectorAll("[data-panel]");

    states.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-state");
        states.forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        panels.forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-panel") !== key;
        });
      });
    });
  });

  /* Flip cards */
  document.querySelectorAll("[data-flip]").forEach(function (card) {
    card.addEventListener("click", function () {
      var flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", flipped ? "true" : "false");
    });
  });

  /* Generic sorter: works for any pair of data-pick values */
  document.querySelectorAll("[data-sorter]").forEach(function (root) {
    var items = root.querySelectorAll("[data-item]");
    var summary = root.querySelector("[data-sorter-summary]");

    function refresh() {
      var counts = {};
      var answered = 0;

      items.forEach(function (item) {
        var picked = item.querySelector('[data-pick][aria-pressed="true"]');
        if (picked) {
          var kind = picked.getAttribute("data-pick");
          counts[kind] = (counts[kind] || 0) + 1;
          answered += 1;
          item.classList.add("is-answered");
        } else {
          item.classList.remove("is-answered");
        }
      });

      root.querySelectorAll("[data-count]").forEach(function (el) {
        var key = el.getAttribute("data-count");
        if (key === "left") el.textContent = items.length - answered;
        else el.textContent = counts[key] || 0;
      });

      if (summary && answered === items.length) {
        summary.hidden = false;
      }
    }

    items.forEach(function (item) {
      item.querySelectorAll("[data-pick]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var already = btn.getAttribute("aria-pressed") === "true";
          item.querySelectorAll("[data-pick]").forEach(function (b) {
            b.setAttribute("aria-pressed", "false");
          });
          btn.setAttribute("aria-pressed", already ? "false" : "true");
          refresh();
        });
      });
    });

    refresh();
  });

  /* Values wall */
  document.querySelectorAll("[data-values]").forEach(function (root) {
    var chips = root.querySelectorAll("[data-value]");
    var wall = root.querySelector("[data-wall]");
    var note = root.querySelector("[data-values-note]");
    var max = parseInt(root.getAttribute("data-max"), 10) || 5;

    function render() {
      if (!wall) return;
      var chosen = [];
      chips.forEach(function (chip) {
        if (chip.getAttribute("aria-pressed") === "true") {
          chosen.push(chip.getAttribute("data-value"));
        }
      });

      wall.innerHTML = "";
      if (!chosen.length) {
        var empty = document.createElement("p");
        empty.className = "wall__empty";
        empty.textContent = "Pick up to " + max + " values. They appear here, in the order you choose.";
        wall.appendChild(empty);
      } else {
        chosen.forEach(function (word) {
          var el = document.createElement("span");
          el.className = "wall__word";
          el.textContent = word;
          wall.appendChild(el);
        });
      }

      if (note) {
        note.textContent = chosen.length + " of " + max + " chosen";
      }
    }

    chips.forEach(function (chip) {
      chip.setAttribute("aria-pressed", "false");
      chip.addEventListener("click", function () {
        var on = chip.getAttribute("aria-pressed") === "true";
        var count = root.querySelectorAll('[data-value][aria-pressed="true"]').length;

        if (!on && count >= max) {
          if (note) {
            note.textContent = "That is " + max + " already. Unpick one to swap it.";
          }
          return;
        }

        chip.setAttribute("aria-pressed", on ? "false" : "true");
        render();
      });
    });

    render();
  });

  /* Non-partisan sample poll */
  document.querySelectorAll("[data-poll]").forEach(function (root) {
    var options = root.querySelectorAll("[data-vote]");
    var results = root.querySelector("[data-results]");
    var reset = root.querySelector("[data-reset]");
    var counts = {};

    options.forEach(function (btn) {
      counts[btn.getAttribute("data-vote")] = parseInt(btn.getAttribute("data-base"), 10) || 0;
    });

    function showResults(votedKey) {
      var total = 0;
      Object.keys(counts).forEach(function (key) {
        total += counts[key];
      });
      if (votedKey) counts[votedKey] += 1;
      total = 0;
      Object.keys(counts).forEach(function (key) {
        total += counts[key];
      });

      root.querySelectorAll("[data-row]").forEach(function (row) {
        var key = row.getAttribute("data-row");
        var value = counts[key] || 0;
        var pct = total ? Math.round((value / total) * 100) : 0;
        var bar = row.querySelector("[data-bar]");
        var label = row.querySelector("[data-pct]");
        if (bar) bar.style.width = pct + "%";
        if (label) label.textContent = pct + "%";
      });

      options.forEach(function (btn) {
        btn.hidden = true;
      });
      if (results) results.hidden = false;
      var totalEl = root.querySelector("[data-total]");
      if (totalEl) totalEl.textContent = String(total);
    }

    options.forEach(function (btn) {
      btn.addEventListener("click", function () {
        showResults(btn.getAttribute("data-vote"));
      });
    });

    if (reset) {
      reset.addEventListener("click", function () {
        var fresh = {};
        options.forEach(function (btn) {
          var key = btn.getAttribute("data-vote");
          fresh[key] = parseInt(btn.getAttribute("data-base"), 10) || 0;
        });
        counts = fresh;
        options.forEach(function (btn) {
          btn.hidden = false;
        });
        if (results) results.hidden = true;
        root.querySelectorAll("[data-bar]").forEach(function (bar) {
          bar.style.width = "0%";
        });
      });
    }
  });

  /* General Adaptation Syndrome tabs */
  document.querySelectorAll("[data-gas]").forEach(function (root) {
    var tabs = root.querySelectorAll("[data-stage]");
    var panels = root.querySelectorAll("[data-panel]");
    var dots = root.querySelectorAll("[data-dot]");

    function select(key) {
      tabs.forEach(function (tab) {
        tab.setAttribute("aria-selected", tab.getAttribute("data-stage") === key ? "true" : "false");
      });
      panels.forEach(function (panel) {
        panel.hidden = panel.getAttribute("data-panel") !== key;
      });
      dots.forEach(function (dot) {
        dot.classList.toggle("is-active", dot.getAttribute("data-dot") === key);
      });
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        select(tab.getAttribute("data-stage"));
      });
    });

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        select(dot.getAttribute("data-dot"));
      });
    });
  });

  /* Self-care checklist */
  document.querySelectorAll("[data-checklist]").forEach(function (root) {
    var boxes = root.querySelectorAll("[data-check]");
    var bar = root.querySelector("[data-check-bar]");
    var text = root.querySelector("[data-check-text]");
    var key = "uts-selfcare-" + (root.getAttribute("data-key") || "default");
    var saved = [];

    try {
      saved = JSON.parse(window.localStorage.getItem(key) || "[]");
    } catch (err) {
      saved = [];
    }

    function render() {
      var done = 0;
      boxes.forEach(function (box) {
        if (box.checked) done += 1;
      });
      if (bar) bar.style.transform = "scaleX(" + (boxes.length ? done / boxes.length : 0) + ")";
      if (text) text.textContent = done + " of " + boxes.length + " done";
    }

    boxes.forEach(function (box, index) {
      box.checked = saved.indexOf(index) !== -1 || saved.indexOf(box.getAttribute("data-check")) !== -1;
      box.addEventListener("change", function () {
        var ids = [];
        boxes.forEach(function (b, i) {
          if (b.checked) ids.push(i);
        });
        try {
          window.localStorage.setItem(key, JSON.stringify(ids));
        } catch (err) {
          /* private mode: checklist still works for the session */
        }
        render();
      });
    });

    render();
  });

  /* 06. Small utilities --------------------------------------------------- */

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
