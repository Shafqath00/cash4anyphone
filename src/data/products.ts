export interface DeviceModel {
  slug: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  variants: Variant[];
}

export interface Variant {
  storage: string;
  prices: {
    excellent: number;
    good: number;
    faulty: number;
  };
}

export interface Brand {
  slug: string;
  name: string;
  logo: string;
  categories: string[];
}

export const brands: Brand[] = [
  { slug: "apple", name: "Apple", logo: "/brands/logos/apple.svg", categories: ["phones", "tablets", "watches", "laptops"] },
  { slug: "samsung", name: "Samsung", logo: "/brands/logos/samsung.svg", categories: ["phones", "tablets", "watches"] },
  { slug: "google", name: "Google", logo: "/brands/logos/google.svg", categories: ["phones", "tablets", "watches"] },
  { slug: "huawei", name: "Huawei", logo: "/brands/logos/huawei.svg", categories: ["phones", "tablets"] },
  { slug: "oneplus", name: "OnePlus", logo: "/brands/logos/oneplus.svg", categories: ["phones"] },
  { slug: "sony", name: "Sony", logo: "/brands/logos/sony.svg", categories: ["phones"] },
  { slug: "nokia", name: "Nokia", logo: "/brands/logos/nokia.svg", categories: ["phones"] },
  { slug: "honor", name: "Honor", logo: "/brands/logos/honor.svg", categories: ["phones"] },
  { slug: "motorola", name: "Motorola", logo: "/brands/logos/motorola.svg", categories: ["phones"] },
  { slug: "xiaomi", name: "Xiaomi", logo: "/brands/logos/xiaomi.svg", categories: ["phones"] },
  { slug: "playstation", name: "PlayStation", logo: "/brands/logos/playstation.svg", categories: ["consoles"] },
  { slug: "xbox", name: "Xbox", logo: "/brands/logos/xbox.svg", categories: ["consoles"] },
  { slug: "nintendo", name: "Nintendo", logo: "/brands/logos/nintendo.svg", categories: ["consoles"] },
];

