/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base plane. The site is dark-first: `void` is the page, everything
        // else is a plane lifted off it by a single hairline.
        void: "#0A0C0F",
        deck: "#101419",
        surface: {
          DEFAULT: "#161A20",
          raised: "#1D222A",
          sunken: "#0E1116",
        },
        // Type. `paper` is the warm off-white used for headings and primary
        // text; `dim` is tuned down for long-form so it does not halo on dark.
        paper: {
          DEFAULT: "#EAE7E0",
          dim: "#B4B9C2",
          faint: "#767D88",
          inverse: "#0A0C0F",
        },
        // One accent, used for action, emphasis and "live" status. Nothing
        // else on the site is allowed to be saturated.
        accent: {
          DEFAULT: "#FF6A3D",
          soft: "#FF8A5C",
          deep: "#D64E24",
          dim: "rgba(255, 106, 61, 0.12)",
        },
        line: {
          DEFAULT: "#232830",
          strong: "#333B47",
          faint: "#171B21",
        },
      },
      fontFamily: {
        display: ["var(--font-archivo)", "system-ui", "sans-serif"],
        body: ["var(--font-newsreader)", "Georgia", "serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(2.7rem, 6.2vw, 5.4rem)", { lineHeight: "0.94", letterSpacing: "-0.04em" }],
        display: ["clamp(2.3rem, 5vw, 4rem)", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
        "display-sm": ["clamp(1.8rem, 3.6vw, 2.75rem)", { lineHeight: "1.04", letterSpacing: "-0.03em" }],
        "display-xs": ["clamp(1.35rem, 2.4vw, 1.75rem)", { lineHeight: "1.14", letterSpacing: "-0.02em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.72" }],
        "body-md": ["1rem", { lineHeight: "1.7" }],
        "label-xs": ["0.6875rem", { lineHeight: "1.1", letterSpacing: "0.16em" }],
      },
      maxWidth: {
        content: "1280px",
        prose: "66ch",
        rail: "9rem",
      },
      borderRadius: {
        card: "10px",
        frame: "16px",
      },
      boxShadow: {
        plate: "0 1px 0 rgba(255,255,255,0.03) inset, 0 24px 48px -32px rgba(0,0,0,0.9)",
        lift: "0 32px 72px -36px rgba(0,0,0,0.95)",
        glow: "0 0 0 1px rgba(255,106,61,0.28), 0 18px 40px -22px rgba(255,106,61,0.35)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
        inout: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        "fade-rise": {
          from: { opacity: "0", transform: "translate3d(0, 18px, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        "sweep": {
          from: { transform: "translateX(-101%)" },
          to: { transform: "translateX(101%)" },
        },
        "marquee": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        sweep: "sweep 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite",
      },
    },
  },
  plugins: [],
};
