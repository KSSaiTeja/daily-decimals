#!/usr/bin/env node
import fs from "fs";
import path from "path";

const root = path.resolve(import.meta.dirname, "..");

/** @type {Record<string, string>} */
const imageRenames = {
  imgChatGptImageMay1420261: "logoPrimary",
  imgFounderImage: "founderAvatar1",
  imgFounderImage1: "founderAvatar2",
  imgFounderImage2: "founderAvatar3",
  imgImage22: "heroShowcase",
  imgV843E8UmyOjPgVum0GyIfT09JMPng: "statAvatar1",
  imgSBCiPqzbnJqniSyz8Q4MIiBn7CPng: "statAvatar2",
  imgYW9EiMgYvm4SFhvwXcbEdlnh668Png: "statAvatar3",
  imgOvAEqZiZdKsjAmkXhaviGa91WfsPng: "statAvatar4",
  imgRK6MlZvsoC8H7BjbqW3Id45LcPng: "statAvatar5",
  imgBorder: "cardBorder",
  imgGZhJ8Volt4XYp5IzfHiUataDsPng: "brandAccent",
  imgBorder1: "cardBorderAlt",
  img0NtfEb6P7C9ZbuTh09TAf2UWcPng: "iconAccent1",
  img46PZyTt33EheY5TVrHk7YSht21GPng: "iconAccent2",
  imgOb1XkuEyp7CvZ02VMk8OHHsibMPng: "iconAccent3",
  imgK9IvYiwT6UTlj77It1EL95VAdUPng: "iconAccent4",
  imgQL8Oidzdlf2SzDmUy3V5DseOs14Png: "iconAccent5",
  img69RBPs3YoWNaUHdUjz6PB64MnuPng: "iconAccent6",
  imgServiceImage: "servicesHero",
  imgImage25: "serviceDetail",
  imgDarkBackImage: "processBackground",
  imgL4E3ZBwyZi5FgK5ArUPtWy1P6SPng: "processOverlay",
  imgXLp3Iul695VjiRypCGziAd7Qs4Png: "iconAccent13",
  imgJaelUjPhtf3E292I8UL5ZxTadgIPng: "iconAccent7",
  imgEv77DG8WX5YkrrCnahtKoFvVmQPng: "iconAccent8",
  imgGRy9PqiKegy3SWflcRjyYuzR5FoPng: "iconAccent9",
  imgUb632ObLj06OTqIijjIoNq7Y6IoPng: "iconAccent10",
  imgLw88A2UkiPOoZqgcBuhIJpt4PaPng: "iconAccent11",
  imgDnWl7MIfQYzXpz0IDTtwigLtYPng: "iconAccent12",
  imgL8YnPfO1KlKps6Bo2S4Dz5WpFKsPng: "testimonialAvatar",
  imgContactBg: "contactBackground",
  imgFooterImage: "footerBackground",
  imgNiceInterior: "interiorShowcase",
  imgImageForYourLogo: "logoPlaceholder",
  imgChatGptImageMay1420262: "logoSecondary",
  imgInnovativeImage: "innovationVisual",
  imgZmyn6GQc2CRvKry99WlzTsRlsiIPng: "iconAccent15",
  imgN4Vzflv7QtonT1Xm2ElyYfVjDlcPng: "iconAccent14",
  imgBaNnhthugcGoM6GrHelOTb6LmP8Png: "advantageVisual3",
  imgImg3Jg76GmWgcXbSrsk0WWajck4VePng: "advantageVisual1",
  imgEtUeVtQpgqu8KadhPFbJzu1C4E4Png: "advantageVisual2",
  imgJllilwLaRge7NnVWlGbMhCmeeFuPng: "testimonialFeature",
  imgNSemvw4UmNjJQg8Rvkj6HWj5OkyPng: "advantageVisual4",
  imgBluredPersonaImage: "personaBlur",
  imgSharpenPersinaImage: "personaSharp",
  imgImageWithDetails: "productDetail",
};

