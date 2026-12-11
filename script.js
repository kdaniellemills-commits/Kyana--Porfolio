
/* =========================================
   THE LIVING BLUEPRINT
   INTERACTION ENGINE / REVISION 01
   ========================================= */

   "use strict";

   document.addEventListener("DOMContentLoaded", function () {
   
       const reducedMotion = window.matchMedia(
           "(prefers-reduced-motion: reduce)"
       );
   
       document.documentElement.classList.add("js-enabled");
   
       console.log("The Living Blueprint | Interaction engine initialized.");
   
   
       /* 01 / ANATOMY OF A SOLUTION */
   
       /* Phase order and wording: Kyana's own (Step 27.5b) */
       const phases = {
   
           question: [
               "PHASE 01 / QUESTION",
               "But why are we doing it this way?",
               "I'm not particularly fond of the answer, “That's just how it's done.” I want to know who decided that, why it made sense at the time, and whether it still makes sense today.",
               "The real problem, not just the obvious one."
           ],
   
           observe: [
               "PHASE 02 / OBSERVE",
               "What's actually going on here?",
               "I enjoy figuring out how things fit together. The more I understand the individual pieces, the easier it becomes to see connections and possibilities that weren't obvious before.",
               "A better understanding of what needs fixing."
           ],
   
           refine: [
               "PHASE 03 / REFINE",
               "Well, that didn't go as planned.",
               "I'm comfortable changing my mind. Sometimes I'll spend hours working on an idea only to realize there's a better way to approach it. I don't consider that wasted time; it's part of figuring things out.",
               "Something better than what I started with."
           ],
   
           design: [
               "PHASE 04 / DESIGN",
               "Okay, hear me out...",
               "There's something incredibly satisfying about taking an idea that only existed in my head and making it real. I want to create things that are useful, thoughtful, and leave room for something even better.",
               "An idea worth building."
           ]
   
       };
   
       const buttons = document.querySelectorAll(
           ".phase-node[data-phase]"
       );
   
       const fields = [
           "phase-label",
           "phase-title",
           "phase-description",
           "phase-output"
       ].map(id => document.getElementById(id));
   
       if (buttons.length && fields.every(Boolean)) {
   
           function selectPhase(key) {
   
               if (!Object.hasOwn(phases, key)) return;
   
               fields.forEach((field, index) => {
                   field.textContent = phases[key][index];
               });
   
               buttons.forEach(button => {
   
                   const active = button.dataset.phase === key;
   
                   button.classList.toggle("active", active);
   
                   button.setAttribute(
                       "aria-pressed",
                       String(active)
                   );
   
               });
   
           }
   
           buttons.forEach(button => {
   
               button.addEventListener("click", () => {
                   selectPhase(button.dataset.phase);
               });
   
           });
   
           selectPhase("question");
   
       }
   
   
       /* 02 / BLUEPRINT VIEW */
   
       const toggle = document.createElement("button");
   
       toggle.type = "button";
   
       toggle.className = "blueprint-toggle";
   
       toggle.textContent = "Blueprint view";
   
       toggle.setAttribute("aria-pressed", "false");
   
       const header = document.querySelector(".site-header");
   
       function setView(active) {
   
           document.body.classList.toggle(
               "blueprint-view",
               active
           );
   
           toggle.setAttribute(
               "aria-pressed",
               String(active)
           );
   
           toggle.textContent = active
               ? "Finished view"
               : "Blueprint view";
   
       }
   
       if (header) {
   
           header.append(toggle);
   
           try {
   
               setView(
                   localStorage.getItem("living-blueprint-view") === "true"
               );
   
           } catch (error) {
   
               setView(false);
   
           }
   
           toggle.addEventListener("click", () => {
   
               const active = !document.body.classList.contains(
                   "blueprint-view"
               );
   
               setView(active);
   
               try {
   
                   localStorage.setItem(
                       "living-blueprint-view",
                       String(active)
                   );
   
               } catch (error) {
   
                   /* Storage is optional. */
   
               }
   
           });
   
       }
   
   
       /* 03 / SCROLL-TRIGGERED EFFECTS */
   
       function whenVisible(element, action) {
   
           if (
               reducedMotion.matches ||
               !("IntersectionObserver" in window)
           ) return;
   
           const observer = new IntersectionObserver(entries => {
   
               if (entries.some(entry => entry.isIntersecting)) {
   
                   observer.disconnect();
   
                   if (!reducedMotion.matches) {
                       action(element);
                   }
   
               }
   
           }, {
               threshold: 0.1
           });
   
           observer.observe(element);
   
       }
   
   
       /* 04 / PENCIL DRAWING */
   
       const heading = document.querySelector("main h1");
   
       if (heading) {
   
           const ns = "http://www.w3.org/2000/svg";
   
           const svg = document.createElementNS(ns, "svg");
   
           svg.setAttribute("viewBox", "0 0 320 32");
   
           svg.setAttribute("aria-hidden", "true");
   
           svg.classList.add("pencil-drawing");
   
           const line = document.createElementNS(ns, "path");
   
           line.setAttribute("d", "M5 23 Q150 17 305 23");
   
           line.setAttribute("fill", "none");
   
           line.setAttribute("stroke", "currentColor");
   
           line.setAttribute("stroke-width", "2");
   
           const pencil = document.createElementNS(ns, "g");
   
           const shape = document.createElementNS(ns, "path");
   
           shape.setAttribute(
               "d",
               "M0 0 L5 -12 L24 -29 L30 -23 L11 -6 Z"
           );
   
           shape.setAttribute("fill", "#C15C36");
   
           shape.setAttribute("stroke", "#182D42");
   
           pencil.append(shape);
   
           pencil.style.visibility = "hidden";
   
           svg.append(line, pencil);
   
           heading.after(svg);
   
           whenVisible(svg, () => {
   
               const length = line.getTotalLength();
   
               line.style.strokeDasharray = String(length);
   
               pencil.style.visibility = "visible";
   
               let start;
   
               function draw(time) {
   
                   if (start === undefined) {
                       start = time;
                   }
   
                   const progress = reducedMotion.matches
                       ? 1
                       : Math.min((time - start) / 1100, 1);
   
                   const point = line.getPointAtLength(
                       length * progress
                   );
   
                   line.style.strokeDashoffset = String(
                       length * (1 - progress)
                   );
   
                   pencil.setAttribute(
                       "transform",
                       `translate(${point.x} ${point.y})`
                   );
   
                   if (progress < 1) {
   
                       requestAnimationFrame(draw);
   
                   } else {
   
                       pencil.style.visibility = "hidden";
   
                   }
   
               }
   
               requestAnimationFrame(draw);
   
           });
   
       }
   
   
       /* 05 / ENGINEERING SKETCH */
   
       document.querySelectorAll(
           ".notebook-sketch svg .sketch-layer"
       ).forEach((layer, index) => {
   
           whenVisible(layer, () => {
   
               if (typeof layer.animate === "function") {
   
                   layer.animate(
   
                       [
                           { opacity: 0.2 },
                           { opacity: 1 }
                       ],
   
                       {
                           duration: 650,
                           delay: index * 140
                       }
   
                   );
   
               }
   
           });
   
       });
   
   
       /* 06 / ERASER REVEAL */
   
       document.querySelectorAll(".project-card").forEach(card => {
   
           whenVisible(card, () => {
   
               const overlay = document.createElement("div");
   
               overlay.className = "eraser-overlay";
   
               overlay.setAttribute("aria-hidden", "true");
   
               card.classList.add("eraser-target");
   
               card.append(overlay);
   
               if (typeof overlay.animate !== "function") {
   
                   overlay.remove();
   
                   return;
   
               }
   
               const animation = overlay.animate(
   
                   [
                       { clipPath: "inset(0 0 0 0)" },
                       { clipPath: "inset(0 0 0 100%)" }
                   ],
   
                   {
                       duration: 850,
                       easing: "ease-in-out",
                       fill: "forwards"
                   }
   
               );
   
               animation.onfinish = () => overlay.remove();
   
               animation.oncancel = () => overlay.remove();
   
           });
   
       });
   
   
       /* 09 / EXPLODED LAYERS (Sheet 05)
          The drawing mirrors the phase buttons from block 01:
          clicking a layer clicks the matching button, and the
          highlighted layer follows whichever button is active. */

       const layers = document.querySelectorAll(".layers-svg .layer");

       if (layers.length && buttons.length) {

           function syncLayers() {

               const active = document.querySelector(".phase-node.active");

               layers.forEach(layer => {
                   layer.classList.toggle(
                       "active",
                       Boolean(active) && layer.dataset.phase === active.dataset.phase
                   );
               });

           }

           buttons.forEach(button => {
               button.addEventListener("click", syncLayers);
           });

           layers.forEach(layer => {
               layer.addEventListener("click", () => {
                   const match = document.querySelector(
                       `.phase-node[data-phase="${layer.dataset.phase}"]`
                   );
                   if (match) match.click();
               });
           });

           syncLayers();

       }

       const stack = document.querySelector(".layer-stack");
       const explodeToggle = document.querySelector(".explode-toggle");

       if (stack && explodeToggle) {

           explodeToggle.addEventListener("click", () => {

               const assembled = stack.classList.toggle("assembled");

               explodeToggle.setAttribute("aria-pressed", String(assembled));
               explodeToggle.textContent = assembled ? "Explode" : "Reassemble";

           });

       }


       /* 10 / WORKSHOP NOTEBOOK TABS (Sheet 07)
          Without JavaScript all three panels simply show in order.
          With it, only the selected panel shows. Arrow keys,
          Home and End move between tabs. */

       const tabList = document.querySelector(".notebook-tabs");

       if (tabList) {

           const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
           const notebook = tabList.closest(".project-card");

           function selectTab(tab, moveFocus) {

               tabs.forEach(item => {

                   const selected = item === tab;
                   const panel = document.getElementById(
                       item.getAttribute("aria-controls")
                   );

                   item.setAttribute("aria-selected", String(selected));
                   item.tabIndex = selected ? 0 : -1;

                   if (panel) panel.hidden = !selected;

               });

               if (moveFocus) tab.focus();

           }

           tabs.forEach((tab, index) => {

               tab.addEventListener("click", () => selectTab(tab, false));

               tab.addEventListener("keydown", event => {

                   let next = null;

                   if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
                   if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
                   if (event.key === "Home") next = tabs[0];
                   if (event.key === "End") next = tabs[tabs.length - 1];

                   if (next) {
                       event.preventDefault();
                       selectTab(next, true);
                   }

               });

           });

           if (notebook) notebook.classList.add("tabs-ready");

           selectTab(tabs[0], false);

       }


       /* 08 / IMPACT DASHBOARD FILL (Sheet 03) */

       const dashboard = document.querySelector(".dashboard-grid");

       if (dashboard) {

           dashboard.classList.add("will-animate");

           if (
               reducedMotion.matches ||
               !("IntersectionObserver" in window)
           ) {

               /* Show everything filled straight away. */
               dashboard.classList.add("is-visible");

           } else {

               whenVisible(dashboard, () => {
                   dashboard.classList.add("is-visible");
               });

           }

       }


       /* 07 / PROGRESSIVE ANNOTATIONS */
   
       document.querySelectorAll(".annotation").forEach(note => {
   
           whenVisible(note, () => {
   
               if (typeof note.animate === "function") {
   
                   note.animate(
   
                       [
                           {
                               opacity: 0.3,
                               transform: "translateY(5px)"
                           },
   
                           {
                               opacity: 1,
                               transform: "translateY(0)"
                           }
                       ],
   
                       {
                           duration: 500,
                           easing: "ease-out"
                       }
   
                   );
   
               }
   
           });
   
       });
   
   });
   