"use client";
import { tw } from "tailwind-styled-v4";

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

export const Card = tw.div({
  base: "rounded-xl bg-white shadow-md overflow-hidden",
  sub: {
    header: "px-6 py-4 border-b font-semibold",  // → <header> otomatis
    body: "px-6 py-4",                            // → <span> (bukan semantic tag)
    footer: "px-6 py-4 border-t text-sm",         // → <footer> otomatis
    section: { content: "px-6 py-4" },            // → <section> pakai nested format
    action: "mt-4 flex gap-2",                    // → <span>
  },
  states: {
    selected: "ring-2 ring-blue-500",
    disabled: "opacity-50 pointer-events-none",
  }
})
