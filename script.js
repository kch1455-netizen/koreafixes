/* KoreaFixes — small progressive enhancements. The site works without JavaScript. */
(function () {
  "use strict";

  /* ---------------------------------------------------- Mobile navigation -- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setNav(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target && event.target.closest && event.target.closest("a")) {
        setNav(false);
      }
    });

    document.addEventListener("click", function (event) {
      if (
        nav.classList.contains("is-open") &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        setNav(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------- Header scroll shadow -- */
  var header = document.querySelector(".site-header");
  if (header) {
    var updateHeader = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* --------------------------------------------- Table of contents tracker -- */
  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll('.toc a[href^="#"]')
  );

  if (tocLinks.length && "IntersectionObserver" in window) {
    var linkById = {};
    var headings = [];

    tocLinks.forEach(function (link) {
      var id = decodeURIComponent(link.getAttribute("href").slice(1));
      var heading = document.getElementById(id);
      if (heading) {
        linkById[id] = link;
        headings.push(heading);
      }
    });

    var setActive = function (id) {
      tocLinks.forEach(function (link) {
        link.classList.remove("is-active");
        link.removeAttribute("aria-current");
      });
      var active = linkById[id];
      if (active) {
        active.classList.add("is-active");
        active.setAttribute("aria-current", "location");
      }
    };

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-92px 0px -68% 0px", threshold: 0 }
    );

    headings.forEach(function (heading) {
      observer.observe(heading);
    });
  }

  /* --------------------------------------------- Checklist localStorage -- */
  var boxes = Array.prototype.slice.call(
    document.querySelectorAll(".checklist-box")
  );

  if (boxes.length) {
    var storageKey =
      "koreafixes:checklist:" +
      (document.body.getAttribute("data-page") || window.location.pathname);
    var saved = {};

    try {
      saved = JSON.parse(window.localStorage.getItem(storageKey) || "{}") || {};
    } catch (error) {
      saved = {};
    }

    boxes.forEach(function (box) {
      var key = box.getAttribute("data-key") || String(boxes.indexOf(box));
      if (saved[key]) box.checked = true;

      box.addEventListener("change", function () {
        saved[key] = box.checked;
        try {
          window.localStorage.setItem(storageKey, JSON.stringify(saved));
        } catch (error) {
          /* Storage can be full or blocked — the checklist still works. */
        }
      });
    });
  }

  /* ----------------------------------------------------- Copy template text -- */
  var copyButtons = Array.prototype.slice.call(
    document.querySelectorAll(".copy-btn")
  );

  copyButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var box = button.closest(".template-box");
      var quote = box ? box.querySelector("blockquote") : null;
      if (!quote) return;

      var text = quote.innerText.trim();
      var original = button.textContent;

      var done = function (ok) {
        button.textContent = ok ? "Copied!" : "Press Ctrl+C";
        window.setTimeout(function () {
          button.textContent = original;
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            done(true);
          },
          function () {
            done(false);
          }
        );
      } else {
        var range = document.createRange();
        range.selectNodeContents(quote);
        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        var ok = false;
        try {
          ok = document.execCommand("copy");
        } catch (error) {
          ok = false;
        }
        done(ok);
      }
    });
  });
})();
