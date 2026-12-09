/**
 * Kyro design tokens — generated from the v2 identity token JSON.
 *
 * Source: brand/v2/identity/tokens/design-tokens.json
 * (tokens v2.0, 2026-12-08).
 * Regenerate with: python3 packages/design-tokens/scripts/build-tokens.py
 * Do not hand-edit this file — change the JSON (via Brand) and re-run.
 *
 * Direction: premium, expressive, distinctive, modern. Dark-first, with a
 * light theme. Foundation is Midnight #0B0B0F; Kyro Blue #2962FF is the
 * brand blue (not a working fill — the working fill is primaryFill #1D54ED);
 * Kyro Purple #8A3FFC is the secondary accent; coral is #FF5A3C, with a deeper
 * value #E02200 (coralDeep) for normal-size coral text on light only — never a
 * fill, never a hover/pressed value, never a second accent. A coral control
 * keeps #FF5A3C in every state. The gradient lives in the chevron only, never
 * as a surface, background or text treatment, and never animated.
 *
 * Screens must consume these tokens through the theme provider; hardcoded
 * hex values in screens are a defect, not a shortcut.
 */

export const colors = {
  // Brand colours (JSON color.brand)
  brand: {
    midnight: '#0B0B0F',
    midnightDeep: '#050507',
    blue: '#2962FF',
    blueFill: '#1D54ED',
    blueHover: '#134DEC',
    bluePressed: '#1145D4',
    blueBright: '#7AA5FF',
    bluePale: '#E8EEFF',
    blueTintDark: '#101A30',
    violet: '#8A3FFC',
    violetBright: '#A97FFF',
    violetHover: '#792BEE',
    violetPressed: '#6A13EC',
    violetPale: '#F6F2FF',
    violetTintDark: '#1A1226',
    coral: '#FF5A3C',
    coralDeep: '#E02200',
    coralPale: '#FFE9E4',
    coralTintDark: '#2E1512',
    white: '#FFFFFF',
    black: '#000000',
  },

  // Interactive fills (JSON color.interactive). No coralHover /
  // coralPressed — a coral control keeps #FF5A3C in every state.
  interactive: {
    primaryFill: '#1D54ED',
    primaryHover: '#134DEC',
    primaryPressed: '#1145D4',
    secondaryFill: '#8A3FFC',
    secondaryHover: '#792BEE',
    secondaryPressed: '#6A13EC',
    coralFill: '#FF5A3C',
  },

  // Semantic colours (JSON color.semantic)
  semantic: {
    success: {
      base: '#22A06B',
      textDark: '#2BB673',
      textLight: '#157347',
      tintLight: '#EAF6EF',
      tintDark: '#0F2A1E',
    },
    warning: {
      base: '#E8A13A',
      textDark: '#E8A13A',
      textLight: '#8A5A00',
      tintLight: '#FEF3E2',
      tintDark: '#33230A',
    },
    danger: {
      base: '#E5484D',
      textDark: '#F97066',
      textLight: '#B42318',
      tintLight: '#FDECEC',
      tintDark: '#3A1414',
    },
    info: {
      base: '#2962FF',
      textDark: '#7AA5FF',
      textLight: '#1D54ED',
      tintLight: '#E8EEFF',
      tintDark: '#101A30',
    },
  },

  // Loop stage colours (JSON color.loop). combine.textLight is #E02200
  // (coralDeep) — normal-size coral text on white only (4.77:1); on muted
  // light surfaces the Combine name stays primary text.
  loop: {
    start: {
      name: 'Start',
      color: '#2962FF',
      textDark: '#7AA5FF',
      textLight: '#1D54ED',
    },
    branch: {
      name: 'Branch',
      color: '#8A3FFC',
      textDark: '#A97FFF',
      textLight: '#8A3FFC',
    },
    combine: {
      name: 'Combine',
      color: '#FF5A3C',
      textDark: '#FF5A3C',
      textLight: '#E02200',
    },
    resolve: {
      name: 'Resolve',
      color: '#22A06B',
      textDark: '#2BB673',
      textLight: '#157347',
    },
  },

  // Dark theme foundation (default)
  dark: {
    background: '#0B0B0F',
    surface: '#16161C',
    surfaceRaised: '#212129',
    surfaceMuted: '#08080A',
    border: '#27272A',
    borderStrong: '#71717A',
    text: '#F4F4F5',
    textSecondary: '#D4D4D8',
    textMuted: '#A1A1AA',
    onAccent: '#FFFFFF',
    onCoral: '#0B0B0F',
    link: '#7AA5FF',
    focus: '#93B4FF',
    disabledBackground: '#212129',
    disabledText: '#71717A',
    blueText: '#7AA5FF',
    violetText: '#A97FFF',
    coralText: '#FF5A3C',
    successText: '#2BB673',
    warningText: '#E8A13A',
    dangerText: '#F97066',
    infoText: '#7AA5FF',
    successTint: '#0F2A1E',
    warningTint: '#33230A',
    dangerTint: '#3A1414',
    infoTint: '#101A30',
    blueTint: '#101A30',
    violetTint: '#1A1226',
    coralTint: '#2E1512',
  },

  // Light theme. coralText is #E02200 (coralDeep, OPEN-01 closed 9 Dec 2026)
  // — normal-size coral text on white only (4.77:1); on muted light surfaces
  // it is large-text-only (4.10–4.34:1).
  light: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    surfaceRaised: '#FFFFFF',
    surfaceMuted: '#F4F4F5',
    border: '#E4E4E7',
    borderStrong: '#6B6B74',
    text: '#0B0B0F',
    textSecondary: '#52525B',
    textMuted: '#6B6B74',
    onAccent: '#FFFFFF',
    onCoral: '#0B0B0F',
    link: '#1D54ED',
    focus: '#1D54ED',
    disabledBackground: '#F4F4F5',
    disabledText: '#A1A1AA',
    blueText: '#1D54ED',
    violetText: '#8A3FFC',
    coralText: '#E02200',
    successText: '#157347',
    warningText: '#8A5A00',
    dangerText: '#B42318',
    infoText: '#1D54ED',
    successTint: '#EAF6EF',
    warningTint: '#FEF3E2',
    dangerTint: '#FDECEC',
    infoTint: '#E8EEFF',
    blueTint: '#E8EEFF',
    violetTint: '#F6F2FF',
    coralTint: '#FFE9E4',
  },
} as const;

