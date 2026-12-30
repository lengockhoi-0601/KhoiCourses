
export const COLORS = {
  background: '#F8F7F4',
  surface: '#FFFFFF',
  primary: '#292524',
  secondary: '#44403C',
  muted: '#78716C',
  border: '#E7E5E4',
  soft: '#EDEBE7',

  success: '#39866B',
  successLight: '#E3EDE6',

  error: '#DC2626',
  errorLight: '#FEE2E2',

  warning: '#C49A58',

  programming: '#E3E9E1',
  design: '#EFE2D6',
  database: '#DCE6ED',
  tools: '#F1E8CE',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};

export const SHADOW = {
  shadowColor: '#292524',
  shadowOffset: {
    width: 0,
    height: 3,
  },
  shadowOpacity: 0.06,
  shadowRadius: 8,
  elevation: 2,
};

export const CATEGORY_COLORS = {
  'Lập trình': COLORS.programming,
  'Thiết kế': COLORS.design,
  'Dữ liệu': COLORS.database,
  'Công cụ': COLORS.tools,
};

export const THEME = {
  colors: COLORS,
  spacing: SPACING,
  radius: RADIUS,
  shadow: SHADOW,
};
