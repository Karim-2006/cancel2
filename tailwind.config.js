export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "bannerorange-100": "var(--bannerorange-100)",
        "bannerorange-400": "var(--bannerorange-400)",
        "bannerpurple-700": "var(--bannerpurple-700)",
        "greygrey-40": "var(--greygrey-40)",
        textblack: "var(--textblack)",
        "typographyblack-90": "var(--typographyblack-90)",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      fontFamily: {
        "heading-h10-20px-medium": "var(--heading-h10-20px-medium-font-family)",
        "heading-h8-28px-medium": "var(--heading-h8-28px-medium-font-family)",
        "heading-h9-24px-medium": "var(--heading-h9-24px-medium-font-family)",
        "sub-heading-SH-12-regular-14":
          "var(--sub-heading-SH-12-regular-14-font-family)",
        "sub-heading-SH-14-medium-17":
          "var(--sub-heading-SH-14-medium-17-font-family)",
        "sub-heading-SH-16-medium-19":
          "var(--sub-heading-SH-16-medium-19-font-family)",
        "subheadings-sh3-18px-medium":
          "var(--subheadings-sh3-18px-medium-font-family)",
        "subheadings-sh5-16px-medium":
          "var(--subheadings-sh5-16px-medium-font-family)",
        "subheadings-sh5-16px-regular":
          "var(--subheadings-sh5-16px-regular-font-family)",
        "subheadings-sh6-14px-medium":
          "var(--subheadings-sh6-14px-medium-font-family)",
        "subheadings-sh7-14px-regular":
          "var(--subheadings-sh7-14px-regular-font-family)",
        "subheadings-sh8-12px-medium":
          "var(--subheadings-sh8-12px-medium-font-family)",
        sans: [
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
  },
  plugins: [],
  darkMode: ["class"],
};