export interface ColorScheme {
  background: string;
  surface: string;
  surfaceRaised: string;
  surfaceMuted: string;
  border: string;
  borderStrong: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  onAccent: string;
  onCoral: string;
  link: string;
  focus: string;
  disabledBackground: string;
  disabledText: string;
  blueText: string;
  violetText: string;
  coralText: string;
  successText: string;
  warningText: string;
  dangerText: string;
  infoText: string;
  successTint: string;
  warningTint: string;
  dangerTint: string;
  infoTint: string;
  blueTint: string;
  violetTint: string;
  coralTint: string;
}

export type ThemeName = 'dark' | 'light';

export const themes: Record<ThemeName, ColorScheme> = {
  dark: colors.dark,
  light: colors.light,
};

/** Type scale in points. Body text never goes below 14 on mobile. */
export const fontSize = {
  display: 32,
  title: 24,
  heading: 20,
  subheading: 17,
  body: 16,
  bodySmall: 14,
  caption: 12,
} as const;

/** Type scale in pixels, for web. Mobile fontSize above stays pt. */
export const fontSizeWeb = {
  displayXL: 64,
  displayL: 48,
  display: 40,
  displayInApp: 32,
  title: 24,
  heading: 20,
  subheading: 17,
  body: 16,
  bodySmall: 14,
  caption: 12,
} as const;

export const fontFamily = {
  display: 'Sora',
  body: 'Inter',
} as const;

// fontWeight 650 is wordmark-only — never use it for product or marketing text.
export const fontWeight = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  wordmark: 650,
} as const;

