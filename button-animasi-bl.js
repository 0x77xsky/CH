
(() => {
  "use strict";

  const STYLE_ID = "tuanjp-darkblue-menu-border";
  const TUANJP_SITE = "https://domainkamu.com/";

  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.setAttribute("data-brand", "TUANJP");
  style.setAttribute("data-site", TUANJP_SITE);

  style.textContent = `
    @property --tuanjp-blue-angle {
      syntax: "<angle>";
      initial-value: 0deg;
      inherits: false;
    }

    @keyframes tuanjpBlueRotate {
      from { --tuanjp-blue-angle: 0deg; }
      to { --tuanjp-blue-angle: 360deg; }
    }

    @keyframes tuanjpBlueFallback {
      from { background-position: 0% 50%; }
      to { background-position: 300% 50%; }
    }

    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main > a,
    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main a[data-game-category] {
      position: relative !important;
      isolation: isolate;
      display: flex !important;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-width: 85px;
      padding: 7px !important;
      border: 2px solid transparent !important;
      border-radius: 14px !important;
      background: transparent !important;
      overflow: hidden;
      text-decoration: none !important;
      box-sizing: border-box;
      transform: translateZ(0);
      transition: transform .22s ease, filter .22s ease;
    }

    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main > a::before,
    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main a[data-game-category]::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: 0;
      border-radius: inherit;
      padding: 2px;
      pointer-events: none;
      background: conic-gradient(
        from var(--tuanjp-blue-angle),
        #06152e 0deg,
        #0b3b78 45deg,
        #0878d1 90deg,
        #22d3ee 135deg,
        #dbeafe 175deg,
        #38bdf8 215deg,
        #0e5cad 270deg,
        #082b59 320deg,
        #06152e 360deg
      );
      -webkit-mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      animation: tuanjpBlueRotate 3.6s linear infinite;
      will-change: background;
      filter: drop-shadow(0 0 4px rgba(34, 211, 238, .65));
      opacity: .98;
    }

    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main > a::after,
    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main a[data-game-category]::after {
      content: "";
      position: absolute;
      inset: 3px;
      z-index: -1;
      border-radius: 11px;
      pointer-events: none;
      background: radial-gradient(
        circle at 50% 0%,
        rgba(14, 165, 233, .20),
        rgba(8, 47, 94, .10) 48%,
        transparent 72%
      );
    }

    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main > a > *,
    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main a[data-game-category] > * {
      position: relative;
      z-index: 2;
    }

    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main > a:hover,
    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main a[data-game-category]:hover {
      transform: translateY(-2px) scale(1.025);
      filter: brightness(1.15);
    }

    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main > a:active,
    :where(
      #main_menu_outer_container,
      .main-menu-outer-container
    ) main a[data-game-category]:active {
      transform: translateY(0) scale(.98);
    }

    @supports not (background: conic-gradient(from 1deg, red, blue)) {
      :where(
        #main_menu_outer_container,
        .main-menu-outer-container
      ) main > a::before,
      :where(
        #main_menu_outer_container,
        .main-menu-outer-container
      ) main a[data-game-category]::before {
        background: linear-gradient(
          120deg,
          #06152e,
          #0757a6,
          #22d3ee,
          #dbeafe,
          #0878d1,
          #06152e
        );
        background-size: 300% 100%;
        animation: tuanjpBlueFallback 4.2s linear infinite;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :where(
        #main_menu_outer_container,
        .main-menu-outer-container
      ) main > a::before,
      :where(
        #main_menu_outer_container,
        .main-menu-outer-container
      ) main a[data-game-category]::before {
        animation-duration: 8s;
      }
    }
  `;

  document.head.appendChild(style);
})();
