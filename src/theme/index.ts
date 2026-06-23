export const colors = {
  // Primary palette 
  primary: '#7d50a0',      
  accent: '#f56e41',      

  // Secondary palette 
  green: '#64c39c',
  yellow: '#ffdc00',
  blue: '#7ed3f6',
  gray: '#6e6e6e',

  // Neutrals
  white: '#ffffff',
  background: '#f5f5f7',
  surface: '#ffffff',
  border: '#e8e8e8',
  textPrimary: '#1a1a1a',
  textSecondary: '#6e6e6e',
  textTertiary: '#999999',

  // Semantic
  success: '#64c39c',     
  warning: '#ffdc00',     
  error: '#f56e41',       
  info: '#7ed3f6',         
};

export const fonts = {
  light: 'Geologica_300Light',
  regular: 'Geologica_400Regular',
  medium: 'Geologica_500Medium',
  bold: 'Geologica_700Bold',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const fontSizes = {
  xxs: 10,
  xs: 11,
  sm: 12,
  md: 13,
  base: 14,
  body: 15,
  lg: 16,
  xl: 17,
  xxl: 18,
  title: 20,
  h2: 22,
  h1: 28,
  display: 40,
};

export const borderRadius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 20,
  full: 999,
};

export const commonStyles = {
  screenContainer: {
    flex: 1 as const,
    backgroundColor: colors.background,
  },
};

export const typography = {
  h1: { fontFamily: fonts.bold, fontSize: fontSizes.h1, lineHeight: 34 },
  h2: { fontFamily: fonts.bold, fontSize: fontSizes.h2, lineHeight: 28 },
  h3: { fontFamily: fonts.medium, fontSize: fontSizes.xxl, lineHeight: 24 },
  body: { fontFamily: fonts.light, fontSize: fontSizes.body, lineHeight: 22 },
  bodyMedium: { fontFamily: fonts.medium, fontSize: fontSizes.body, lineHeight: 22 },
  caption: { fontFamily: fonts.light, fontSize: fontSizes.md, lineHeight: 18 },
  captionMedium: { fontFamily: fonts.medium, fontSize: fontSizes.md, lineHeight: 18 },
  small: { fontFamily: fonts.light, fontSize: fontSizes.xs, lineHeight: 16 },
} as const;
