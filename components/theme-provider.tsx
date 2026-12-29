"use client"

/**
 * Looks redundant, but the layout must not import next-themes directly: it would get its own copy
 * of the library, and the theme button in the navbar would stop working.
 */
export { ThemeProvider } from "next-themes"
