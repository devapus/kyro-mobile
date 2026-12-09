#!/usr/bin/env python3
"""Regenerate ``packages/design-tokens/src/index.ts`` from the v2 identity token JSON.

Usage (from the mobile repo root):
    python3 packages/design-tokens/scripts/build-tokens.py [design-tokens.json] [index.ts]

Defaults: the JSON at ``files/brand/v2/identity/tokens/design-tokens.json`` and
the TS file at ``packages/design-tokens/src/index.ts`` (both resolved relative
to this script, so the command works from anywhere).

The JSON is the source of truth; this file is a generated consumer of it.
Do not hand-edit the generated TS — change the JSON (via Brand) and re-run.

Mapping (HANDOFF.md §(h), identity v2):
- ``colors`` = brand / interactive / semantic / loop / dark / light, wholesale.
  The light theme carries ``coralText`` #E02200 (coralDeep — OPEN-01 closed
  9 Dec 2026): normal-size coral text on white only (4.77:1).
- ``ColorScheme`` gains the v2 fields; ``themes`` keeps working.
- ``fontFamily`` / ``fontSize`` (mobile, pt) / ``fontSizeWeb`` (px) /
  ``fontWeight`` (numbers; 650 is wordmark-only) / ``typographyRoles`` (roles +
  interface) / ``letterSpacing`` / ``lineHeight`` (heading 1.25).
- ``gradient`` (chevron only — never a surface/text), ``splash``, ``loopRow``.
- ``shadow`` with ``shadowOffset: {width, height}``; ``iconSize`` / ``iconStroke``.
- ``motion``: durations, easings, presets, stagger, reducedMotion,
  performance, excluded, mark, customDurations, verification.
- ``spacing`` / ``radii`` / ``minTouchTarget`` unchanged in shape.
- Prose ``use`` fields (typography roles/interface, motion easings) are not
  emitted — they live in the JSON. Binding rules (gradient usage, loopRow
  notes, reduced-motion rule, preset notes, excluded reasons) are emitted.
- ``meta`` / ``v1_superseded`` / ``typography.fontFiles`` are not emitted:
  history and metadata stay in the JSON; the font loader requires the copied
  files in ``assets/fonts/`` directly.
"""

import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve()
PKG = HERE.parents[1]  # packages/design-tokens
DEFAULT_JSON = HERE.parents[4] / "brand" / "v2" / "identity" / "tokens" / "design-tokens.json"
DEFAULT_TS = PKG / "src" / "index.ts"


def ts(value, indent=0):
    """Render a JSON value as a TypeScript literal (single-quoted strings)."""
    pad = "  " * indent
    if value is None:
        return "null"
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, (int, float)):
        return json.dumps(value)
    if isinstance(value, str):
        return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"
    if isinstance(value, list):
        if not value:
            return "[]"
        items = ",\n".join(pad + "  " + ts(v, indent + 1) for v in value)
        return "[\n" + items + ",\n" + pad + "]"
    if isinstance(value, dict):
        if not value:
            return "{}"
        items = ",\n".join(
            pad + "  " + k + ": " + ts(v, indent + 1) for k, v in value.items()
        )
        return "{\n" + items + ",\n" + pad + "}"
    raise TypeError(f"unsupported value: {value!r}")


def strip_use(obj):
    """Drop the prose ``use`` field from each entry of a mapping (keys kept)."""
    return {k: {kk: vv for kk, vv in v.items() if kk != "use"} for k, v in obj.items()}


