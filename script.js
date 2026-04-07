(function () {
  function scrollCarousel(id, dir) {
    var el = document.getElementById(id);
    if (!el) return;
    var amount = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  document.querySelectorAll("[data-carousel-prev]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      scrollCarousel(btn.getAttribute("data-carousel-prev"), -1);
    });
  });

  document.querySelectorAll("[data-carousel-next]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      scrollCarousel(btn.getAttribute("data-carousel-next"), 1);
    });
  });

  document.querySelectorAll("[data-faq-item]").forEach(function (item) {
    var trigger = item.querySelector("[data-faq-btn]");
    var panel = item.querySelector("[data-faq-panel]");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", function () {
      var open = item.classList.contains("is-open");
      document.querySelectorAll("[data-faq-item].is-open").forEach(function (other) {
        if (other === item) return;
        other.classList.remove("is-open");
        var oBtn = other.querySelector("[data-faq-btn]");
        var oPanel = other.querySelector("[data-faq-panel]");
        if (oBtn) oBtn.setAttribute("aria-expanded", "false");
        if (oPanel) oPanel.hidden = true;
      });

      if (open) {
        item.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
        panel.hidden = true;
      } else {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });

  var tabs = document.querySelectorAll("[data-process-tab]");
  var panels = document.querySelectorAll("[data-process-panel]");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var idx = tab.getAttribute("data-process-tab");
      tabs.forEach(function (t) {
        var on = t.getAttribute("data-process-tab") === idx;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
      panels.forEach(function (p) {
        var on = p.getAttribute("data-process-panel") === idx;
        p.classList.toggle("is-active", on);
        p.hidden = !on;
      });
    });
  });

  // Sticky header (appears after first fold, hides when scrolling up)
  (function initStickyHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    var placeholder = document.createElement("div");
    placeholder.className = "site-header-placeholder";
    header.parentNode.insertBefore(placeholder, header);

    var latestKnownScrollY = window.scrollY || 0;
    var ticking = false;
    var lastScrollY = latestKnownScrollY;

    function updatePlaceholderHeight() {
      placeholder.style.height = header.getBoundingClientRect().height + "px";
    }

    function setFixed(fixed, shown) {
      if (fixed) {
        header.classList.add("site-header--fixed");
        placeholder.classList.add("site-header-placeholder--show");
        if (shown) header.classList.add("site-header--shown");
        else header.classList.remove("site-header--shown");
      } else {
        header.classList.remove("site-header--fixed");
        header.classList.remove("site-header--shown");
        placeholder.classList.remove("site-header-placeholder--show");
      }
    }

    function onScroll() {
      latestKnownScrollY = window.scrollY || document.documentElement.scrollTop || 0;
      if (ticking) return;
      ticking = true;

      window.requestAnimationFrame(function () {
        ticking = false;

        var threshold = window.innerHeight || 0;
        var scrolledPastFold = latestKnownScrollY > threshold;

        if (!scrolledPastFold) {
          lastScrollY = latestKnownScrollY;
          setFixed(false, false);
          return;
        }

        // Scrolling down => show header, scrolling up => hide it
        var scrollingDown = latestKnownScrollY >= lastScrollY;
        lastScrollY = latestKnownScrollY;
        setFixed(true, scrollingDown);
      });
    }

    updatePlaceholderHeight();
    window.addEventListener("resize", updatePlaceholderHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  })();

  // Hover zoom preview for carousel images
  (function initHoverZoom() {
    var supportsHover =
      window.matchMedia &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!supportsHover) return;

    var preview = document.createElement("div");
    preview.className = "image-zoom-preview";
    preview.setAttribute("aria-hidden", "true");
    preview.innerHTML = '<img src="" alt="" />';
    document.body.appendChild(preview);

    var previewImg = preview.querySelector("img");
    var previewW = 280;
    var previewH = 280;
    function updatePreviewSize() {
      // Use layout size (offsetWidth/offsetHeight) so clamp math isn't affected
      // by opacity/transform states.
      previewW = preview.offsetWidth || previewW;
      previewH = preview.offsetHeight || previewH;
    }
    updatePreviewSize();
    window.addEventListener("resize", updatePreviewSize);

    var currentImg = null;
    var latestEvent = null;
    var rafId = 0;

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function updatePreview() {
      rafId = 0;
      if (!currentImg || !latestEvent) return;

      var e = latestEvent;
      latestEvent = null;

      var rect = currentImg.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      var originX = ((e.clientX - rect.left) / rect.width) * 100;
      var originY = ((e.clientY - rect.top) / rect.height) * 100;
      previewImg.style.setProperty("--zoom-origin-x", originX + "%");
      previewImg.style.setProperty("--zoom-origin-y", originY + "%");

      var offset = 16;
      var x = e.clientX + offset;
      var y = e.clientY + offset;

      // Keep preview inside viewport
      if (x + previewW > window.innerWidth - 8) x = e.clientX - offset - previewW;
      if (y + previewH > window.innerHeight - 8) y = e.clientY - offset - previewH;

      x = clamp(x, 8, window.innerWidth - previewW - 8);
      y = clamp(y, 8, window.innerHeight - previewH - 8);

      preview.style.left = x + "px";
      preview.style.top = y + "px";
    }

    function scheduleUpdate(e) {
      latestEvent = e;
      if (rafId) return;
      rafId = window.requestAnimationFrame(updatePreview);
    }

    var targets = document.querySelectorAll(
      ".carousel-track img, .gallery__main img, .process-panel__figure img"
    );

    targets.forEach(function (img) {
      if (!img || !img.getAttribute("src")) return;

      img.addEventListener("pointerenter", function (e) {
        currentImg = img;
        previewImg.src = img.getAttribute("src");
        preview.classList.add("is-visible");
        latestEvent = e;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(updatePreview);
      });

      img.addEventListener("pointermove", function (e) {
        if (!currentImg || currentImg !== img) return;
        scheduleUpdate(e);
      });

      img.addEventListener("pointerleave", function () {
        currentImg = null;
        preview.classList.remove("is-visible");
        previewImg.src = "";
      });
    });

    window.addEventListener(
      "scroll",
      function () {
        currentImg = null;
        preview.classList.remove("is-visible");
        previewImg.src = "";
      },
      { passive: true }
    );
  })();
})();
