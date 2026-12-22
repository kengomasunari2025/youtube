document.addEventListener("DOMContentLoaded", function () {
  /* ========================================
       ハンバーガーメニュー
    ======================================== */

  const hamburger = document.getElementById("hamburger");
  const navigation = document.getElementById("navigation");
  const navLinks = navigation.querySelectorAll("a");

  // メニューを開く
  function openMenu() {
    hamburger.classList.add("is-active");
    navigation.classList.add("is-open");

    hamburger.setAttribute("aria-expanded", "true");
    hamburger.setAttribute("aria-label", "メニューを閉じる");
  }

  // メニューを閉じる
  function closeMenu() {
    hamburger.classList.remove("is-active");
    navigation.classList.remove("is-open");

    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "メニューを開く");
  }

  // ハンバーガーメニューをクリック
  hamburger.addEventListener("click", function () {
    if (navigation.classList.contains("is-open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // メニュー内のリンクをクリックしたら閉じる
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu();
    });
  });

  // メニューの外側をクリックしたら閉じる
  document.addEventListener("click", function (event) {
    const isMenuOpen = navigation.classList.contains("is-open");

    const isOutsideMenu =
      !navigation.contains(event.target) && !hamburger.contains(event.target);

    if (isMenuOpen && isOutsideMenu) {
      closeMenu();
    }
  });

  // Escapeキーでメニューを閉じる
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navigation.classList.contains("is-open")) {
      closeMenu();
      hamburger.focus();
    }
  });

  // 768px以上になったらメニューの状態をリセット
  const desktopMedia = window.matchMedia("(min-width: 768px)");

  desktopMedia.addEventListener("change", function (event) {
    if (event.matches) {
      closeMenu();
    }
  });

  /* ========================================
       スクロールアニメーション
    ======================================== */

  const fadeElements = document.querySelectorAll(".fade-up");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // 非対応ブラウザや動きの軽減設定時はそのまま表示
  if (!("IntersectionObserver" in window) || reducedMotion.matches) {
    fadeElements.forEach(function (element) {
      element.classList.add("is-visible");
    });

    return;
  }

  document.documentElement.classList.add("js-enabled");

  // 画面内に要素が入ったことを検知する
  const observer = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // アニメーションを開始
          entry.target.classList.add("is-visible");

          // 一度表示した要素は監視を終了
          observer.unobserve(entry.target);
        }
      });
    },

    {
      root: null,
      rootMargin: "0px 0px -30px 0px",
      threshold: 0.1,
    }
  );

  // ファーストビュー以外の要素を監視
  fadeElements.forEach(function (element) {
    if (!element.closest(".hero")) {
      observer.observe(element);
    }
  });

  // ファーストビューのアニメーション
  const heroElements = document.querySelectorAll(".hero .fade-up");

  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      heroElements.forEach(function (element) {
        element.classList.add("is-visible");
      });
    });
  });
});
