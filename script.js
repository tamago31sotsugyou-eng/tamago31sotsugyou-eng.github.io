document.addEventListener("DOMContentLoaded", () => {
  /* スマホ用メニューの開閉（静止切り替え） */
  const menuToggle = document.getElementById("menuToggle");
  const headerNav = document.getElementById("headerNav");
  const menuLinks = document.querySelectorAll("[data-menu-link]");

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !headerNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
    menuToggle.textContent = isOpen ? "閉じる" : "メニュー";
    headerNav.classList.toggle("is-open", isOpen);
  };

  if (menuToggle && headerNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    menuLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
  }

  /* タイトルロゴ画像のキャッシュ済み読み込み判定 */
  document.querySelectorAll(".hero-title-img").forEach((img) => {
    if (img.complete && img.naturalWidth > 0) {
      img.closest(".hero-title")?.classList.add("has-logo");
    }
  });

  document.querySelectorAll(".hero-mark-img").forEach((img) => {
    if (img.complete && img.naturalWidth > 0) {
      img.closest(".hero-mark")?.classList.add("has-logo");
    }
  });

  /* フライヤー画像の読み込み判定と拡大表示 */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  let lastTrigger = null;

  const markFlyerLoaded = (img) => {
    const frame = img.closest(".flyer-frame");
    const btn = img.closest(".flyer-btn");
    if (frame) frame.classList.add("is-loaded");
    if (btn) btn.setAttribute("aria-disabled", "false");
  };

  document.querySelectorAll(".flyer-img").forEach((img) => {
    if (img.complete && img.naturalWidth > 0) {
      markFlyerLoaded(img);
    } else {
      img.addEventListener("load", () => markFlyerLoaded(img));
    }
  });

  const openLightbox = (trigger, img) => {
    if (!lightbox || !lightboxImg) return;
    lastTrigger = trigger;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    if (lightboxCaption) {
      lightboxCaption.textContent = trigger.dataset.caption || "";
    }
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    if (lightboxClose) lightboxClose.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-locked");
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  document.querySelectorAll("[data-lightbox-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const frame = btn.querySelector(".flyer-frame");
      const img = btn.querySelector(".flyer-img");
      if (!frame || !img || !frame.classList.contains("is-loaded")) return;
      openLightbox(btn, img);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && lightbox.classList.contains("is-open")) {
        closeLightbox();
      } else if (headerNav && headerNav.classList.contains("is-open")) {
        setMenuOpen(false);
        if (menuToggle) menuToggle.focus();
      }
    }
  });

  /* URLコピーボタン */
  const copyUrlBtn = document.getElementById("copyUrlBtn");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-show");
    }, 2200);
  };

  if (copyUrlBtn) {
    copyUrlBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        await navigator.clipboard.writeText(url);
        showToast("URLをコピーしました");
      } catch {
        const temp = document.createElement("textarea");
        temp.value = url;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast("URLをコピーしました");
      }
    });
  }
});
