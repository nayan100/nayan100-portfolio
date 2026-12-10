import {
  COMPLETE_SHELF_TYPOGRAPHY,
  splitTypographyProps,
  usePageTypography,
  type PageTypographyProps,
} from "./pageTypography";
import { LandingPageFrame, type LandingPageProps } from "./LandingPageFrame";

export { LandingPageFrame, applyBackgroundPresentation } from "./LandingPageFrame";
export type { LandingPageFrameProps, LandingPageProps } from "./LandingPageFrame";
export type { PageTypographyProps } from "./pageTypography";

export function CompleteShelfLandingPage(
  props: LandingPageProps & PageTypographyProps & { sourceUrl?: string; title?: string },
) {
  const {
    sourceUrl = "/landing-pages/complete-shelf-v2.html",
    title = "Working Volumes — Seven Systems Editions",
    ...rest
  } = props;
  const [type, frame] = splitTypographyProps(rest);
  const customization = usePageTypography(COMPLETE_SHELF_TYPOGRAPHY, type);

  return (
    <LandingPageFrame
      {...frame}
      customization={customization}
      title={title}
      sourceUrl={sourceUrl}
    />
  );
}
