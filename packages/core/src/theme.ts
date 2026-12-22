/**
 * Theme system for crfrsr Design System
 */

import { ColorMode, ColorPalette, getColors } from './colors';

/**
 * A length token. Numbers are px on every platform. Strings are CSS values
 * (`var(--space-4)`, `1.5rem`) and only the web understands them, so a theme
 * that may hold one is `Theme<CssLength>`; the default `Theme` stays numeric.
 */
export type CssLength = number | string;

export type SpacingStep =
  | '2xs'
  | 'xs'
  | 'xs-plus'
  | 'sm'
  | 'sm-plus'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl';

export type ControlSize = 'sm' | 'md' | 'lg';

/**
 * Box sizes of the web controls. Every entry is optional: an unset one keeps the
 * default in `themeToCssVariables` (heights in rem, paddings following the
 * spacing scale).
 */
export interface ControlTokens<L extends CssLength = number> {
  /** Shared by Button and Input, so the two line up; `md` also sizes icon buttons. */
  height: Partial<Record<ControlSize, L>>;
  buttonPaddingX: Partial<Record<ControlSize, L>>;
  inputPaddingX: Partial<Record<ControlSize, L>>;
}

export interface Theme<L extends CssLength = number> {
  mode: ColorMode;
  colors: ColorPalette;
  typography: {
    fontFamily: {
      base: string;
      mono: string;
    };
    fontSize: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      '2xl': string;
      '3xl': string;
      '4xl': string;
    };
    fontWeight: {
      normal: number;
      medium: number;
      semibold: number;
      bold: number;
    };
    lineHeight: {
      tight: number;
      normal: number;
      relaxed: number;
    };
  };
  spacing: Record<SpacingStep, L>;
  control: ControlTokens<L>;
  radius: {
    sm: string;
    md: string;
    lg: string;
    full: string;
  };
  shadow: {
    sm: string;
    md: string;
  };
}

export const defaultTheme: Theme = {
  mode: 'light',
  colors: getColors('light'),
  typography: {
    fontFamily: {
      base: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      mono: 'Menlo, Monaco, "Courier New", monospace',
    },
    fontSize: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      base: '1rem',     // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem',  // 36px
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  spacing: {
    '2xs': 2,
    xs: 4,
    'xs-plus': 6,
    sm: 8,
    'sm-plus': 12,
    md: 16,
    lg: 24,
    xl: 32,
    '2xl': 48,
  },
  control: {
    height: {},
    buttonPaddingX: {},
    inputPaddingX: {},
  },
  radius: {
    sm: '0.25rem',   // 4px
    md: '0.375rem',  // 6px
    lg: '0.5rem',    // 8px
    full: '9999px',
  },
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  },
};

/**
 * Per-app theme customization. Every field is optional and merged over the
 * defaults; colors are overridden per mode so an app can restyle light and dark
 * independently. Apps mount the shared ThemeProvider with one of these — they
 * should never build their own provider.
 */
export interface ThemeOverrides<L extends CssLength = CssLength> {
  colors?: Partial<Record<ColorMode, Partial<ColorPalette>>>;
  typography?: {
    fontFamily?: Partial<Theme['typography']['fontFamily']>;
    fontSize?: Partial<Theme['typography']['fontSize']>;
    fontWeight?: Partial<Theme['typography']['fontWeight']>;
    lineHeight?: Partial<Theme['typography']['lineHeight']>;
  };
  spacing?: Partial<Theme<L>['spacing']>;
  control?: Partial<ControlTokens<L>>;
  radius?: Partial<Theme['radius']>;
  shadow?: Partial<Theme['shadow']>;
}

export function createTheme(mode?: ColorMode, overrides?: ThemeOverrides<number>): Theme;
export function createTheme(mode?: ColorMode, overrides?: ThemeOverrides): Theme<CssLength>;
export function createTheme(
  mode: ColorMode = 'light',
  overrides?: ThemeOverrides
): Theme<CssLength> {
  const base = defaultTheme;
  return {
    mode,
    colors: { ...getColors(mode), ...overrides?.colors?.[mode] },
    typography: {
      fontFamily: { ...base.typography.fontFamily, ...overrides?.typography?.fontFamily },
      fontSize: { ...base.typography.fontSize, ...overrides?.typography?.fontSize },
      fontWeight: { ...base.typography.fontWeight, ...overrides?.typography?.fontWeight },
      lineHeight: { ...base.typography.lineHeight, ...overrides?.typography?.lineHeight },
    },
    spacing: { ...base.spacing, ...overrides?.spacing },
    control: {
      height: { ...base.control.height, ...overrides?.control?.height },
      buttonPaddingX: { ...base.control.buttonPaddingX, ...overrides?.control?.buttonPaddingX },
      inputPaddingX: { ...base.control.inputPaddingX, ...overrides?.control?.inputPaddingX },
    },
    radius: { ...base.radius, ...overrides?.radius },
    shadow: { ...base.shadow, ...overrides?.shadow },
  };
}

