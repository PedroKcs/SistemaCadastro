import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/components/**/*.{js,vue,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/plugins/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue',
  ],
  theme: {
    extend: {
      colors: {
        // Cores Semânticas
        primary: {
          50: '#E3F2FD',
          100: '#BBDEFB',
          200: '#90CAF9',
          300: '#64B5F6',
          400: '#42A5F5',
          500: '#1E88E5',
          600: '#1976D2',
          700: '#1565C0',
          800: '#0D47A1',
          900: '#0D3B8F',
        },
        secondary: {
          50: '#F5F5F5',
          100: '#EEEEEE',
          200: '#E0E0E0',
          300: '#BDBDBD',
          400: '#9E9E9E',
          500: '#757575',
          600: '#616161',
          700: '#424242',
          800: '#212121',
          900: '#0F0F0F',
        },
        background: {
          light: '#FFFFFF',
          default: '#F5F5F5',
          dark: '#0F0F0F',
        },
        surface: {
          light: '#FFFFFF',
          default: '#FAFAFA',
          dark: '#1E1E1E',
        },
        text: {
          primary: '#0F0F0F',
          secondary: '#616161',
          tertiary: '#9E9E9E',
          inverse: '#FFFFFF',
        },
        border: {
          light: '#E0E0E0',
          default: '#BDBDBD',
          dark: '#424242',
        },
        success: {
          50: '#E8F5E9',
          100: '#C8E6C9',
          500: '#4CAF50',
          700: '#388E3C',
          900: '#1B5E20',
        },
        warning: {
          50: '#FFF3E0',
          100: '#FFE0B2',
          500: '#FF9800',
          700: '#F57C00',
          900: '#E65100',
        },
        error: {
          50: '#FFEBEE',
          100: '#FFCDD2',
          500: '#F44336',
          700: '#D32F2F',
          900: '#B71C1C',
        },
        info: {
          50: '#E1F5FE',
          100: '#B3E5FC',
          500: '#03A9F4',
          700: '#0288D1',
          900: '#01579B',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
