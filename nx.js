(function () {
  "use strict";

  // ─── Color Palette ────────────────────────────────────────────────────────
  const COLORS = {
    white: "#ffffff",
    black: "#000000",
    transparent: "transparent",
    current: "currentColor",
    slate: {
      50: "#f8fafc",
      100: "#f1f5f9",
      200: "#e2e8f0",
      300: "#cbd5e1",
      400: "#94a3b8",
      500: "#64748b",
      600: "#475569",
      700: "#334155",
      800: "#1e293b",
      900: "#0f172a",
      950: "#020617",
    },
    gray: {
      50: "#f9fafb",
      100: "#f3f4f6",
      200: "#e5e7eb",
      300: "#d1d5db",
      400: "#9ca3af",
      500: "#6b7280",
      600: "#4b5563",
      700: "#374151",
      800: "#1f2937",
      900: "#111827",
      950: "#030712",
    },
    zinc: {
      50: "#fafafa",
      100: "#f4f4f5",
      200: "#e4e4e7",
      300: "#d4d4d8",
      400: "#a1a1aa",
      500: "#71717a",
      600: "#52525b",
      700: "#3f3f46",
      800: "#27272a",
      900: "#18181b",
      950: "#09090b",
    },
    neutral: {
      50: "#fafafa",
      100: "#f5f5f5",
      200: "#e5e5e5",
      300: "#d4d4d4",
      400: "#a3a3a3",
      500: "#737373",
      600: "#525252",
      700: "#404040",
      800: "#262626",
      900: "#171717",
      950: "#0a0a0a",
    },
    stone: {
      50: "#fafaf9",
      100: "#f5f5f4",
      200: "#e7e5e4",
      300: "#d6d3d1",
      400: "#a8a29e",
      500: "#78716c",
      600: "#57534e",
      700: "#44403c",
      800: "#292524",
      900: "#1c1917",
      950: "#0c0a09",
    },
    red: {
      50: "#fef2f2",
      100: "#fee2e2",
      200: "#fecaca",
      300: "#fca5a5",
      400: "#f87171",
      500: "#ef4444",
      600: "#dc2626",
      700: "#b91c1c",
      800: "#991b1b",
      900: "#7f1d1d",
      950: "#450a0a",
    },
    orange: {
      50: "#fff7ed",
      100: "#ffedd5",
      200: "#fed7aa",
      300: "#fdba74",
      400: "#fb923c",
      500: "#f97316",
      600: "#ea580c",
      700: "#c2410c",
      800: "#9a3412",
      900: "#7c2d12",
      950: "#431407",
    },
    amber: {
      50: "#fffbeb",
      100: "#fef3c7",
      200: "#fde68a",
      300: "#fcd34d",
      400: "#fbbf24",
      500: "#f59e0b",
      600: "#d97706",
      700: "#b45309",
      800: "#92400e",
      900: "#78350f",
      950: "#451a03",
    },
    yellow: {
      50: "#fefce8",
      100: "#fef9c3",
      200: "#fef08a",
      300: "#fde047",
      400: "#facc15",
      500: "#eab308",
      600: "#ca8a04",
      700: "#a16207",
      800: "#854d0e",
      900: "#713f12",
      950: "#422006",
    },
    lime: {
      50: "#f7fee7",
      100: "#ecfccb",
      200: "#d9f99d",
      300: "#bef264",
      400: "#a3e635",
      500: "#84cc16",
      600: "#65a30d",
      700: "#4d7c0f",
      800: "#3f6212",
      900: "#365314",
      950: "#1a2e05",
    },
    green: {
      50: "#f0fdf4",
      100: "#dcfce7",
      200: "#bbf7d0",
      300: "#86efac",
      400: "#4ade80",
      500: "#22c55e",
      600: "#16a34a",
      700: "#15803d",
      800: "#166534",
      900: "#14532d",
      950: "#052e16",
    },
    emerald: {
      50: "#ecfdf5",
      100: "#d1fae5",
      200: "#a7f3d0",
      300: "#6ee7b7",
      400: "#34d399",
      500: "#10b981",
      600: "#059669",
      700: "#047857",
      800: "#065f46",
      900: "#064e3b",
      950: "#022c22",
    },
    teal: {
      50: "#f0fdfa",
      100: "#ccfbf1",
      200: "#99f6e4",
      300: "#5eead4",
      400: "#2dd4bf",
      500: "#14b8a6",
      600: "#0d9488",
      700: "#0f766e",
      800: "#115e59",
      900: "#134e4a",
      950: "#042f2e",
    },
    cyan: {
      50: "#ecfeff",
      100: "#cffafe",
      200: "#a5f3fc",
      300: "#67e8f9",
      400: "#22d3ee",
      500: "#06b6d4",
      600: "#0891b2",
      700: "#0e7490",
      800: "#155e75",
      900: "#164e63",
      950: "#083344",
    },
    sky: {
      50: "#f0f9ff",
      100: "#e0f2fe",
      200: "#bae6fd",
      300: "#7dd3fc",
      400: "#38bdf8",
      500: "#0ea5e9",
      600: "#0284c7",
      700: "#0369a1",
      800: "#075985",
      900: "#0c4a6e",
      950: "#082f49",
    },
    blue: {
      50: "#eff6ff",
      100: "#dbeafe",
      200: "#bfdbfe",
      300: "#93c5fd",
      400: "#60a5fa",
      500: "#3b82f6",
      600: "#2563eb",
      700: "#1d4ed8",
      800: "#1e40af",
      900: "#1e3a8a",
      950: "#172554",
    },
    indigo: {
      50: "#eef2ff",
      100: "#e0e7ff",
      200: "#c7d2fe",
      300: "#a5b4fc",
      400: "#818cf8",
      500: "#6366f1",
      600: "#4f46e5",
      700: "#4338ca",
      800: "#3730a3",
      900: "#312e81",
      950: "#1e1b4b",
    },
    violet: {
      50: "#f5f3ff",
      100: "#ede9fe",
      200: "#ddd6fe",
      300: "#c4b5fd",
      400: "#a78bfa",
      500: "#8b5cf6",
      600: "#7c3aed",
      700: "#6d28d9",
      800: "#5b21b6",
      900: "#4c1d95",
      950: "#2e1065",
    },
    purple: {
      50: "#faf5ff",
      100: "#f3e8ff",
      200: "#e9d5ff",
      300: "#d8b4fe",
      400: "#c084fc",
      500: "#a855f7",
      600: "#9333ea",
      700: "#7e22ce",
      800: "#6b21a8",
      900: "#581c87",
      950: "#3b0764",
    },
    fuchsia: {
      50: "#fdf4ff",
      100: "#fae8ff",
      200: "#f5d0fe",
      300: "#f0abfc",
      400: "#e879f9",
      500: "#d946ef",
      600: "#c026d3",
      700: "#a21caf",
      800: "#86198f",
      900: "#701a75",
      950: "#4a044e",
    },
    pink: {
      50: "#fdf2f8",
      100: "#fce7f3",
      200: "#fbcfe8",
      300: "#f9a8d4",
      400: "#f472b6",
      500: "#ec4899",
      600: "#db2777",
      700: "#be185d",
      800: "#9d174d",
      900: "#831843",
      950: "#500724",
    },
    rose: {
      50: "#fff1f2",
      100: "#ffe4e6",
      200: "#fecdd3",
      300: "#fda4af",
      400: "#fb7185",
      500: "#f43f5e",
      600: "#e11d48",
      700: "#be123c",
      800: "#9f1239",
      900: "#881337",
      950: "#4c0519",
    },
  };

  // ─── Spacing Scale (1 unit = 4px) ─────────────────────────────────────────
  const SPACING_SCALE = {
    0: "0px",
    px: "1px",
    0.5: "2px",
    1: "4px",
    1.5: "6px",
    2: "8px",
    2.5: "10px",
    3: "12px",
    3.5: "14px",
    4: "16px",
    5: "20px",
    6: "24px",
    7: "28px",
    8: "32px",
    9: "36px",
    10: "40px",
    11: "44px",
    12: "48px",
    14: "56px",
    16: "64px",
    20: "80px",
    24: "96px",
    28: "112px",
    32: "128px",
    36: "144px",
    40: "160px",
    44: "176px",
    48: "192px",
    52: "208px",
    56: "224px",
    60: "240px",
    64: "256px",
    72: "288px",
    80: "320px",
    96: "384px",
    auto: "auto",
    full: "100%",
    screen: "100vw",
  };

  // ─── Typography Scales ────────────────────────────────────────────────────
  const FONT_SIZES = {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
    "6xl": "3.75rem",
    "7xl": "4.5rem",
    "8xl": "6rem",
    "9xl": "8rem",
  };

  const FONT_WEIGHTS = {
    thin: "100",
    extralight: "200",
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
    black: "900",
  };

  const LINE_HEIGHTS = {
    none: "1",
    tight: "1.25",
    snug: "1.375",
    normal: "1.5",
    relaxed: "1.625",
    loose: "2",
  };

  const LETTER_SPACINGS = {
    tighter: "-0.05em",
    tight: "-0.025em",
    normal: "0em",
    wide: "0.025em",
    wider: "0.05em",
    widest: "0.1em",
  };

  // ─── Border Radius ────────────────────────────────────────────────────────
  const BORDER_RADIUS = {
    none: "0px",
    sm: "0.125rem",
    DEFAULT: "0.25rem",
    md: "0.375rem",
    lg: "0.5rem",
    xl: "0.75rem",
    "2xl": "1rem",
    "3xl": "1.5rem",
    full: "9999px",
  };

  // ─── Shadows ──────────────────────────────────────────────────────────────
  const SHADOWS = {
    none: "none",
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    DEFAULT: "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    xl: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    "2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)",
    inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)",
  };

  // ─── Opacity ──────────────────────────────────────────────────────────────
  const OPACITIES = [
    "0",
    "5",
    "10",
    "20",
    "25",
    "30",
    "40",
    "50",
    "60",
    "70",
    "75",
    "80",
    "90",
    "95",
    "100",
  ];

  // ─── Scales ───────────────────────────────────────────────────────────────
  const SCALES = {
    0: "0",
    50: ".5",
    75: ".75",
    90: ".9",
    95: ".95",
    100: "1",
    105: "1.05",
    110: "1.1",
    125: "1.25",
    150: "1.5",
  };

  // ─── Utility: Resolve Color ───────────────────────────────────────────────
  function resolveColor(token) {
    if (!token) return null;
    const arb = token.match(/^\[(.+)\]$/);
    if (arb) return arb[1];
    // named color without shade: white, black, transparent, current
    if (COLORS[token] && typeof COLORS[token] === "string")
      return COLORS[token];
    const dash = token.lastIndexOf("-");
    if (dash > -1) {
      const name = token.slice(0, dash);
      const shade = token.slice(dash + 1);
      if (COLORS[name] && COLORS[name][shade]) return COLORS[name][shade];
    }
    // CSS color names pass-through
    return token;
  }

  // ─── Utility: Resolve Spacing ─────────────────────────────────────────────
  function resolveSpacing(token) {
    if (!token && token !== "0") return null;
    const arb = token.match(/^\[(.+)\]$/);
    if (arb) return arb[1];
    if (SPACING_SCALE[token] !== undefined) return SPACING_SCALE[token];
    if (/^\d+(\.\d+)?$/.test(token)) return `${parseFloat(token) * 4}px`;
    return null;
  }

  // ─── Rule Parser ──────────────────────────────────────────────────────────
  function parseClass(cls) {
    if (!cls.startsWith("nx-")) return null;
    const raw = cls.slice(3);
    const styles = {};

    const arbProp = raw.match(/^\[([a-zA-Z-]+):(.+)\]$/);
    if (arbProp) {
      styles[arbProp[1]] = arbProp[2];
      return styles;
    }

    // ── Spacing ──────────────────────────────────────────
    const sp = raw.match(/^(p|m)(t|r|b|l|x|y)?-(.+)$/);
    if (sp) {
      const [, prop, side, val] = sp;
      const cssVal = resolveSpacing(val);
      if (!cssVal) return null;
      const cssProp = prop === "p" ? "padding" : "margin";
      if (!side) {
        styles[cssProp] = cssVal;
      } else if (side === "x") {
        styles[`${cssProp}-left`] = cssVal;
        styles[`${cssProp}-right`] = cssVal;
      } else if (side === "y") {
        styles[`${cssProp}-top`] = cssVal;
        styles[`${cssProp}-bottom`] = cssVal;
      } else {
        const map = { t: "top", r: "right", b: "bottom", l: "left" };
        styles[`${cssProp}-${map[side]}`] = cssVal;
      }
      return styles;
    }

    // ── Gap ──────────────────────────────────────────────
    const gap = raw.match(/^gap(-x|-y)?-(.+)$/);
    if (gap) {
      const val = resolveSpacing(gap[2]);
      if (!val) return null;
      if (!gap[1]) styles["gap"] = val;
      else if (gap[1] === "-x") styles["column-gap"] = val;
      else styles["row-gap"] = val;
      return styles;
    }

    // ── Position offsets ──────────────────────────────────
    const posOff = raw.match(/^(top|right|bottom|left|inset)-(.+)$/);
    if (posOff) {
      const val = resolveSpacing(posOff[2]);
      if (!val) return null;
      if (posOff[1] === "inset") {
        styles["top"] = val;
        styles["right"] = val;
        styles["bottom"] = val;
        styles["left"] = val;
      } else {
        styles[posOff[1]] = val;
      }
      return styles;
    }

    // ── Z-index ───────────────────────────────────────────
    const zi = raw.match(/^z-(.+)$/);
    if (zi) {
      const v = zi[1].match(/^\[(.+)\]$/) ? zi[1].slice(1, -1) : zi[1];
      styles["z-index"] = v;
      return styles;
    }

    // ── Colors ───────────────────────────────────────────
    const bgMatch = raw.match(/^bg-(.+)$/);
    if (bgMatch) {
      const c = resolveColor(bgMatch[1]);
      if (c) {
        styles["background-color"] = c;
        return styles;
      }
    }

    const textColorMatch = raw.match(
      /^text-(white|black|transparent|current|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)(-\d+)?(.+)?$/,
    );
    if (textColorMatch) {
      const token = raw.slice(5);
      const c = resolveColor(token);
      if (c) {
        styles["color"] = c;
        return styles;
      }
    }

    const borderColorMatch = raw.match(
      /^border-(white|black|transparent|current|slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)/,
    );
    if (borderColorMatch) {
      const token = raw.slice(7);
      const c = resolveColor(token);
      if (c) {
        styles["border-color"] = c;
        return styles;
      }
    }

    // ── Typography ───────────────────────────────────────
    const tsMatch = raw.match(
      /^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|8xl|9xl)$/,
    );
    if (tsMatch) {
      styles["font-size"] = FONT_SIZES[tsMatch[1]];
      return styles;
    }

    const fwMatch = raw.match(
      /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/,
    );
    if (fwMatch) {
      styles["font-weight"] = FONT_WEIGHTS[fwMatch[1]];
      return styles;
    }

    const lhMatch = raw.match(
      /^leading-(none|tight|snug|normal|relaxed|loose|\[.+\])$/,
    );
    if (lhMatch) {
      const v = lhMatch[1].match(/^\[(.+)\]$/)
        ? lhMatch[1].slice(1, -1)
        : LINE_HEIGHTS[lhMatch[1]];
      if (v) {
        styles["line-height"] = v;
        return styles;
      }
    }

    const lsMatch = raw.match(
      /^tracking-(tighter|tight|normal|wide|wider|widest|\[.+\])$/,
    );
    if (lsMatch) {
      const v = lsMatch[1].match(/^\[(.+)\]$/)
        ? lsMatch[1].slice(1, -1)
        : LETTER_SPACINGS[lsMatch[1]];
      if (v) {
        styles["letter-spacing"] = v;
        return styles;
      }
    }

    // Text align
    if (raw === "text-left") {
      styles["text-align"] = "left";
      return styles;
    }
    if (raw === "text-center") {
      styles["text-align"] = "center";
      return styles;
    }
    if (raw === "text-right") {
      styles["text-align"] = "right";
      return styles;
    }
    if (raw === "text-justify") {
      styles["text-align"] = "justify";
      return styles;
    }

    // Text transform
    if (raw === "uppercase") {
      styles["text-transform"] = "uppercase";
      return styles;
    }
    if (raw === "lowercase") {
      styles["text-transform"] = "lowercase";
      return styles;
    }
    if (raw === "capitalize") {
      styles["text-transform"] = "capitalize";
      return styles;
    }
    if (raw === "normal-case") {
      styles["text-transform"] = "none";
      return styles;
    }

    // Font style
    if (raw === "italic") {
      styles["font-style"] = "italic";
      return styles;
    }
    if (raw === "not-italic") {
      styles["font-style"] = "normal";
      return styles;
    }

    // Font family
    const ffMatch = raw.match(/^font-\[(.+)\]$/);
    if (ffMatch) {
      styles["font-family"] = ffMatch[1];
      return styles;
    }

    // ── Sizing ────────────────────────────────────────────
    const wMatch = raw.match(/^w-(.+)$/);
    if (wMatch) {
      const v = resolveSpacing(wMatch[1]);
      if (v) {
        styles["width"] = v;
        return styles;
      }
      if (wMatch[1] === "screen") {
        styles["width"] = "100vw";
        return styles;
      }
    }

    const hMatch = raw.match(/^h-(.+)$/);
    if (hMatch) {
      const v = resolveSpacing(hMatch[1]);
      if (v) {
        styles["height"] = v;
        return styles;
      }
      if (hMatch[1] === "screen") {
        styles["height"] = "100vh";
        return styles;
      }
    }

    const minwMatch = raw.match(/^min-w-(.+)$/);
    if (minwMatch) {
      const map = {
        full: "100%",
        min: "min-content",
        max: "max-content",
        fit: "fit-content",
      };
      const v = map[minwMatch[1]] || resolveSpacing(minwMatch[1]);
      if (v) {
        styles["min-width"] = v;
        return styles;
      }
    }

    const minhMatch = raw.match(/^min-h-(.+)$/);
    if (minhMatch) {
      const map = { full: "100%", screen: "100vh" };
      const v = map[minhMatch[1]] || resolveSpacing(minhMatch[1]);
      if (v) {
        styles["min-height"] = v;
        return styles;
      }
    }

    const maxwMatch = raw.match(
      /^max-w-(none|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl|6xl|7xl|full|screen|\[.+\])$/,
    );
    if (maxwMatch) {
      const map = {
        none: "none",
        xs: "20rem",
        sm: "24rem",
        md: "28rem",
        lg: "32rem",
        xl: "36rem",
        "2xl": "42rem",
        "3xl": "48rem",
        "4xl": "56rem",
        "5xl": "64rem",
        "6xl": "72rem",
        "7xl": "80rem",
        full: "100%",
        screen: "100vw",
      };
      const arb = maxwMatch[1].match(/^\[(.+)\]$/);
      const v = arb ? arb[1] : map[maxwMatch[1]];
      if (v) {
        styles["max-width"] = v;
        return styles;
      }
    }

    // ── Display ───────────────────────────────────────────
    const displayMap = {
      block: "block",
      "inline-block": "inline-block",
      inline: "inline",
      flex: "flex",
      "inline-flex": "inline-flex",
      grid: "grid",
      "inline-grid": "inline-grid",
      hidden: "none",
      "flow-root": "flow-root",
    };
    if (displayMap[raw] !== undefined) {
      styles["display"] = displayMap[raw];
      return styles;
    }

    // ── Flex ──────────────────────────────────────────────
    if (raw === "flex-row") {
      styles["flex-direction"] = "row";
      return styles;
    }
    if (raw === "flex-col") {
      styles["flex-direction"] = "column";
      return styles;
    }
    if (raw === "flex-wrap") {
      styles["flex-wrap"] = "wrap";
      return styles;
    }
    if (raw === "flex-nowrap") {
      styles["flex-wrap"] = "nowrap";
      return styles;
    }
    if (raw === "flex-1") {
      styles["flex"] = "1 1 0%";
      return styles;
    }
    if (raw === "flex-auto") {
      styles["flex"] = "1 1 auto";
      return styles;
    }
    if (raw === "flex-none") {
      styles["flex"] = "none";
      return styles;
    }

    const growMatch = raw.match(/^grow(-0)?$/);
    if (growMatch) {
      styles["flex-grow"] = growMatch[1] ? "0" : "1";
      return styles;
    }
    const shrinkMatch = raw.match(/^shrink(-0)?$/);
    if (shrinkMatch) {
      styles["flex-shrink"] = shrinkMatch[1] ? "0" : "1";
      return styles;
    }

    const justifyMap = {
      start: "flex-start",
      end: "flex-end",
      center: "center",
      between: "space-between",
      around: "space-around",
      evenly: "space-evenly",
      normal: "normal",
    };
    const jMatch = raw.match(/^justify-(.+)$/);
    if (jMatch && justifyMap[jMatch[1]]) {
      styles["justify-content"] = justifyMap[jMatch[1]];
      return styles;
    }

    const itemsMap = {
      start: "flex-start",
      end: "flex-end",
      center: "center",
      baseline: "baseline",
      stretch: "stretch",
    };
    const iMatch = raw.match(/^items-(.+)$/);
    if (iMatch && itemsMap[iMatch[1]]) {
      styles["align-items"] = itemsMap[iMatch[1]];
      return styles;
    }

    const selfMap = {
      auto: "auto",
      start: "flex-start",
      end: "flex-end",
      center: "center",
      stretch: "stretch",
      baseline: "baseline",
    };
    const sMatch = raw.match(/^self-(.+)$/);
    if (sMatch && selfMap[sMatch[1]]) {
      styles["align-self"] = selfMap[sMatch[1]];
      return styles;
    }

    // ── Grid ──────────────────────────────────────────────
    const colsMatch = raw.match(/^grid-cols-(\d+|\[.+\])$/);
    if (colsMatch) {
      const arb = colsMatch[1].match(/^\[(.+)\]$/);
      styles["grid-template-columns"] = arb
        ? arb[1]
        : `repeat(${colsMatch[1]}, minmax(0, 1fr))`;
      return styles;
    }
    const rowsMatch = raw.match(/^grid-rows-(\d+|\[.+\])$/);
    if (rowsMatch) {
      const arb = rowsMatch[1].match(/^\[(.+)\]$/);
      styles["grid-template-rows"] = arb
        ? arb[1]
        : `repeat(${rowsMatch[1]}, minmax(0, 1fr))`;
      return styles;
    }
    const colSpanMatch = raw.match(/^col-span-(\d+|full)$/);
    if (colSpanMatch) {
      styles["grid-column"] =
        colSpanMatch[1] === "full"
          ? "1 / -1"
          : `span ${colSpanMatch[1]} / span ${colSpanMatch[1]}`;
      return styles;
    }

    // ── Position ──────────────────────────────────────────
    const posMap = {
      static: "static",
      relative: "relative",
      absolute: "absolute",
      fixed: "fixed",
      sticky: "sticky",
    };
    if (posMap[raw]) {
      styles["position"] = posMap[raw];
      return styles;
    }

    // ── Border ────────────────────────────────────────────
    const borderMatch = raw.match(/^border(-t|-r|-b|-l)?(-(\d+|\[.+\]))?$/);
    if (borderMatch && !borderColorMatch) {
      const side = borderMatch[1];
      const widthToken = borderMatch[3];
      const arb = widthToken && widthToken.match(/^\[(.+)\]$/);
      const width = arb ? arb[1] : widthToken ? `${widthToken}px` : "1px";
      if (!side) {
        styles["border-width"] = width;
        if (!styles["border-style"]) styles["border-style"] = "solid";
      } else {
        const map = {
          "-t": "top",
          "-r": "right",
          "-b": "bottom",
          "-l": "left",
        };
        styles[`border-${map[side]}-width`] = width;
        styles[`border-${map[side]}-style`] = "solid";
      }
      return styles;
    }

    if (raw === "border-solid") {
      styles["border-style"] = "solid";
      return styles;
    }
    if (raw === "border-dashed") {
      styles["border-style"] = "dashed";
      return styles;
    }
    if (raw === "border-dotted") {
      styles["border-style"] = "dotted";
      return styles;
    }
    if (raw === "border-none") {
      styles["border-style"] = "none";
      return styles;
    }

    // ── Border Radius ─────────────────────────────────────
    const roundedMatch = raw.match(
      /^rounded(-none|-sm|-md|-lg|-xl|-2xl|-3xl|-full|(-[tblr]{1,2})?(-none|-sm|-md|-lg|-xl|-2xl|-3xl|-full)?)?$/,
    );
    if (roundedMatch) {
      const parts = raw.split("-");
      parts.shift();
      const cornerNames = {
        t: ["top-left", "top-right"],
        b: ["bottom-left", "bottom-right"],
        l: ["top-left", "bottom-left"],
        r: ["top-right", "bottom-right"],
        tl: ["top-left"],
        tr: ["top-right"],
        bl: ["bottom-left"],
        br: ["bottom-right"],
      };
      const sizeKeys = ["none", "sm", "md", "lg", "xl", "2xl", "3xl", "full"];
      let sizeKey = "DEFAULT";
      let cornerKey = null;
      for (const part of parts) {
        if (cornerNames[part]) cornerKey = part;
        if (sizeKeys.includes(part)) sizeKey = part;
      }
      const val = BORDER_RADIUS[sizeKey] || BORDER_RADIUS["DEFAULT"];
      if (cornerKey) {
        for (const corner of cornerNames[cornerKey]) {
          styles[`border-${corner}-radius`] = val;
        }
      } else {
        styles["border-radius"] = val;
      }
      return styles;
    }

    // ── Outline ───────────────────────────────────────────
    if (raw === "outline-none") {
      styles["outline"] = "2px solid transparent";
      styles["outline-offset"] = "2px";
      return styles;
    }

    // ── Opacity ───────────────────────────────────────────
    const opMatch = raw.match(/^opacity-(\d+)$/);
    if (opMatch) {
      styles["opacity"] = String(parseInt(opMatch[1]) / 100);
      return styles;
    }

    // ── Shadow ────────────────────────────────────────────
    const shadowMatch = raw.match(
      /^shadow(-sm|-md|-lg|-xl|-2xl|-inner|-none)?$/,
    );
    if (shadowMatch) {
      const key = shadowMatch[1] ? shadowMatch[1].slice(1) : "DEFAULT";
      styles["box-shadow"] = SHADOWS[key] || SHADOWS["DEFAULT"];
      return styles;
    }

    // ── Overflow ──────────────────────────────────────────
    const ovMatch = raw.match(
      /^overflow(-x|-y)?-(hidden|auto|scroll|visible|clip)$/,
    );
    if (ovMatch) {
      const prop = ovMatch[1] ? `overflow${ovMatch[1]}` : "overflow";
      styles[prop] = ovMatch[2];
      return styles;
    }

    // ── Cursor ────────────────────────────────────────────
    const cursorMatch = raw.match(/^cursor-(.+)$/);
    if (cursorMatch) {
      styles["cursor"] = cursorMatch[1];
      return styles;
    }

    // ── User Select ───────────────────────────────────────
    const selectMatch = raw.match(/^select-(none|text|all|auto)$/);
    if (selectMatch) {
      styles["user-select"] = selectMatch[1];
      return styles;
    }

    // ── Pointer events ────────────────────────────────────
    if (raw === "pointer-none") {
      styles["pointer-events"] = "none";
      return styles;
    }
    if (raw === "pointer-auto") {
      styles["pointer-events"] = "auto";
      return styles;
    }

    // ── Visibility ────────────────────────────────────────
    if (raw === "visible") {
      styles["visibility"] = "visible";
      return styles;
    }
    if (raw === "invisible") {
      styles["visibility"] = "hidden";
      return styles;
    }

    // ── Aspect Ratio ──────────────────────────────────────
    if (raw === "aspect-square") {
      styles["aspect-ratio"] = "1 / 1";
      return styles;
    }
    if (raw === "aspect-video") {
      styles["aspect-ratio"] = "16 / 9";
      return styles;
    }

    // ── Object Fit ────────────────────────────────────────
    const objMatch = raw.match(/^object-(cover|contain|fill|none|scale-down)$/);
    if (objMatch) {
      styles["object-fit"] = objMatch[1];
      return styles;
    }

    // ── Whitespace ────────────────────────────────────────
    const wsMatch = raw.match(
      /^whitespace-(normal|nowrap|pre|pre-wrap|pre-line)$/,
    );
    if (wsMatch) {
      styles["white-space"] = wsMatch[1];
      return styles;
    }

    // ── Text overflow / break ─────────────────────────────
    if (raw === "truncate") {
      styles["overflow"] = "hidden";
      styles["text-overflow"] = "ellipsis";
      styles["white-space"] = "nowrap";
      return styles;
    }
    if (raw === "break-words") {
      styles["overflow-wrap"] = "break-word";
      return styles;
    }
    if (raw === "break-all") {
      styles["word-break"] = "break-all";
      return styles;
    }

    // ── Transition ────────────────────────────────────────
    if (raw === "transition") {
      styles["transition"] =
        "color 150ms ease, background-color 150ms ease, border-color 150ms ease, opacity 150ms ease, box-shadow 150ms ease, transform 150ms ease";
      return styles;
    }
    if (raw === "transition-none") {
      styles["transition"] = "none";
      return styles;
    }

    // ── Transform / Scale ─────────────────────────────────
    const scaleMatch = raw.match(/^scale-(.+)$/);
    if (scaleMatch && SCALES[scaleMatch[1]]) {
      styles["transform"] = `scale(${SCALES[scaleMatch[1]]})`;
      return styles;
    }

    // ── Rotate ────────────────────────────────────────────
    const rotateMatch = raw.match(/^rotate-\[(.+)\]$/);
    if (rotateMatch) {
      styles["transform"] = `rotate(${rotateMatch[1]})`;
      return styles;
    }

    // ── Translate ─────────────────────────────────────────
    const txMatch = raw.match(/^translate-x-(.+)$/);
    if (txMatch) {
      const v = resolveSpacing(txMatch[1]);
      if (v) {
        styles["transform"] = `translateX(${v})`;
        return styles;
      }
    }
    const tyMatch = raw.match(/^translate-y-(.+)$/);
    if (tyMatch) {
      const v = resolveSpacing(tyMatch[1]);
      if (v) {
        styles["transform"] = `translateY(${v})`;
        return styles;
      }
    }

    // ── Ring (focus ring) ─────────────────────────────────
    const ringMatch = raw.match(/^ring(-(\d+))?$/);
    if (ringMatch) {
      const width = ringMatch[2] || "3";
      styles["box-shadow"] = `0 0 0 ${width}px rgb(59 130 246 / 0.5)`;
      return styles;
    }

    // ── Decoration ────────────────────────────────────────
    if (raw === "underline") {
      styles["text-decoration-line"] = "underline";
      return styles;
    }
    if (raw === "line-through") {
      styles["text-decoration-line"] = "line-through";
      return styles;
    }
    if (raw === "no-underline") {
      styles["text-decoration-line"] = "none";
      return styles;
    }

    return null;
  }

  var _darkSheet = null;
  var _darkRules = {};

  function getDarkSheet() {
    if (!_darkSheet) {
      _darkSheet = document.createElement("style");
      _darkSheet.setAttribute("data-nx-dark", "");
      document.head.appendChild(_darkSheet);
    }
    return _darkSheet;
  }

  function escapeCSSClass(cls) {
    return cls.replace(/([:\[\].#!])/g, "\\$1");
  }

  // Inject a dark mode CSS rule for a given class + style map
  function injectDarkRule(cls, styleMap) {
    var sheet = getDarkSheet();
    var escaped = escapeCSSClass(cls);
    var selectors = [
      ":root[data-theme='dark'] ." + escaped,
      "body[data-theme='dark'] ." + escaped,
      "@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) ." +
        escaped +
        " { " +
        Object.keys(styleMap)
          .map(function (p) {
            return p + ": " + styleMap[p] + " !important";
          })
          .join("; ") +
        " } }",
    ];
    var declarations = Object.keys(styleMap)
      .map(function (p) {
        return p + ": " + styleMap[p] + " !important";
      })
      .join("; ");

    // Inject data-theme based rules (not duplicates)
    selectors.slice(0, 2).forEach(function (sel) {
      var ruleKey = sel + "{" + declarations + "}";
      if (_darkRules[ruleKey]) return;
      _darkRules[ruleKey] = true;
      try {
        sheet.sheet.insertRule(
          sel + " { " + declarations + " }",
          sheet.sheet.cssRules.length,
        );
      } catch (e) {
        sheet.textContent += sel + " { " + declarations + " }\n";
      }
    });

    // Inject prefers-color-scheme rule
    var mediaRule = selectors[2];
    if (!_darkRules[mediaRule]) {
      _darkRules[mediaRule] = true;
      try {
        sheet.sheet.insertRule(mediaRule, sheet.sheet.cssRules.length);
      } catch (e) {
        sheet.textContent += mediaRule + "\n";
      }
    }
  }

  // ─── Core Engine ──────────────────────────────────────────────────────────
  function apply(root) {
    root = root || document;
    var allElements = root.querySelectorAll
      ? root.querySelectorAll("*")
      : document.querySelectorAll("*");

    allElements.forEach(function (el) {
      var classes = Array.from(el.classList);

      var nxClasses = classes.filter(function (c) {
        return c.startsWith("nx-");
      });
      nxClasses.forEach(function (cls) {
        var styleMap = parseClass(cls);
        if (!styleMap) return;
        Object.keys(styleMap).forEach(function (prop) {
          el.style.setProperty(prop, styleMap[prop]);
        });
        el.classList.remove(cls);
      });

      var darkClasses = classes.filter(function (c) {
        return c.startsWith("dark:nx-");
      });
      darkClasses.forEach(function (cls) {
        var nxCls = cls.slice(5); // strip 'dark:' → nx-*
        var styleMap = parseClass(nxCls);
        if (!styleMap) return;
        injectDarkRule(cls, styleMap);
      });
    });
  }

  // ─── Watch for Dynamic Changes ────────────────────────────────────────────
  function observe(root) {
    root = root || document.body;
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        if (m.type === "childList") {
          m.addedNodes.forEach(function (node) {
            if (node.nodeType === 1) apply(node);
          });
        }
        if (m.type === "attributes" && m.attributeName === "class") {
          var el = m.target;
          var classes = Array.from(el.classList);

          var nxClasses = classes.filter(function (c) {
            return c.startsWith("nx-");
          });
          nxClasses.forEach(function (cls) {
            var styleMap = parseClass(cls);
            if (!styleMap) return;
            Object.keys(styleMap).forEach(function (prop) {
              el.style.setProperty(prop, styleMap[prop]);
            });
            el.classList.remove(cls);
          });

          var darkClasses = classes.filter(function (c) {
            return c.startsWith("dark:nx-");
          });
          darkClasses.forEach(function (cls) {
            var nxCls = cls.slice(5);
            var styleMap = parseClass(nxCls);
            if (!styleMap) return;
            injectDarkRule(cls, styleMap);
          });
        }
      });
    });
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"],
    });
    return observer;
  }

  // ─── Public API ───────────────────────────────────────────────────────────
  window.NX = {
    apply: apply,
    observe: observe,
    parse: parseClass,
    version: "1.1.0",
    prefix: "nx-",
    /**
     * Programmatically switch dark mode.
     * @param {boolean|'auto'} enabled - true = dark, false = light, 'auto' = follow system
     */
    setDarkMode: function (enabled) {
      if (enabled === "auto") {
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.setAttribute(
          "data-theme",
          enabled ? "dark" : "light",
        );
      }
    },
    /**
     * Returns the current effective theme: 'dark' or 'light'.
     */
    getTheme: function () {
      var attr = document.documentElement.getAttribute("data-theme");
      if (attr) return attr;
      return window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    },
  };

  // Auto-apply on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      apply();
      observe();
    });
  } else {
    apply();
    observe();
  }
})();
