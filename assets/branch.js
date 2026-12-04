/* Science Society Commons branching graphic animation & board loader
 * Progressive enhancement only: every page works without JavaScript.
 */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced) {
    var paths = document.querySelectorAll(".branch-path");
    paths.forEach(function (path) {
      if (typeof path.getTotalLength !== "function") return;
      var len = path.getTotalLength();
      path.style.strokeDasharray = len + " " + len;
      path.style.strokeDashoffset = String(len);
      path.getBoundingClientRect();
      path.classList.add("is-animated");
      path.style.strokeDashoffset = "0";
    });
  }

  var groups = document.querySelectorAll(".branch-group");
  groups.forEach(function (group) {
    var link = group.querySelector("a");
    var activate = function () { group.classList.add("is-hovered"); };
    var deactivate = function () { group.classList.remove("is-hovered"); };
    group.addEventListener("mouseenter", activate);
    group.addEventListener("mouseleave", deactivate);
    if (link) {
      link.addEventListener("focus", activate);
      link.addEventListener("blur", deactivate);
    }
  });

  var menu = document.querySelector(".projects-menu");
  if (menu) {
    document.addEventListener("click", function (e) {
      if (menu.open && !menu.contains(e.target)) {
        menu.open = false;
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        var summary = menu.querySelector("summary");
        if (summary) summary.focus();
      }
    });
  }

  var boardSection = document.getElementById("board-section");
  var boardGrid = document.getElementById("board-grid");
  if (boardSection && boardGrid && typeof window.fetch === "function") {
    fetch("/data/board.json")
      .then(function (res) { return res.ok ? res.json() : []; })
      .then(function (data) {
        var directors = Array.isArray(data) ? data : (Array.isArray(data.directors) ? data.directors : []);
        var advisors = (!Array.isArray(data) && Array.isArray(data.advisors)) ? data.advisors : [];
        if (directors.length === 0 && advisors.length === 0) return;

        function initials(name) {
          return (name || "")
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(function (w) { return w.charAt(0).toUpperCase(); })
            .join("");
        }

        function buildCard(member) {
          var card = document.createElement("article");
          card.className = "card board-card";

          var header = document.createElement("div");
          header.className = "board-card-header";

          if (member.photo) {
            var img = document.createElement("img");
            img.className = "board-photo";
            img.src = member.photo;
            img.alt = member.name || "Board member";
            header.appendChild(img);
          } else {
            var mark = document.createElement("div");
            mark.className = "board-initials";
            mark.setAttribute("aria-hidden", "true");
            mark.textContent = initials(member.name);
            header.appendChild(mark);
          }

          var meta = document.createElement("div");
          var h3 = document.createElement("h3");
          h3.textContent = member.name || "";
          meta.appendChild(h3);

          if (member.office) {
            var office = document.createElement("p");
            office.className = "board-office";
            office.textContent = member.office;
            meta.appendChild(office);
          }
          if (member.affiliation) {
            var aff = document.createElement("p");
            aff.className = "board-affiliation";
            aff.textContent = member.affiliation + (member.termStart ? " (since " + member.termStart + ")" : "");
            meta.appendChild(aff);
          }
          header.appendChild(meta);
          card.appendChild(header);

          if (member.bio) {
            var bio = document.createElement("p");
            bio.className = "board-bio";
            bio.textContent = member.bio;
            card.appendChild(bio);
          }
          return card;
        }

        directors.forEach(function (d) { boardGrid.appendChild(buildCard(d)); });
        if (advisors.length > 0) {
          var advSection = document.getElementById("advisory-section");
          var advGrid = document.getElementById("advisory-grid");
          if (advSection && advGrid) {
            advisors.forEach(function (a) { advGrid.appendChild(buildCard(a)); });
            advSection.hidden = false;
          }
        }
        boardSection.hidden = false;
      })
      .catch(function () {});
  }

  // 5. Cross-highlight Home cladogram branches and matching project cards
  document.querySelectorAll("[data-branch-card]").forEach(function (card) {
    var slug = card.getAttribute("data-branch-card");
    var branch = document.querySelector('.branch-group[data-branch="' + slug + '"]');
    if (!branch) return;
    card.addEventListener("mouseenter", function () { branch.classList.add("is-hovered"); });
    card.addEventListener("mouseleave", function () { branch.classList.remove("is-hovered"); });
    branch.addEventListener("mouseenter", function () { card.classList.add("is-highlighted"); });
    branch.addEventListener("mouseleave", function () { card.classList.remove("is-highlighted"); });
  });

  // 6. Copy JSON schema button (progressive enhancement)
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".btn-copy");
    if (!btn) return;
    var targetId = btn.getAttribute("data-copy-target");
    var codeEl = targetId ? document.getElementById(targetId) : null;
    if (!codeEl || !navigator.clipboard) return;
    navigator.clipboard.writeText(codeEl.textContent).then(function () {
      var orig = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = orig; }, 1600);
    });
  });

  // 7. Interactive 3D-perspective concept visual stage (progressive enhancement)
  document.querySelectorAll("[data-stage-3d]").forEach(function (shell) {
    var tabs = shell.querySelectorAll("[data-stage-slide]");
    var panels = shell.querySelectorAll("[data-stage-panel]");
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-stage-slide");
        tabs.forEach(function (t) {
          var active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach(function (panel) {
          var match = panel.getAttribute("data-stage-panel") === target;
          panel.hidden = !match;
          panel.classList.toggle("is-active", match);
        });
      });
    });

    if (!prefersReduced) {
      var viewport = shell.querySelector(".stage-3d-viewport");
      if (viewport) {
        viewport.addEventListener("mousemove", function (e) {
          var active = viewport.querySelector(".stage-3d-card.is-active");
          if (!active) return;
          var rect = viewport.getBoundingClientRect();
          var x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
          var y = ((e.clientY - rect.top) / rect.height - 0.5) * -4;
          active.style.transform = "rotateX(" + y.toFixed(2) + "deg) rotateY(" + x.toFixed(2) + "deg)";
        });
        viewport.addEventListener("mouseleave", function () {
          var active = viewport.querySelector(".stage-3d-card.is-active");
          if (active) active.style.transform = "";
        });
      }
    }
  });

  // 8. Interactive Animated Story Deck (Home)
  document.querySelectorAll("[data-story-deck]").forEach(function (deck) {
    var tabs = deck.querySelectorAll("[data-deck-index]");
    var panels = deck.querySelectorAll("[data-deck-panel]");
    var prevBtn = deck.querySelector("[data-deck-prev]");
    var nextBtn = deck.querySelector("[data-deck-next]");
    var toggleBtn = deck.querySelector("[data-deck-toggle]");
    var counter = deck.querySelector("[data-deck-counter]");
    var bar = deck.querySelector("[data-deck-bar]");
    var current = 0;
    var total = panels.length;
    var playing = !prefersReduced;
    var timer = null;

    function showSlide(idx) {
      current = (idx + total) % total;
      tabs.forEach(function (t, i) {
        var active = i === current;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      panels.forEach(function (p, i) {
        var active = i === current;
        p.hidden = !active;
        p.classList.toggle("is-active", active);
      });
      if (counter) counter.textContent = "Slide " + (current + 1) + " of " + total + " (hover or focus any slide for details)";
      if (bar) bar.style.width = (((current + 1) / total) * 100).toFixed(2) + "%";
    }

    function startTimer() {
      if (timer) clearInterval(timer);
      if (!playing) return;
      timer = setInterval(function () { showSlide(current + 1); }, 5500);
    }

    tabs.forEach(function (t) {
      t.addEventListener("click", function () {
        showSlide(Number(t.getAttribute("data-deck-index")));
        startTimer();
      });
    });
    if (prevBtn) prevBtn.addEventListener("click", function () { showSlide(current - 1); startTimer(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { showSlide(current + 1); startTimer(); });
    if (toggleBtn) {
      toggleBtn.textContent = playing ? "Pause slides" : "Play slides";
      toggleBtn.setAttribute("aria-pressed", playing ? "true" : "false");
      toggleBtn.addEventListener("click", function () {
        playing = !playing;
        toggleBtn.textContent = playing ? "Pause slides" : "Play slides";
        toggleBtn.setAttribute("aria-pressed", playing ? "true" : "false");
        if (playing) startTimer();
        else if (timer) clearInterval(timer);
      });
    }
    deck.addEventListener("mouseenter", function () { if (timer) clearInterval(timer); });
    deck.addEventListener("mouseleave", function () { if (playing) startTimer(); });
    showSlide(0);
    startTimer();
  });

  // 9. Interactive 3D 3x3x3 Cubic Tic-Tac-Toe Animation (6 outer 3x3 faces + 27-cell volumetric 3-layer mode)
  document.querySelectorAll("[data-ttt-cube]").forEach(function (stage) {
    var cubeEl = stage.querySelector("[data-ttt-cube-el]");
    var faces = stage.querySelectorAll(".ttt-face");
    var layers = stage.querySelectorAll(".ttt-layer");
    var modeBtns = stage.querySelectorAll("[data-ttt-mode]");
    var toggleBtn = stage.querySelector("[data-ttt-toggle]");
    var stepBtn = stage.querySelector("[data-ttt-step]");
    var resetBtn = stage.querySelector("[data-ttt-reset]");
    var statusEl = stage.querySelector("[data-ttt-status]");

    var drawSequences = [
      [4, 0, 2, 6, 3, 5, 1, 7, 8],
      [0, 4, 8, 2, 6, 3, 5, 1, 7],
      [2, 4, 6, 0, 8, 5, 3, 7, 1],
      [4, 2, 0, 8, 7, 1, 3, 5, 6],
      [6, 4, 2, 8, 0, 1, 7, 3, 5],
      [8, 4, 0, 6, 2, 7, 1, 5, 3]
    ];
    var volumetricOrder = [
      13, 0, 26, 2, 24, 6, 20, 8, 18,
      4, 22, 10, 16, 12, 14, 1, 25, 3,
      23, 5, 21, 7, 19, 9, 17, 11, 15
    ];
    var mode = "faces";
    var step = 0;
    var running = !prefersReduced;
    var interval = null;

    function maxSteps() {
      return mode === "volumetric" ? 27 : 9;
    }

    function resetAll() {
      step = 0;
      stage.querySelectorAll(".ttt-cell").forEach(function (c) {
        c.classList.remove("mark-x", "mark-o");
      });
      if (statusEl) {
        statusEl.textContent = mode === "volumetric"
          ? "Move 0 of 27 across all 3 depth layers (3x3x3 volumetric cube)."
          : "Move 0 of 9 across all 6 outer 3x3 faces (3x3x3 grid).";
      }
    }

    function advanceMove() {
      var limit = maxSteps();
      if (step >= limit) {
        resetAll();
        return;
      }
      var mark = (step % 2 === 0) ? "mark-x" : "mark-o";
      if (mode === "volumetric") {
        var cellIdx = volumetricOrder[step];
        var cell = stage.querySelector('[data-layer-cell="' + cellIdx + '"]');
        if (cell) cell.classList.add(mark);
        step += 1;
        if (statusEl) {
          statusEl.textContent = step === 27
            ? "All 27 cells (3x3x3) filled across 3 depth layers: resetting."
            : "Move " + step + " of 27 across 3x3x3 volumetric layers.";
        }
      } else {
        faces.forEach(function (face, idx) {
          var seq = drawSequences[idx % drawSequences.length];
          var cell = face.querySelector('[data-cell="' + seq[step] + '"]');
          if (cell) cell.classList.add(mark);
        });
        step += 1;
        if (statusEl) {
          statusEl.textContent = step === 9
            ? "Tie on all 6 faces right where it started: invent a new game, or step outside?"
            : "Move " + step + " of 9 across all 6 outer 3x3 faces (3x3x3 grid).";
        }
      }
    }

    function startLoop() {
      if (interval) clearInterval(interval);
      if (!running) return;
      interval = setInterval(advanceMove, mode === "volumetric" ? 550 : 900);
    }

    modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        mode = btn.getAttribute("data-ttt-mode");
        modeBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        if (cubeEl) {
          cubeEl.classList.toggle("is-mode-volumetric", mode === "volumetric");
          cubeEl.classList.toggle("is-mode-faces", mode === "faces");
        }
        resetAll();
        if (prefersReduced) { advanceMove(); advanceMove(); advanceMove(); }
        else startLoop();
      });
    });

    if (cubeEl) cubeEl.classList.toggle("is-paused", !running);
    if (toggleBtn) {
      toggleBtn.textContent = running ? "Pause game" : "Play game";
      toggleBtn.setAttribute("aria-pressed", running ? "true" : "false");
      toggleBtn.addEventListener("click", function () {
        running = !running;
        if (cubeEl) cubeEl.classList.toggle("is-paused", !running);
        toggleBtn.textContent = running ? "Pause game" : "Play game";
        toggleBtn.setAttribute("aria-pressed", running ? "true" : "false");
        if (running) startLoop();
        else if (interval) clearInterval(interval);
      });
    }
    if (stepBtn) stepBtn.addEventListener("click", advanceMove);
    if (resetBtn) resetBtn.addEventListener("click", resetAll);

    if (prefersReduced) {
      advanceMove(); advanceMove(); advanceMove();
    } else {
      startLoop();
    }
  });

  // 10. Interactive JSON Dynamic Branching & Guided Pathway Prototype (/take-part/)
  document.querySelectorAll("[data-pathway-demo]").forEach(function (demo) {
    var GRAPH = {
      "scibuilder-004": {
        meta: "Real record | SciBuilder Bottle Lapse Labs",
        title: "Dual-bottle moss chamber under 12-hour LED cycle",
        desc: "Hosted on contributor's own channel. Incoming parent: scibuilder-base-v1.",
        credit: "Channel: Community Bio Lab | Role: Graduate student",
        choices: [
          { label: "Watch clinical soil-assay lineage clip", target: "lineage-019", tags: ["real_only", "lab_to_studio"] },
          { label: "Compare imagined cure access future", target: "cure-012", tags: ["policy_arc"] },
          { label: "Open ring: film a shaded control bottle run", target: null, open: true }
        ]
      },
      "lineage-019": {
        meta: "Real record | The Lineage of Science Impact",
        title: "Adapting the assay for field soil samples",
        desc: "Hosted on lab channel. Incoming parents: scibuilder-004, lineage-004.",
        credit: "Channel: Soil Micro Lab | Role: Graduate student + nurse collaborator",
        choices: [
          { label: "Watch short animated adaptation of this lab script", target: "adv-007", tags: ["lab_to_studio", "policy_arc"] },
          { label: "See real rural clinic documentary", target: "cure-015", tags: ["real_only"] },
          { label: "Open ring: add your university lab branch", target: null, open: true }
        ]
      },
      "cure-012": {
        meta: "Imagined future | Branching Cure Stories",
        title: "What cold-chain delivery could change in five years",
        desc: "Hosted on animator's channel (9:16 vertical short). Incoming parent: scibuilder-004.",
        credit: "Channel: Studio Cladogram | Role: Independent animator",
        choices: [
          { label: "Compare with real rural clinic documentary", target: "cure-015", tags: ["policy_arc", "real_only"] },
          { label: "Jump to shared-cast coastal lab episode", target: "adv-007", tags: ["lab_to_studio"] },
          { label: "Open ring: animate a policy funding scenario", target: null, open: true }
        ]
      },
      "cure-015": {
        meta: "Real record | Branching Cure Stories",
        title: "Field mini documentary: uneven clinic reach across regions",
        desc: "Hosted on documentary creator's channel. Incoming parents: cure-012, lineage-019.",
        credit: "Channel: Field Science Docs | Role: Documentary filmmaker",
        choices: [
          { label: "Loop back to SciBuilder bottle-chamber data", target: "scibuilder-004", tags: ["real_only", "policy_arc"] },
          { label: "Open ring: record a community perspective clip", target: null, open: true }
        ]
      },
      "adv-007": {
        meta: "Imagined future | Science Infused: Create your own adventure series",
        title: "Coastal sensor expedition (animated adaptation)",
        desc: "Hosted on creator's channel (9:16). Built from an open lab script node.",
        credit: "Channel: Short-Form Science | Co-credit: Soil Micro Lab",
        choices: [
          { label: "Return to SciBuilder bottle-chamber root", target: "scibuilder-004", tags: ["lab_to_studio", "policy_arc"] },
          { label: "Open ring: film what the inland town decides next", target: null, open: true }
        ]
      }
    };

    var PATHWAYS = {
      policy_arc: ["scibuilder-004", "cure-012", "cure-015"],
      real_only: ["scibuilder-004", "lineage-019", "cure-015"],
      lab_to_studio: ["scibuilder-004", "lineage-019", "adv-007"]
    };

    var metaEl = demo.querySelector("[data-node-meta]");
    var titleEl = demo.querySelector("[data-node-title]");
    var descEl = demo.querySelector("[data-node-desc]");
    var creditEl = demo.querySelector("[data-node-credit]");
    var choicesEl = demo.querySelector("[data-pathway-choices]");
    var logEl = demo.querySelector("[data-pathway-log]");
    var selectEl = demo.querySelector("[data-pathway-select]");
    var playBtn = demo.querySelector("[data-pathway-play]");
    var autoTimer = null;

    function renderNode(id, note) {
      var node = GRAPH[id];
      if (!node) return;
      if (metaEl) metaEl.textContent = node.meta;
      if (titleEl) titleEl.textContent = node.title;
      if (descEl) descEl.textContent = node.desc;
      if (creditEl) creditEl.textContent = node.credit;
      if (choicesEl) {
        choicesEl.innerHTML = "";
        node.choices.forEach(function (ch) {
          var b = document.createElement("button");
          b.type = "button";
          b.className = "choice-btn" + (ch.open ? " is-open-ring" : "");
          b.textContent = ch.label;
          b.addEventListener("click", function () {
            if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
            if (ch.open || !ch.target) {
              if (logEl) logEl.textContent = "Open ring selected: this branch is not made yet. Once project repositories open, a contributor will claim it with a JSON pull request on GitHub.";
            } else {
              renderNode(ch.target, "Followed manual branch choice to " + ch.target + ".");
            }
          });
          choicesEl.appendChild(b);
        });
      }
      if (logEl && note) logEl.textContent = note;
    }

    if (playBtn && selectEl) {
      playBtn.addEventListener("click", function () {
        if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
        var key = selectEl.value;
        if (key === "manual" || !PATHWAYS[key]) {
          renderNode("scibuilder-004", "Manual choice mode active: click any outgoing JSON branch on the right.");
          return;
        }
        var seq = PATHWAYS[key];
        var pos = 0;
        renderNode(seq[0], "Auto-playing guided pathway (" + (pos + 1) + " of " + seq.length + "): " + seq[0]);
        autoTimer = setInterval(function () {
          pos += 1;
          if (pos >= seq.length) {
            clearInterval(autoTimer);
            autoTimer = null;
            if (logEl) logEl.textContent = "Guided pathway finished (" + seq.join(" -> ") + "). Pick a branch or replay.";
            return;
          }
          renderNode(seq[pos], "Auto-playing guided pathway (" + (pos + 1) + " of " + seq.length + "): " + seq[pos]);
        }, 2000);
      });
    }

    renderNode("scibuilder-004");
  });
})();
