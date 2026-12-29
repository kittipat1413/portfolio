import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: {
        // Room for the hero text beside the face: desktops, and smaller windows that are wider than tall
        side: { raw: '(min-width: 1024px), (min-width: 768px) and (min-aspect-ratio: 11 / 10)' },
      },
      fontFamily: {
        // San Francisco on Apple devices, Inter everywhere else.
        sans: ['-apple-system', 'BlinkMacSystemFont', 'var(--font-inter)', 'Segoe UI', 'Noto Sans Thai', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.625rem',
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: 'hsl(var(--card))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        'user-b': {
          DEFAULT: 'hsl(var(--user-b))',
          foreground: 'hsl(var(--user-b-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
    },
  },
};
export default config;
