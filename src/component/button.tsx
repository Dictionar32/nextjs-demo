"use client";
import { tw } from "tailwind-styled-v4";

// ─── Button ───────────────────────────────────────────────────────────────────
export const Button = tw.button({
  base: `
    inline-flex items-center justify-center gap-2
    font-medium transition-all duration-200
    rounded-full
    disabled:opacity-50 disabled:cursor-not-allowed
    focus:outline-none focus:ring-2 focus:ring-offset-2
    active:scale-95
  `,
  variants: {
    intent: {
      primary: `
        bg-foreground text-background
        hover:bg-[#383838] dark:hover:bg-[#ccc]
        focus:ring-foreground/50
      `,
      secondary: `
        bg-white text-gray-900 border border-gray-300
        hover:bg-gray-50 focus:ring-gray-500/50
        dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700
      `,
      outline: `
        bg-transparent text-foreground border-2 border-foreground
        hover:bg-foreground hover:text-background focus:ring-foreground/50
      `,
      ghost: `
        bg-transparent text-foreground
        hover:bg-gray-100 focus:ring-gray-500/50 dark:hover:bg-gray-800
      `,
    },
    size: {
      sm: "h-10 px-4 text-sm rounded-lg",
      md: "h-12 px-5 text-base",
      lg: "h-14 px-6 text-lg rounded-full",
    },
  },
  states: {
    loading: "opacity-60 cursor-wait pointer-events-none",
    fullWidth: "w-full",
  },
  defaultVariants: { intent: "primary", size: "md" },
});

// ─── Card ─────────────────────────────────────────────────────────────────────
// Format "tag:name" → render sebagai <tag>, akses via Card.name
// Contoh: "div:action" → <div>, pakai <Card.action>
export const Card = tw.div({
  base: `
    rounded-xl bg-white shadow-md overflow-hidden
    text-gray-900
  `,
  sub: {
    "header":     "px-6 py-4 border-b font-semibold text-gray-900",
    "main":       "px-6 py-4 text-gray-700 text-sm",
    "footer":     "px-6 py-4 border-t text-xs text-gray-400",
    "div:action": "px-6 py-4 flex gap-3",  // → <div>, akses: Card.action
  },
  states: {
    selected: "ring-2 ring-blue-500",
    disabled: "opacity-50 pointer-events-none",
  },
});

// ─── Layout primitives ────────────────────────────────────────────────────────
export const PageRoot = tw.div({
  base: "min-h-full bg-gray-50 flex items-center justify-center p-8",
});

export const CardStack = tw.div({
  base: "flex flex-col gap-6 w-full max-w-sm",
});