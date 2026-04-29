/**
 * Design System Tokens
 * Source: Figma Design System (node: 5732-149408)
 *
 * Architecture: 2-Tier
 *   Tier 1 — Primitive: Raw named values (no semantics)
 *   Tier 2 — Semantic:  Purpose-based aliases → reference Primitives only
 */

// ─────────────────────────────────────────────────────────────────────────────
// TIER 1: PRIMITIVE TOKENS
// ─────────────────────────────────────────────────────────────────────────────

export const primitive = {
  /**
   * Color palette
   * Named by hue/lightness role, not by UI purpose
   */
  color: {
    // Grayscale
    black:        '#000000',
    'gray-50':    '#f3f3f3',
    'gray-100':   '#f5f5f5',
    'gray-200':   '#e6e6e6',
    'gray-300':   '#d9d9d9',
    'gray-400':   '#b3b3b3',
    'gray-500':   '#767676',
    'gray-600':   '#5a5a5a',
    'gray-700':   '#434343',
    'gray-800':   '#2c2c2c',
    'gray-900':   '#1e1e1e',
    white:        '#ffffff',

    // Alpha black
    'black-alpha-50':  '#0c0c0d0d',
    'black-alpha-100': '#0c0c0d1a',

    // Green (positive)
    'green-100': '#ebffee',
    'green-200': '#cff7d3',
    'green-300': '#aff4c6',
    'green-500': '#14ae5c',
    'green-600': '#009951',
    'green-800': '#02542d',
    'green-900': '#024023',

    // Amber (warning)
    'amber-100': '#fffbeb',
    'amber-200': '#fff1c2',
    'amber-400': '#e8b931',
    'amber-500': '#e5a000',
    'amber-600': '#bf6a02',
    'amber-700': '#975102',
    'amber-800': '#682d03',
    'amber-900': '#522504',
    'amber-950': '#401b01',

    // Red (danger)
    'red-100': '#fee9e7',
    'red-200': '#fdd3d0',
    'red-300': '#fcb3ad',
    'red-500': '#ec221f',
    'red-600': '#c00f0c',
    'red-800': '#900b09',
  },

  /**
   * Typography scale
   * Raw size/weight values — unitless where applicable
   */
  typography: {
    // Font sizes (px)
    'size-xs':   14,
    'size-sm':   16,
    'size-md':   20,
    'size-lg':   24,
    'size-xl':   32,
    'size-2xl':  48,
    'size-3xl':  72,

    // Font weights
    'weight-regular': 400,
    'weight-semibold': 600,
    'weight-bold':    700,
  },

  /**
   * Spacing scale (px)
   */
  spacing: {
    0:     0,
    100:   4,
    200:   8,
    300:   12,
    400:   16,
    600:   24,
    800:   32,
    1600:  64,
    2400:  96,
    4000:  160,
    // Negative
    '-100':  -4,
    '-200':  -8,
    '-300':  -12,
    '-400':  -16,
    '-600':  -24,
  },

  /**
   * Border radius (px)
   */
  radius: {
    100:  4,
    200:  8,
    400:  16,
    xl:   24,
    full: 9999,
  },

  /**
   * Elevation / depth (px)
   */
  elevation: {
    '-025': -1,
    0:       0,
    '025':   1,
    100:     4,
  },

  /**
   * Stroke
   */
  stroke: {
    border: 1,
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// TIER 2: SEMANTIC TOKENS
// ─────────────────────────────────────────────────────────────────────────────

export const semantic = {
  /**
   * Color — purpose-based aliases
   * Pattern: color.<category>.<role>.<variant?>
   */
  color: {
    // ── Background ──────────────────────────────────────────────────────────
    background: {
      default:              { default: primitive.color.white,     hover: primitive.color['gray-100'] },
      defaultSecondary:     { default: primitive.color['gray-100'],  hover: primitive.color['gray-200'] },
      defaultTertiary:      { default: primitive.color['gray-300'],  hover: primitive.color['gray-400'] },
      disabled:             { default: primitive.color['gray-300'] },
      brand:                { default: primitive.color['gray-800'],  hover: primitive.color['gray-900'] },
      brandSecondary:       { default: primitive.color['gray-200'],  hover: primitive.color['gray-300'] },
      neutral:              { default: primitive.color['gray-600'],  hover: primitive.color['gray-700'] },
      neutralSecondary:     { default: primitive.color['gray-300'],  hover: primitive.color['gray-400'] },
      neutralTertiary:      { default: primitive.color['gray-200'],  hover: primitive.color['gray-300'] },
      positive:             { default: primitive.color['green-500'], hover: primitive.color['green-600'] },
      positiveSecondary:    { default: primitive.color['green-200'], hover: primitive.color['green-300'] },
      positiveTertiary:     { default: primitive.color['green-100'], hover: primitive.color['green-200'] },
      warning:              { default: primitive.color['amber-400'], hover: primitive.color['amber-500'] },
      warningSecondary:     { default: primitive.color['amber-200'] },
      warningTertiary:      { default: primitive.color['amber-100'], hover: primitive.color['amber-200'] },
      danger:               { default: primitive.color['red-500'],   hover: primitive.color['red-600'] },
      dangerSecondary:      { default: primitive.color['red-200'],   hover: primitive.color['red-300'] },
      dangerTertiary:       { default: primitive.color['red-100'],   hover: primitive.color['red-200'] },
      utilitiesScrim:       primitive.color.white,
      utilitiesBlanket:     primitive.color.black,
      utilitiesOverlay:     primitive.color.black,
      utilitiesMeasurement: primitive.color['gray-50'],
    },

    // ── Border ───────────────────────────────────────────────────────────────
    border: {
      default:         primitive.color['gray-300'],
      defaultSecondary: primitive.color['gray-500'],
      defaultTertiary:  primitive.color['gray-800'],
      disabled:         primitive.color['gray-400'],
      brand:            primitive.color['gray-800'],
      brandSecondary:   primitive.color['gray-700'],
      brandTertiary:    primitive.color['gray-500'],
      neutral:          primitive.color['gray-800'],
      neutralSecondary: primitive.color['gray-500'],
      neutralTertiary:  primitive.color['gray-400'],
      positive:         primitive.color['green-800'],
      positiveSecondary: primitive.color['green-600'],
      warning:          primitive.color['amber-900'],
      warningSecondary: primitive.color['amber-700'],
      warningTertiary:  primitive.color['amber-600'],
      danger:           primitive.color['red-800'],
      dangerSecondary:  primitive.color['red-600'],
      dangerTertiary:   primitive.color['red-500'],
      utilitiesSwatch:  primitive.color.black,
    },

    // ── Text ─────────────────────────────────────────────────────────────────
    text: {
      default:              primitive.color['gray-900'],
      defaultSecondary:     primitive.color['gray-500'],
      defaultTertiary:      primitive.color['gray-400'],
      disabled:             primitive.color['gray-400'],
      brand:                primitive.color['gray-800'],
      brandSecondary:       primitive.color['gray-700'],
      brandTertiary:        primitive.color['gray-500'],
      onBrand:              primitive.color['gray-100'],
      onBrandSecondary:     primitive.color['gray-900'],
      onBrandTertiary:      primitive.color['gray-800'],
      neutral:              primitive.color['gray-800'],
      neutralSecondary:     primitive.color['gray-600'],
      neutralTertiary:      primitive.color['gray-500'],
      onNeutral:            primitive.color['gray-50'],
      onNeutralSecondary:   primitive.color['gray-800'],
      onNeutralTertiary:    primitive.color['gray-700'],
      positive:             primitive.color['green-800'],
      positiveSecondary:    primitive.color['green-600'],
      positiveTertiary:     primitive.color['green-500'],
      onPositive:           primitive.color['green-100'],
      onPositiveSecondary:  primitive.color['green-800'],
      onPositiveTertiary:   primitive.color['green-800'],
      warning:              primitive.color['amber-900'],
      warningSecondary:     primitive.color['amber-700'],
      warningTertiary:      primitive.color['amber-600'],
      onWarning:            primitive.color['amber-950'],
      onWarningSec:         primitive.color['amber-800'],
      onWarningTer:         primitive.color['amber-900'],
      danger:               primitive.color['red-800'],
      dangerSecondary:      primitive.color['red-600'],
      dangerTertiary:       primitive.color['red-500'],
      onDanger:             primitive.color['red-100'],
      onDangerSecondary:    primitive.color['red-800'],
      onDangerTertiary:     primitive.color['red-800'],
    },

    // ── Icon ─────────────────────────────────────────────────────────────────
    icon: {
      default:              primitive.color['gray-900'],
      defaultSecondary:     primitive.color['gray-500'],
      defaultTertiary:      primitive.color['gray-400'],
      disabled:             primitive.color['gray-400'],
      brand:                primitive.color['gray-800'],
      brandSecondary:       primitive.color['gray-700'],
      onBrand:              primitive.color['gray-100'],
      onBrandSecondary:     primitive.color['gray-900'],
      onBrandTertiary:      primitive.color['gray-800'],
      neutral:              primitive.color['gray-800'],
      neutralSecondary:     primitive.color['gray-600'],
      neutralTertiary:      primitive.color['gray-500'],
      onNeutral:            primitive.color['gray-50'],
      onNeutralSecondary:   primitive.color['gray-800'],
      onNeutralTertiary:    primitive.color['gray-700'],
      positive:             primitive.color['green-800'],
      positiveSecondary:    primitive.color['green-600'],
      positiveTertiary:     primitive.color['green-500'],
      onPositive:           primitive.color['green-100'],
      onPositiveSecondary:  primitive.color['green-800'],
      onPositiveTertiary:   primitive.color['green-900'],
      warning:              primitive.color['amber-900'],
      warningSecondary:     primitive.color['amber-700'],
      warningTertiary:      primitive.color['amber-600'],
      onWarning:            primitive.color['amber-950'],
      onWarningSec:         primitive.color['amber-800'],
      onWarningTer:         primitive.color['amber-900'],
      danger:               primitive.color['red-800'],
      dangerSecondary:      primitive.color['red-600'],
      dangerTertiary:       primitive.color['red-500'],
      onDanger:             primitive.color['red-100'],
      onDangerSecondary:    primitive.color['red-800'],
      onDangerTertiary:     primitive.color['red-800'],
    },

    // ── Utility alpha ────────────────────────────────────────────────────────
    alpha: {
      black50:  primitive.color['black-alpha-50'],
      black100: primitive.color['black-alpha-100'],
    },
  },

  /**
   * Typography — purpose-based text styles
   * Pattern: typography.<role>.{ size, weight, lineHeight? }
   */
  typography: {
    /** 72px / 700 — hero headings */
    titleHero: {
      size:   primitive.typography['size-3xl'],   // 72
      weight: primitive.typography['weight-bold'], // 700
    },
    /** 48px / 700 — page-level titles */
    titlePage: {
      size:   primitive.typography['size-2xl'],   // 48
      weight: primitive.typography['weight-bold'], // 700
    },
    /** 32px / 400 — section subtitles */
    subtitle: {
      size:   primitive.typography['size-xl'],       // 32
      weight: primitive.typography['weight-regular'], // 400
    },
    /** 24px / 600 — content headings */
    heading: {
      size:   primitive.typography['size-lg'],        // 24
      weight: primitive.typography['weight-semibold'], // 600
    },
    /** 20px / 400 — sub-section headings */
    subheading: {
      size:   primitive.typography['size-md'],       // 20
      weight: primitive.typography['weight-regular'], // 400
    },
    /** 16px / 400 — default body text */
    bodyMedium: {
      size:   primitive.typography['size-sm'],       // 16
      weight: primitive.typography['weight-regular'], // 400
    },
    /** 16px / 600 — emphasized body text */
    bodyMediumStrong: {
      size:   primitive.typography['size-sm'],        // 16
      weight: primitive.typography['weight-semibold'], // 600
    },
    /** 14px / 400 — small/caption text */
    bodySmall: {
      size:   primitive.typography['size-xs'],       // 14
      weight: primitive.typography['weight-regular'], // 400
    },
    /** 16px / 400 — inline code */
    code: {
      size:   primitive.typography['size-sm'],       // 16
      weight: primitive.typography['weight-regular'], // 400
    },
  },

  /**
   * Spacing — purpose-based space aliases
   */
  spacing: {
    none:    primitive.spacing[0],
    xxs:     primitive.spacing[100],   // 4
    xs:      primitive.spacing[200],   // 8
    sm:      primitive.spacing[300],   // 12
    md:      primitive.spacing[400],   // 16
    lg:      primitive.spacing[600],   // 24
    xl:      primitive.spacing[800],   // 32
    '2xl':   primitive.spacing[1600],  // 64
    '3xl':   primitive.spacing[2400],  // 96
    '4xl':   primitive.spacing[4000],  // 160
    // Padding alias
    paddingXl: primitive.spacing[600], // 24
    // Negative
    negativeXxs: primitive.spacing['-100'], // -4
    negativeXs:  primitive.spacing['-200'], // -8
    negativeSm:  primitive.spacing['-300'], // -12
    negativeMd:  primitive.spacing['-400'], // -16
    negativeLg:  primitive.spacing['-600'], // -24
  },

  /**
   * Border radius
   */
  radius: {
    none:  0,
    xs:    primitive.radius[100],  // 4
    sm:    primitive.radius[200],  // 8
    md:    primitive.radius[400],  // 16
    lg:    primitive.radius.xl,    // 24
    full:  primitive.radius.full,  // 9999
  },

  /**
   * Elevation / shadow depth
   */
  elevation: {
    none:       primitive.elevation[0],
    raised:     primitive.elevation[100],    // 4
    sunken:     primitive.elevation['-025'], // -1
    surface:    primitive.elevation['025'],  // 1
  },

  /**
   * Stroke widths
   */
  stroke: {
    border: primitive.stroke.border, // 1
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// TYPE EXPORTS
// ─────────────────────────────────────────────────────────────────────────────

export type PrimitiveColor   = keyof typeof primitive.color;
export type SemanticTypography = keyof typeof semantic.typography;
export type SemanticRadius     = keyof typeof semantic.radius;
export type SemanticSpacing    = keyof typeof semantic.spacing;
export type SemanticElevation  = keyof typeof semantic.elevation;