export const devices: DeviceModel[] = [
  // ===== APPLE IPHONES =====
  {
    slug: "iphone-16-pro-max", name: "iPhone 16 Pro Max", brand: "apple", category: "phones",
    image: "/devices/iphone-16-pro-max.png",
    variants: [
      { storage: "256GB", prices: { excellent: 820, good: 680, faulty: 280 } },
      { storage: "512GB", prices: { excellent: 920, good: 780, faulty: 320 } },
      { storage: "1TB", prices: { excellent: 1020, good: 880, faulty: 380 } },
    ],
  },
  {
    slug: "iphone-16-pro", name: "iPhone 16 Pro", brand: "apple", category: "phones",
    image: "/devices/iphone-16-pro.png",
    variants: [
      { storage: "128GB", prices: { excellent: 680, good: 560, faulty: 220 } },
      { storage: "256GB", prices: { excellent: 740, good: 620, faulty: 250 } },
      { storage: "512GB", prices: { excellent: 840, good: 720, faulty: 290 } },
      { storage: "1TB", prices: { excellent: 940, good: 800, faulty: 340 } },
    ],
  },
  {
    slug: "iphone-16-plus", name: "iPhone 16 Plus", brand: "apple", category: "phones",
    image: "/devices/iphone-16-plus.png",
    variants: [
      { storage: "128GB", prices: { excellent: 540, good: 440, faulty: 180 } },
      { storage: "256GB", prices: { excellent: 600, good: 500, faulty: 200 } },
      { storage: "512GB", prices: { excellent: 680, good: 560, faulty: 240 } },
    ],
  },
  {
    slug: "iphone-16", name: "iPhone 16", brand: "apple", category: "phones",
    image: "/devices/iphone-16.png",
    variants: [
      { storage: "128GB", prices: { excellent: 480, good: 390, faulty: 160 } },
      { storage: "256GB", prices: { excellent: 540, good: 440, faulty: 180 } },
      { storage: "512GB", prices: { excellent: 620, good: 510, faulty: 210 } },
    ],
  },
  {
    slug: "iphone-15-pro-max", name: "iPhone 15 Pro Max", brand: "apple", category: "phones",
    image: "/devices/iphone-15-pro-max.png",
    variants: [
      { storage: "256GB", prices: { excellent: 680, good: 560, faulty: 230 } },
      { storage: "512GB", prices: { excellent: 780, good: 640, faulty: 270 } },
      { storage: "1TB", prices: { excellent: 880, good: 740, faulty: 320 } },
    ],
  },
  {
    slug: "iphone-15-pro", name: "iPhone 15 Pro", brand: "apple", category: "phones",
    image: "/devices/iphone-15-pro.png",
    variants: [
      { storage: "128GB", prices: { excellent: 540, good: 440, faulty: 180 } },
      { storage: "256GB", prices: { excellent: 600, good: 500, faulty: 200 } },
      { storage: "512GB", prices: { excellent: 700, good: 580, faulty: 240 } },
      { storage: "1TB", prices: { excellent: 780, good: 660, faulty: 280 } },
    ],
  },
  {
    slug: "iphone-15-plus", name: "iPhone 15 Plus", brand: "apple", category: "phones",
    image: "/devices/iphone-15-plus.png",
    variants: [
      { storage: "128GB", prices: { excellent: 400, good: 320, faulty: 130 } },
      { storage: "256GB", prices: { excellent: 450, good: 360, faulty: 150 } },
      { storage: "512GB", prices: { excellent: 520, good: 420, faulty: 175 } },
    ],
  },
  {
    slug: "iphone-15", name: "iPhone 15", brand: "apple", category: "phones",
    image: "/devices/iphone-15.png",
    variants: [
      { storage: "128GB", prices: { excellent: 350, good: 280, faulty: 115 } },
      { storage: "256GB", prices: { excellent: 400, good: 320, faulty: 135 } },
      { storage: "512GB", prices: { excellent: 460, good: 380, faulty: 155 } },
    ],
  },
  {
    slug: "iphone-14-pro-max", name: "iPhone 14 Pro Max", brand: "apple", category: "phones",
    image: "/devices/iphone-14-pro-max.png",
    variants: [
      { storage: "128GB", prices: { excellent: 480, good: 390, faulty: 160 } },
      { storage: "256GB", prices: { excellent: 530, good: 430, faulty: 180 } },
      { storage: "512GB", prices: { excellent: 620, good: 510, faulty: 210 } },
      { storage: "1TB", prices: { excellent: 700, good: 580, faulty: 240 } },
    ],
  },
  {
    slug: "iphone-14-pro", name: "iPhone 14 Pro", brand: "apple", category: "phones",
    image: "/devices/iphone-14-pro.png",
    variants: [
      { storage: "128GB", prices: { excellent: 400, good: 320, faulty: 130 } },
      { storage: "256GB", prices: { excellent: 450, good: 360, faulty: 150 } },
      { storage: "512GB", prices: { excellent: 530, good: 430, faulty: 175 } },
      { storage: "1TB", prices: { excellent: 600, good: 490, faulty: 200 } },
    ],
  },
  {
    slug: "iphone-14-plus", name: "iPhone 14 Plus", brand: "apple", category: "phones",
    image: "/devices/iphone-14-plus.png",
    variants: [
      { storage: "128GB", prices: { excellent: 300, good: 240, faulty: 100 } },
      { storage: "256GB", prices: { excellent: 340, good: 270, faulty: 115 } },
      { storage: "512GB", prices: { excellent: 400, good: 320, faulty: 135 } },
    ],
  },
  {
    slug: "iphone-14", name: "iPhone 14", brand: "apple", category: "phones",
    image: "/devices/iphone-14.png",
    variants: [
      { storage: "128GB", prices: { excellent: 260, good: 210, faulty: 85 } },
      { storage: "256GB", prices: { excellent: 300, good: 240, faulty: 100 } },
      { storage: "512GB", prices: { excellent: 350, good: 280, faulty: 115 } },
    ],
  },
  {
    slug: "iphone-13-pro-max", name: "iPhone 13 Pro Max", brand: "apple", category: "phones",
    image: "/devices/iphone-13-pro-max.png",
    variants: [
      { storage: "128GB", prices: { excellent: 360, good: 290, faulty: 120 } },
      { storage: "256GB", prices: { excellent: 400, good: 320, faulty: 135 } },
      { storage: "512GB", prices: { excellent: 460, good: 380, faulty: 155 } },
      { storage: "1TB", prices: { excellent: 520, good: 420, faulty: 175 } },
    ],
  },
  {
    slug: "iphone-13-pro", name: "iPhone 13 Pro", brand: "apple", category: "phones",
    image: "/devices/iphone-13-pro.png",
    variants: [
      { storage: "128GB", prices: { excellent: 300, good: 240, faulty: 100 } },
      { storage: "256GB", prices: { excellent: 340, good: 270, faulty: 115 } },
      { storage: "512GB", prices: { excellent: 400, good: 320, faulty: 135 } },
      { storage: "1TB", prices: { excellent: 450, good: 360, faulty: 150 } },
    ],
  },
  {
    slug: "iphone-13", name: "iPhone 13", brand: "apple", category: "phones",
    image: "/devices/iphone-13.png",
    variants: [
      { storage: "128GB", prices: { excellent: 220, good: 175, faulty: 70 } },
      { storage: "256GB", prices: { excellent: 260, good: 210, faulty: 85 } },
      { storage: "512GB", prices: { excellent: 300, good: 240, faulty: 100 } },
    ],
  },
  {
    slug: "iphone-13-mini", name: "iPhone 13 Mini", brand: "apple", category: "phones",
    image: "/devices/iphone-13-mini.png",
    variants: [
      { storage: "128GB", prices: { excellent: 195, good: 155, faulty: 65 } },
      { storage: "256GB", prices: { excellent: 225, good: 180, faulty: 75 } },
      { storage: "512GB", prices: { excellent: 260, good: 210, faulty: 85 } },
    ],
  },
  {
    slug: "iphone-12-pro-max", name: "iPhone 12 Pro Max", brand: "apple", category: "phones",
    image: "/devices/iphone-12-pro-max.png",
    variants: [
      { storage: "128GB", prices: { excellent: 260, good: 210, faulty: 85 } },
      { storage: "256GB", prices: { excellent: 290, good: 235, faulty: 95 } },
      { storage: "512GB", prices: { excellent: 330, good: 265, faulty: 110 } },
    ],
  },
  {
    slug: "iphone-12-pro", name: "iPhone 12 Pro", brand: "apple", category: "phones",
    image: "/devices/iphone-12-pro.png",
    variants: [
      { storage: "128GB", prices: { excellent: 220, good: 175, faulty: 70 } },
      { storage: "256GB", prices: { excellent: 250, good: 200, faulty: 80 } },
      { storage: "512GB", prices: { excellent: 285, good: 230, faulty: 90 } },
    ],
  },
  {
    slug: "iphone-12", name: "iPhone 12", brand: "apple", category: "phones",
    image: "/devices/iphone-12.png",
    variants: [
      { storage: "64GB", prices: { excellent: 150, good: 120, faulty: 50 } },
      { storage: "128GB", prices: { excellent: 175, good: 140, faulty: 55 } },
      { storage: "256GB", prices: { excellent: 200, good: 160, faulty: 65 } },
    ],
  },
  {
    slug: "iphone-12-mini", name: "iPhone 12 Mini", brand: "apple", category: "phones",
    image: "/devices/iphone-12-mini.png",
    variants: [
      { storage: "64GB", prices: { excellent: 120, good: 95, faulty: 40 } },
      { storage: "128GB", prices: { excellent: 140, good: 110, faulty: 45 } },
      { storage: "256GB", prices: { excellent: 160, good: 130, faulty: 50 } },
    ],
  },
  {
    slug: "iphone-11-pro-max", name: "iPhone 11 Pro Max", brand: "apple", category: "phones",
    image: "/devices/iphone-11-pro-max.png",
    variants: [
      { storage: "64GB", prices: { excellent: 195, good: 155, faulty: 65 } },
      { storage: "256GB", prices: { excellent: 225, good: 180, faulty: 75 } },
      { storage: "512GB", prices: { excellent: 260, good: 210, faulty: 85 } },
    ],
  },
  {
    slug: "iphone-11-pro", name: "iPhone 11 Pro", brand: "apple", category: "phones",
    image: "/devices/iphone-11-pro.png",
    variants: [
      { storage: "64GB", prices: { excellent: 165, good: 130, faulty: 55 } },
      { storage: "256GB", prices: { excellent: 195, good: 155, faulty: 65 } },
      { storage: "512GB", prices: { excellent: 225, good: 180, faulty: 75 } },
    ],
  },
  {
    slug: "iphone-11", name: "iPhone 11", brand: "apple", category: "phones",
    image: "/devices/iphone-11.png",
    variants: [
      { storage: "64GB", prices: { excellent: 120, good: 95, faulty: 40 } },
      { storage: "128GB", prices: { excellent: 140, good: 110, faulty: 45 } },
      { storage: "256GB", prices: { excellent: 160, good: 130, faulty: 50 } },
    ],
  },
  {
    slug: "iphone-se-2022", name: "iPhone SE (2022)", brand: "apple", category: "phones",
    image: "/devices/iphone-se-2022.png",
    variants: [
      { storage: "64GB", prices: { excellent: 110, good: 85, faulty: 35 } },
      { storage: "128GB", prices: { excellent: 130, good: 105, faulty: 40 } },
      { storage: "256GB", prices: { excellent: 150, good: 120, faulty: 50 } },
    ],
  },
  {
    slug: "iphone-se-2020", name: "iPhone SE (2020)", brand: "apple", category: "phones",
    image: "/devices/iphone-se-2020.png",
    variants: [
      { storage: "64GB", prices: { excellent: 70, good: 55, faulty: 20 } },
      { storage: "128GB", prices: { excellent: 85, good: 65, faulty: 25 } },
      { storage: "256GB", prices: { excellent: 100, good: 80, faulty: 30 } },
    ],
  },

  // ===== APPLE IPADS =====
  {
    slug: "ipad-pro-m4-13", name: "iPad Pro M4 13\"", brand: "apple", category: "tablets",
    image: "/devices/ipad-pro-m4-13.png",
    variants: [
      { storage: "256GB WiFi", prices: { excellent: 780, good: 640, faulty: 260 } },
      { storage: "512GB WiFi", prices: { excellent: 880, good: 720, faulty: 300 } },
      { storage: "1TB WiFi", prices: { excellent: 1000, good: 820, faulty: 350 } },
      { storage: "256GB WiFi+Cellular", prices: { excellent: 860, good: 700, faulty: 290 } },
    ],
  },
  {
    slug: "ipad-pro-m4-11", name: "iPad Pro M4 11\"", brand: "apple", category: "tablets",
    image: "/devices/ipad-pro-m4-11.png",
    variants: [
      { storage: "256GB WiFi", prices: { excellent: 580, good: 470, faulty: 195 } },
      { storage: "512GB WiFi", prices: { excellent: 680, good: 550, faulty: 230 } },
      { storage: "1TB WiFi", prices: { excellent: 800, good: 650, faulty: 270 } },
    ],
  },
  {
    slug: "ipad-air-m2-13", name: "iPad Air M2 13\"", brand: "apple", category: "tablets",
    image: "/devices/ipad-air-m2-13.png",
    variants: [
      { storage: "128GB WiFi", prices: { excellent: 480, good: 390, faulty: 160 } },
      { storage: "256GB WiFi", prices: { excellent: 540, good: 440, faulty: 180 } },
      { storage: "512GB WiFi", prices: { excellent: 620, good: 510, faulty: 210 } },
    ],
  },
  {
    slug: "ipad-air-m2-11", name: "iPad Air M2 11\"", brand: "apple", category: "tablets",
    image: "/devices/ipad-air-m2-11.png",
    variants: [
      { storage: "128GB WiFi", prices: { excellent: 360, good: 290, faulty: 120 } },
      { storage: "256GB WiFi", prices: { excellent: 420, good: 340, faulty: 140 } },
      { storage: "512GB WiFi", prices: { excellent: 500, good: 410, faulty: 170 } },
    ],
  },
  {
    slug: "ipad-10th-gen", name: "iPad 10th Gen", brand: "apple", category: "tablets",
    image: "/devices/ipad-10th-gen.png",
    variants: [
      { storage: "64GB WiFi", prices: { excellent: 200, good: 160, faulty: 65 } },
      { storage: "256GB WiFi", prices: { excellent: 260, good: 210, faulty: 85 } },
    ],
  },
  {
    slug: "ipad-9th-gen", name: "iPad 9th Gen", brand: "apple", category: "tablets",
    image: "/devices/ipad-9th-gen.png",
    variants: [
      { storage: "64GB WiFi", prices: { excellent: 130, good: 105, faulty: 40 } },
      { storage: "256GB WiFi", prices: { excellent: 170, good: 135, faulty: 55 } },
    ],
  },
  {
    slug: "ipad-mini-6", name: "iPad Mini 6", brand: "apple", category: "tablets",
    image: "/devices/ipad-mini-6.png",
    variants: [
      { storage: "64GB WiFi", prices: { excellent: 240, good: 190, faulty: 80 } },
      { storage: "256GB WiFi", prices: { excellent: 300, good: 240, faulty: 100 } },
    ],
  },

  // ===== APPLE WATCHES =====
  {
    slug: "apple-watch-ultra-2", name: "Apple Watch Ultra 2", brand: "apple", category: "watches",
    image: "/devices/apple-watch-ultra-2.png",
    variants: [
      { storage: "49mm GPS+Cellular", prices: { excellent: 420, good: 340, faulty: 140 } },
    ],
  },
  {
    slug: "apple-watch-series-9", name: "Apple Watch Series 9", brand: "apple", category: "watches",
    image: "/devices/apple-watch-series-9.png",
    variants: [
      { storage: "41mm GPS", prices: { excellent: 200, good: 160, faulty: 65 } },
      { storage: "45mm GPS", prices: { excellent: 230, good: 185, faulty: 75 } },
      { storage: "41mm GPS+Cellular", prices: { excellent: 240, good: 195, faulty: 80 } },
      { storage: "45mm GPS+Cellular", prices: { excellent: 270, good: 220, faulty: 90 } },
    ],
  },
  {
    slug: "apple-watch-se-2022", name: "Apple Watch SE (2022)", brand: "apple", category: "watches",
    image: "/devices/apple-watch-se-2022.png",
    variants: [
      { storage: "40mm GPS", prices: { excellent: 100, good: 80, faulty: 30 } },
      { storage: "44mm GPS", prices: { excellent: 120, good: 95, faulty: 40 } },
    ],
  },

  // ===== APPLE MACBOOKS =====
  {
    slug: "macbook-pro-16-m3-pro", name: "MacBook Pro 16\" M3 Pro", brand: "apple", category: "laptops",
    image: "/devices/macbook-pro-16-m3-pro.png",
    variants: [
      { storage: "512GB", prices: { excellent: 1400, good: 1150, faulty: 480 } },
      { storage: "1TB", prices: { excellent: 1600, good: 1320, faulty: 550 } },
    ],
  },
  {
    slug: "macbook-pro-14-m3-pro", name: "MacBook Pro 14\" M3 Pro", brand: "apple", category: "laptops",
    image: "/devices/macbook-pro-14-m3-pro.png",
    variants: [
      { storage: "512GB", prices: { excellent: 1100, good: 900, faulty: 380 } },
      { storage: "1TB", prices: { excellent: 1280, good: 1050, faulty: 440 } },
    ],
  },
  {
    slug: "macbook-air-15-m3", name: "MacBook Air 15\" M3", brand: "apple", category: "laptops",
    image: "/devices/macbook-air-15-m3.png",
    variants: [
      { storage: "256GB", prices: { excellent: 780, good: 640, faulty: 260 } },
      { storage: "512GB", prices: { excellent: 880, good: 720, faulty: 300 } },
    ],
  },
  {
    slug: "macbook-air-13-m3", name: "MacBook Air 13\" M3", brand: "apple", category: "laptops",
    image: "/devices/macbook-air-13-m3.png",
    variants: [
      { storage: "256GB", prices: { excellent: 620, good: 500, faulty: 210 } },
      { storage: "512GB", prices: { excellent: 720, good: 590, faulty: 240 } },
    ],
  },

  // ===== SAMSUNG PHONES =====
  {
    slug: "samsung-galaxy-s24-ultra", name: "Samsung Galaxy S24 Ultra", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s24-ultra.png",
    variants: [
      { storage: "256GB", prices: { excellent: 620, good: 500, faulty: 210 } },
      { storage: "512GB", prices: { excellent: 700, good: 570, faulty: 240 } },
      { storage: "1TB", prices: { excellent: 800, good: 650, faulty: 270 } },
    ],
  },
  {
    slug: "samsung-galaxy-s24-plus", name: "Samsung Galaxy S24+", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s24-plus.png",
    variants: [
      { storage: "256GB", prices: { excellent: 440, good: 360, faulty: 150 } },
      { storage: "512GB", prices: { excellent: 520, good: 420, faulty: 175 } },
    ],
  },
  {
    slug: "samsung-galaxy-s24", name: "Samsung Galaxy S24", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s24.png",
    variants: [
      { storage: "128GB", prices: { excellent: 340, good: 270, faulty: 115 } },
      { storage: "256GB", prices: { excellent: 390, good: 310, faulty: 130 } },
    ],
  },
  {
    slug: "samsung-galaxy-s23-ultra", name: "Samsung Galaxy S23 Ultra", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s23-ultra.png",
    variants: [
      { storage: "256GB", prices: { excellent: 460, good: 370, faulty: 155 } },
      { storage: "512GB", prices: { excellent: 540, good: 440, faulty: 180 } },
      { storage: "1TB", prices: { excellent: 620, good: 510, faulty: 210 } },
    ],
  },
  {
    slug: "samsung-galaxy-s23-plus", name: "Samsung Galaxy S23+", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s23-plus.png",
    variants: [
      { storage: "256GB", prices: { excellent: 320, good: 260, faulty: 105 } },
      { storage: "512GB", prices: { excellent: 380, good: 310, faulty: 125 } },
    ],
  },
  {
    slug: "samsung-galaxy-s23", name: "Samsung Galaxy S23", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s23.png",
    variants: [
      { storage: "128GB", prices: { excellent: 250, good: 200, faulty: 80 } },
      { storage: "256GB", prices: { excellent: 290, good: 235, faulty: 95 } },
    ],
  },
  {
    slug: "samsung-galaxy-s22-ultra", name: "Samsung Galaxy S22 Ultra", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s22-ultra.png",
    variants: [
      { storage: "128GB", prices: { excellent: 300, good: 240, faulty: 100 } },
      { storage: "256GB", prices: { excellent: 340, good: 275, faulty: 115 } },
      { storage: "512GB", prices: { excellent: 400, good: 320, faulty: 135 } },
    ],
  },
  {
    slug: "samsung-galaxy-s22-plus", name: "Samsung Galaxy S22+", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s22-plus.png",
    variants: [
      { storage: "128GB", prices: { excellent: 200, good: 160, faulty: 65 } },
      { storage: "256GB", prices: { excellent: 240, good: 195, faulty: 80 } },
    ],
  },
  {
    slug: "samsung-galaxy-s22", name: "Samsung Galaxy S22", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s22.png",
    variants: [
      { storage: "128GB", prices: { excellent: 160, good: 130, faulty: 50 } },
      { storage: "256GB", prices: { excellent: 190, good: 155, faulty: 60 } },
    ],
  },
  {
    slug: "samsung-galaxy-s21-ultra", name: "Samsung Galaxy S21 Ultra", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-s21-ultra.png",
    variants: [
      { storage: "128GB", prices: { excellent: 220, good: 175, faulty: 70 } },
      { storage: "256GB", prices: { excellent: 260, good: 210, faulty: 85 } },
      { storage: "512GB", prices: { excellent: 300, good: 240, faulty: 100 } },
    ],
  },
  {
    slug: "samsung-galaxy-z-fold-5", name: "Samsung Galaxy Z Fold 5", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-z-fold-5.png",
    variants: [
      { storage: "256GB", prices: { excellent: 520, good: 420, faulty: 175 } },
      { storage: "512GB", prices: { excellent: 600, good: 490, faulty: 200 } },
    ],
  },
  {
    slug: "samsung-galaxy-z-flip-5", name: "Samsung Galaxy Z Flip 5", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-z-flip-5.png",
    variants: [
      { storage: "256GB", prices: { excellent: 320, good: 260, faulty: 105 } },
      { storage: "512GB", prices: { excellent: 380, good: 310, faulty: 125 } },
    ],
  },
  {
    slug: "samsung-galaxy-z-fold-4", name: "Samsung Galaxy Z Fold 4", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-z-fold-4.png",
    variants: [
      { storage: "256GB", prices: { excellent: 360, good: 290, faulty: 120 } },
      { storage: "512GB", prices: { excellent: 420, good: 340, faulty: 140 } },
    ],
  },
  {
    slug: "samsung-galaxy-z-flip-4", name: "Samsung Galaxy Z Flip 4", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-z-flip-4.png",
    variants: [
      { storage: "128GB", prices: { excellent: 180, good: 145, faulty: 60 } },
      { storage: "256GB", prices: { excellent: 220, good: 175, faulty: 70 } },
    ],
  },
  {
    slug: "samsung-galaxy-a55", name: "Samsung Galaxy A55", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-a55.png",
    variants: [
      { storage: "128GB", prices: { excellent: 140, good: 110, faulty: 45 } },
      { storage: "256GB", prices: { excellent: 165, good: 130, faulty: 55 } },
    ],
  },
  {
    slug: "samsung-galaxy-a54", name: "Samsung Galaxy A54", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-a54.png",
    variants: [
      { storage: "128GB", prices: { excellent: 110, good: 85, faulty: 35 } },
      { storage: "256GB", prices: { excellent: 135, good: 110, faulty: 45 } },
    ],
  },
  {
    slug: "samsung-galaxy-a34", name: "Samsung Galaxy A34", brand: "samsung", category: "phones",
    image: "/devices/samsung-galaxy-a34.png",
    variants: [
      { storage: "128GB", prices: { excellent: 80, good: 65, faulty: 25 } },
      { storage: "256GB", prices: { excellent: 100, good: 80, faulty: 30 } },
    ],
  },

  // ===== SAMSUNG TABLETS =====
  {
    slug: "samsung-galaxy-tab-s9-ultra", name: "Samsung Galaxy Tab S9 Ultra", brand: "samsung", category: "tablets",
    image: "/devices/samsung-galaxy-tab-s9-ultra.png",
    variants: [
      { storage: "256GB WiFi", prices: { excellent: 500, good: 400, faulty: 170 } },
      { storage: "512GB WiFi", prices: { excellent: 580, good: 470, faulty: 195 } },
    ],
  },
  {
    slug: "samsung-galaxy-tab-s9-plus", name: "Samsung Galaxy Tab S9+", brand: "samsung", category: "tablets",
    image: "/devices/samsung-galaxy-tab-s9-plus.png",
    variants: [
      { storage: "256GB WiFi", prices: { excellent: 380, good: 310, faulty: 125 } },
      { storage: "512GB WiFi", prices: { excellent: 450, good: 360, faulty: 150 } },
    ],
  },
  {
    slug: "samsung-galaxy-tab-s9", name: "Samsung Galaxy Tab S9", brand: "samsung", category: "tablets",
    image: "/devices/samsung-galaxy-tab-s9.png",
    variants: [
      { storage: "128GB WiFi", prices: { excellent: 260, good: 210, faulty: 85 } },
      { storage: "256GB WiFi", prices: { excellent: 310, good: 250, faulty: 100 } },
    ],
  },

  // ===== SAMSUNG WATCHES =====
  {
    slug: "samsung-galaxy-watch-6-classic", name: "Samsung Galaxy Watch 6 Classic", brand: "samsung", category: "watches",
    image: "/devices/samsung-galaxy-watch-6-classic.png",
    variants: [
      { storage: "43mm Bluetooth", prices: { excellent: 130, good: 105, faulty: 40 } },
      { storage: "47mm Bluetooth", prices: { excellent: 150, good: 120, faulty: 50 } },
    ],
  },
  {
    slug: "samsung-galaxy-watch-6", name: "Samsung Galaxy Watch 6", brand: "samsung", category: "watches",
    image: "/devices/samsung-galaxy-watch-6.png",
    variants: [
      { storage: "40mm Bluetooth", prices: { excellent: 95, good: 75, faulty: 30 } },
      { storage: "44mm Bluetooth", prices: { excellent: 110, good: 90, faulty: 35 } },
    ],
  },

  // ===== GOOGLE PHONES =====
  {
    slug: "google-pixel-9-pro-xl", name: "Google Pixel 9 Pro XL", brand: "google", category: "phones",
    image: "/devices/google-pixel-9-pro-xl.png",
    variants: [
      { storage: "128GB", prices: { excellent: 480, good: 390, faulty: 160 } },
      { storage: "256GB", prices: { excellent: 540, good: 440, faulty: 180 } },
      { storage: "512GB", prices: { excellent: 620, good: 510, faulty: 210 } },
    ],
  },
  {
    slug: "google-pixel-9-pro", name: "Google Pixel 9 Pro", brand: "google", category: "phones",
    image: "/devices/google-pixel-9-pro.png",
    variants: [
      { storage: "128GB", prices: { excellent: 400, good: 320, faulty: 130 } },
      { storage: "256GB", prices: { excellent: 460, good: 370, faulty: 155 } },
      { storage: "512GB", prices: { excellent: 540, good: 440, faulty: 180 } },
    ],
  },
  {
    slug: "google-pixel-9", name: "Google Pixel 9", brand: "google", category: "phones",
    image: "/devices/google-pixel-9.png",
    variants: [
      { storage: "128GB", prices: { excellent: 320, good: 260, faulty: 105 } },
      { storage: "256GB", prices: { excellent: 370, good: 300, faulty: 125 } },
    ],
  },
  {
    slug: "google-pixel-8-pro", name: "Google Pixel 8 Pro", brand: "google", category: "phones",
    image: "/devices/google-pixel-8-pro.png",
    variants: [
      { storage: "128GB", prices: { excellent: 280, good: 225, faulty: 90 } },
      { storage: "256GB", prices: { excellent: 320, good: 260, faulty: 105 } },
      { storage: "512GB", prices: { excellent: 380, good: 310, faulty: 125 } },
    ],
  },
  {
    slug: "google-pixel-8", name: "Google Pixel 8", brand: "google", category: "phones",
    image: "/devices/google-pixel-8.png",
    variants: [
      { storage: "128GB", prices: { excellent: 210, good: 170, faulty: 65 } },
      { storage: "256GB", prices: { excellent: 250, good: 200, faulty: 80 } },
    ],
  },
  {
    slug: "google-pixel-7-pro", name: "Google Pixel 7 Pro", brand: "google", category: "phones",
    image: "/devices/google-pixel-7-pro.png",
    variants: [
      { storage: "128GB", prices: { excellent: 180, good: 145, faulty: 55 } },
      { storage: "256GB", prices: { excellent: 210, good: 170, faulty: 65 } },
    ],
  },
  {
    slug: "google-pixel-7", name: "Google Pixel 7", brand: "google", category: "phones",
    image: "/devices/google-pixel-7.png",
    variants: [
      { storage: "128GB", prices: { excellent: 130, good: 105, faulty: 40 } },
      { storage: "256GB", prices: { excellent: 160, good: 130, faulty: 50 } },
    ],
  },

  // ===== GOOGLE TABLETS =====
  {
    slug: "google-pixel-tablet", name: "Google Pixel Tablet", brand: "google", category: "tablets",
    image: "/devices/google-pixel-tablet.png",
    variants: [
      { storage: "128GB WiFi", prices: { excellent: 200, good: 160, faulty: 65 } },
      { storage: "256GB WiFi", prices: { excellent: 240, good: 195, faulty: 80 } },
    ],
  },

  // ===== GOOGLE WATCHES =====
  {
    slug: "google-pixel-watch-2", name: "Google Pixel Watch 2", brand: "google", category: "watches",
    image: "/devices/google-pixel-watch-2.png",
    variants: [
      { storage: "WiFi", prices: { excellent: 130, good: 105, faulty: 40 } },
      { storage: "LTE", prices: { excellent: 160, good: 130, faulty: 50 } },
    ],
  },

  // ===== HUAWEI PHONES =====
  {
    slug: "huawei-p60-pro", name: "Huawei P60 Pro", brand: "huawei", category: "phones",
    image: "/devices/huawei-p60-pro.png",
    variants: [
      { storage: "256GB", prices: { excellent: 280, good: 225, faulty: 90 } },
      { storage: "512GB", prices: { excellent: 340, good: 275, faulty: 115 } },
    ],
  },
  {
    slug: "huawei-p50-pro", name: "Huawei P50 Pro", brand: "huawei", category: "phones",
    image: "/devices/huawei-p50-pro.png",
    variants: [
      { storage: "256GB", prices: { excellent: 180, good: 145, faulty: 55 } },
      { storage: "512GB", prices: { excellent: 220, good: 175, faulty: 70 } },
    ],
  },
  {
    slug: "huawei-mate-50-pro", name: "Huawei Mate 50 Pro", brand: "huawei", category: "phones",
    image: "/devices/huawei-mate-50-pro.png",
    variants: [
      { storage: "256GB", prices: { excellent: 240, good: 195, faulty: 80 } },
      { storage: "512GB", prices: { excellent: 300, good: 240, faulty: 100 } },
    ],
  },

  // ===== HUAWEI TABLETS =====
  {
    slug: "huawei-matepad-pro-12", name: "Huawei MatePad Pro 12.6\"", brand: "huawei", category: "tablets",
    image: "/devices/huawei-matepad-pro-12.png",
    variants: [
      { storage: "256GB WiFi", prices: { excellent: 260, good: 210, faulty: 85 } },
      { storage: "512GB WiFi", prices: { excellent: 320, good: 260, faulty: 105 } },
    ],
  },

  // ===== ONEPLUS PHONES =====
  {
    slug: "oneplus-12", name: "OnePlus 12", brand: "oneplus", category: "phones",
    image: "/devices/oneplus-12.png",
    variants: [
      { storage: "256GB", prices: { excellent: 340, good: 275, faulty: 115 } },
      { storage: "512GB", prices: { excellent: 400, good: 320, faulty: 135 } },
    ],
  },
  {
    slug: "oneplus-11", name: "OnePlus 11", brand: "oneplus", category: "phones",
    image: "/devices/oneplus-11.png",
    variants: [
      { storage: "128GB", prices: { excellent: 200, good: 160, faulty: 65 } },
      { storage: "256GB", prices: { excellent: 240, good: 195, faulty: 80 } },
    ],
  },
  {
    slug: "oneplus-nord-3", name: "OnePlus Nord 3", brand: "oneplus", category: "phones",
    image: "/devices/oneplus-nord-3.png",
    variants: [
      { storage: "128GB", prices: { excellent: 120, good: 95, faulty: 40 } },
      { storage: "256GB", prices: { excellent: 150, good: 120, faulty: 50 } },
    ],
  },

  // ===== SONY PHONES =====
  {
    slug: "sony-xperia-1-v", name: "Sony Xperia 1 V", brand: "sony", category: "phones",
    image: "/devices/sony-xperia-1-v.png",
    variants: [
      { storage: "256GB", prices: { excellent: 380, good: 310, faulty: 125 } },
      { storage: "512GB", prices: { excellent: 440, good: 360, faulty: 150 } },
    ],
  },
  {
    slug: "sony-xperia-5-v", name: "Sony Xperia 5 V", brand: "sony", category: "phones",
    image: "/devices/sony-xperia-5-v.png",
    variants: [
      { storage: "128GB", prices: { excellent: 280, good: 225, faulty: 90 } },
      { storage: "256GB", prices: { excellent: 320, good: 260, faulty: 105 } },
    ],
  },
  {
    slug: "sony-xperia-10-v", name: "Sony Xperia 10 V", brand: "sony", category: "phones",
    image: "/devices/sony-xperia-10-v.png",
    variants: [
      { storage: "128GB", prices: { excellent: 120, good: 95, faulty: 40 } },
    ],
  },

  // ===== NOKIA PHONES =====
  {
    slug: "nokia-xr21", name: "Nokia XR21", brand: "nokia", category: "phones",
    image: "/devices/nokia-xr21.png",
    variants: [
      { storage: "128GB", prices: { excellent: 100, good: 80, faulty: 30 } },
    ],
  },
  {
    slug: "nokia-g42", name: "Nokia G42", brand: "nokia", category: "phones",
    image: "/devices/nokia-g42.png",
    variants: [
      { storage: "128GB", prices: { excellent: 50, good: 35, faulty: 15 } },
    ],
  },

  // ===== HONOR PHONES =====
  {
    slug: "honor-magic-6-pro", name: "Honor Magic 6 Pro", brand: "honor", category: "phones",
    image: "/devices/honor-magic-6-pro.png",
    variants: [
      { storage: "256GB", prices: { excellent: 300, good: 240, faulty: 100 } },
      { storage: "512GB", prices: { excellent: 360, good: 290, faulty: 120 } },
    ],
  },
  {
    slug: "honor-magic-5-pro", name: "Honor Magic 5 Pro", brand: "honor", category: "phones",
    image: "/devices/honor-magic-5-pro.png",
    variants: [
      { storage: "256GB", prices: { excellent: 200, good: 160, faulty: 65 } },
      { storage: "512GB", prices: { excellent: 250, good: 200, faulty: 80 } },
    ],
  },
  {
    slug: "honor-90", name: "Honor 90", brand: "honor", category: "phones",
    image: "/devices/honor-90.png",
    variants: [
      { storage: "256GB", prices: { excellent: 130, good: 105, faulty: 40 } },
      { storage: "512GB", prices: { excellent: 160, good: 130, faulty: 50 } },
    ],
  },

  // ===== MOTOROLA PHONES =====
  {
    slug: "motorola-edge-40-pro", name: "Motorola Edge 40 Pro", brand: "motorola", category: "phones",
    image: "/devices/motorola-edge-40-pro.png",
    variants: [
      { storage: "256GB", prices: { excellent: 180, good: 145, faulty: 55 } },
    ],
  },
  {
    slug: "motorola-razr-40-ultra", name: "Motorola Razr 40 Ultra", brand: "motorola", category: "phones",
    image: "/devices/motorola-razr-40-ultra.png",
    variants: [
      { storage: "256GB", prices: { excellent: 280, good: 225, faulty: 90 } },
    ],
  },
  {
    slug: "motorola-g84", name: "Motorola Moto G84", brand: "motorola", category: "phones",
    image: "/devices/motorola-g84.png",
    variants: [
      { storage: "256GB", prices: { excellent: 70, good: 55, faulty: 20 } },
    ],
  },

  // ===== XIAOMI PHONES =====
  {
    slug: "xiaomi-14-pro", name: "Xiaomi 14 Pro", brand: "xiaomi", category: "phones",
    image: "/devices/xiaomi-14-pro.png",
    variants: [
      { storage: "256GB", prices: { excellent: 300, good: 240, faulty: 100 } },
      { storage: "512GB", prices: { excellent: 360, good: 290, faulty: 120 } },
    ],
  },
  {
    slug: "xiaomi-14", name: "Xiaomi 14", brand: "xiaomi", category: "phones",
    image: "/devices/xiaomi-14.png",
    variants: [
      { storage: "256GB", prices: { excellent: 240, good: 195, faulty: 80 } },
      { storage: "512GB", prices: { excellent: 290, good: 235, faulty: 95 } },
    ],
  },
  {
    slug: "xiaomi-13t-pro", name: "Xiaomi 13T Pro", brand: "xiaomi", category: "phones",
    image: "/devices/xiaomi-13t-pro.png",
    variants: [
      { storage: "256GB", prices: { excellent: 180, good: 145, faulty: 55 } },
      { storage: "512GB", prices: { excellent: 220, good: 175, faulty: 70 } },
    ],
  },
  {
    slug: "xiaomi-redmi-note-13-pro-plus", name: "Xiaomi Redmi Note 13 Pro+", brand: "xiaomi", category: "phones",
    image: "/devices/xiaomi-redmi-note-13-pro-plus.png",
    variants: [
      { storage: "256GB", prices: { excellent: 110, good: 85, faulty: 35 } },
      { storage: "512GB", prices: { excellent: 140, good: 110, faulty: 45 } },
    ],
  },

  // ===== PLAYSTATION CONSOLES =====
  {
    slug: "ps5-digital", name: "PlayStation 5 Digital Edition", brand: "playstation", category: "consoles",
    image: "/devices/ps5-digital.png",
    variants: [
      { storage: "Standard", prices: { excellent: 240, good: 195, faulty: 80 } },
    ],
  },
  {
    slug: "ps5-disc", name: "PlayStation 5 Disc Edition", brand: "playstation", category: "consoles",
    image: "/devices/ps5-disc.png",
    variants: [
      { storage: "Standard", prices: { excellent: 300, good: 240, faulty: 100 } },
    ],
  },
  {
    slug: "ps5-slim-digital", name: "PlayStation 5 Slim Digital", brand: "playstation", category: "consoles",
    image: "/devices/ps5-slim-digital.png",
    variants: [
      { storage: "Standard", prices: { excellent: 220, good: 175, faulty: 70 } },
    ],
  },
  {
    slug: "ps5-slim-disc", name: "PlayStation 5 Slim Disc", brand: "playstation", category: "consoles",
    image: "/devices/ps5-slim-disc.png",
    variants: [
      { storage: "Standard", prices: { excellent: 280, good: 225, faulty: 90 } },
    ],
  },
  {
    slug: "ps5-pro", name: "PlayStation 5 Pro", brand: "playstation", category: "consoles",
    image: "/devices/ps5-pro.png",
    variants: [
      { storage: "2TB", prices: { excellent: 480, good: 390, faulty: 160 } },
    ],
  },
  {
    slug: "ps4-pro", name: "PlayStation 4 Pro", brand: "playstation", category: "consoles",
    image: "/devices/ps4-pro.png",
    variants: [
      { storage: "1TB", prices: { excellent: 120, good: 95, faulty: 40 } },
    ],
  },
  {
    slug: "ps4-slim", name: "PlayStation 4 Slim", brand: "playstation", category: "consoles",
    image: "/devices/ps4-slim.png",
    variants: [
      { storage: "500GB", prices: { excellent: 80, good: 65, faulty: 25 } },
      { storage: "1TB", prices: { excellent: 95, good: 75, faulty: 30 } },
    ],
  },
  {
    slug: "ps4", name: "PlayStation 4", brand: "playstation", category: "consoles",
    image: "/devices/ps4.png",
    variants: [
      { storage: "500GB", prices: { excellent: 65, good: 50, faulty: 20 } },
    ],
  },
  {
    slug: "psvr2", name: "PlayStation VR2", brand: "playstation", category: "consoles",
    image: "/devices/psvr2.png",
    variants: [
      { storage: "Standard", prices: { excellent: 260, good: 210, faulty: 85 } },
    ],
  },

  // ===== XBOX CONSOLES =====
  {
    slug: "xbox-series-x", name: "Xbox Series X", brand: "xbox", category: "consoles",
    image: "/devices/xbox-series-x.png",
    variants: [
      { storage: "1TB", prices: { excellent: 260, good: 210, faulty: 85 } },
    ],
  },
  {
    slug: "xbox-series-s", name: "Xbox Series S", brand: "xbox", category: "consoles",
    image: "/devices/xbox-series-s.png",
    variants: [
      { storage: "512GB", prices: { excellent: 130, good: 105, faulty: 40 } },
      { storage: "1TB", prices: { excellent: 160, good: 130, faulty: 50 } },
    ],
  },
  {
    slug: "xbox-one-x", name: "Xbox One X", brand: "xbox", category: "consoles",
    image: "/devices/xbox-one-x.png",
    variants: [
      { storage: "1TB", prices: { excellent: 95, good: 75, faulty: 30 } },
    ],
  },
  {
    slug: "xbox-one-s", name: "Xbox One S", brand: "xbox", category: "consoles",
    image: "/devices/xbox-one-s.png",
    variants: [
      { storage: "500GB", prices: { excellent: 55, good: 40, faulty: 15 } },
      { storage: "1TB", prices: { excellent: 70, good: 55, faulty: 20 } },
    ],
  },
  {
    slug: "xbox-one", name: "Xbox One", brand: "xbox", category: "consoles",
    image: "/devices/xbox-one.png",
    variants: [
      { storage: "500GB", prices: { excellent: 40, good: 30, faulty: 10 } },
    ],
  },

  // ===== NINTENDO CONSOLES =====
  {
    slug: "nintendo-switch-oled", name: "Nintendo Switch OLED", brand: "nintendo", category: "consoles",
    image: "/devices/nintendo-switch-oled.png",
    variants: [
      { storage: "64GB", prices: { excellent: 195, good: 155, faulty: 65 } },
    ],
  },
  {
    slug: "nintendo-switch-v2", name: "Nintendo Switch V2", brand: "nintendo", category: "consoles",
    image: "/devices/nintendo-switch-v2.png",
    variants: [
      { storage: "32GB", prices: { excellent: 140, good: 110, faulty: 45 } },
    ],
  },
  {
    slug: "nintendo-switch-lite", name: "Nintendo Switch Lite", brand: "nintendo", category: "consoles",
    image: "/devices/nintendo-switch-lite.png",
    variants: [
      { storage: "32GB", prices: { excellent: 95, good: 75, faulty: 30 } },
    ],
  },
];

