/* ==========================================================================
   Spicetify Theme JS: Flamengo — iOS Glass Edition
   Usa o escudo oficial em PNG real (assets/flamengo-crest.png).
   Zero SVG inline. Clique no selo CRF para alternar o fundo sutil.
   ========================================================================== */

(function flamengoIosGlass() {
  const CREST_PNG = "data:image/png;base64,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";

  const MODES = [
    {
      id: "glass",
      label: "iOS Glass • Base Preta Limpa",
      watermark: "0.09",
      bg: `none`,
    },
    {
      id: "manto",
      label: "Manto Sutil • Listras Discretas",
      watermark: "0.12",
      bg: `
        repeating-linear-gradient(
          180deg,
          rgba(227, 6, 19, 0.05) 0px,
          rgba(227, 6, 19, 0.05) 56px,
          rgba(0, 0, 0, 0) 56px,
          rgba(0, 0, 0, 0) 112px
        )
      `,
    },
    {
      id: "obsidian",
      label: "Obsidiana • Ultra Limpo",
      watermark: "0.06",
      bg: `none`,
    },
  ];

  const STORAGE_KEY = "spicetify-flamengo-glass-mode";
  let styleTag = null;
  let toastTimer = null;

  function getModeIndex() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const idx = MODES.findIndex((m) => m.id === saved);
      return idx >= 0 ? idx : 0;
    } catch {
      return 0;
    }
  }

  function applyMode(index, notify = false) {
    const mode = MODES[index % MODES.length];
    document.documentElement.style.setProperty("--crf-crest-url", `url("${CREST_PNG}")`);
    document.documentElement.style.setProperty("--crf-watermark-opacity", mode.watermark);

    if (!styleTag) {
      styleTag = document.createElement("style");
      styleTag.id = "crf-glass-mode";
      document.head.appendChild(styleTag);
    }

    styleTag.textContent = `
      .Root__top-container {
        background-image: ${mode.bg} !important;
      }
    `;

    try {
      localStorage.setItem(STORAGE_KEY, mode.id);
    } catch {
      // ignore
    }

    if (notify) {
      showToast(mode.label);
    }
  }

  function showToast(text) {
    let toast = document.querySelector(".crf-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "crf-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.classList.add("crf-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("crf-visible"), 1900);
  }

  function findNavAnchor() {
    return (
      document.querySelector('[data-testid="global-nav-bar"]') ||
      document.querySelector("#global-nav-bar") ||
      document.querySelector(".Root__globalNav") ||
      document.querySelector(".main-globalNav-historyButtonsContainer")
    );
  }

  function injectBadge() {
    if (document.querySelector(".crf-glass-badge")) return;
    const bar = findNavAnchor();
    if (!bar) return;

    const badge = document.createElement("button");
    badge.type = "button";
    badge.className = "crf-glass-badge";
    badge.title = "Clique para alternar o fundo (Glass / Manto Sutil / Obsidiana)";

    const img = document.createElement("img");
    img.src = CREST_PNG;
    img.alt = "Flamengo";

    const label = document.createElement("span");
    label.textContent = "CRF";

    badge.appendChild(img);
    badge.appendChild(label);

    badge.addEventListener("click", () => {
      const next = (getModeIndex() + 1) % MODES.length;
      applyMode(next, true);
    });

    const historyBtns = bar.querySelector("button")?.parentElement;
    if (historyBtns && historyBtns !== bar) {
      historyBtns.insertAdjacentElement("afterend", badge);
    } else {
      bar.appendChild(badge);
    }
  }

  function init() {
    applyMode(getModeIndex(), false);
    injectBadge();

    const observer = new MutationObserver(() => {
      if (!document.querySelector(".crf-glass-badge")) {
        injectBadge();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();