export const typographyRoles = {
  display: {
    fontFamily: 'Sora',
    fontWeight: 700,
    fontSizeMobile: 32,
    fontSizeWeb: 40,
    lineHeight: 1.15,
    letterSpacing: -0.02,
  },
  displayXL: {
    fontFamily: 'Sora',
    fontWeight: 700,
    fontSizeWeb: 64,
    lineHeight: 1.05,
    letterSpacing: -0.03,
  },
  displayL: {
    fontFamily: 'Sora',
    fontWeight: 700,
    fontSizeWeb: 48,
    lineHeight: 1.1,
    letterSpacing: -0.02,
  },
  title: {
    fontFamily: 'Sora',
    fontWeight: 700,
    fontSizeMobile: 24,
    fontSizeWeb: 24,
    lineHeight: 1.15,
    letterSpacing: -0.01,
  },
  heading: {
    fontFamily: 'Sora',
    fontWeight: 600,
    fontSizeMobile: 20,
    fontSizeWeb: 20,
    lineHeight: 1.25,
    letterSpacing: -0.01,
  },
  subheading: {
    fontFamily: 'Inter',
    fontWeight: 600,
    fontSizeMobile: 17,
    fontSizeWeb: 17,
    lineHeight: 1.4,
    letterSpacing: 0,
  },
  body: {
    fontFamily: 'Inter',
    fontWeight: 400,
    fontSizeMobile: 16,
    fontSizeWeb: 16,
    lineHeight: 1.4,
    letterSpacing: 0,
  },
  bodySmall: {
    fontFamily: 'Inter',
    fontWeight: 400,
    fontSizeMobile: 14,
    fontSizeWeb: 14,
    lineHeight: 1.4,
    letterSpacing: 0,
  },
  caption: {
    fontFamily: 'Inter',
    fontWeight: 500,
    fontSizeMobile: 12,
    fontSizeWeb: 12,
    lineHeight: 1.4,
    letterSpacing: 0.02,
  },
  primaryButton: {
    fontFamily: 'Inter',
    fontWeight: 600,
    fontSize: 16,
  },
  secondaryButton: {
    fontFamily: 'Inter',
    fontWeight: 600,
    fontSize: 14,
  },
  tabLabel: {
    fontFamily: 'Inter',
    fontWeight: 500,
    fontSize: 12,
  },
  textFieldInput: {
    fontFamily: 'Inter',
    fontWeight: 400,
    fontSize: 16,
  },
  textFieldLabel: {
    fontFamily: 'Inter',
    fontWeight: 500,
    fontSize: 14,
  },
  placeholder: {
    fontFamily: 'Inter',
    fontWeight: 400,
    fontSize: 16,
  },
  loopStageLabel: {
    fontFamily: 'Inter',
    fontWeight: 600,
    fontSize: 12,
    letterSpacing: 0.05,
    textTransform: 'uppercase',
  },
  loopRowTitle: {
    fontFamily: 'Sora',
    fontWeight: 600,
    fontSize: 17,
    lineHeight: 1.15,
    letterSpacing: -0.01,
  },
  toastError: {
    fontFamily: 'Inter',
    fontWeight: 500,
    fontSize: 14,
  },
} as const;

export const letterSpacing = {
  display: -0.02,
  title: -0.01,
  heading: -0.01,
  subheading: 0,
  body: 0,
  bodySmall: 0,
  caption: 0.02,
  uppercaseLabel: 0.05,
} as const;

export const lineHeight = {
  tight: 1.15,
  heading: 1.25,
  normal: 1.4,
  relaxed: 1.6,
} as const;

// Gradient: chevron only — never a surface, background or text treatment,
// never animated. The gradient itself never moves.
export const gradient = {
  chevron: {
    type: 'linear',
    angle: -35,
    stops: ['#8A3FFC', '#2962FF'],
    svg: {
      gradientUnits: 'userSpaceOnUse',
      x1: 109.98,
      y1: 549.71,
      x2: 650.62,
      y2: 171.15,
    },
    usage:
      'Chevron of the mark only. Never a surface, background, text or icon treatment. Never animated — the gradient itself never moves; the logoIntroSweep preset moves a covering layer only. Never a second gradient, glow or shadow on top of it.',
    source:
      'palette.json gradient.chevron; colour-system.md §15; production/docs/colour-spec.md §5',
  },
} as const;

export const splash = {
  dark: '#0B0B0F',
  light: '#FFFFFF',
} as const;

export const loopRow = {
  minHeight: 72,
  paddingVertical: 12,
  paddingHorizontal: 16,
  markSlot: 40,
  markSize: 24,
  title: {
    fontFamily: 'Sora',
    fontWeight: 600,
    fontSize: 17,
    note: 'One line, truncated with an ellipsis.',
  },
  stageLine: {
    fontFamily: 'Inter',
    fontWeight: 500,
    fontSize: 12,
    letterSpacing: 0.05,
    textTransform: 'uppercase',
    note: "Stage name in uppercase, in the stage's per-theme text colour, then a middle dot, then the branch count in muted text, in words: 'BRANCH · 12 branches'. Never a bare number, never '12' alone.",
  },
  progressStrip: {
    height: 4,
    gap: 4,
    segments: 4,
    offsetBelowStageLine: 8,
    bottomPaddingBelow: 12,
    note: "Four segments, one per stage, in stage order. A segment is filled in its stage colour when that stage is reached, and outlined in the strong border colour when it is not yet reached. The current stage's segment is filled. Never a percentage — a Loop is not a download.",
  },
  rightMeta: {
    participantCount: {
      fontFamily: 'Inter',
      fontWeight: 500,
      fontSize: 12,
      note: "E.g. '24 taking part', muted text, tabular numerals.",
    },
    outcome: {
      fontFamily: 'Inter',
      fontWeight: 400,
      fontSize: 14,
      note: "Resolved Loops only, e.g. 'Resolved: the group chose Saturday', secondary text.",
    },
    note: 'One element only — either the participant count or, for a resolved Loop, the outcome. Never both, never a follower count, never a like count.',
  },
  detailView: {
    markSize: 32,
    progressStripHeight: 6,
    note: 'Loop detail view: same marks at 32 px, stage name at Inter 600, 12 pt uppercase, progress strip 6 pt tall with the stage names written under each segment.',
  },
  never: [
    'Never show all four stage marks in a row — the row shows where the Loop is, not where it has been.',
    'Never show a stage by colour alone. The stage name is always present, in words, at 12 pt uppercase.',
    'Never use a percentage for progress.',
    'Never put a coral filled element in the row other than the Combine mark and its strip segment.',
    'Never add a thumbnail, a cover image or a media preview to the row.',
  ],
} as const;