// Helper functions
export function getDevicesByBrand(brandSlug: string): DeviceModel[] {
  return devices.filter((d) => d.brand === brandSlug);
}

export function getDevicesByBrandAndCategory(brandSlug: string, category: string): DeviceModel[] {
  return devices.filter((d) => d.brand === brandSlug && d.category === category);
}

export function getDeviceBySlug(slug: string): DeviceModel | undefined {
  return devices.find((d) => d.slug === slug);
}

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

export function searchDevices(query: string): DeviceModel[] {
  const lower = query.toLowerCase();
  return devices.filter(
    (d) =>
      d.name.toLowerCase().includes(lower) ||
      d.brand.toLowerCase().includes(lower) ||
      d.category.toLowerCase().includes(lower)
  );
}

export function getMaxPrice(device: DeviceModel): number {
  return Math.max(...device.variants.map((v) => v.prices.excellent));
}

export function getCategoryLabel(cat: string): string {
  const labels: Record<string, string> = {
    phones: "Phones",
    tablets: "Tablets",
    watches: "Smartwatches",
    laptops: "Laptops",
    consoles: "Games Consoles",
  };
  return labels[cat] || cat;
}

export function getAllCategories(): string[] {
  return ["phones", "tablets", "watches", "laptops", "consoles"];
}

export function getDevicesByCategory(category: string): DeviceModel[] {
  return devices.filter((d) => d.category === category);
}
