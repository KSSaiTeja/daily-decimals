/** Composed SVG path registry for the pixel-frozen landing page. */
import { paths as founderCollagePaths } from "./founder-collage";
import { paths as wordmarkPaths } from "./wordmarks";
import { paths as footerPaths } from "./footer";
import { paths as servicePaths } from "./services";
import { paths as iconPaths } from "./icons";

const svgPaths = {
  ...founderCollagePaths,
  ...wordmarkPaths,
  ...footerPaths,
  ...servicePaths,
  ...iconPaths,
} as const;

export default svgPaths;
export type SvgPathName = keyof typeof svgPaths;