// Shadow scale carried from v1 (only the colour is re-derived to v2 Midnight).
// Provisional until Mobile has rendered cards and sheets on light and dark.
export const shadow = {
  none: {
    shadowColor: '#0B0B0F',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 0,
    shadowOpacity: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#0B0B0F',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowRadius: 2,
    shadowOpacity: 0.06,
    elevation: 1,
  },
  md: {
    shadowColor: '#0B0B0F',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowRadius: 8,
    shadowOpacity: 0.1,
    elevation: 3,
  },
  lg: {
    shadowColor: '#0B0B0F',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowRadius: 16,
    shadowOpacity: 0.12,
    elevation: 6,
  },
} as const;

export const iconSize = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 48,
} as const;

export const iconStroke = {
  base: 2,
  at16: 1.33,
  at20: 1.67,
  at24: 2,
  at32: 2.67,
  at48: 4,
  stageMark: 3,
  cornerRadius: 2,
} as const;

// Motion: durations are specified, not device-verified (OPEN-02). Verify every
// preset on a lower-end Android device before treating the values as final.
export const motion = {
  durations: {
    extended: 480,
    instant: 0,
    long: 360,
    medium: 240,
    micro: 80,
    short: 160,
  },
  easings: {
    branch: {
      bezier: [0.22, 1, 0.36, 1],
      css: 'cubic-bezier(0.22, 1, 0.36, 1)',
      reanimated: 'Easing.bezier(0.22, 1, 0.36, 1)',
    },
    emphasis: {
      bezier: [0.34, 1.56, 0.64, 1],
      css: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      reanimated: 'Easing.bezier(0.34, 1.56, 0.64, 1)',
    },
    entrance: {
      bezier: [0, 0, 0.2, 1],
      css: 'cubic-bezier(0, 0, 0.2, 1)',
      reanimated: 'Easing.bezier(0, 0, 0.2, 1)',
    },
    exit: {
      bezier: [0.4, 0, 1, 1],
      css: 'cubic-bezier(0.4, 0, 1, 1)',
      reanimated: 'Easing.bezier(0.4, 0, 1, 1)',
    },
    linear: {
      bezier: [0, 0, 1, 1],
      css: 'cubic-bezier(0, 0, 1, 1)',
      reanimated: 'Easing.bezier(0, 0, 1, 1)',
    },
    standard: {
      bezier: [0.2, 0, 0, 1],
      css: 'cubic-bezier(0.2, 0, 0, 1)',
      reanimated: 'Easing.bezier(0.2, 0, 0, 1)',
    },
  },
  presets: {
    bookmark: {
      duration: 'short',
      easing: 'emphasis',
      note: "Same gesture family as like, deliberately: both are 'I kept this'",
      purpose: 'Feedback — saved',
      transform: {
        scale: [1, 1.25, 1],
      },
    },
    errorReturn: {
      duration: 'short',
      easing: 'standard',
      note: 'Control returns to its prior state. No shake, no wobble, no red flash',
      purpose: 'Honesty — an error is stated plainly, not performed',
    },
    follow: {
      duration: 'short',
      easing: 'standard',
      note: 'Button label and fill change instantly; the scale is only the acknowledgement',
      purpose: 'Feedback — the relationship changed',
      transform: {
        scale: [1, 0.97, 1],
      },
    },
    like: {
      duration: 'short',
      easing: 'emphasis',
      note: 'Icon fills at the peak of the scale. The count changes instantly, never animated',
      purpose: 'Feedback and meaning — the reaction landed',
      transform: {
        scale: [1, 1.25, 1],
      },
    },
    listItemEnter: {
      duration: 'short',
      easing: 'entrance',
      note: 'Items below the fold do not animate on scroll; they appear in place',
      purpose: 'Orientation — new content arrived',
      stagger: {
        maxItems: 5,
        ms: 40,
      },
      transform: {
        opacity: [0, 1],
        translateY: 8,
      },
    },
    listItemExit: {
      duration: 'short',
      easing: 'exit',
      gapClose: {
        duration: 'short',
        easing: 'standard',
      },
      purpose: 'Orientation — content left and the gap closes',
      transform: {
        opacity: [1, 0],
      },
    },
    logoIntroK: {
      duration: 'extended',
      easing: 'branch',
      note: 'Settle step of the assembled mark after the pieces arrive (logoIntroPieces) or after the sweep (logoIntroSweep). Splash screen and onboarding only, once per session. Total logo introduction is at most 900 ms, then the logo is static',
      purpose:
        'Orientation — the assembled mark arrives and settles. Owned surfaces only; never inside the app icon',
      transform: {
        opacity: [0, 1],
        scale: [0.96, 1],
      },
    },
    logoIntroPieces: {
      duration: 'extended',
      easing: 'branch',
      minSizePx: 32,
      note: "The mark's three pieces (chevron, sliver, leg) translate into place along the -45 degree cut axis from a 12 pt offset, staggered 40 ms apart in the order chevron, sliver, leg. Requires the mark at 32 px or larger — below that, use logoIntroK only. Splash screen and onboarding only, once per session",
      purpose:
        'Meaning — the mark is three pieces that come together, and the Loop is separate things becoming one',
      stagger: {
        maxItems: 3,
        ms: 40,
      },
      transform: {
        opacity: [0, 1],
        translateAlongCutAxis: 12,
      },
    },
    logoIntroSweep: {
      duration: 'extended',
      easing: 'branch',
      minSizePx: 32,
      note: 'Diagonal wipe travelling the -35 degree gradient axis, violet end first to blue end. A covering layer in the background colour translates away along the axis (transform only); the gradient itself is never animated. An alternative to logoIntroPieces, never used with it. Large owned surfaces only (splash, onboarding, marketing)',
      purpose: "Orientation — the eye follows the mark's own direction of flow, violet to blue",
      transform: {
        coverTranslateAlongGradientAxis: 'full mark width',
      },
    },
    logoIntroWordmark: {
      duration: 'medium',
      easing: 'entrance',
      note: 'Fade only, no scale, no letter-by-letter stagger',
      purpose: 'Orientation — the lockup arrives with the mark',
      transform: {
        opacity: [0, 1],
      },
    },
    loopBranch: {
      duration: 'medium',
      easing: 'branch',
      note: 'Conversation View: new Strand enters from above its parent. Weave View uses loopBranchCut instead — same duration, curve and distance, travel direction fixed to the -45 degree cut axis. The connecting edge draws in from the parent toward the new Strand over the same duration',
      purpose: 'Meaning — the new branch visibly grew out of the thing it branched from',
      transform: {
        opacity: [0, 1],
        scale: [0.96, 1],
        translate: 12,
      },
    },
    loopBranchCut: {
      duration: 'medium',
      easing: 'branch',
      note: 'Weave View only: the new Strand separates from its parent along the -45 degree cut axis, as if the two had been one piece and the cut had opened between them. The connecting edge draws in from the parent toward the new Strand over the same duration. Specified, not device-verified',
      purpose: 'Meaning — a Loop branching as pieces separating along the cut',
      transform: {
        opacity: [0, 1],
        scale: [0.96, 1],
        translateAlongCutAxis: 12,
      },
    },
    loopCombine: {
      duration: 'long',
      easing: 'standard',
      note: 'Combining Strands translate toward their merge point and cross-fade into the combined Strand. Strands not part of the combination do not move. In Weave View the travel follows the -45 degree cut axis (loopCombineCut)',
      purpose: 'Meaning — separate ideas visibly becoming one thing',
    },
    loopCombineCut: {
      duration: 'long',
      easing: 'standard',
      note: "Weave View only: combining Strands come together along the -45 degree cut axis toward the merge node, as the mark's three pieces come together along the cut in the logo introduction. Strands not part of the combination do not move. Specified, not device-verified",
      purpose: 'Meaning — a Loop combining as pieces coming together along the cut',
    },
    loopCombineSettle: {
      duration: 'short',
      easing: 'standard',
      note: 'Runs after loopCombine (or loopCombineCut) on the combined Strand',
      purpose: 'Feedback — the combination landed',
      transform: {
        scale: [1, 1.02, 1],
      },
    },
    loopResolve: {
      duration: 'extended',
      easing: 'entrance',
      note: 'Outcome card rises and fades in; stage indicator completes travel to Resolve (success green #22A06B, semantic token carried over from v1) over medium/standard. The resolved state then stays static — nothing pulses, glows or repeats',
      purpose:
        'Meaning — the outcome is the payoff of the whole Loop and is allowed to take its time',
      transform: {
        opacity: [0, 1],
        translateY: 12,
      },
    },
    loopStageChange: {
      duration: 'short',
      easing: 'standard',
      note: 'Indicator fill cross-fades to the new stage colour; stage label changes instantly',
      purpose: 'Meaning — the Loop has moved forward',
    },
    loopStageTravel: {
      duration: 'medium',
      easing: 'standard',
      note: 'Indicator translates horizontally to the new stage position. Never animates backwards; a reopened Loop resets the indicator instantly',
      purpose: 'Meaning — progress along the stage track is visible',
    },
    loopViewSwitch: {
      duration: 'short',
      easing: 'standard',
      note: 'Cross-fade between Conversation View and Weave View. No slide, no flip, no 3D rotation. Scroll position and pan/zoom state are preserved across the switch',
      purpose: 'Orientation — the same Loop, seen differently',
    },
    modalDismiss: {
      duration: 'short',
      easing: 'exit',
      purpose: 'Orientation — leaving a layer',
      transform: {
        translateY: 'to bottom',
      },
    },
    modalPresent: {
      duration: 'medium',
      easing: 'entrance',
      purpose: 'Orientation — a modal is a layer above, not a place navigated to',
      transform: {
        translateY: 'from bottom',
      },
    },
    press: {
      down: {
        duration: 'micro',
        easing: 'exit',
        transform: {
          scale: 0.96,
        },
      },
      purpose: 'Feedback — the control acknowledges the touch',
      up: {
        duration: 'short',
        easing: 'standard',
        transform: {
          scale: 1,
        },
      },
    },
    pullToRefresh: {
      duration: 'short',
      easing: 'exit',
      note: 'Indicator follows the pull 1:1, then spins per spinner while refreshing, then disappears over short/exit. No bounce or celebration on success',
      purpose: 'Feedback — refreshing',
    },
    screenPop: {
      duration: 'medium',
      easing: 'standard',
      note: 'Reverse of screenPush',
      purpose: 'Orientation — the user returned',
    },
    screenPush: {
      duration: 'medium',
      easing: 'standard',
      purpose: 'Orientation — the user went deeper',
      transform: {
        incoming: 'translateX from right, opacity 0.96 to 1',
        outgoing: 'translateX -8% of width, slight dim',
      },
    },
    share: {
      duration: 'medium',
      easing: 'entrance',
      note: 'Sheet presentation per sheetPresent',
      purpose: 'Orientation — the share sheet is the feedback; the share icon does not animate',
    },
    sheetDismiss: {
      backdrop: {
        duration: 'short',
        easing: 'standard',
        property: 'opacity only, never blur',
      },
      duration: 'short',
      easing: 'exit',
      purpose: 'Orientation — leaving a layer; always faster than presentation',
      transform: {
        translateY: 'to bottom',
      },
    },
    sheetPresent: {
      backdrop: {
        duration: 'medium',
        easing: 'standard',
        property: 'opacity only, never blur',
      },
      duration: 'medium',
      easing: 'entrance',
      purpose: 'Orientation — the sheet is a layer above the current screen',
      transform: {
        translateY: 'from bottom',
      },
    },
    sheetSnapBack: {
      duration: 'medium',
      easing: 'standard',
      note: 'Drag itself follows the finger 1:1 (gesture-driven, no timed duration)',
      purpose: 'Orientation — the sheet returns after a drag that did not dismiss it',
    },
    skeletonPulse: {
      duration: 'custom-1200ms',
      durationMs: 1200,
      easing: 'linear',
      note: 'Looping opacity pulse only. No sweeping gradient shimmer — deliberately excluded. Skeletons match the shape of the content they stand for',
      purpose: 'Feedback — content is coming and the layout is already visible',
      transform: {
        opacity: [1, 0.55, 1],
      },
    },
    spinner: {
      duration: 'custom-800ms',
      durationMs: 800,
      easing: 'linear',
      note: 'Single ring, constant speed, looping. Only where a skeleton cannot show the layout. Never alongside a skeleton for the same content',
      purpose: 'Feedback — an action is in progress',
      transform: {
        rotate: '360 degrees per revolution',
      },
    },
    tabSwitch: {
      duration: 'short',
      easing: 'standard',
      note: 'Cross-fade only, no slide. Tab icon state changes instantly; the centre Create action does not scale, bounce or pulse',
      purpose: 'Orientation without implying hierarchy — tabs are peers, not a stack',
    },
    textFieldFocus: {
      duration: 'short',
      easing: 'standard',
      note: 'Border colour changes instantly; floating label moves. Border width and shadow never animate',
      purpose: 'Orientation — the field is active',
    },
    toastEnter: {
      duration: 'medium',
      easing: 'entrance',
      purpose: 'Feedback — a result or error is reported',
      transform: {
        opacity: [0, 1],
        translateY: 12,
      },
    },
    toastExit: {
      duration: 'short',
      easing: 'exit',
      purpose: 'Feedback — the report leaves',
      transform: {
        opacity: [1, 0],
        translateY: 12,
      },
    },
    toggle: {
      duration: 'micro',
      easing: 'standard',
      note: 'Thumb translates across the track; track colour changes instantly',
      purpose: 'Feedback — state changed',
    },
    weaveCollapse: {
      duration: 'short',
      easing: 'standard',
      note: 'Only the affected branch moves; the rest of the graph is static. Full-graph re-layout on collapse is forbidden',
      purpose: "Orientation — the Weave's shape changed and the user can follow it",
    },
    weaveDoubleTapZoom: {
      duration: 'medium',
      easing: 'standard',
      purpose: 'Orientation — zoom to the next level',
    },
    weaveNodeLoad: {
      duration: 'short',
      easing: 'entrance',
      note: 'Fade only, no translation — the graph is already laid out',
      purpose: 'Orientation — more nodes arrived without moving existing ones',
      transform: {
        opacity: [0, 1],
      },
    },
    weaveSnapBack: {
      duration: 'medium',
      easing: 'standard',
      note: 'Pan and pinch are gesture-driven, 1:1, with no timed duration. Snap-back applies only when the release level is outside the permitted range',
      purpose:
        'Orientation — the Weave stays legible after a pinch that left the permitted zoom range',
    },
  },
  stagger: {
    listItem: {
      maxItems: 5,
      ms: 40,
      note: '40 ms per item, capped at 5 items; the sixth item and beyond enter together with the fifth',
    },
    logoPieces: {
      maxItems: 3,
      ms: 40,
      note: '40 ms between pieces (chevron, sliver, leg); adds at most 80 ms to the logo introduction',
    },
  },
  reducedMotion: {
    guarantee:
      'Every piece of information the motion carried (stage, outcome, new content) must still be present in the static state',
    note: 'Honoured wherever the platform reports it (iOS Reduce Motion, Android animation-scale / accessibility setting, web prefers-reduced-motion). Mobile must read it at startup and subscribe to changes.',
    overrides: {
      emphasisPops: 'Disabled',
      listStagger: 'Disabled — all items appear at once',
      logoIntro: 'Does not play — the logo appears instantly (pieces, sweep and settle alike)',
      loopBranch: 'No choreography — the new Strand appears in its final state instantly',
      loopBranchCut: 'No choreography — the new Strand appears in its final state instantly',
      loopCombine: 'No choreography — the combined Strand appears in its final state instantly',
      loopCombineCut: 'No choreography — the combined Strand appears in its final state instantly',
      loopResolve: 'No choreography — the outcome card appears in its final state instantly',
      pressScale: 'Disabled — state changes (fill, label) still happen instantly',
      screenTransitions:
        'Cross-fade only, capped at short (160 ms), or instant where the platform prefers it',
      skeletonPulse: 'Does not pulse — static placeholder shapes',
      spinner: "Does not rotate — static ring with 'Loading…' text",
      weaveDoubleTapZoom: 'Instant',
      weaveSnapBack: 'Instant',
    },
    rule: 'All timed animations collapse to instant (0 ms), except opacity cross-fades, which are capped at short (160 ms)',
  },
  performance: {
    rules: [
      'Animate transform and opacity only — never width, height, margin, padding, border radius, colour gradients, blur or shadow',
      'Run animation on the UI thread via Reanimated shared-value animations (worklets) — never JavaScript-thread Animated values and never setState-driven frame updates',
      'Keep the animated node count low — no more than a handful of nodes animating at once on any screen',
      'No layout animation on lists — list changes use transform/opacity entry and exit only',
      'No animated blur, animated shadow, animated gradient or backdrop-filter animation — sheet backdrops animate opacity only',
      'Prefer the shortest duration that is legible — short (160 ms) is the default; medium (240 ms) only where orientation needs it; long (360 ms) only for the combine choreography',
      'Respect the small-size floor — cut-based motion needs the mark at 32 px or larger; below that, fade and settle only; at 16 px the mark does not move',
      'Verify every preset on a lower-end Android device before treating it as final',
    ],
  },
  excluded: {
    animatedGradients:
      'Animated gradients or colour-cycling accents — breaks the fixed, disciplined palette',
    animatedLogoInProduct:
      'Animated logo in the app icon, tab bar or product surfaces — the logo is an identifier, not a control',
    animatedNumbers:
      'Counting-up counts — makes numbers harder to read; counts change instantly with tabular figures',
    autoplayFeedMotion:
      'Auto-playing motion on the home feed — motion that plays without a user action is passive consumption',
    branchBar21:
      "The 21-degree branch bar as a logo element or gesture — belonged to the superseded Concept B mark; the v2 mark has no branch bar. The 'one path becoming two' gesture is now the cut opening and the pieces separating",
    confetti:
      'Confetti, burst or particle effects on resolve or milestones — the visual language of games; the outcome card is the payoff',
    cutMotionBelow32px:
      'Cut-separation motion below 32 px, and any mark motion at 16 px — the cut is not legible below 32 px and is lost on dark backgrounds at 16 px; separating pieces along an invisible cut reads as the mark breaking apart',
    errorShake: 'Shake/wobble on errors — performs failure instead of stating it plainly',
    gradientAnimation:
      'Animating the gradient itself (moving colour stops, hue cycling, travelling highlight on the mark) — the gradient is the mark, not an effect. The logoIntroSweep moves a covering layer, never the gradient',
    hapticCoupledBounce:
      'Visual bounce timed to a haptic tick — motion timings are independent of haptics',
    note: 'Motion considered and deliberately cut. Reintroducing any of these must answer the reason given here (see motion.md §11).',
    parallax:
      'Parallax scrolling in the feed — decoration with no purpose, frame-drop risk on lower-end Android',
    scrollTriggeredEntrance:
      'Items animating as they scroll into view — makes the feed feel laggy, serves no purpose',
    skeletonShimmer:
      'Sweeping gradient shimmer — visually noisy, draws the eye from loaded content, expensive on lower-end Android',
    springPhysics:
      'Bounce/spring physics on press, sheets and navigation — conflicts with the premium, disciplined personality',
    threeDTransitions:
      '3D flips, rotations and page-curl transitions — novelty with no purpose, expensive on the compositor',
  },
  mark: {
    cut: {
      angleDegrees: -45,
      note: 'Diagonal cut separating the three pieces. Cut-based motion (logoIntroPieces, loopBranchCut, loopCombineCut) travels along this axis. The cut is the small-size constraint: ~1.2 px at 16 px (lost on dark backgrounds), ~2.4 px at 32 px (first size where the full mark reads reliably)',
      widthUnits: 91.4,
    },
    gradient: {
      angleDegrees: -35,
      note: 'Upper chevron gradient axis, violet to blue. The logoIntroSweep reveal travels this axis, violet end first. The gradient itself is never animated — only a covering layer translates',
      stops: ['#8A3FFC', '#2962FF'],
    },
    pieces: {
      count: 3,
      names: ['chevron', 'sliver', 'leg'],
      note: 'Upper chevron (gradient), lower-left sliver (flat violet #8A3FFC), lower-right leg (flat blue #2962FF). Piece order in logoIntroPieces: chevron, sliver, leg',
      order: ['chevron', 'sliver', 'leg'],
    },
    smallSizeFloor: {
      cutMotionMinimumPx: 32,
      markMotionMinimumPx: 16,
      note: 'Cut-based motion requires the mark at 32 px or larger. At 16 px (favicon-class) the mark does not move at all. See motion.md §4.4',
    },
    stemUnits: 367.3,
  },
  customDurations: {
    spinner: 800,
    skeletonPulse: 1200,
  },
  verification:
    'Durations are specified, not device-verified. Mobile must verify every preset on a lower-end Android device before the values are treated as final.',
} as const;

/** Spacing scale in points, based on a 4-point grid. */
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radii = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  full: 999,
} as const;

/** Minimum touch target (points) — accessibility requirement, not a suggestion. */
export const minTouchTarget = 44;

export const tokens = {
  colors,
  themes,
  fontSize,
  fontSizeWeb,
  fontFamily,
  fontWeight,
  typographyRoles,
  letterSpacing,
  lineHeight,
  gradient,
  splash,
  loopRow,
  shadow,
  iconSize,
  iconStroke,
  motion,
  spacing,
  radii,
  minTouchTarget,
} as const;

export default tokens;