def main() -> None:
    json_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_JSON
    ts_path = Path(sys.argv[2]) if len(sys.argv) > 2 else DEFAULT_TS
    data = json.loads(json_path.read_text())
    color = data["color"]
    typo = data["typography"]
    motion = data["motion"]

    # --- themes ---------------------------------------------------------
    dark = dict(color["dark"])
    light = dict(color["light"])
    scheme_fields = list(dark.keys())
    assert set(scheme_fields) == set(light.keys()), "dark/light theme fields differ"
    scheme = "\n".join(f"  {f}: string;" for f in scheme_fields)

    # --- shadow: shadowOffsetX/Y -> shadowOffset {width, height} -------
    shadow = {}
    for name, s in data["shadow"].items():
        shadow[name] = {
            "shadowColor": s["shadowColor"],
            "shadowOffset": {"width": s["shadowOffsetX"], "height": s["shadowOffsetY"]},
            "shadowRadius": s["shadowRadius"],
            "shadowOpacity": s["shadowOpacity"],
            "elevation": s["elevation"],
        }

    # --- typography roles: roles + interface, prose `use`/`note` dropped
    roles = {}
    for name, r in typo["roles"].items():
        roles[name] = {k: v for k, v in r.items() if k not in ("use",)}
    for name, r in typo["interface"].items():
        roles[name] = {k: v for k, v in r.items() if k not in ("note",)}

    out = []
    out.append("/**")
    out.append(" * Kyro design tokens — generated from the v2 identity token JSON.")
    out.append(" *")
    out.append(f" * Source: brand/v2/identity/tokens/design-tokens.json")
    out.append(f" * (tokens v{data['meta']['version']}, {data['meta']['date']}).")
    out.append(" * Regenerate with: python3 packages/design-tokens/scripts/build-tokens.py")
    out.append(" * Do not hand-edit this file — change the JSON (via Brand) and re-run.")
    out.append(" *")
    out.append(" * Direction: premium, expressive, distinctive, modern. Dark-first, with a")
    out.append(" * light theme. Foundation is Midnight #0B0B0F; Kyro Blue #2962FF is the")
    out.append(" * brand blue (not a working fill — the working fill is primaryFill #1D54ED);")
    out.append(" * Kyro Purple #8A3FFC is the secondary accent; coral is #FF5A3C, with a deeper")
    out.append(" * value #E02200 (coralDeep) for normal-size coral text on light only — never a")
    out.append(" * fill, never a hover/pressed value, never a second accent. A coral control")
    out.append(" * keeps #FF5A3C in every state. The gradient lives in the chevron only, never")
    out.append(" * as a surface, background or text treatment, and never animated.")
    out.append(" *")
    out.append(" * Screens must consume these tokens through the theme provider; hardcoded")
    out.append(" * hex values in screens are a defect, not a shortcut.")
    out.append(" */")
    out.append("")
    out.append("export const colors = {")
    out.append("  // Brand colours (JSON color.brand)")
    out.append("  brand: " + ts(color["brand"], 1) + ",")
    out.append("")
    out.append("  // Interactive fills (JSON color.interactive). No coralHover /")
    out.append("  // coralPressed — a coral control keeps #FF5A3C in every state.")
    out.append("  interactive: " + ts(color["interactive"], 1) + ",")
    out.append("")
    out.append("  // Semantic colours (JSON color.semantic)")
    out.append("  semantic: " + ts(color["semantic"], 1) + ",")
    out.append("")
    out.append("  // Loop stage colours (JSON color.loop). combine.textLight is #E02200")
    out.append("  // (coralDeep) — normal-size coral text on white only (4.77:1); on muted")
    out.append("  // light surfaces the Combine name stays primary text.")
    out.append("  loop: " + ts(color["loop"], 1) + ",")
    out.append("")
    out.append("  // Dark theme foundation (default)")
    out.append("  dark: " + ts(dark, 1) + ",")
    out.append("")
    out.append("  // Light theme. coralText is #E02200 (coralDeep, OPEN-01 closed 9 Dec 2026)")
    out.append("  // — normal-size coral text on white only (4.77:1); on muted light surfaces")
    out.append("  // it is large-text-only (4.10–4.34:1).")
    out.append("  light: " + ts(light, 1) + ",")
    out.append("} as const;")
    out.append("")
    out.append("export interface ColorScheme {")
    out.append(scheme)
    out.append("}")
    out.append("")
    out.append("export type ThemeName = 'dark' | 'light';")
    out.append("")
    out.append("export const themes: Record<ThemeName, ColorScheme> = {")
    out.append("  dark: colors.dark,")
    out.append("  light: colors.light,")
    out.append("};")
    out.append("")
    out.append("/** Type scale in points. Body text never goes below 14 on mobile. */")
    out.append("export const fontSize = " + ts(typo["fontSize"]["mobile"], 0) + " as const;")
    out.append("")
    out.append("/** Type scale in pixels, for web. Mobile fontSize above stays pt. */")
    out.append("export const fontSizeWeb = " + ts(typo["fontSize"]["web"], 0) + " as const;")
    out.append("")
    out.append("export const fontFamily = " + ts(
        {"display": typo["fontFamily"]["display"], "body": typo["fontFamily"]["body"]}, 0) + " as const;")
    out.append("")
    out.append("// fontWeight 650 is wordmark-only — never use it for product or marketing text.")
    out.append("export const fontWeight = " + ts(typo["fontWeight"], 0) + " as const;")
    out.append("")
    out.append("export const typographyRoles = " + ts(roles, 0) + " as const;")
    out.append("")
    out.append("export const letterSpacing = " + ts(typo["letterSpacing"], 0) + " as const;")
    out.append("")
    out.append("export const lineHeight = " + ts(typo["lineHeight"], 0) + " as const;")
    out.append("")
    out.append("// Gradient: chevron only — never a surface, background or text treatment,")
    out.append("// never animated. The gradient itself never moves.")
    out.append("export const gradient = " + ts(data["gradient"], 0) + " as const;")
    out.append("")
    out.append("export const splash = " + ts(
        {"dark": data["splash"]["dark"], "light": data["splash"]["light"]}, 0) + " as const;")
    out.append("")
    out.append("export const loopRow = " + ts(data["loopRow"], 0) + " as const;")
    out.append("")
    out.append("// Shadow scale carried from v1 (only the colour is re-derived to v2 Midnight).")
    out.append("// Provisional until Mobile has rendered cards and sheets on light and dark.")
    out.append("export const shadow = " + ts(shadow, 0) + " as const;")
    out.append("")
    out.append("export const iconSize = " + ts(data["icon"]["sizes"], 0) + " as const;")
    out.append("")
    out.append("export const iconStroke = " + ts(data["icon"]["stroke"], 0) + " as const;")
    out.append("")
    out.append("// Motion: durations are specified, not device-verified (OPEN-02). Verify every")
    out.append("// preset on a lower-end Android device before treating the values as final.")
    out.append("export const motion = " + ts({
        "durations": motion["durations"],
        "easings": strip_use(motion["easings"]),
        "presets": motion["presets"],
        "stagger": motion["stagger"],
        "reducedMotion": motion["reducedMotion"],
        "performance": motion["performance"],
        "excluded": motion["excluded"],
        "mark": motion["mark"],
        "customDurations": motion["customDurations"],
        "verification": motion["verification"],
    }, 0) + " as const;")
    out.append("")
    out.append("/** Spacing scale in points, based on a 4-point grid. */")
    out.append("export const spacing = " + ts(data["spacing"], 0) + " as const;")
    out.append("")
    out.append("export const radii = " + ts(data["radii"], 0) + " as const;")
    out.append("")
    out.append("/** Minimum touch target (points) — accessibility requirement, not a suggestion. */")
    out.append(f"export const minTouchTarget = {data['minTouchTarget']};")
    out.append("")
    out.append("export const tokens = {")
    for name in [
        "colors", "themes", "fontSize", "fontSizeWeb", "fontFamily", "fontWeight",
        "typographyRoles", "letterSpacing", "lineHeight", "gradient", "splash",
        "loopRow", "shadow", "iconSize", "iconStroke", "motion", "spacing",
        "radii", "minTouchTarget",
    ]:
        out.append(f"  {name},")
    out.append("} as const;")
    out.append("")
    out.append("export default tokens;")
    out.append("")
    ts_path.write_text("\n".join(out))
    print(f"wrote {ts_path} ({ts_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
