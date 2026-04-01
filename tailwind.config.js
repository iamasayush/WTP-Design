module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        light: {
          bg: '#FFFFFF',
          card: '#FFFFFF',
          primary: '#9333EA',
          secondary: '#EC4899',
          accent: '#F59E0B',
          textPrimary: '#1F2937',
          textSecondary: '#6B7280',
          border: '#E5E7EB',
          success: '#10B981',
        },
        dark: {
          bg: '#0A0A0A',
          card: '#16213E',
          primary: '#00D9FF',
          secondary: '#FF006E',
          accent: '#B500FF',
          textPrimary: '#FFFFFF',
          textSecondary: '#E0E0E0',
          border: '#2D2D3D',
          success: '#39FF14',
        },
      },
      backgroundColor: {
        'light-bg': '#FFFFFF',
        'dark-bg': '#0A0A0A',
        'light-card': '#FFFFFF',
        'dark-card': '#16213E',
      },
      textColor: {
        'light-primary': '#1F2937',
        'light-secondary': '#6B7280',
        'dark-primary': '#FFFFFF',
        'dark-secondary': '#E0E0E0',
      },
      borderColor: {
        'light-border': '#E5E7EB',
        'dark-border': '#2D2D3D',
      },
    },
  },
  plugins: [],
};