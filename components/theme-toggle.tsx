"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="relative isolate flex size-11 items-center justify-center rounded before:absolute before:inset-1.5 before:-z-10 before:rounded before:transition-colors before:duration-200 hover:before:bg-panel"
    >
      <span className="sr-only">Toggle dark mode</span>
      <Sun aria-hidden="true" className="size-5 transition-transform duration-300 dark:scale-0 dark:-rotate-90" />
      <Moon
        aria-hidden="true"
        className="absolute size-5 scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0"
      />
    </button>
  )
}
