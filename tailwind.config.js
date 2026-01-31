/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            colors: {
                // Dark theme colors - HSL format with proper scales
                // Background scale (10 shades)
                'bg': {
                    'primary': 'hsl(0, 0%, 5%)',
                    'secondary': 'hsl(0, 0%, 8%)',
                    'tertiary': 'hsl(0, 0%, 10%)',
                    'card': 'hsl(0, 0%, 12%)',
                    'hover': 'hsl(0, 0%, 15%)',
                    'active': 'hsl(0, 0%, 18%)',
                    'elevated': 'hsl(0, 0%, 20%)',
                    'input': 'hsl(0, 0%, 14%)',
                },
                // Border scale
                'border': {
                    DEFAULT: 'hsl(0, 0%, 16%)',
                    'light': 'hsl(0, 0%, 20%)',
                    'dark': 'hsl(0, 0%, 12%)',
                    'focus': 'hsl(205, 100%, 50%)',
                },
                // Text scale
                'text': {
                    'primary': 'hsl(0, 0%, 100%)',
                    'secondary': 'hsl(210, 10%, 70%)',
                    'tertiary': 'hsl(210, 8%, 55%)',
                    'muted': 'hsl(210, 6%, 45%)',
                    'disabled': 'hsl(210, 4%, 35%)',
                },
                // Green scale
                'green': {
                    50: 'hsl(152, 68%, 96%)',
                    100: 'hsl(154, 75%, 87%)',
                    200: 'hsl(156, 73%, 74%)',
                    300: 'hsl(158, 58%, 62%)',
                    400: 'hsl(160, 51%, 49%)',
                    500: 'hsl(162, 63%, 41%)',
                    600: 'hsl(164, 71%, 34%)',
                    700: 'hsl(166, 72%, 28%)',
                    800: 'hsl(168, 80%, 23%)',
                    900: 'hsl(170, 97%, 15%)',
                },
                // Red scale
                'red': {
                    50: 'hsl(360, 100%, 97%)',
                    100: 'hsl(360, 82%, 89%)',
                    200: 'hsl(360, 77%, 78%)',
                    300: 'hsl(360, 71%, 66%)',
                    400: 'hsl(360, 64%, 55%)',
                    500: 'hsl(360, 67%, 44%)',
                    600: 'hsl(360, 72%, 38%)',
                    700: 'hsl(360, 79%, 32%)',
                    800: 'hsl(360, 85%, 25%)',
                    900: 'hsl(360, 92%, 20%)',
                },
                // Blue scale
                'blue': {
                    50: 'hsl(205, 79%, 92%)',
                    100: 'hsl(205, 97%, 85%)',
                    200: 'hsl(205, 84%, 74%)',
                    300: 'hsl(205, 74%, 65%)',
                    400: 'hsl(205, 65%, 55%)',
                    500: 'hsl(205, 67%, 45%)',
                    600: 'hsl(205, 76%, 39%)',
                    700: 'hsl(205, 82%, 33%)',
                    800: 'hsl(205, 87%, 29%)',
                    900: 'hsl(205, 100%, 21%)',
                },
                // Yellow scale
                'yellow': {
                    50: 'hsl(49, 100%, 96%)',
                    100: 'hsl(48, 100%, 88%)',
                    200: 'hsl(48, 95%, 76%)',
                    300: 'hsl(48, 94%, 68%)',
                    400: 'hsl(44, 92%, 63%)',
                    500: 'hsl(42, 87%, 55%)',
                    600: 'hsl(36, 77%, 49%)',
                    700: 'hsl(29, 80%, 44%)',
                    800: 'hsl(22, 82%, 39%)',
                    900: 'hsl(15, 86%, 30%)',
                },
                // Purple scale
                'purple': {
                    50: 'hsl(262, 61%, 93%)',
                    100: 'hsl(261, 68%, 84%)',
                    200: 'hsl(261, 54%, 68%)',
                    300: 'hsl(261, 47%, 58%)',
                    400: 'hsl(262, 43%, 51%)',
                    500: 'hsl(262, 48%, 46%)',
                    600: 'hsl(262, 60%, 38%)',
                    700: 'hsl(262, 69%, 31%)',
                    800: 'hsl(262, 72%, 25%)',
                    100: 'hsl(263, 85%, 18%)',
                },
                // Cyan scale
                'cyan': {
                    50: 'hsl(186, 100%, 94%)',
                    100: 'hsl(185, 94%, 87%)',
                    200: 'hsl(184, 80%, 74%)',
                    300: 'hsl(184, 65%, 59%)',
                    400: 'hsl(185, 57%, 50%)',
                    500: 'hsl(185, 62%, 45%)',
                    600: 'hsl(184, 77%, 34%)',
                    700: 'hsl(185, 81%, 29%)',
                    800: 'hsl(185, 84%, 25%)',
                    900: 'hsl(184, 91%, 17%)',
                },
            },
            fontSize: {
                'xs': ['0.75rem', { lineHeight: '1.5' }],
                'sm': ['0.875rem', { lineHeight: '1.5' }],
                'base': ['1rem', { lineHeight: '1.6' }],
                'lg': ['1.125rem', { lineHeight: '1.5' }],
                'xl': ['1.25rem', { lineHeight: '1.4' }],
                '2xl': ['1.5rem', { lineHeight: '1.35' }],
                '3xl': ['1.875rem', { lineHeight: '1.3' }],
                '4xl': ['2.25rem', { lineHeight: '1.2' }],
                '5xl': ['3rem', { lineHeight: '1.1' }],
            },
            fontFamily: {
                'sans': ['Inter', 'IBM Plex Sans Arabic', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
                'serif': ['Georgia', 'IBM Plex Sans Arabic', 'serif'],
                'mono': ['JetBrains Mono', 'Menlo', 'Monaco', 'monospace'],
                'arabic': ['IBM Plex Sans Arabic', 'sans-serif']
            },
            boxShadow: {
                'sm': '0 1px 2px 0 hsla(0, 0%, 0%, 0.3)',
                'DEFAULT': '0 1px 3px 0 hsla(0, 0%, 0%, 0.4), 0 1px 2px -1px hsla(0, 0%, 0%, 0.4)',
                'md': '0 4px 6px -1px hsla(0, 0%, 0%, 0.4), 0 2px 4px -2px hsla(0, 0%, 0%, 0.4)',
                'lg': '0 10px 15px -3px hsla(0, 0%, 0%, 0.4), 0 4px 6px -4px hsla(0, 0%, 0%, 0.4)',
                'glow-blue': '0 0 20px hsla(205, 100%, 50%, 0.3)',
                'glow-green': '0 0 20px hsla(162, 63%, 41%, 0.3)',
                'glow-red': '0 0 20px hsla(360, 67%, 44%, 0.3)',
            },
        }
    },
    plugins: []
}
