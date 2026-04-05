"use client";

import { useState } from "react";
import Image from "next/image";
import { Smartphone, Tablet, Watch, Laptop, Gamepad2 } from "lucide-react";

const categoryFallbackIcon: Record<string, React.ReactNode> = {
  phones: <Smartphone className="w-1/3 h-1/3 text-gray-300" />,
  tablets: <Tablet className="w-1/3 h-1/3 text-gray-300" />,
  watches: <Watch className="w-1/3 h-1/3 text-gray-300" />,
  laptops: <Laptop className="w-1/3 h-1/3 text-gray-300" />,
  consoles: <Gamepad2 className="w-1/3 h-1/3 text-gray-300" />,
};

// GSMArena public image CDN — freely accessible product images for all listed devices
const G = "https://fdn2.gsmarena.com/vv/bigpic";

export const deviceImageMap: Record<string, string> = {
  // ── Apple iPhones ──────────────────────────────────────────────────────────
  "iphone-16-pro-max":     `${G}/apple-iphone-16-pro-max.jpg`,
  "iphone-16-pro":         `${G}/apple-iphone-16-pro.jpg`,
  "iphone-16-plus":        `${G}/apple-iphone-16-plus.jpg`,
  "iphone-16":             `${G}/apple-iphone-16.jpg`,
  "iphone-15-pro-max":     `${G}/apple-iphone-15-pro-max.jpg`,
  "iphone-15-pro":         `${G}/apple-iphone-15-pro.jpg`,
  "iphone-15-plus":        `${G}/apple-iphone-15.jpg`,
  "iphone-15":             `${G}/apple-iphone-15.jpg`,
  "iphone-14-pro-max":     `${G}/apple-iphone-14-pro.jpg`,
  "iphone-14-pro":         `${G}/apple-iphone-14-pro.jpg`,
  "iphone-14-plus":        `${G}/apple-iphone-14-plus.jpg`,
  "iphone-14":             `${G}/apple-iphone-14.jpg`,
  "iphone-13-pro-max":     `${G}/apple-iphone-13-pro-max.jpg`,
  "iphone-13-pro":         `${G}/apple-iphone-13-pro.jpg`,
  "iphone-13":             `${G}/apple-iphone-13.jpg`,
  "iphone-13-mini":        `${G}/apple-iphone-13-mini.jpg`,
  "iphone-12-pro-max":     `${G}/apple-iphone-12-pro-max.jpg`,
  "iphone-12-pro":         `${G}/apple-iphone-12-pro.jpg`,
  "iphone-12":             `${G}/apple-iphone-12.jpg`,
  "iphone-12-mini":        `${G}/apple-iphone-12-mini.jpg`,
  "iphone-11-pro-max":     `${G}/apple-iphone-11-pro.jpg`,
  "iphone-11-pro":         `${G}/apple-iphone-11-pro.jpg`,
  "iphone-11":             `${G}/apple-iphone-11.jpg`,
  "iphone-se-2022":        `${G}/apple-iphone-se-2022.jpg`,
  "iphone-se-2020":        `${G}/apple-iphone-se-2020.jpg`,
  // ── Apple iPads ────────────────────────────────────────────────────────────
  "ipad-pro-m4-13":        `${G}/apple-ipad-pro-13-2024.jpg`,
  "ipad-pro-m4-11":        `${G}/apple-ipad-air-11-2024.jpg`,
  "ipad-air-m2-13":        `${G}/apple-ipad-air-13-2024.jpg`,
  "ipad-air-m2-11":        `${G}/apple-ipad-air-11-2024.jpg`,
  "ipad-10th-gen":         `${G}/apple-ipad-10-2022.jpg`,
  "ipad-9th-gen":          `${G}/apple-ipad-10-2022.jpg`,
  "ipad-mini-6":           `${G}/apple-ipad-mini-2021.jpg`,
  // ── Apple Watches ──────────────────────────────────────────────────────────
  "apple-watch-ultra-2":   `${G}/apple-watch-ultra2.jpg`,
  "apple-watch-series-9":  `${G}/apple-watch-series9.jpg`,
  "apple-watch-se-2022":   `${G}/apple-watch-series9.jpg`,
  // ── Samsung Phones ─────────────────────────────────────────────────────────
  "samsung-galaxy-s24-ultra": "/devices/samsung-s24-ultra.jpg",
  "samsung-galaxy-s24-plus":  "/devices/samsung-s24.jpg",
  "samsung-galaxy-s24":       "/devices/samsung-s24.jpg",
  "samsung-galaxy-s23-ultra": `${G}/samsung-galaxy-s23-ultra-5g.jpg`,
  "samsung-galaxy-s23-plus":  `${G}/samsung-galaxy-s23-plus-5g.jpg`,
  "samsung-galaxy-s23":       `${G}/samsung-galaxy-s23-5g.jpg`,
  "samsung-galaxy-s22-ultra": `${G}/samsung-galaxy-s22-ultra-5g.jpg`,
  "samsung-galaxy-s22-plus":  `${G}/samsung-galaxy-s22-plus-5g.jpg`,
  "samsung-galaxy-s22":       `${G}/samsung-galaxy-s22-5g.jpg`,
  "samsung-galaxy-s21-ultra": "/devices/samsung-s21-ultra.jpg",
  "samsung-galaxy-z-fold-5":  `${G}/samsung-galaxy-z-fold5.jpg`,
  "samsung-galaxy-z-flip-5":  `${G}/samsung-galaxy-z-flip5.jpg`,
  "samsung-galaxy-z-fold-4":  `${G}/samsung-galaxy-z-fold4.jpg`,
  "samsung-galaxy-z-flip-4":  "/devices/samsung-z-flip4.jpg",
  "samsung-galaxy-a55":       `${G}/samsung-galaxy-a55.jpg`,
  "samsung-galaxy-a54":       `${G}/samsung-galaxy-a54.jpg`,
  "samsung-galaxy-a34":       `${G}/samsung-galaxy-a34.jpg`,
  // ── Samsung Tablets ────────────────────────────────────────────────────────
  "samsung-galaxy-tab-s9-ultra": `${G}/samsung-galaxy-tab-s9-ultra.jpg`,
  "samsung-galaxy-tab-s9-plus":  `${G}/samsung-galaxy-tab-s9-plus.jpg`,
  "samsung-galaxy-tab-s9":       `${G}/samsung-galaxy-tab-s9.jpg`,
  // ── Samsung Watches ────────────────────────────────────────────────────────
  "samsung-galaxy-watch-6-classic": `${G}/samsung-galaxy-watch6-classic.jpg`,
  "samsung-galaxy-watch-6":         `${G}/samsung-galaxy-watch6.jpg`,
  // ── Google Phones ──────────────────────────────────────────────────────────
  "google-pixel-9-pro-xl": `${G}/google-pixel-8-pro.jpg`,
  "google-pixel-9-pro":    `${G}/google-pixel-8-pro.jpg`,
  "google-pixel-9":        `${G}/google-pixel-8.jpg`,
  "google-pixel-8-pro":    `${G}/google-pixel-8-pro.jpg`,
  "google-pixel-8":        `${G}/google-pixel-8.jpg`,
  "google-pixel-7-pro":    `${G}/google-pixel7-pro.jpg`,
  "google-pixel-7":        `${G}/google-pixel7.jpg`,
  // ── Google Tablet & Watch ──────────────────────────────────────────────────
  "google-pixel-tablet":   "/devices/google-pixel-tablet.jpg",
  "google-pixel-watch-2":  `${G}/google-pixel-watch-2.jpg`,
  // ── Huawei ─────────────────────────────────────────────────────────────────
  "huawei-p60-pro":        `${G}/huawei-p60-pro.jpg`,
  "huawei-p50-pro":        `${G}/huawei-p50-pro.jpg`,
  "huawei-mate-50-pro":    `${G}/huawei-mate-50-pro.jpg`,
  // ── OnePlus ────────────────────────────────────────────────────────────────
  "oneplus-12":            `${G}/oneplus-12.jpg`,
  "oneplus-11":            `${G}/oneplus-11.jpg`,
  "oneplus-nord-3":        `${G}/oneplus-nord-ce3-5g.jpg`,
  // ── Sony ───────────────────────────────────────────────────────────────────
  "sony-xperia-1-v":       `${G}/sony-xperia-1-v.jpg`,
  "sony-xperia-5-v":       `${G}/sony-xperia-5-v.jpg`,
  "sony-xperia-10-v":      `${G}/sony-xperia-1-v.jpg`,
  // ── Nokia ──────────────────────────────────────────────────────────────────
  "nokia-xr21":            `${G}/nokia-xr21.jpg`,
  "nokia-g42":             `${G}/nokia-g42-5g.jpg`,
  // ── Honor ──────────────────────────────────────────────────────────────────
  "honor-magic-6-pro":     `${G}/honor-magic6-pro.jpg`,
  "honor-magic-5-pro":     `${G}/honor-magic5-pro.jpg`,
  "honor-90":              `${G}/honor-90.jpg`,
  // ── Motorola ───────────────────────────────────────────────────────────────
  "motorola-edge-40-pro":  `${G}/motorola-edge-40-pro.jpg`,
  "motorola-razr-40-ultra":`${G}/motorola-razr-40-ultra.jpg`,
  "motorola-g84":          `${G}/motorola-moto-g84.jpg`,
  // ── Xiaomi ─────────────────────────────────────────────────────────────────
  "xiaomi-14-pro":                   `${G}/xiaomi-14-pro.jpg`,
  "xiaomi-14":                       `${G}/xiaomi-14.jpg`,
  "xiaomi-13t-pro":                  `${G}/xiaomi-13t-pro.jpg`,
  "xiaomi-redmi-note-13-pro-plus":   `${G}/xiaomi-redmi-note-13-pro-plus.jpg`,
  // ── PlayStation ────────────────────────────────────────────────────────────
  "ps5-digital":      "/devices/ps5.png",
  "ps5-disc":         "/devices/ps5.png",
  "ps5-slim-digital": "/devices/ps5.png",
  "ps5-slim-disc":    "/devices/ps5.png",
  "ps5-pro":          "/devices/ps5.png",
  "ps4-pro":          "/devices/ps4pro.png",
  "ps4-slim":         "/devices/ps4.jpg",
  "ps4":              "/devices/ps4.jpg",
  "psvr2":            "/devices/psvr2.jpg",
  // ── Xbox ───────────────────────────────────────────────────────────────────
  "xbox-series-x":    "/devices/xbox-series-x.png",
  "xbox-series-s":    "/devices/xbox-series-s.png",
  "xbox-one-x":       "/devices/xbox-one.jpg",
  "xbox-one-s":       "/devices/xbox-one.jpg",
  "xbox-one":         "/devices/xbox-one.jpg",
  // ── Nintendo ───────────────────────────────────────────────────────────────
  "nintendo-switch-oled": "/devices/nintendo-switch.jpg",
  "nintendo-switch-v2":   "/devices/nintendo-switch.jpg",
  "nintendo-switch-lite": "/devices/nintendo-switch-lite.png",
};

