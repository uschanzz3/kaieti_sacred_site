"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const preloader = document.getElementById("preloader");
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const globalNav = document.getElementById("globalNav");
  const navLinks = [...document.querySelectorAll(".global-nav a")];
  const scrollMeter = document.getElementById("scrollMeter");
  const pageTop = document.getElementById("pageTop");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. ローディング画面 */
  window.setTimeout(() => {
    preloader?.classList.add("is-hidden");
  }, reduceMotion ? 80 : 1200);

  /* 2. 薔薇の花弁を生成 */
  const petalField = document.getElementById("petalField");
  if (petalField && !reduceMotion) {
    const count = window.innerWidth < 600 ? 9 : 18;
    for (let index = 0; index < count; index += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.setProperty("--size", `${6 + Math.random() * 7}px`);
      petal.style.setProperty("--duration", `${10 + Math.random() * 10}s`);
      petal.style.setProperty("--delay", `${Math.random() * -16}s`);
      petal.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
      petalField.appendChild(petal);
    }
  }

  /* 3. スマホメニュー */
  const closeMenu = () => {
    menuToggle?.classList.remove("is-active");
    globalNav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "メニューを開く");
    body.classList.remove("is-locked");
  };

  menuToggle?.addEventListener("click", () => {
    const open = !globalNav.classList.contains("is-open");
    menuToggle.classList.toggle("is-active", open);
    globalNav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    body.classList.toggle("is-locked", open);
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  /* 4. ヘッダー、進捗バー、ページトップ */
  const updateScrollUI = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? (y / max) * 100 : 0;
    header?.classList.toggle("is-scrolled", y > 35);
    pageTop?.classList.toggle("is-visible", y > window.innerHeight * 0.75);
    if (scrollMeter) scrollMeter.style.width = `${Math.min(progress, 100)}%`;
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  pageTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* 5. スクロール出現アニメーション */
  const revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });

    revealTargets.forEach((target, index) => {
      target.style.transitionDelay = `${Math.min(index % 4, 3) * 0.08}s`;
      revealObserver.observe(target);
    });
  } else {
    revealTargets.forEach((target) => target.classList.add("is-visible"));
  }

  /* 6. 現在位置をナビゲーションに反映 */
  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      const id = visible[0]?.target.id;
      if (!id) return;
      navLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`));
    }, { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* 7. 用語アコーディオン */
  document.querySelectorAll(".accordion__trigger").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.nextElementSibling;
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;
    });
  });

  /* 8. 水鏡クリック時の波紋 */
  const waterMirror = document.getElementById("waterMirror");
  waterMirror?.addEventListener("click", () => {
    waterMirror.classList.remove("is-rippling");
    void waterMirror.offsetWidth;
    waterMirror.classList.add("is-rippling");
    window.setTimeout(() => waterMirror.classList.remove("is-rippling"), 1900);
  });

  /* 9. キャラクタータブ */
  const tabs = [...document.querySelectorAll(".character-tab")];
  const panels = [...document.querySelectorAll(".character-panel")];

  const activateCharacter = (name) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.character === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const active = panel.id === `character-${name}`;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
      if (active) {
        panel.querySelectorAll(".reveal").forEach((item) => requestAnimationFrame(() => item.classList.add("is-visible")));
      }
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateCharacter(tab.dataset.character));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex = (index + direction + tabs.length) % tabs.length;
      const nextTab = tabs[nextIndex];
      activateCharacter(nextTab.dataset.character);
      nextTab.focus();
    });
  });


  /* 10. 世界観PVモーダル */
  const trailerModal = document.getElementById("trailerModal");
  const trailerClose = trailerModal?.querySelector(".trailer-modal__close");
  document.querySelectorAll("[data-open-modal='trailer']").forEach((button) => {
    button.addEventListener("click", () => {
      trailerModal?.showModal();
      body.classList.add("is-locked");
    });
  });
  const closeTrailer = () => {
    trailerModal?.close();
    body.classList.remove("is-locked");
  };
  trailerClose?.addEventListener("click", closeTrailer);
  trailerModal?.addEventListener("click", (event) => {
    if (event.target === trailerModal) closeTrailer();
  });
  trailerModal?.addEventListener("close", () => body.classList.remove("is-locked"));
});
