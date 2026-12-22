/**
 * CSS custom-property contract for the crfrsr Design System.
 *
 * This is the single source of truth for the `--crfrsr-*` variables that the
 * shipped component CSS reads. `ThemeProvider` applies these at runtime for the
 * active mode; the static defaults in `tokens.css` mirror the light/dark output
 * of this function (keep them in sync when the palette changes).
 */

import { ColorMode } from './colors';
import { CssLength, Theme, ThemeOverrides, createTheme } from './theme';

/** A length token as CSS: numbers are px, strings are passed through. */
export function toCssLength(value: CssLength): string {
  if (typeof value === 'number' ? !Number.isFinite(value) : value.trim() === '') {
    throw new Error(`Invalid length token: ${JSON.stringify(value)}`);
  }
  return typeof value === 'number' ? `${value}px` : value;
}

/** Convenience wrapper: build a (possibly overridden) theme, then map it to vars. */
export function getCssVariables(
  mode: ColorMode = 'light',
  overrides?: ThemeOverrides
): Record<string, string> {
  return themeToCssVariables(createTheme(mode, overrides));
}

/** Maps a resolved Theme to the --crfrsr-* variables the shipped CSS reads. */
export function themeToCssVariables(theme: Theme<CssLength>): Record<string, string> {
  const s = theme.spacing;
  const { height, buttonPaddingX, inputPaddingX } = theme.control;
  const c = theme.colors;
  const t = theme.typography;

  return {
    // Colors
    '--crfrsr-color-primary': c.primary,
    '--crfrsr-color-primary-light': c.primaryLight,
    '--crfrsr-color-primary-dark': c.primaryDark,
    '--crfrsr-color-text-on-primary': c.textOnPrimary,
    '--crfrsr-color-secondary': c.secondary,
    '--crfrsr-color-secondary-light': c.secondaryLight,
    '--crfrsr-color-secondary-dark': c.secondaryDark,
    '--crfrsr-color-success': c.success,
    '--crfrsr-color-warning': c.warning,
    '--crfrsr-color-error': c.error,
    '--crfrsr-color-info': c.info,
    '--crfrsr-color-background': c.background,
    '--crfrsr-color-surface': c.surface,
    '--crfrsr-color-surface-hover': c.surfaceHover,
    '--crfrsr-color-text': c.text,
    '--crfrsr-color-text-secondary': c.textSecondary,
    '--crfrsr-color-text-disabled': c.textDisabled,
    '--crfrsr-color-border': c.border,
    '--crfrsr-color-divider': c.divider,
    '--crfrsr-color-focus-ring': c.focusRing,
    '--crfrsr-color-overlay': c.overlay,

    // Typography
    '--crfrsr-font-family-base': t.fontFamily.base,
    '--crfrsr-font-family-mono': t.fontFamily.mono,
    '--crfrsr-font-size-xs': t.fontSize.xs,
    '--crfrsr-font-size-sm': t.fontSize.sm,
    '--crfrsr-font-size-base': t.fontSize.base,
    '--crfrsr-font-size-lg': t.fontSize.lg,
    '--crfrsr-font-size-xl': t.fontSize.xl,
    '--crfrsr-font-size-2xl': t.fontSize['2xl'],
    '--crfrsr-font-size-3xl': t.fontSize['3xl'],
    '--crfrsr-font-size-4xl': t.fontSize['4xl'],
    '--crfrsr-font-weight-normal': String(t.fontWeight.normal),
    '--crfrsr-font-weight-medium': String(t.fontWeight.medium),
    '--crfrsr-font-weight-semibold': String(t.fontWeight.semibold),
    '--crfrsr-font-weight-bold': String(t.fontWeight.bold),
    '--crfrsr-line-height-tight': String(t.lineHeight.tight),
    '--crfrsr-line-height-normal': String(t.lineHeight.normal),
    '--crfrsr-line-height-relaxed': String(t.lineHeight.relaxed),

    // Radius
    '--crfrsr-radius-sm': theme.radius.sm,
    '--crfrsr-radius-md': theme.radius.md,
    '--crfrsr-radius-lg': theme.radius.lg,
    '--crfrsr-radius-full': theme.radius.full,

    // Spacing
    '--crfrsr-spacing-2xs': toCssLength(s['2xs']),
    '--crfrsr-spacing-xs': toCssLength(s.xs),
    '--crfrsr-spacing-xs-plus': toCssLength(s['xs-plus']),
    '--crfrsr-spacing-sm': toCssLength(s.sm),
    '--crfrsr-spacing-sm-plus': toCssLength(s['sm-plus']),
    '--crfrsr-spacing-md': toCssLength(s.md),
    '--crfrsr-spacing-lg': toCssLength(s.lg),
    '--crfrsr-spacing-xl': toCssLength(s.xl),
    '--crfrsr-spacing-2xl': toCssLength(s['2xl']),

    // Control sizes. An unset padding follows its spacing step, through var(),
    // so a stylesheet that redefines the step moves the control too.
    '--crfrsr-control-height-sm': toCssLength(height.sm ?? '1.75rem'),
    '--crfrsr-control-height-md': toCssLength(height.md ?? '2rem'),
    '--crfrsr-control-height-lg': toCssLength(height.lg ?? '2.5rem'),
    '--crfrsr-button-padding-x-sm': toCssLength(buttonPaddingX.sm ?? 'var(--crfrsr-spacing-sm-plus)'),
    '--crfrsr-button-padding-x-md': toCssLength(buttonPaddingX.md ?? 'var(--crfrsr-spacing-md)'),
    '--crfrsr-button-padding-x-lg': toCssLength(buttonPaddingX.lg ?? 'var(--crfrsr-spacing-lg)'),
    '--crfrsr-input-padding-x-sm': toCssLength(inputPaddingX.sm ?? 'var(--crfrsr-spacing-xs-plus)'),
    '--crfrsr-input-padding-x-md': toCssLength(inputPaddingX.md ?? 'var(--crfrsr-spacing-sm)'),
    '--crfrsr-input-padding-x-lg': toCssLength(inputPaddingX.lg ?? 'var(--crfrsr-spacing-sm-plus)'),

    // Shadow
    '--crfrsr-shadow-sm': theme.shadow.sm,
    '--crfrsr-shadow-md': theme.shadow.md,
  };
}
