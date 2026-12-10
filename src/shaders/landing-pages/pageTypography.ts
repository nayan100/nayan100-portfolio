import { useMemo } from "react";

export type PageTypographyProps = {
  headingFont?: string;
  bodyFont?: string;
  headingWeight?: string | number;
  bodyWeight?: string | number;
  primaryColor?: string;
  headingSize?: number;
  bodySize?: number;
  headingLetterSpacing?: number;
};

export type LandingPageCustomization = {
  headingFont?: string;
  bodyFont?: string;
  headingWeight?: string;
  bodyWeight?: string;
  primaryColor?: string;
  headingSize?: number;
  bodySize?: number;
  headingLetterSpacing?: number;
};

export const COMPLETE_SHELF_TYPOGRAPHY: LandingPageCustomization = {
  headingFont: "iowan-old-style",
  bodyFont: "inter",
  headingWeight: "400",
  bodyWeight: "400",
  primaryColor: "#c87046",
  headingSize: 60,
  bodySize: 12,
  headingLetterSpacing: -0.055,
};

const FONT_FAMILIES: Record<string, string> = {
  "iowan-old-style": '"Iowan Old Style", "Instrument Serif", "Baskerville", "Times New Roman", serif',
  inter: '"Inter", "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  "jetbrains-mono": '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
};

const CUSTOMIZATION_STYLE_ID = "threeui-page-customization";

function resolveFontStack(token: string | undefined, fallback: string): string {
  if (!token) return fallback;
  return FONT_FAMILIES[token.toLowerCase()] ?? token;
}

export function splitTypographyProps<T extends PageTypographyProps>(
  props: T,
): [PageTypographyProps, Omit<T, keyof PageTypographyProps>] {
  const {
    headingFont,
    bodyFont,
    headingWeight,
    bodyWeight,
    primaryColor,
    headingSize,
    bodySize,
    headingLetterSpacing,
    ...rest
  } = props;

  return [
    {
      headingFont,
      bodyFont,
      headingWeight,
      bodyWeight,
      primaryColor,
      headingSize,
      bodySize,
      headingLetterSpacing,
    },
    rest as Omit<T, keyof PageTypographyProps>,
  ];
}

export function usePageTypography(
  recipe: LandingPageCustomization,
  overrides: PageTypographyProps,
): LandingPageCustomization {
  return useMemo(() => {
    const merged: LandingPageCustomization = { ...recipe };
    if (overrides.headingFont !== undefined) merged.headingFont = overrides.headingFont;
    if (overrides.bodyFont !== undefined) merged.bodyFont = overrides.bodyFont;
    if (overrides.headingWeight !== undefined) merged.headingWeight = String(overrides.headingWeight);
    if (overrides.bodyWeight !== undefined) merged.bodyWeight = String(overrides.bodyWeight);
    if (overrides.primaryColor !== undefined) merged.primaryColor = overrides.primaryColor;
    if (overrides.headingSize !== undefined) merged.headingSize = overrides.headingSize;
    if (overrides.bodySize !== undefined) merged.bodySize = overrides.bodySize;
    if (overrides.headingLetterSpacing !== undefined) merged.headingLetterSpacing = overrides.headingLetterSpacing;
    return merged;
  }, [
    recipe,
    overrides.headingFont,
    overrides.bodyFont,
    overrides.headingWeight,
    overrides.bodyWeight,
    overrides.primaryColor,
    overrides.headingSize,
    overrides.bodySize,
    overrides.headingLetterSpacing,
  ]);
}

export function applyPageCustomization(
  frame: HTMLIFrameElement | null,
  customization?: LandingPageCustomization,
): void {
  const doc = frame?.contentDocument;
  if (!doc || !customization) return;

  const headingStack = resolveFontStack(
    customization.headingFont,
    FONT_FAMILIES["iowan-old-style"],
  );
  const bodyStack = resolveFontStack(
    customization.bodyFont,
    FONT_FAMILIES.inter,
  );
  const accent = customization.primaryColor ?? "#c87046";
  const headingWeight = customization.headingWeight ?? "400";
  const bodyWeight = customization.bodyWeight ?? "400";
  const headingPx = customization.headingSize ?? 60;
  const bodyPx = customization.bodySize ?? 12;
  const headingTracking = customization.headingLetterSpacing ?? -0.055;

  doc.getElementById(CUSTOMIZATION_STYLE_ID)?.remove();
  const style = doc.createElement("style");
  style.id = CUSTOMIZATION_STYLE_ID;
  style.textContent = `
    :root {
      --serif: ${headingStack};
      --mono: ${bodyStack};
      --accent: ${accent};
    }
    body {
      font-family: ${headingStack};
      font-weight: ${bodyWeight};
    }
    .selection__title {
      font-family: ${headingStack};
      font-weight: ${headingWeight};
      font-size: clamp(1.7rem, 3.1vw, ${headingPx}px);
      letter-spacing: ${headingTracking}em;
    }
    .detail-title {
      font-family: ${headingStack};
      font-weight: ${headingWeight};
      letter-spacing: ${headingTracking}em;
    }
    .selection__note,
    .detail-deck,
    .meta-list dd,
    .identity__edition,
    .issue,
    .eyebrow,
    .microcopy,
    .counter,
    .meta-list dt,
    .text-button {
      font-family: ${bodyStack};
      font-weight: ${bodyWeight};
    }
    .identity__edition,
    .issue,
    .eyebrow,
    .microcopy,
    .counter,
    .meta-list dt,
    .folio {
      font-size: ${Math.max(10, Math.round(bodyPx * 0.9))}px;
    }
  `;
  doc.head?.appendChild(style);
}

export function postPageCustomization(
  frame: HTMLIFrameElement | null,
  customization?: LandingPageCustomization,
): void {
  if (!frame?.contentWindow || !customization) return;
  try {
    frame.contentWindow.postMessage(
      { type: "threeui:customize", payload: customization },
      "*",
    );
  } catch {
    // Same-origin DOM customization has already been applied directly.
  }
}