/** @type {Record<string, string>} */
const svgInlineRenames = {
  imgGroup: "maskCirclePrimary",
  imgGroup1: "maskCircleSecondary",
  imgSection: "maskFadeHorizontalNarrow",
  imgFrame13: "maskHeaderBarFade",
  imgSection1: "maskFadeHorizontalWide",
  imgTextBox: "maskFadeVerticalText",
  imgSection2: "maskFadeHorizontalCompact",
};

/** @type {Record<string, string>} */
const pathRenames = {
  p25211600: "ribbonOrnament",
  p2cbc6d00: "headerNotchShadow",
  pe371b80: "founderCollageStroke01",
  p16765780: "founderCollageStroke02",
  p321ea300: "founderCollageStroke03",
  p28602b00: "founderCollageStroke04",
  p3cea4c00: "founderCollageStroke05",
  p30edcb80: "founderCollageStroke06",
  p240b6400: "founderCollageStroke07",
  p1cd3d100: "founderCollageStroke08",
  p28692c00: "founderCollageStroke09",
  p2dfc75e0: "founderCollageStroke10",
  pd702000: "founderCollageStroke11",
  p2b026d40: "founderCollageStroke12",
  p20587440: "founderCollageStroke13",
  p19ce4e80: "founderCollageStroke14",
  p38403d00: "founderCollageStroke15",
  p1f6c6d80: "founderCollageStroke16",
  p13384b80: "founderCollageStroke17",
  p1d643500: "founderCollageStroke18",
  p38e08870: "founderCollageStroke19",
  p29ea7a00: "founderCollageStroke20",
  pc82ae00: "founderCollageStroke21",
  p10d38000: "founderCollageStroke22",
  p24683100: "founderCollageStroke23",
  p28887b00: "founderCollageStroke24",
  p19ce900: "founderCollageStroke25",
  p37fb4780: "founderCollageStroke26",
  p2516a240: "founderCollageStroke27",
  p14a99300: "founderCollageStroke28",
  paa78f80: "founderCollageStroke29",
  pfbded00: "founderCollageStroke30",
  p3a174b00: "founderCollageStroke31",
  p1f481e00: "founderCollageStroke32",
  p5177380: "founderCollageStroke33",
  p1600fa00: "founderCollageStroke34",
  p72fdf00: "founderCollageStroke35",
  p3f5f5d00: "founderCollageStroke36",
  p3b32c670: "founderCollageStroke37",
  p5027c00: "founderCollageStroke38",
  p2d1313e0: "founderCollageStroke39",
  p2ed9500: "founderCollageStroke40",
  pb770400: "founderCollageStroke41",
  p1da1e00: "founderCollageStroke42",
  pc2e8dc0: "founderCollageStroke43",
  p308ca000: "founderCollageStroke44",
  p1f38b400: "founderCollageStroke45",
  p2cb7a1f1: "founderCollageStroke46",
  p345d3e80: "founderCollageStroke47",
  p1c8e4800: "founderCollageStroke48",
  p9da2500: "founderCollageStroke49",
  p2be41980: "founderCollageStroke50",
  p3d14000: "founderCollageStroke51",
  p5cce700: "founderCollageStroke52",
  p3d0f9d00: "founderCollageStroke53",
  p7ad1e00: "founderCollageStroke54",
  p28efb780: "founderCollageStroke55",
  p258a2080: "founderCollageHighlightA",
  paa9c8c0: "founderCollageHighlightB",
  p3b5db40: "founderCollageHighlightC",
  p35f11b20: "socialIconBadge",
  p2cf43380: "wordmarkDailyDecimals",
  p18254100: "footerGlyphA",
  p148d5800: "footerGlyphB",
  p11facd00: "wordmarkDecimals",
  p46a7500: "socialIconInstagram",
  p31ba0d80: "wordmarkDailyDecimalsAlt",
  p1bda8b00: "serviceCardDividerA",
  p35eadc80: "serviceCardDividerB",
  p221598f1: "serviceCardCornerA",
  p3c792400: "serviceCardCornerB",
  p1ba6b300: "processIconPrimary",
  p3cdc9000: "processIconSecondary",
  p2b30e500: "faqChevronGlow",
  p1935a480: "contactActionIcon",
  p19ff2d00: "contactActionIconAlt",
  pa383580: "ctaIconPrimary",
  p1f2caf00: "ctaIconSecondary",
  p12559e00: "footerWatermark",
  p12de0000: "packageIconBox",
  p2db17a80: "packageIconLid",
  p25f53600: "scrollCueChevron",
};