interface DeviceImageProps {
  slug: string;
  name: string;
  category: string;
  imageOverride?: string;
  /** "fill" — stretches to fill parent (parent must be relative+sized).
   *  "sm" | "md" | "lg" | "xl" — self-contained fixed-size box. */
  size?: "fill" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

const fixedSizes = {
  sm: "w-14 h-14",
  md: "w-20 h-20",
  lg: "w-28 h-28",
  xl: "w-40 h-40",
};

export default function DeviceImage({
  slug,
  name,
  category,
  imageOverride,
  size = "md",
  className = "",
}: DeviceImageProps) {
  const src = imageOverride || deviceImageMap[slug];
  const [failed, setFailed] = useState(!src);

  const fallback = (
    <div className="w-full h-full flex items-center justify-center">
      {categoryFallbackIcon[category] || <Smartphone className="w-1/3 h-1/3 text-gray-300" />}
    </div>
  );

  // ── Fill mode: image fills a relative parent ──────────────────────────────
  if (size === "fill") {
    if (failed || !src) return fallback;
    return (
      <Image
        src={src}
        alt={name}
        fill
        sizes="(max-width: 768px) 50vw, 33vw"
        className={`object-contain p-3 ${className}`}
        onError={() => setFailed(true)}
      />
    );
  }

  // ── Fixed-size box mode ───────────────────────────────────────────────────
  const boxClass = fixedSizes[size] ?? fixedSizes.md;

  if (failed || !src) {
    return (
      <div className={`${boxClass} bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center ${className}`}>
        {categoryFallbackIcon[category] || <Smartphone className="w-1/3 h-1/3 text-gray-300" />}
      </div>
    );
  }

  return (
    <div className={`${boxClass} relative rounded-xl overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={name}
        fill
        sizes="160px"
        className="object-contain p-2"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