function applyRenames(filePath, renames, { objectKeysOnly = false, svgPathsPrefix = false } = {}) {
  let text = fs.readFileSync(filePath, "utf8");
  const entries = Object.entries(renames).sort((a, b) => b[0].length - a[0].length);
  for (const [from, to] of entries) {
    if (objectKeysOnly) {
      text = text.replace(new RegExp(`\\b${from}:`, "g"), `${to}:`);
    } else if (svgPathsPrefix) {
      text = text.replaceAll(`svgPaths.${from}`, `svgPaths.${to}`);
    } else {
      text = text.replaceAll(from, to);
    }
  }
  fs.writeFileSync(filePath, text);
}

applyRenames(path.join(root, "lib/assets/images.ts"), imageRenames);
applyRenames(path.join(root, "lib/assets/svg-inline.ts"), svgInlineRenames);
applyRenames(path.join(root, "lib/assets/svg-paths.ts"), pathRenames, { objectKeysOnly: true });

const consumers = [
  "components/home/generated/hero.generated.tsx",
  "components/home/generated/about.generated.tsx",
  "components/home/generated/services.generated.tsx",
  "components/home/generated/process.generated.tsx",
  "components/home/generated/testimonials.generated.tsx",
  "components/home/generated/contact.generated.tsx",
  "components/home/generated/footer-main.generated.tsx",
  "components/home/generated/footer-cta.generated.tsx",
  "components/home/generated/advantages.generated.tsx",
  "components/home/ribbon/marquee.tsx",
];
for (const rel of consumers) {
  const fp = path.join(root, rel);
  applyRenames(fp, imageRenames);
  applyRenames(fp, svgInlineRenames);
  applyRenames(fp, pathRenames, { svgPathsPrefix: true });
}

let imagesTs = fs.readFileSync(path.join(root, "lib/assets/images.ts"), "utf8");
imagesTs = imagesTs.replace(
  /^\/\*\*[\s\S]*?\*\/\nfunction p/m,
  "/** Public image URLs (`public/images/*`). */\nfunction imageUrl",
);
imagesTs = imagesTs.replace(/\bp\(/g, "imageUrl(");
imagesTs = imagesTs.replace(/\n\/\*\* [0-9a-f]+… \*\/\n/g, "\n");
if (!imagesTs.startsWith("/** Public")) {
  imagesTs = "/** Public image URLs (`public/images/*`). */\n" + imagesTs;
}
fs.writeFileSync(path.join(root, "lib/assets/images.ts"), imagesTs);

let pathsTs = fs.readFileSync(path.join(root, "lib/assets/svg-paths.ts"), "utf8");
if (!pathsTs.startsWith("/**")) {
  pathsTs =
    "/** Semantic SVG path `d` values used across the landing page. */\n" + pathsTs;
}
if (!pathsTs.includes("export type SvgPathName")) {
  pathsTs = pathsTs.replace(
    "export default svgPaths;",
    "export default svgPaths;\nexport type SvgPathName = keyof typeof svgPaths;",
  );
}
fs.writeFileSync(path.join(root, "lib/assets/svg-paths.ts"), pathsTs);

let inlineTs = fs.readFileSync(path.join(root, "lib/assets/svg-inline.ts"), "utf8");
if (!inlineTs.startsWith("/**")) {
  inlineTs = "/** Inline SVG data URLs used as CSS masks and image sources. */\n" + inlineTs;
}
fs.writeFileSync(path.join(root, "lib/assets/svg-inline.ts"), inlineTs);

console.log("Done.");
