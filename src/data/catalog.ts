export type CategoryId =
  | 'all'
  | 'ppe'
  | 'workwear'
  | 'reflective-lights'
  | 'fire-safety'
  | 'measuring-print'
  | 'accessories';

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  badgeLabel: string;
  description: string;
  imageUrl?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  series: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryIds: Exclude<CategoryId, 'all'>[];
  priceMnt: number;
  originalPriceMnt?: number;
  badge: string;
  featured?: boolean;
  imageUrl: string;
  galleryUrls: string[];
  shortDescription: string;
  specs: string[];
}

export const CATEGORIES: Category[] = [
  {
    "id": "all",
    "name": "Бүх бүтээгдэхүүн",
    "shortName": "Бүгд",
    "badgeLabel": "safetyPT",
    "description": "ХАБЭА-н хамгаалах хэрэгсэл, ажлын хувцас, гал унтраах болон туслах хэрэгсэл"
  },
  {
    "id": "ppe",
    "name": "Хамгаалах хэрэгсэл",
    "shortName": "Хамгаалалт",
    "badgeLabel": "PPE",
    "description": "Толгой, нүд, амьсгал, сонсгол, гар, хөл болон гагнуурчны хамгаалалт",
    "imageUrl": "https://cdn.zochil.shop/ab9f94a7-1199-4fd6-860d-f8b2772586ea.jpg"
  },
  {
    "id": "workwear",
    "name": "Ажлын хувцас",
    "shortName": "Ажлын хувцас",
    "badgeLabel": "WORKWEAR",
    "description": "Өвөл зуны хослол, хавар намрын куртик, ажлын хантааз, цамц",
    "imageUrl": "https://cdn.zochil.shop/8f116cd1-f281-4825-95d6-79765ac57ee8.jpg"
  },
  {
    "id": "reflective-lights",
    "name": "Цацруулагч, тууз, гэрэл",
    "shortName": "Цацруулагч & Гэрэл",
    "badgeLabel": "VISIBILITY",
    "description": "Анхааруулах тууз, цацруулагч, дохионы гэрэл, замын хэрэгсэл",
    "imageUrl": "https://cdn.zochil.shop/782ce7ce-3697-4b0f-8d18-dd3c9463e350.jpg"
  },
  {
    "id": "fire-safety",
    "name": "Гал унтраах анхан шатны багаж",
    "shortName": "Гал унтраах",
    "badgeLabel": "FIRE SAFETY",
    "description": "Гал унтраагуур, галын хөнжил, самбар, анхан шатны багаж хэрэгсэл",
    "imageUrl": "https://cdn.zochil.shop/aa6ce71b-9ea5-4471-921a-45c59467fc4c.jpg"
  },
  {
    "id": "measuring-print",
    "name": "Орчны хэмжилт & Хэвлэл",
    "shortName": "Хэмжилт & Хэвлэл",
    "badgeLabel": "MEASURING",
    "description": "Орчны хэмжилтийн багаж болон ХАБЭА-н тэмдэг, санамж хэвлэл",
    "imageUrl": "https://cdn.zochil.shop/25c59c71-8f17-4097-b7c1-46ea3d07e312.jpg"
  },
  {
    "id": "accessories",
    "name": "Бусад туслах хэрэгсэл",
    "shortName": "Туслах хэрэгсэл",
    "badgeLabel": "ACCESSORIES",
    "description": "Анхны тусламж, цоож, бүс, ХАБЭА-н нэмэлт туслах хэрэгсэл",
    "imageUrl": "https://cdn.zochil.shop/8f116cd1-f281-4825-95d6-79765ac57ee8.jpg"
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": "spt-350938",
    "sku": "HVK07",
    "name": "Цацруулагчтай цамц",
    "brand": "safetyPT",
    "series": "Цамц",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 55000,
    "originalPriceMnt": 68000,
    "badge": "Хямдрал",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/4c7c4327-9cdc-482c-8596-b5176f1bd39c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4c7c4327-9cdc-482c-8596-b5176f1bd39c.jpg",
      "https://cdn.zochil.shop/08a56942-8058-4600-9b91-b4619dc8ad20.jpg",
      "https://cdn.zochil.shop/e4c7d060-ae4d-4865-870b-5444e0c5b0ce.jpg"
    ],
    "shortDescription": "Цацруулагчтай цамц · Өнгө: Улбар шар, шар, хар хөх · Size: S, M, L, XL, 2XL · Нийцсэн стандартууд: EN ISO20471 class3, class2 · ANSI/ISEA 107-2020 · GB20653-2020 · AS-NZS4602 · Мат...",
    "specs": [
      "Ангилал: Цамц",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457860",
    "sku": "SPT-457860",
    "name": "Ажлын хувцас хос",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 50000,
    "originalPriceMnt": 63000,
    "badge": "Хямдрал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/998982c9-2a3a-40b2-9839-5435c250b526.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/998982c9-2a3a-40b2-9839-5435c250b526.jpg",
      "https://cdn.zochil.shop/65828e57-41b5-49cb-9c44-31d5dbb1010a.jpg",
      "https://cdn.zochil.shop/282d0b76-993f-4ded-8e31-82e8fda1026a.jpg"
    ],
    "shortDescription": "Өнгө: саарал хар хөх · Size: 170, 175, 180, 185, 190, 195",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457859",
    "sku": "SPT-457859",
    "name": "Ажлын хувцас /солонгос загвар/",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 50000,
    "originalPriceMnt": 70000,
    "badge": "Хямдрал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4c4d898f-fc3d-410a-ab63-dd40c5b158a4.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4c4d898f-fc3d-410a-ab63-dd40c5b158a4.jpg",
      "https://cdn.zochil.shop/20508186-3a1e-4749-829a-990cf55d0add.jpg",
      "https://cdn.zochil.shop/334729f3-9779-486a-a616-af775e3b6605.jpg"
    ],
    "shortDescription": "Өнгө: саарал, ногоон, бор, улаан · Size: 170, 175, 180, 185, 190, 195",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350948",
    "sku": "SPT-350948",
    "name": "Ажлын гутал",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 58000,
    "originalPriceMnt": 85000,
    "badge": "Хямдрал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/38d7aad7-5b1c-452c-9d04-08f7fb9aa730.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/38d7aad7-5b1c-452c-9d04-08f7fb9aa730.jpg",
      "https://cdn.zochil.shop/158f4f16-0544-4301-8d68-53e225f30820.jpg",
      "https://cdn.zochil.shop/15a3990c-3eeb-405b-81b1-141f58b34eb0.jpg",
      "https://cdn.zochil.shop/93ba3fca-5ed1-4f0d-8c72-c5691ca71d31.jpg"
    ],
    "shortDescription": "Ажлын гутал · Өнгө: Бор · 200 жоул даах хамгаалалт. Өсгий хэсэгт доргио шингээгчтэй. Улны хамгаалалт, тос түлш нэвтрүүлдэггүй, цахилгаан дамжуулахгүй · 39, 40 size",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350947",
    "sku": "SPT-350947",
    "name": "Зуны хослол цэнхэр",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 50000,
    "originalPriceMnt": 70000,
    "badge": "Хямдрал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/abfb80aa-28e3-41a2-b0f1-f0edd0717af7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/abfb80aa-28e3-41a2-b0f1-f0edd0717af7.jpg",
      "https://cdn.zochil.shop/7e2cc9e0-2999-4ae6-9e37-5af6ebe91033.jpg"
    ],
    "shortDescription": "Ажлын хувцас · Өнгө: Цэнхэр, улаан оруулгатай · Size: M, L, XL, 2XL ·",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350946",
    "sku": "SPT-350946",
    "name": "Зуны хослол саарал",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 50000,
    "originalPriceMnt": 70000,
    "badge": "Хямдрал",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0158586a-9756-47cc-9048-b97d3b6e1cad.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/0158586a-9756-47cc-9048-b97d3b6e1cad.jpg",
      "https://cdn.zochil.shop/34329cb0-c97d-4f29-87eb-9a2b6df01ce1.jpg"
    ],
    "shortDescription": "Ажлын хувцас · Өнгө: Саарал, улбар шар оруулгатай · Size: M, L, XL, 2XL",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641593",
    "sku": "SPT-641593",
    "name": "Каск Vaultex",
    "brand": "VAULTEX",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 12000,
    "badge": "ХАБЭА",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/ab9f94a7-1199-4fd6-860d-f8b2772586ea.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ab9f94a7-1199-4fd6-860d-f8b2772586ea.jpg",
      "https://cdn.zochil.shop/d20f946b-3bb5-452b-a1ff-4fd11ead251d.jpg",
      "https://cdn.zochil.shop/15290688-85db-4588-9c0f-620568b85495.jpg"
    ],
    "shortDescription": "ANSI 289.1 2003 TYPEI стандартыг хангасан · Өнгө: Цагаан, шар, улаан, цэнхэр, ногоон",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: VAULTEX",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560489",
    "sku": "SPT-560489",
    "name": "АК 4 улирлын ажлын гутал",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 160000,
    "badge": "ХАБЭА",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/51012c57-e577-43e8-9581-209055c46508.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/51012c57-e577-43e8-9581-209055c46508.jpg",
      "https://cdn.zochil.shop/8c701edd-b138-4bc1-8172-edd483cf3270.jpg",
      "https://cdn.zochil.shop/56d71fa2-e84c-43d1-ab44-68bb13dea299.jpg",
      "https://cdn.zochil.shop/c54d14fc-c303-463c-aa40-60c47f33567b.jpg",
      "https://cdn.zochil.shop/5f18d3fc-f2b7-45c0-82a9-0fd3b519f64b.jpg"
    ],
    "shortDescription": "Өнгө: Бор · Size: 38-44",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560453",
    "sku": "SPT-560453",
    "name": "SF материалтай коврол (цэнхэртэй)",
    "brand": "safetyPT",
    "series": "Өвлийн ажлын хос хувцас",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear",
      "accessories",
      "ppe"
    ],
    "priceMnt": 3500,
    "badge": "Ажлын хувцас",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/8f116cd1-f281-4825-95d6-79765ac57ee8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8f116cd1-f281-4825-95d6-79765ac57ee8.jpg"
    ],
    "shortDescription": "SF материалтай коврол (цэнхэр оруулагтай) · 1хайрцаг нь 40 ширхэгтэй · Нэг удаагийн коврол · Корона цагаан",
    "specs": [
      "Ангилал: Өвлийн ажлын хос хувцас",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-353056",
    "sku": "SPT-353056",
    "name": "Нимгэн ажлын хантааз",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 20000,
    "badge": "Ажлын хувцас",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/5b0b42f7-493a-4593-b20e-2619681fbfad.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5b0b42f7-493a-4593-b20e-2619681fbfad.jpg",
      "https://cdn.zochil.shop/845c6779-9cef-45e2-bdf3-018976fe0e99.jpg",
      "https://cdn.zochil.shop/f0f19cac-5e5f-4634-8465-d2b339440187.jpg",
      "https://cdn.zochil.shop/193b0f9e-585c-4af6-9953-64dff84f5f0e.jpg",
      "https://cdn.zochil.shop/fbf84d3a-8f7f-4f9c-8ac4-2b730796806e.jpg",
      "https://cdn.zochil.shop/d1c62652-b19c-4dc0-9601-017ae88c74a0.jpg",
      "https://cdn.zochil.shop/75733089-d64e-4f95-9712-1cc7c89e65dd.jpg",
      "https://cdn.zochil.shop/7873f621-d37a-421d-9240-32b1cdfbd4d2.jpg"
    ],
    "shortDescription": "Нимгэн ажлын хантааз · Өнгө: Хар хөх, саарал, неон, улаан, шар · Size: L, XL, 2XL, 3XL, 4XL",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350954",
    "sku": "SPT-350954",
    "name": "Өвлийн бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7000,
    "badge": "ХАБЭА",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/5182e6ab-7e91-4901-b22e-26529e0f1514.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5182e6ab-7e91-4901-b22e-26529e0f1514.jpg"
    ],
    "shortDescription": "PU өвлийн бээлий (-30) · Нийцсэн стандартууд: EN511, EN388",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901397",
    "sku": "SPT-901397",
    "name": "Цахилгааны шийтний галын хор 40г",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 15000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/51cfd041-f18a-4a12-b8cc-132f49ffefe5.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/51cfd041-f18a-4a12-b8cc-132f49ffefe5.jpg",
      "https://cdn.zochil.shop/11f27a98-fde1-466d-a357-89307f8970ae.jpg",
      "https://cdn.zochil.shop/d08682fb-0d86-4a0a-9a35-fb7728aabe4b.jpg"
    ],
    "shortDescription": "Жин: 40гр · EN15276-1:2019 · EN15276-2:2019",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-677968",
    "sku": "SPT-677968",
    "name": "Нүд угаах шингэн",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 30000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/d2964fd4-bcd2-4a3c-9673-8285a5cc7102.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d2964fd4-bcd2-4a3c-9673-8285a5cc7102.jpg",
      "https://cdn.zochil.shop/95a75dae-4338-468d-bfe1-ed4dd844c5dd.jpg"
    ],
    "shortDescription": "Уусмалын төрөл: · 1. Механик бохирдол цэвэрлэх уусмал (Sodium chloride 0.9%) · 2. Химийн бохирдол цэвэрлэх уусмал (Phosphate puffer solution) ·",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-677953",
    "sku": "SPT-677953",
    "name": "Резинтэй битүү шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 5000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/3f0cb2ba-9c1b-4ec8-badf-339bb6354e95.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3f0cb2ba-9c1b-4ec8-badf-339bb6354e95.jpg",
      "https://cdn.zochil.shop/21a5e60d-b658-47fa-a641-7b36e1bd3de2.jpg",
      "https://cdn.zochil.shop/5fdd8cc4-553c-4f90-b67a-eab44d632841.jpg"
    ],
    "shortDescription": "Резинтэй битүү шил · Амьсгал хамгаалах масктай зүүхэд тохиромжтой,",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641589",
    "sku": "SPT-641589",
    "name": "Чихний бөглөө Naikai зөөлөн",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 400,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/515f94d1-f242-49ac-8cba-9b765fd179e9.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/515f94d1-f242-49ac-8cba-9b765fd179e9.jpg",
      "https://cdn.zochil.shop/23e97967-9ae5-48ce-b170-4ae1999d9e79.jpg"
    ],
    "shortDescription": "Naikai · EN352-2:2020 2777 стандартыг хангасан",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605659",
    "sku": "SPT-605659",
    "name": "Алкохол тестер",
    "brand": "safetyPT",
    "series": "Орчны хэмжилтийн багаж",
    "categoryId": "measuring-print",
    "categoryIds": [
      "measuring-print"
    ],
    "priceMnt": 45000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/25c59c71-8f17-4097-b7c1-46ea3d07e312.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/25c59c71-8f17-4097-b7c1-46ea3d07e312.jpg",
      "https://cdn.zochil.shop/87442d81-cd4b-4f66-897c-e1b1407bca8a.jpg"
    ],
    "shortDescription": "Орчны хэмжилтийн багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Орчны хэмжилтийн багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605644",
    "sku": "SPT-605644",
    "name": "Хөргөгчний термометр",
    "brand": "safetyPT",
    "series": "Орчны хэмжилтийн багаж",
    "categoryId": "measuring-print",
    "categoryIds": [
      "measuring-print"
    ],
    "priceMnt": 9000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/8300b0c4-3705-4b0f-a9c6-deba1abfd0bd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8300b0c4-3705-4b0f-a9c6-deba1abfd0bd.jpg",
      "https://cdn.zochil.shop/6afe0124-fed0-4923-983f-729f6e4ec2f0.jpg",
      "https://cdn.zochil.shop/867ebad5-c018-4dae-8f19-3116f05e4a40.jpg"
    ],
    "shortDescription": "Орчны хэмжилтийн багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Орчны хэмжилтийн багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525183",
    "sku": "SPT-525183",
    "name": "Дугуйн бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 18000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/fb14cafc-c429-4e9c-b501-3884d52d2f2f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/fb14cafc-c429-4e9c-b501-3884d52d2f2f.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-428569",
    "sku": "SPT-428569",
    "name": "Хавхлагтай хошуувч FFP2",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 1200,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/4a5d75e5-14ec-420b-8849-11a8dd561eaa.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4a5d75e5-14ec-420b-8849-11a8dd561eaa.jpg"
    ],
    "shortDescription": "Хавхлагтай хошуувч · FFP2 · EN149:2001 стандартыг хангасан",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-413913",
    "sku": "SPT-413913",
    "name": "7 давхар шүүлтүүртэй KN95 маск",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 800,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/41d58275-9ec3-41c7-ac9a-e78cfea75df2.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/41d58275-9ec3-41c7-ac9a-e78cfea75df2.jpg"
    ],
    "shortDescription": "Амьсгалын замыг хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389773",
    "sku": "SPT-389773",
    "name": "Анхны тусламжийн хэрэгсэл 21 ш",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 20000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/4990ba71-d2be-4d11-a371-c8ec2658a3a9.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4990ba71-d2be-4d11-a371-c8ec2658a3a9.jpg"
    ],
    "shortDescription": "Анхны тусламжийн хэрэгсэл · 21 төрлийн хэрэгсэл · Эмийн сан",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389769",
    "sku": "SPT-389769",
    "name": "Анхны тусламжийн хэрэгсэл 14 ш",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 14000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/3f503972-8d06-4a73-a1e5-1f0df748784d.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3f503972-8d06-4a73-a1e5-1f0df748784d.jpg"
    ],
    "shortDescription": "Анхны тусламжийн хэрэгсэл · 14 төрлийн хэрэгсэл · Эмийн сан",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-386322",
    "sku": "SPT-386322",
    "name": "ХАБЭА өдөр тутмын зааварчилгаа",
    "brand": "safetyPT",
    "series": "Хэвлэл",
    "categoryId": "measuring-print",
    "categoryIds": [
      "measuring-print"
    ],
    "priceMnt": 13000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/4a8334a6-a372-458c-a719-058233e87e5f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4a8334a6-a372-458c-a719-058233e87e5f.jpg"
    ],
    "shortDescription": "Хэвлэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хэвлэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-381756",
    "sku": "SPT-381756",
    "name": "Зүсэлтээс хамгаалах төмөр бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 16000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/aa9dc574-95a1-460e-b13e-77bdbf2fcf06.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/aa9dc574-95a1-460e-b13e-77bdbf2fcf06.jpg",
      "https://cdn.zochil.shop/83dbc20f-f701-43d9-b981-29bd122a8aa7.jpg",
      "https://cdn.zochil.shop/b22c2da1-c1ba-4ed4-a964-bf3df2df3028.jpg",
      "https://cdn.zochil.shop/b356fb26-cf3c-4935-9832-67173999d31c.jpg",
      "https://cdn.zochil.shop/434d8e86-bf85-4d96-bf47-9359af692b60.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-373356",
    "sku": "SPT-373356",
    "name": "Өвдгөвч тохойвч хосоороо",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 18000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/900f713c-8b68-4471-8fec-3f448b61d614.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/900f713c-8b68-4471-8fec-3f448b61d614.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-358133",
    "sku": "SPT-358133",
    "name": "жинсэн ханцуйвч",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "accessories"
    ],
    "priceMnt": 1500,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/08b6c632-78d0-4f51-93b1-86ab2d1d1b6d.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/08b6c632-78d0-4f51-93b1-86ab2d1d1b6d.jpg",
      "https://cdn.zochil.shop/797aed6a-dbba-4aa1-b2fe-459b7a365ef5.jpg",
      "https://cdn.zochil.shop/20fa7295-cd53-4cfe-901d-3acb7f7dca59.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356846",
    "sku": "SPT-356846",
    "name": "3М хамгаалалтын нүдний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 15000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/5d9ad30b-3c7b-4a55-8973-55afa5991204.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5d9ad30b-3c7b-4a55-8973-55afa5991204.jpg",
      "https://cdn.zochil.shop/c404fc13-6d69-46c0-b699-1199196d86bc.jpg"
    ],
    "shortDescription": "Хамгаалалтын шил /Поликарбонат/ · Цанталт, 46м/сек хурдтай ирэх хату биетээс хамгаална · Хэт ягаан туанаас 99.9% хамгаална · Өнгө: Тунгалаг · ANSI Z87.1-2015 · GB 14866-2006",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356839",
    "sku": "SPT-356839",
    "name": "Тасалгааны температур хэмжигч",
    "brand": "safetyPT",
    "series": "Орчны хэмжилтийн багаж",
    "categoryId": "measuring-print",
    "categoryIds": [
      "measuring-print"
    ],
    "priceMnt": 10000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/9ecf7e44-0afb-449e-a17f-c839166a8c0e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9ecf7e44-0afb-449e-a17f-c839166a8c0e.jpg"
    ],
    "shortDescription": "Чийгшил хэмжигчтэй · Загварын дугаар: HC-1 · Электрон цаг, тасалгааны термометр · Хэмжээ: 10CM * 11CM · Материал: Хуванцар · Жин: 150 гр · Хэмжих температур: -10 ~ +50C (14 ~ +122F...",
    "specs": [
      "Ангилал: Орчны хэмжилтийн багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351157",
    "sku": "SPT-351157",
    "name": "Гэрэлтдэг дохиур",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights",
      "accessories"
    ],
    "priceMnt": 11000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/13f5d897-6c91-436b-bc20-f965c7de351a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/13f5d897-6c91-436b-bc20-f965c7de351a.jpg",
      "https://cdn.zochil.shop/16284eaf-1d6f-43fa-aa27-a75cbbde2122.jpg"
    ],
    "shortDescription": "Цацруулагч, тууз, гэрэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351140",
    "sku": "SPT-351140",
    "name": "Толгойн гэрэл",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 10000,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/cefa7ef8-0dae-48aa-83e4-bb5a8a45b768.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/cefa7ef8-0dae-48aa-83e4-bb5a8a45b768.jpg",
      "https://cdn.zochil.shop/2a0972cb-7d1e-498c-abbb-28406b7e2974.jpg",
      "https://cdn.zochil.shop/6179216e-5a19-4e04-97a2-3ac315156be5.jpg"
    ],
    "shortDescription": "Толгойн гэрэл · Type C-р цэнэглэнэ. · 4 төрлөөр асна. · Хөдөлгөөн мэдрэгчээр гэрлээ сольно",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350951",
    "sku": "SPT-350951",
    "name": "Бээлий тогтоогч хавчаар",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 1500,
    "badge": "Эрэлттэй",
    "featured": true,
    "imageUrl": "https://cdn.zochil.shop/e8d4e4ac-5e9a-43d7-b99f-ecb648eb0586.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e8d4e4ac-5e9a-43d7-b99f-ecb648eb0586.jpg",
      "https://cdn.zochil.shop/53e5b2ce-494b-4118-8600-716b59173cca.jpg"
    ],
    "shortDescription": "Бээлий тогтоогч хавчаар · Өнгө: Шар, ногоон, улаан, цэнхэр",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-908808",
    "sku": "SPT-908808",
    "name": "Гутлын гадуур угладаг хамгаалалт",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 38000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e1a69749-8391-43c7-9426-9cf34a35a359.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e1a69749-8391-43c7-9426-9cf34a35a359.jpg",
      "https://cdn.zochil.shop/b10dbfd4-04db-49f7-85c3-3c24eb529b57.jpg",
      "https://cdn.zochil.shop/8da55e53-eb13-4108-93d6-edffa2e3fe5a.jpg",
      "https://cdn.zochil.shop/816fc554-cf70-42ef-ab00-d0bf3fd2e8fc.jpg"
    ],
    "shortDescription": "Гутлын гадуур угладаг хамгаалалтын хоншоор · Anti smashing shoes cover",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-908804",
    "sku": "SPT-908804",
    "name": "Гагнуурын хөшиг 1.7*2.4 метр",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "accessories",
      "fire-safety"
    ],
    "priceMnt": 380000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/aa6ce71b-9ea5-4471-921a-45c59467fc4c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/aa6ce71b-9ea5-4471-921a-45c59467fc4c.jpg",
      "https://cdn.zochil.shop/2436ee0f-b3ca-495e-b88d-6996f331a2a9.jpg",
      "https://cdn.zochil.shop/c35541fb-322b-4686-bb01-11e165395d36.jpg",
      "https://cdn.zochil.shop/7becf054-37d6-4d43-8095-a269ec34b3e7.jpg",
      "https://cdn.zochil.shop/ab642dd3-e43d-41f7-aad8-cb24ff9d067c.jpg"
    ],
    "shortDescription": "Гагнуурын хөшиг, төмөр хүрээтэй иж бүрдэл (дугуйтай)",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-908803",
    "sku": "SPT-908803",
    "name": "Гагнуурын хөшиг 1.7*1.7метр",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories",
      "fire-safety",
      "ppe"
    ],
    "priceMnt": 300000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/83b1da3e-2559-46bc-b126-b6a1321a6f4d.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/83b1da3e-2559-46bc-b126-b6a1321a6f4d.jpg",
      "https://cdn.zochil.shop/41d44afd-657e-492b-8798-58d4f39f290a.jpg",
      "https://cdn.zochil.shop/44107308-372e-458e-8bf6-9dd581ee36d4.jpg",
      "https://cdn.zochil.shop/58614bfe-13d3-4085-aa11-1ebfa8d5c64f.jpg",
      "https://cdn.zochil.shop/53f9adb4-15fe-4fe0-ac93-3feebcef86b8.jpg"
    ],
    "shortDescription": "Гагнуурын хөшиг төмөр хүрээтэй иж бүрдэл (дугуйтай)",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-903586",
    "sku": "SPT-903586",
    "name": "Ослын гурвалжин",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 12000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/367964e1-772c-4c41-92e9-310c2e097250.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/367964e1-772c-4c41-92e9-310c2e097250.jpg",
      "https://cdn.zochil.shop/e4bb9542-0003-4a0e-ac01-6d8f643ba5c1.jpg",
      "https://cdn.zochil.shop/36fcc3c9-802e-41e8-8bfd-1ce2c2be48a9.jpg",
      "https://cdn.zochil.shop/7f68a74d-f299-4f46-bdb7-615546eae373.jpg",
      "https://cdn.zochil.shop/1acc6d45-676d-4ccc-8fa8-0b48c1af40cd.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-903576",
    "sku": "SPT-903576",
    "name": "Хүзүүнд тогтоодог чихэвч Peltor",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 15000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3ae5f22d-2f20-4ef1-9b7c-b3b28e51ffbc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3ae5f22d-2f20-4ef1-9b7c-b3b28e51ffbc.jpg",
      "https://cdn.zochil.shop/aeb37292-536b-4b65-ae97-b5fbd3f3b18c.jpg",
      "https://cdn.zochil.shop/0dfed776-feb0-45ee-ac75-55ad7e043cfd.jpg"
    ],
    "shortDescription": "Сонсгол хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901500",
    "sku": "SPT-901500",
    "name": "Гарт барьдаг металл илрүүлэгч",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 43000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/24d891b4-a122-4e22-b6ea-252ce72a25b0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/24d891b4-a122-4e22-b6ea-252ce72a25b0.jpg",
      "https://cdn.zochil.shop/f81023ca-e901-4f78-baf1-d58ceb7083fd.jpg",
      "https://cdn.zochil.shop/df0cf7f7-28c6-4fdb-84fb-b3974c5c6a61.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901498",
    "sku": "SPT-901498",
    "name": "Суурин нүд угаах төхөөрөмж",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 480000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4c35ca1e-9f80-40f1-afda-8a7d35c5decc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4c35ca1e-9f80-40f1-afda-8a7d35c5decc.jpg",
      "https://cdn.zochil.shop/3b8294eb-c741-48e8-bd38-6f1f924e686a.jpg",
      "https://cdn.zochil.shop/1757540c-9c8b-4e0f-8a24-c663882942cc.jpg"
    ],
    "shortDescription": "304 зэвэрдэггүй ган",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901493",
    "sku": "SPT-901493",
    "name": "Зөөврийн цоожны хайрцаг",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 85000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/06e7de61-7255-4b47-b44c-ef36c4bb59b9.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/06e7de61-7255-4b47-b44c-ef36c4bb59b9.jpg",
      "https://cdn.zochil.shop/2f03a8a0-8ac1-4744-9bad-74de734ca420.jpg",
      "https://cdn.zochil.shop/3da2ff0b-64e2-4206-a135-f0bd058e9ce6.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901484",
    "sku": "SPT-901484",
    "name": "Анхны тусламжийн иж бүрдэл",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 68000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f20eb690-961c-49ec-9101-bca1b55749c5.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f20eb690-961c-49ec-9101-bca1b55749c5.jpg",
      "https://cdn.zochil.shop/b13ed85c-15e1-4b36-93d4-d6ae84712c18.jpg",
      "https://cdn.zochil.shop/d9b99b61-bcfe-47ea-90ed-2513e502c747.jpg",
      "https://cdn.zochil.shop/3ff5cd2d-af4d-4f1a-8f99-69138e05804b.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901480",
    "sku": "SPT-901480",
    "name": "Зөөврийн нүд угаагч төхөөрөмж",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 230000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/600be9ac-0de1-498c-a07d-a8a893793213.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/600be9ac-0de1-498c-a07d-a8a893793213.jpg",
      "https://cdn.zochil.shop/f20a1e26-5d5b-4d09-b08b-5c9391420604.jpg",
      "https://cdn.zochil.shop/e066ecc9-503e-4121-9d0e-b967207bd667.jpg"
    ],
    "shortDescription": "30 литрийн багтаамжтай · Цоргоноос минутанд 1.5 литр ус гоожно",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901470",
    "sku": "SPT-901470",
    "name": "Bionic face shield (нүүрний хам)",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 20000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3a4909c9-125d-4335-bdd1-066c65bd7af6.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3a4909c9-125d-4335-bdd1-066c65bd7af6.jpg",
      "https://cdn.zochil.shop/0ab7d47d-e5b2-4a46-95d1-da38e7d300ef.jpg",
      "https://cdn.zochil.shop/6cc27c8f-9e41-48da-83c8-d1ab2b49e35c.jpg"
    ],
    "shortDescription": "Нүүрний хамгаалалт · Bionic face shield",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901412",
    "sku": "SPT-901412",
    "name": "Өвдгөвч Z",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 26000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8cb41a94-1975-42a1-9f56-2e9c111b24ed.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8cb41a94-1975-42a1-9f56-2e9c111b24ed.jpg",
      "https://cdn.zochil.shop/3cee2f89-fcf1-4ada-bc4b-74e05d565917.jpg",
      "https://cdn.zochil.shop/362ddc49-47c3-4a64-9068-b2e6de9f1e4e.jpg",
      "https://cdn.zochil.shop/8baa96d1-0143-4694-85f2-adfeae4233b0.jpg"
    ],
    "shortDescription": "Хөл хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901401",
    "sku": "SPT-901401",
    "name": "Бүтэн маск (PAPR)",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 300000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/97163b3c-d695-45f1-a154-2e145e4c961f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/97163b3c-d695-45f1-a154-2e145e4c961f.jpg",
      "https://cdn.zochil.shop/f9e35cc3-9304-4829-92ce-5c1e530db124.jpg",
      "https://cdn.zochil.shop/39e27af7-95ef-43d0-9ec2-9a4a2d154312.jpg",
      "https://cdn.zochil.shop/a2038978-1719-447a-88cf-939aa65dd6d1.jpg",
      "https://cdn.zochil.shop/73d27b36-0013-4b57-b2b9-f0f42d666d6f.jpg",
      "https://cdn.zochil.shop/5ee20b10-1168-4719-93ba-09591c969ca4.jpg"
    ],
    "shortDescription": "Бүтэн маск (шүүлтүүр нь цахилгаанаар ажилладаг) · Powered air-purifying respirator (PAPR)",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901237",
    "sku": "SPT-901237",
    "name": "Цахилгааны шийтний галын хор 30г",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 12000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/2375d518-fcfc-4275-9d80-7c8235fc6c2a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/2375d518-fcfc-4275-9d80-7c8235fc6c2a.jpg",
      "https://cdn.zochil.shop/81b7aa65-f6d6-479c-aa70-332aae0b0e7a.jpg",
      "https://cdn.zochil.shop/d3efb33c-1cda-447c-b66b-b29e702a011b.jpg"
    ],
    "shortDescription": "Жин: 30гр · EN15276-1:2019 · EN15276-2:2019",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901233",
    "sku": "SPT-901233",
    "name": "Цахилгааны шийтний галын хор 20г",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 10000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1b931b72-1aad-45cc-ad17-4dc94a36b6fc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1b931b72-1aad-45cc-ad17-4dc94a36b6fc.jpg",
      "https://cdn.zochil.shop/7003db47-925d-4e2c-9352-7428ad132fc4.jpg",
      "https://cdn.zochil.shop/2990e411-f6e5-4b38-8252-060509ede1e6.jpg"
    ],
    "shortDescription": "Жин: 20гр · EN15276-1:2019 · EN15276-2:2019",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-901158",
    "sku": "SPT-901158",
    "name": "Цахилгааны шийтний галын хор 10г",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 7000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b129de03-3355-45f6-8bef-1304ec2a7ad2.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b129de03-3355-45f6-8bef-1304ec2a7ad2.jpg",
      "https://cdn.zochil.shop/0b49b815-9751-404d-8657-ee08bb3f99da.jpg",
      "https://cdn.zochil.shop/691bbc54-3d78-43b5-be2b-f499702667bb.jpg"
    ],
    "shortDescription": "Жин: 10 гр · EN15276-1:2019 · EN15276-2:2019 ·",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-678070",
    "sku": "SPT-678070",
    "name": "Нүд угаах иж бүрдэл 2-той",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 60000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b339e558-653f-4e82-bced-56e1e2fe0287.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b339e558-653f-4e82-bced-56e1e2fe0287.jpg"
    ],
    "shortDescription": "Нүд угаах иж бүрдэл · Нүд угаах шингэн 500мл 2 ширхэг, хананд тогтоогчтой иж бүрдэл",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-677994",
    "sku": "SPT-677994",
    "name": "Тусгаарлагч төмөр шон",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 27000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8cfddcb1-ae34-45d3-89a3-2444f311ebf9.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8cfddcb1-ae34-45d3-89a3-2444f311ebf9.jpg",
      "https://cdn.zochil.shop/b480c94e-4dd6-41c4-b28a-b4716f8ade05.jpg",
      "https://cdn.zochil.shop/3d493acf-1e52-43a6-95ec-b7ca5220b656.jpg"
    ],
    "shortDescription": "Тусгаарлагч төмөр шон · Өнгө: Хар шар · Өндөр: 65см, тойрог: 12см",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-677954",
    "sku": "SPT-677954",
    "name": "Нүдний шил (Т-8)",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 4000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6100a426-ef50-4496-8712-6adbc3d1c9e7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6100a426-ef50-4496-8712-6adbc3d1c9e7.jpg",
      "https://cdn.zochil.shop/37c6903b-52d5-4cbe-aba9-845a008888f2.jpg",
      "https://cdn.zochil.shop/83b5908f-075b-458d-b113-9d1b9d63542e.jpg",
      "https://cdn.zochil.shop/b5dc0e06-40fd-41d5-bdd0-44dcae057287.jpg",
      "https://cdn.zochil.shop/294efa33-a587-4c53-a8ef-7b99699303ff.jpg",
      "https://cdn.zochil.shop/ce75233a-9d5d-4f5c-9746-1ced8f2eeb31.jpg"
    ],
    "shortDescription": "Нүдний шил (Т-8) · Өнгө: Тунгалаг, хар ногоон, хар",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-677952",
    "sku": "SPT-677952",
    "name": "Тунгалаг шил (зөөлөвчтэй)",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 4000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b07cc14b-1e72-4915-98da-2597cb236649.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b07cc14b-1e72-4915-98da-2597cb236649.jpg",
      "https://cdn.zochil.shop/d11cbbad-3886-4c96-a622-da4f620c685e.jpg",
      "https://cdn.zochil.shop/404e8b2c-b6b6-4b21-b4ff-1127845932e1.jpg",
      "https://cdn.zochil.shop/137cb825-530a-4902-b166-3d2048296179.jpg",
      "https://cdn.zochil.shop/d72d8a47-7076-44cb-ba4a-3564f3e0f84f.jpg"
    ],
    "shortDescription": "Тунгалаг шил (зөөлөвчтэй)",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-677951",
    "sku": "SPT-677951",
    "name": "Өвдгөвч (хос)",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 13000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b0f27693-0523-4610-88d6-064d72fbde1c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b0f27693-0523-4610-88d6-064d72fbde1c.jpg",
      "https://cdn.zochil.shop/2624b91f-dd34-4a3c-bc00-f4877dfd0f74.jpg"
    ],
    "shortDescription": "Хөл хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-673819",
    "sku": "SPT-673819",
    "name": "Каскны дотор",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 6000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5cf82c8d-4ee7-4f05-954b-ab3843f70563.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5cf82c8d-4ee7-4f05-954b-ab3843f70563.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-673818",
    "sku": "SPT-673818",
    "name": "Каскны бүч",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 2000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e6ac5483-e832-4f47-ba2a-64e32139976e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e6ac5483-e832-4f47-ba2a-64e32139976e.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-642279",
    "sku": "SPT-642279",
    "name": "Хантааз торон зузаан материалтай",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 8000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9699c609-ef48-4d46-90cc-827c7442cc33.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9699c609-ef48-4d46-90cc-827c7442cc33.jpg"
    ],
    "shortDescription": "Цацруулагчтай торон зузаан материалтай · Өнгө: неон, улбар шар",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-642264",
    "sku": "SPT-642264",
    "name": "Хантааз цахилгаантай",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 5500,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f2117259-497b-4733-9687-b904645a9b75.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f2117259-497b-4733-9687-b904645a9b75.jpg"
    ],
    "shortDescription": "Нимгэн материалтай · Цахилгаантай цацруулагчтай хантааз · Өнгө: неон",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641581",
    "sku": "SPT-641581",
    "name": "Чих бөглөө Naikai утастай зөөлөн",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 650,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/28f2cf32-ee26-4128-bb94-505ed5b86487.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/28f2cf32-ee26-4128-bb94-505ed5b86487.jpg",
      "https://cdn.zochil.shop/1353ee23-2476-4a0d-b94f-575ea8f9aaf7.jpg"
    ],
    "shortDescription": "Naikai · EN352-2:2020 2777 стандартыг хангасан",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641554",
    "sku": "SPT-641554",
    "name": "Нүүрний баг (PM2.5 шүүлтүүртэй)",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 6000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5c44597d-1880-437b-aa3a-5860970bdd00.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5c44597d-1880-437b-aa3a-5860970bdd00.jpg",
      "https://cdn.zochil.shop/c192851f-c1ff-4a2a-8fa2-41369523c4fb.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641551",
    "sku": "SPT-641551",
    "name": "Уурхайн каскны гэрэл",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 15000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/782ce7ce-3697-4b0f-8d18-dd3c9463e350.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/782ce7ce-3697-4b0f-8d18-dd3c9463e350.jpg",
      "https://cdn.zochil.shop/bf500cee-21b5-46d2-affc-5f6597dea633.jpg",
      "https://cdn.zochil.shop/e3b6c3d4-d8aa-4d82-bc8b-63e99a4f9833.jpg"
    ],
    "shortDescription": "Цацруулагч, тууз, гэрэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641550",
    "sku": "SPT-641550",
    "name": "Хий тоосны маск шүүлтүүр MD6001",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0136e46a-b5f4-4185-9d5c-907d4f88a23c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/0136e46a-b5f4-4185-9d5c-907d4f88a23c.jpg",
      "https://cdn.zochil.shop/0fc592fd-eca8-4727-bb67-681a3adab267.jpg"
    ],
    "shortDescription": "Амьсгалын замыг хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641549",
    "sku": "SPT-641549",
    "name": "Багажны бүс алх тогтоодог",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 15000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0f11cb97-75a3-4596-b2f5-63c6e87f4e96.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/0f11cb97-75a3-4596-b2f5-63c6e87f4e96.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641548",
    "sku": "SPT-641548",
    "name": "Чихэвч",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 17000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/94c5f730-f58e-488a-b393-b99b8f75cb1f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/94c5f730-f58e-488a-b393-b99b8f75cb1f.jpg",
      "https://cdn.zochil.shop/cf6df2d7-c5e7-485b-8553-ee72ebec6ccf.jpg"
    ],
    "shortDescription": "EN352-1:2020 стандартыг хангасан ·",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641545",
    "sku": "SPT-641545",
    "name": "Цацруулагчтай хантааз (цэнхэр не)",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 8000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a4fea19d-3e33-45e6-b4c8-614dee3a4c66.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a4fea19d-3e33-45e6-b4c8-614dee3a4c66.jpg",
      "https://cdn.zochil.shop/0d918c59-58a3-425a-a52c-7d364601201f.jpg"
    ],
    "shortDescription": "Цацруулагчтай цахилгаантай хантааз · Өнгө: Неон цэнхэр",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641544",
    "sku": "SPT-641544",
    "name": "Хий тоосны маскын шүүлтүүр 1002",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 2000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/06edc842-4d7f-42e5-8502-a221b580858e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/06edc842-4d7f-42e5-8502-a221b580858e.jpg"
    ],
    "shortDescription": "Амьсгалын замыг хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-641541",
    "sku": "SPT-641541",
    "name": "Хий, тоосны хагас маск 1002",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 6500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6a3ecbe6-a30b-4eda-b0c3-a91f14ddcf6f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6a3ecbe6-a30b-4eda-b0c3-a91f14ddcf6f.jpg",
      "https://cdn.zochil.shop/c19e194d-ebcc-4ac2-bbcc-c2ad0f09c008.jpg"
    ],
    "shortDescription": "Амьсгалын замыг хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605663",
    "sku": "SPT-605663",
    "name": "Хүүхдийн хантааз",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 5000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/64aa283e-3e2d-4c5c-b886-7499deec6a10.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/64aa283e-3e2d-4c5c-b886-7499deec6a10.jpg",
      "https://cdn.zochil.shop/5d405e4d-0586-4825-b4fc-56b6971d5c19.jpg",
      "https://cdn.zochil.shop/93a44609-01db-488a-8b5b-9442526448d6.jpg"
    ],
    "shortDescription": "Хүүхдийх ажлын хантааз · Өнгө: Неон",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605662",
    "sku": "SPT-605662",
    "name": "Хий, тоосны бүтэн маск",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 65000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c6c6045f-6c3e-4b7e-b1f6-4de15f67126b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c6c6045f-6c3e-4b7e-b1f6-4de15f67126b.jpg",
      "https://cdn.zochil.shop/b1264b7d-37ba-40b6-9d64-74cfa3fa9dce.jpg"
    ],
    "shortDescription": "Хий тоосны бүтэн маск",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605661",
    "sku": "SPT-605661",
    "name": "Гагнуурын хамелион шилний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1cf6c217-c24d-47d5-b1ab-2082e7c0e1dc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1cf6c217-c24d-47d5-b1ab-2082e7c0e1dc.jpg",
      "https://cdn.zochil.shop/071e1a3b-b12e-4662-b04e-1b128ab3033d.jpg"
    ],
    "shortDescription": "Гагнуурын хамелион шилний шил жижиг хэмжээтэй (105*46мм)",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605660",
    "sku": "SPT-605660",
    "name": "Гагнуурын хамелион багны шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 1000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/26db9f6a-c23d-4e42-bb7b-97eceab85fe9.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/26db9f6a-c23d-4e42-bb7b-97eceab85fe9.jpg",
      "https://cdn.zochil.shop/f41f9d99-4cdd-4238-99be-0b5df6616ffa.jpg"
    ],
    "shortDescription": "Гагнуурын хамелион багны шил том хэмжээтэй (115*88мм)",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605658",
    "sku": "SPT-605658",
    "name": "Гагнуурчны даавуун малгай",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 25000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/243ee53a-87b2-4359-aad2-0539e4642868.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/243ee53a-87b2-4359-aad2-0539e4642868.jpg",
      "https://cdn.zochil.shop/47b75097-e42e-4e97-91b0-d49e9dc9f839.jpg",
      "https://cdn.zochil.shop/69ada590-9db7-4e67-8438-6a927362046a.jpg"
    ],
    "shortDescription": "Өнгө: Хар, ногоон, зурагтай",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605657",
    "sku": "SPT-605657",
    "name": "Цахилгааны бээлий (12кВ)",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 23000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e149b21a-3b64-426b-993b-1b0225e0019b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e149b21a-3b64-426b-993b-1b0225e0019b.jpg",
      "https://cdn.zochil.shop/441976fd-b79e-4e0b-a2b1-2f9ce71a546f.jpg",
      "https://cdn.zochil.shop/ce6143d4-2f09-46bd-b416-76336533170b.jpg",
      "https://cdn.zochil.shop/01b81ef1-a32a-4461-ac7d-50e78757e8f4.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605656",
    "sku": "SPT-605656",
    "name": "Тоосны шүүлтүүр",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3de3d123-1b10-4bfa-a472-ed7bde46ed39.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3de3d123-1b10-4bfa-a472-ed7bde46ed39.jpg"
    ],
    "shortDescription": "Амьсгалын замыг хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605655",
    "sku": "SPT-605655",
    "name": "Тоос хийн хагас маск шил нь сал",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 20000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6f610f05-99ba-4baa-a8af-f41ae391976e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6f610f05-99ba-4baa-a8af-f41ae391976e.jpg",
      "https://cdn.zochil.shop/537f9f5b-3e4b-4047-a726-87cffd345e14.jpg",
      "https://cdn.zochil.shop/2dfb3aa5-30ef-4399-999b-d00b4a12d95a.jpg",
      "https://cdn.zochil.shop/66e2cb88-fb44-4012-b8a7-5360b4050483.jpg"
    ],
    "shortDescription": "Тоос хийн хагас маск (шил нь салдаг)",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605645",
    "sku": "SPT-605645",
    "name": "Тоос хийн хагас маск",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 15000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/dc445203-4fdc-43cb-83ad-7e57d98c1554.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dc445203-4fdc-43cb-83ad-7e57d98c1554.jpg",
      "https://cdn.zochil.shop/72114bd7-ad3d-49e7-b031-6c503e043b6d.jpg",
      "https://cdn.zochil.shop/3624084e-2047-4bec-bb87-516e4190b25e.jpg",
      "https://cdn.zochil.shop/608cdb53-d495-4701-b84b-c3a86b76b26f.jpg"
    ],
    "shortDescription": "Амьсгалын замыг хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605643",
    "sku": "SPT-605643",
    "name": "Шарах шүүгээний термометр",
    "brand": "safetyPT",
    "series": "Орчны хэмжилтийн багаж",
    "categoryId": "measuring-print",
    "categoryIds": [
      "measuring-print"
    ],
    "priceMnt": 6000,
    "badge": "Хэмжилт",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/abfc6c02-12cb-4b8c-80f9-4e410836e03c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/abfc6c02-12cb-4b8c-80f9-4e410836e03c.jpg",
      "https://cdn.zochil.shop/73a1c2cd-9960-4542-b18e-931ed9a64012.jpg"
    ],
    "shortDescription": "Орчны хэмжилтийн багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Орчны хэмжилтийн багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605641",
    "sku": "SPT-605641",
    "name": "Гагнуурын хамелион баг",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 20000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/789e44b0-dbb7-4e38-87fd-f2dcc9cec944.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/789e44b0-dbb7-4e38-87fd-f2dcc9cec944.jpg",
      "https://cdn.zochil.shop/a47c11e3-c3c7-4815-acfd-b378772ccd53.jpg",
      "https://cdn.zochil.shop/680a8e08-b052-40c8-a0e8-7049eaa720ac.jpg"
    ],
    "shortDescription": "Гагнуурын хамелион баг (шил болдог)",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605640",
    "sku": "SPT-605640",
    "name": "Нурууны бүс",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories",
      "ppe"
    ],
    "priceMnt": 29000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c8f20ad9-c93e-4b0a-bd52-02bef0d812b4.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c8f20ad9-c93e-4b0a-bd52-02bef0d812b4.jpg",
      "https://cdn.zochil.shop/9d29840c-87f7-4698-9e13-d0aa8dade196.jpg",
      "https://cdn.zochil.shop/167c8a58-5be8-4050-ab44-499484be8d03.jpg",
      "https://cdn.zochil.shop/1ef1baa2-42f6-4104-bc2d-7e5c67ea48bf.jpg",
      "https://cdn.zochil.shop/e3da2462-1b42-4962-a5e2-34d6fc649290.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605637",
    "sku": "SPT-605637",
    "name": "Цацрагаас хамгаалах хормогч",
    "brand": "safetyPT",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 250000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/00c427a2-940f-40c4-ba88-90a1a1e9b0c5.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/00c427a2-940f-40c4-ba88-90a1a1e9b0c5.jpg"
    ],
    "shortDescription": "Ионжуулагч цацрагаас хамгаалах хар тугалгатай (0.5mm Pb) хормогч",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605634",
    "sku": "SPT-605634",
    "name": "Цацрагаас хамгаалах малгай",
    "brand": "safetyPT",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 85000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/96916d86-21ee-4236-a1d1-bce3462dda89.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/96916d86-21ee-4236-a1d1-bce3462dda89.jpg"
    ],
    "shortDescription": "Ионжуулагч цацрагаас хамгаалах хар тугалгатай (0.5mm Pb) малгай",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605533",
    "sku": "SPT-605533",
    "name": "Цацрагаас хамгаалах бамбай хаалт",
    "brand": "safetyPT",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 85000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e1839bd5-7f20-4373-aef2-8a3ed0bcd4e8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e1839bd5-7f20-4373-aef2-8a3ed0bcd4e8.jpg"
    ],
    "shortDescription": "Ионжуулагч цацрагаас хамгаалах хар тугалгатай (0.5mm Pb) бамбайн хамгаалалт",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-605526",
    "sku": "SPT-605526",
    "name": "Цацрагаас хамгаалах нүдний шил",
    "brand": "safetyPT",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 85000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/276177e5-e312-4bcc-aed1-fd2e5f409c65.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/276177e5-e312-4bcc-aed1-fd2e5f409c65.jpg"
    ],
    "shortDescription": "Ионжуулагч цацрагаас хамгаалах хар тугалгатай (0.5mm Pb) нүдний шил",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560560",
    "sku": "SPT-560560",
    "name": "EVA материал булангийн хамгаалал",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 10000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4bff8631-fd16-466f-9cac-c19c20902adb.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4bff8631-fd16-466f-9cac-c19c20902adb.jpg"
    ],
    "shortDescription": "EVA материалтай булангийн хамгаалалт · Урт: 1метр",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560558",
    "sku": "SPT-560558",
    "name": "Дугуй хязгаарлагч",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 13000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/42d4a525-dcf4-46c7-8b89-f7bb861d7688.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/42d4a525-dcf4-46c7-8b89-f7bb861d7688.jpg",
      "https://cdn.zochil.shop/60a37fc9-b74e-4ab4-8255-a15356e36c3f.jpg"
    ],
    "shortDescription": "1м урттай",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560555",
    "sku": "SPT-560555",
    "name": "TPU материалтай хормогч",
    "brand": "safetyPT",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 15000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/87afb43a-a033-46d3-a941-4a3c594945fd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/87afb43a-a033-46d3-a941-4a3c594945fd.jpg",
      "https://cdn.zochil.shop/e73ce189-36cf-4359-be4f-11314de4cad0.jpg"
    ],
    "shortDescription": "Ус нэвтрэхгүй, хүнсний үйлдвэрт ашиглахад тохиромжтой",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560553",
    "sku": "SPT-560553",
    "name": "Жижиг багажны бүс",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 12000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6912a6a3-6521-4fd3-891f-a82d86e318c0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6912a6a3-6521-4fd3-891f-a82d86e318c0.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560552",
    "sku": "SPT-560552",
    "name": "Загасчны гутал",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 45000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/668c0693-ff66-40ee-9fab-2aedb0bfcccc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/668c0693-ff66-40ee-9fab-2aedb0bfcccc.jpg",
      "https://cdn.zochil.shop/f271999e-6157-42da-85ee-0ed985afb2f4.jpg"
    ],
    "shortDescription": "Ус нэвтрэхгүй, дулаан оймстой",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560550",
    "sku": "SPT-560550",
    "name": "Хог түүгч хавчаар",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 6500,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f78750a6-42b6-472f-b761-b0070fa2695e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f78750a6-42b6-472f-b761-b0070fa2695e.jpg",
      "https://cdn.zochil.shop/cc4d7732-1dd4-484c-aee3-eabdf65368ea.jpg",
      "https://cdn.zochil.shop/b966e071-0173-4b65-89d8-7351eca40b47.jpg",
      "https://cdn.zochil.shop/c46c2339-d5e8-466f-9ed9-3fc43ff67274.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560548",
    "sku": "SPT-560548",
    "name": "Соронзтой бугуйвч",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 8000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7a45d35e-9560-4668-b1ae-5c6a98a634f8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7a45d35e-9560-4668-b1ae-5c6a98a634f8.jpg",
      "https://cdn.zochil.shop/9ab28ce3-c1c5-4004-a99c-e0ff7f7d76a9.jpg",
      "https://cdn.zochil.shop/e8a51769-8a47-4771-b1f8-d64671b90d9d.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560547",
    "sku": "SPT-560547",
    "name": "Мөрөвчтэй багажны бүс",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 75000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7cebb3ea-4527-485d-b3db-7b542d8edebc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7cebb3ea-4527-485d-b3db-7b542d8edebc.jpg",
      "https://cdn.zochil.shop/f0232e3b-3358-469f-8e4d-e5f4a13c7c69.jpg",
      "https://cdn.zochil.shop/e5c73568-9db6-473d-973f-9cad70dcc386.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560543",
    "sku": "SPT-560543",
    "name": "Тоосны хагас маскны запас",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a6c6b2c8-f06e-40ce-83c7-104e92a3d934.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a6c6b2c8-f06e-40ce-83c7-104e92a3d934.jpg",
      "https://cdn.zochil.shop/e995b193-a1fe-4b6f-9fae-1dd87d045af1.jpg"
    ],
    "shortDescription": "Амьсгалын замыг хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560537",
    "sku": "SPT-560537",
    "name": "Тоосны хагас маск (код:1201)",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 9000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b9efd077-9108-4cc5-af87-69ea2fc67054.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b9efd077-9108-4cc5-af87-69ea2fc67054.jpg",
      "https://cdn.zochil.shop/725ed151-f62e-4303-83f1-12ea9e7f3cf1.jpg",
      "https://cdn.zochil.shop/e9ed71ad-84a1-4936-8c8c-0be1b75c4da3.jpg"
    ],
    "shortDescription": "Амьсгалын замыг хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560534",
    "sku": "SPT-560534",
    "name": "Усгы гутал дотор өмсдөг оймс",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 8500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4fe6305d-fb06-41df-a636-a8bac0756f30.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4fe6305d-fb06-41df-a636-a8bac0756f30.jpg"
    ],
    "shortDescription": "Хөл хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560531",
    "sku": "SPT-560531",
    "name": "Гарт тогтоодог гэрэл",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 10000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/093e424d-9019-4df9-86fc-778b13ba2c12.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/093e424d-9019-4df9-86fc-778b13ba2c12.jpg",
      "https://cdn.zochil.shop/be58db95-bcf9-4f24-b221-b5f621502a8c.jpg"
    ],
    "shortDescription": "Цацруулагч, тууз, гэрэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560529",
    "sku": "SPT-560529",
    "name": "Мөрний гэрэл",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 14000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c5269260-5aa2-431e-82c6-381c16c98759.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c5269260-5aa2-431e-82c6-381c16c98759.jpg",
      "https://cdn.zochil.shop/ef681f52-bcd8-4bd3-9c76-4b0c9e0203cc.jpg"
    ],
    "shortDescription": "4 төрлөөр асна",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560526",
    "sku": "SPT-560526",
    "name": "Анхны тусламжийн цүнх",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 24000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/dc0946b9-a7f1-459e-a747-791cae13e1dd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dc0946b9-a7f1-459e-a747-791cae13e1dd.jpg",
      "https://cdn.zochil.shop/6960c0c1-d3aa-44df-ae95-3172bdb56f1d.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560524",
    "sku": "SPT-560524",
    "name": "Хормогч (цагирагтай)",
    "brand": "safetyPT",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "workwear"
    ],
    "priceMnt": 12000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c18a6440-2346-40ec-b50f-7023b2da0834.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c18a6440-2346-40ec-b50f-7023b2da0834.jpg",
      "https://cdn.zochil.shop/693bb069-6ef1-464a-8a02-451277a61467.jpg",
      "https://cdn.zochil.shop/d736ba27-463a-4bf4-9b4c-7a3a60f52558.jpg",
      "https://cdn.zochil.shop/5be3c56a-1990-486c-bd45-fe12d5f841d1.jpg"
    ],
    "shortDescription": "Хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560519",
    "sku": "SPT-560519",
    "name": "Хормогч (кенгуру)",
    "brand": "safetyPT",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "workwear"
    ],
    "priceMnt": 25000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c54d58f0-8598-44ea-a28c-f6205ab17861.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c54d58f0-8598-44ea-a28c-f6205ab17861.jpg",
      "https://cdn.zochil.shop/15f16256-81fd-4eb2-a234-0fdaa1ac98b7.jpg",
      "https://cdn.zochil.shop/3a3b9af6-1656-49af-b629-b7763c5da924.jpg"
    ],
    "shortDescription": "Хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560516",
    "sku": "SPT-560516",
    "name": "Өндөр температур бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 18000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1d1895c4-7163-4d72-9de4-3ff7f6e9d72c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1d1895c4-7163-4d72-9de4-3ff7f6e9d72c.jpg",
      "https://cdn.zochil.shop/86feea24-40e2-42c0-88d6-964ca36017e3.jpg"
    ],
    "shortDescription": "Дулаан тусгаардагч, өндөр температурт тэсвэртэй бээлий",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560513",
    "sku": "SPT-560513",
    "name": "Өндөр температурын хормогч",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "workwear"
    ],
    "priceMnt": 30000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/58017f72-ce18-410c-af0d-9744f2bdb63f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/58017f72-ce18-410c-af0d-9744f2bdb63f.jpg",
      "https://cdn.zochil.shop/a658495f-423a-4b29-b080-4788d10ab0d5.jpg"
    ],
    "shortDescription": "Дулаан тусгаарлагч, өндөр температурт тэвсэртэй хормогч · Өнгө: Мөнгөлөг",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560510",
    "sku": "SPT-560510",
    "name": "Илгэн малгай",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 19000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b8247db8-f7ae-4632-8d6b-ab8baea69121.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b8247db8-f7ae-4632-8d6b-ab8baea69121.jpg",
      "https://cdn.zochil.shop/380c76fa-f266-4e10-93e5-9d1f38feb704.jpg",
      "https://cdn.zochil.shop/7c57770f-5665-4de9-aaf8-3e58c64326ee.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560506",
    "sku": "SPT-560506",
    "name": "Эм сан, анхны тусламжийн хайрцаг",
    "brand": "safetyPT",
    "series": "Хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "accessories"
    ],
    "priceMnt": 25000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b33bffa3-fd52-411f-9dfe-17e08469a6b3.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b33bffa3-fd52-411f-9dfe-17e08469a6b3.jpg"
    ],
    "shortDescription": "Хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560504",
    "sku": "SPT-560504",
    "name": "Гагнуурын баг",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 19000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/31787d0f-7f12-4ea5-8e9c-045a05b94adb.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/31787d0f-7f12-4ea5-8e9c-045a05b94adb.jpg",
      "https://cdn.zochil.shop/b94ef3ab-8cd2-418a-95c6-cc50affbc79e.jpg",
      "https://cdn.zochil.shop/348f345b-f293-4cef-b8c2-c2fe353c30be.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560498",
    "sku": "SPT-560498",
    "name": "Стикер",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "measuring-print",
    "categoryIds": [
      "measuring-print",
      "accessories",
      "ppe"
    ],
    "priceMnt": 10000,
    "badge": "Хэмжилт",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/82337840-c189-491d-832f-367468795ef0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/82337840-c189-491d-832f-367468795ef0.jpg",
      "https://cdn.zochil.shop/f2d6d373-69c0-4e79-9f55-34d4a9704683.jpg",
      "https://cdn.zochil.shop/cee4bcfc-e318-4c2a-8eef-51339b7c22f8.jpg",
      "https://cdn.zochil.shop/eff40ce1-7cbd-4c57-9d2d-d30d20a336fa.jpg",
      "https://cdn.zochil.shop/7c05ec47-c78d-4127-a1fb-3049ff7d484b.jpg"
    ],
    "shortDescription": "Ширхэг: 60, 80, 100",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560470",
    "sku": "SPT-560470",
    "name": "Касканд тогтоодог чихэвч",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 19000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/2658b50e-2349-4ac5-8462-0fb22efc2f7c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/2658b50e-2349-4ac5-8462-0fb22efc2f7c.jpg",
      "https://cdn.zochil.shop/465a0f70-48a0-4e7b-9a7d-85baed0198dc.jpg",
      "https://cdn.zochil.shop/cc1952f5-1528-4a34-8921-cd1fe0234bd3.jpg"
    ],
    "shortDescription": "Өнгө: Шар",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560465",
    "sku": "SPT-560465",
    "name": "Цүнхэнд тогтоодог цацруулагч",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 1000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/76689087-8bc3-4b9c-a593-1bca0084ab19.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/76689087-8bc3-4b9c-a593-1bca0084ab19.jpg",
      "https://cdn.zochil.shop/d7ed48d1-dcae-4b58-b11c-2158529238f8.jpg"
    ],
    "shortDescription": "Өнгө: Ногоон, ягаан, цэнхэр, неон, чирнээлэн ягаан",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560459",
    "sku": "SPT-560459",
    "name": "Цацруулагч",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights",
      "ppe"
    ],
    "priceMnt": 2000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/10044068-13bb-4996-9620-861dbd8d57fe.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/10044068-13bb-4996-9620-861dbd8d57fe.jpg",
      "https://cdn.zochil.shop/26934987-873e-407d-9569-837f9152051d.jpg",
      "https://cdn.zochil.shop/9885e2d4-9d39-45b7-b59e-0fb0919f772a.jpg"
    ],
    "shortDescription": "Өнгө: Неон, улбар шар, ягаан",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-560455",
    "sku": "SPT-560455",
    "name": "Шүүлтүүртэй баг (хий, тоос)",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 30000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/65a8dbfe-53c8-44db-affb-ae083c571bdf.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/65a8dbfe-53c8-44db-affb-ae083c571bdf.jpg",
      "https://cdn.zochil.shop/002c5e54-ba1c-4c90-8836-6d7da4914efe.jpg"
    ],
    "shortDescription": "Нүд хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525483",
    "sku": "SPT-525483",
    "name": "Саравчинд тогтоодог гэрэл",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 10000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b0721fb8-1359-40c3-bbd0-c113a7721f0e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b0721fb8-1359-40c3-bbd0-c113a7721f0e.jpg",
      "https://cdn.zochil.shop/b5f6789a-02c1-48d9-981b-808db3f21e2b.jpg"
    ],
    "shortDescription": "Саравчинд тогтоодог гэрэл, толгойн гэрэл болно",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525444",
    "sku": "SPT-525444",
    "name": "Нүдний шил /хажуу/",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 1000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1c0051a7-0bbc-4604-b924-938f817c1dc0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1c0051a7-0bbc-4604-b924-938f817c1dc0.jpg"
    ],
    "shortDescription": "Өнгө: хар, цагаан",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525426",
    "sku": "SPT-525426",
    "name": "Нүдний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 1000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d7f1d610-3dcf-45c8-892f-708709f737fd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d7f1d610-3dcf-45c8-892f-708709f737fd.jpg",
      "https://cdn.zochil.shop/54d12bfb-28b3-4856-be9e-60bd57804bca.jpg",
      "https://cdn.zochil.shop/83b64617-04fe-4366-a6f9-818a08470f9e.jpg"
    ],
    "shortDescription": "Нүд хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525402",
    "sku": "SPT-525402",
    "name": "Каск /хамгаалалтын малгай/",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 10000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9fbf05c7-bba3-49d8-968d-f6266b82454a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9fbf05c7-bba3-49d8-968d-f6266b82454a.jpg",
      "https://cdn.zochil.shop/454ae7ae-c125-439d-a1fe-8656a8727b32.jpg",
      "https://cdn.zochil.shop/ce5e09a4-9819-4d02-a5eb-a6835055804d.jpg",
      "https://cdn.zochil.shop/c9bc26ea-6d58-434f-9e18-7c2fcb91aa05.jpg",
      "https://cdn.zochil.shop/62cc423d-35c0-4e54-9a7c-2c253b364215.jpg",
      "https://cdn.zochil.shop/c70a9e5b-4c09-49f2-9cb5-480207f92456.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525200",
    "sku": "SPT-525200",
    "name": "Өндөр температурын бээлий неопре",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 35000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/56027881-0684-4c85-97a1-25e8b5652fea.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/56027881-0684-4c85-97a1-25e8b5652fea.jpg",
      "https://cdn.zochil.shop/fe7e17de-57bb-44b2-92dd-17579f1954f6.jpg",
      "https://cdn.zochil.shop/97b685f2-3b52-4317-8ae4-6bd859062193.jpg"
    ],
    "shortDescription": "Өндөр температурт тэсвэртэй бээлий · /неопрен/",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525194",
    "sku": "SPT-525194",
    "name": "Өндөр температурын бээлий силико",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 65000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d4d385ce-73ab-44c4-ab8a-3d9043cfb510.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d4d385ce-73ab-44c4-ab8a-3d9043cfb510.jpg",
      "https://cdn.zochil.shop/3cb4cfd1-d051-4134-9d92-e5810b071573.jpg"
    ],
    "shortDescription": "Өндөр температурт тэсвэртэй бээлий · /Силикон/",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525190",
    "sku": "SPT-525190",
    "name": "Касканд тогтоодог чихэвч Delta",
    "brand": "DELTA PLUS",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 40000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/cf42a8ad-339c-4329-9254-904f9528d6a5.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/cf42a8ad-339c-4329-9254-904f9528d6a5.jpg",
      "https://cdn.zochil.shop/9aa8ddb2-1e1e-4441-8404-17234d4ae1b1.jpg"
    ],
    "shortDescription": "Касканд тогтоодог чихэвч Deltaplus",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: DELTA PLUS",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525187",
    "sku": "SPT-525187",
    "name": "Цагаан хоолой",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 45000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/dca31d45-f999-4719-9ce8-db215af13337.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dca31d45-f999-4719-9ce8-db215af13337.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525185",
    "sku": "SPT-525185",
    "name": "Гагнуурын бээлий Safeman",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 12000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e1157d9d-738c-4ced-80db-9cc437301cc3.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e1157d9d-738c-4ced-80db-9cc437301cc3.jpg",
      "https://cdn.zochil.shop/dba64cf0-3488-4cca-9092-d1c4f4ac2546.jpg",
      "https://cdn.zochil.shop/9f385acd-957b-4401-b594-67735aefa100.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525180",
    "sku": "SPT-525180",
    "name": "Илгэ, даавуу хосолсон бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/2b844a17-b4be-4081-ac62-d4326afdd0f8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/2b844a17-b4be-4081-ac62-d4326afdd0f8.jpg",
      "https://cdn.zochil.shop/a253d723-1e9b-4f0f-b5c4-94cde1afd13e.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525179",
    "sku": "SPT-525179",
    "name": "Элгэн бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/313c8d84-5b53-4f2a-94ce-90d2d273d51a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/313c8d84-5b53-4f2a-94ce-90d2d273d51a.jpg",
      "https://cdn.zochil.shop/731c5d2a-968b-4e8d-9dd5-1bca036d5f5b.jpg"
    ],
    "shortDescription": "West chester",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525174",
    "sku": "SPT-525174",
    "name": "Гагнуурын бээлий Portwest",
    "brand": "PORTWEST",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 12000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d5f5847e-b71e-4158-b65a-5719647b9066.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d5f5847e-b71e-4158-b65a-5719647b9066.jpg",
      "https://cdn.zochil.shop/ddff8ffe-d13e-47dc-b259-88f524226ef3.jpg",
      "https://cdn.zochil.shop/57e47ca4-f87c-42dc-b7ed-98a718ed1f41.jpg"
    ],
    "shortDescription": "Нэмэлт бэхэлгээтэй гагнуурын бээлий /Portwest/ · EN388, EN407 стандартуудыг хангасан",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: PORTWEST",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525172",
    "sku": "SPT-525172",
    "name": "Цацруулагчтай наалт",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 500,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ca05330d-92d7-45bb-8cb8-719a80649095.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ca05330d-92d7-45bb-8cb8-719a80649095.jpg"
    ],
    "shortDescription": "Цацруулагчтай наалт · Өнгө: Улаан, цагаан · Хэмжээ: Өргөн 5см, Урт 29см",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525165",
    "sku": "SPT-525165",
    "name": "Толгойн гэрэл касканд тогтоогч",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "accessories"
    ],
    "priceMnt": 2000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/eb50ec33-5f89-4b9b-ac59-d886d35903fc.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/eb50ec33-5f89-4b9b-ac59-d886d35903fc.jpg",
      "https://cdn.zochil.shop/1093949f-9710-4ec3-b9f4-22b51b470395.jpg"
    ],
    "shortDescription": "Толгойн гэрэл касканд тогтоогч /4 ширхэг/",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-525164",
    "sku": "SPT-525164",
    "name": "Касканд тогтоодог гэрэл",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "reflective-lights"
    ],
    "priceMnt": 45000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/dfdb3ef2-3065-46a2-b5a9-396ed5a8a00a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dfdb3ef2-3065-46a2-b5a9-396ed5a8a00a.jpg",
      "https://cdn.zochil.shop/d37db4da-1656-4cc3-8c16-205d03a317c9.jpg"
    ],
    "shortDescription": "Төрөл бүрийн касканд тогтоодог толгойн гэрэл ·",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503846",
    "sku": "SPT-503846",
    "name": "Мөрөвч өмдтэй усны гутал (вэйдер)",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "workwear"
    ],
    "priceMnt": 45000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/02642a4a-28f3-42d3-a7b4-40b770020196.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/02642a4a-28f3-42d3-a7b4-40b770020196.jpg",
      "https://cdn.zochil.shop/efc53924-032c-4b7b-be83-09d396961ce7.jpg",
      "https://cdn.zochil.shop/e23b0f20-6845-42d3-99c0-6a7a49a1066a.jpg"
    ],
    "shortDescription": "Size: 40, 41, 42, 43, 44, 45",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503845",
    "sku": "SPT-503845",
    "name": "Гар чийдэн (хавчаартай)",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 10000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c5259f64-bb15-44ed-bca7-d15ec5db25db.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c5259f64-bb15-44ed-bca7-d15ec5db25db.jpg",
      "https://cdn.zochil.shop/553089ef-a034-4151-88b9-1711ef421827.jpg"
    ],
    "shortDescription": "Цацруулагч, тууз, гэрэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503843",
    "sku": "SPT-503843",
    "name": "Гагнуурын электродны бүс",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "accessories"
    ],
    "priceMnt": 11000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/376b8d07-0eee-46a3-be3a-8bcb227bbc92.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/376b8d07-0eee-46a3-be3a-8bcb227bbc92.jpg",
      "https://cdn.zochil.shop/8350cc68-32cd-40ee-9fef-785e860b0f9a.jpg"
    ],
    "shortDescription": "Гагнуурчны хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503842",
    "sku": "SPT-503842",
    "name": "Саравч, толгойн гэрэл",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 10000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9bce67af-fcea-4194-b5d2-27034dbe1b21.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9bce67af-fcea-4194-b5d2-27034dbe1b21.jpg",
      "https://cdn.zochil.shop/d73f8168-a167-4b62-917c-34cd9da9d154.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503841",
    "sku": "SPT-503841",
    "name": "Нимгэн малгай",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 5000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b04bb26d-6f9e-4f71-83de-b1ceab24ecfd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b04bb26d-6f9e-4f71-83de-b1ceab24ecfd.jpg",
      "https://cdn.zochil.shop/efb7cd3d-c734-4637-bb3e-9350e7dfb1df.jpg",
      "https://cdn.zochil.shop/d9127192-9913-4685-bb03-8002cbc985b0.jpg",
      "https://cdn.zochil.shop/5688d592-8b81-455c-a892-00c930f61c01.jpg",
      "https://cdn.zochil.shop/ea186f49-14f1-474c-9421-d3f7b35a4f9a.jpg"
    ],
    "shortDescription": "Өнгө: хар, ногоон, саарал, бор, ногоон эрээн",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503818",
    "sku": "SPT-503818",
    "name": "Өвдгөвч",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 4000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8b7eff08-1929-4e09-8f26-6526509ba9c5.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8b7eff08-1929-4e09-8f26-6526509ba9c5.jpg",
      "https://cdn.zochil.shop/8c48e950-54dc-4039-af34-e780bb32b80b.jpg"
    ],
    "shortDescription": "Хөл хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503813",
    "sku": "SPT-503813",
    "name": "Хар нитрил бээлий (100ш)",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 12000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/80921ad2-3466-4170-b51d-d8566cee6c75.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/80921ad2-3466-4170-b51d-d8566cee6c75.jpg",
      "https://cdn.zochil.shop/f91e61dc-8a52-4d54-b828-82cf1f114ec9.jpg",
      "https://cdn.zochil.shop/dba67d86-eac0-4a29-87e4-3bbfbc53a7a6.jpg"
    ],
    "shortDescription": "Хүчил шүлтэнд тэсвэртэй, ус тос нэвтрэхгүй нитрил бээлий /powder free/ · Size: M, L, XL",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503811",
    "sku": "SPT-503811",
    "name": "Бэхэлгээтэй гагнуурын бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 14000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/372eb876-dab8-4023-abd8-95113ac9eb6b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/372eb876-dab8-4023-abd8-95113ac9eb6b.jpg",
      "https://cdn.zochil.shop/e373b20f-dca4-4ba4-ac95-c0197d7d4c57.jpg",
      "https://cdn.zochil.shop/6b5c65a0-4838-465d-a46d-ed07af48625f.jpg",
      "https://cdn.zochil.shop/f94115ce-4ae0-4550-ab3a-3be46a65616d.jpg",
      "https://cdn.zochil.shop/7148c54b-9777-4752-b08d-840fb4f7168a.jpg"
    ],
    "shortDescription": "Нэмэлт бэхэлгээтэй гаггуурын бээлий · Өнгө: Цагаан шар",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503810",
    "sku": "SPT-503810",
    "name": "Гагнуурын багны шил",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6be6497d-0610-4bb5-9c4e-68f9b129f823.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6be6497d-0610-4bb5-9c4e-68f9b129f823.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503808",
    "sku": "SPT-503808",
    "name": "Касканд тогтоодог гагнуурын баг",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 9500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/cc0fb4f4-86d5-4052-b6d6-0615ee654bf5.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/cc0fb4f4-86d5-4052-b6d6-0615ee654bf5.jpg",
      "https://cdn.zochil.shop/a0b13bb8-dc14-4b63-868b-2fd756843644.jpg"
    ],
    "shortDescription": "Гагнуурчны хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503807",
    "sku": "SPT-503807",
    "name": "Касканд тогтоодог нүүрний хаалт",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1ccc0710-d04d-4167-9f91-ee254f016f34.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1ccc0710-d04d-4167-9f91-ee254f016f34.jpg",
      "https://cdn.zochil.shop/222a8bc6-4a3b-450e-ab01-6adcf918a9ff.jpg",
      "https://cdn.zochil.shop/c5786301-282b-482d-8fe5-1d0ffb66fea6.jpg",
      "https://cdn.zochil.shop/913cb5e6-91cf-4539-bf27-f80f5533f550.jpg"
    ],
    "shortDescription": "Өнгөт зузаан материалтай касканд тогтоодог нүүрний хаалт · Өнгө: Хар, ногоон, цагаан · Дээшээ сөхөгддөг",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503804",
    "sku": "SPT-503804",
    "name": "Хамгаалалттай саравчтай малгай",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 25000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/97885fd1-7005-43ad-b207-85921be6864f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/97885fd1-7005-43ad-b207-85921be6864f.jpg",
      "https://cdn.zochil.shop/727a6660-4807-4566-a0d0-b7779e9e8899.jpg",
      "https://cdn.zochil.shop/8a8fa45b-7a8a-4f62-a858-53df28d6f151.jpg"
    ],
    "shortDescription": "HDPE материалтай, хамгаалалттай, саравчтай малгай · Өнгө: Хар хөх, саарал",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-503803",
    "sku": "SPT-503803",
    "name": "Гагнуурын зурагтай электрон баг",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 38000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/df2cb9af-743b-44f8-9329-b9058b415f6c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/df2cb9af-743b-44f8-9329-b9058b415f6c.jpg"
    ],
    "shortDescription": "Гагнуурчны хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-463634",
    "sku": "SPT-463634",
    "name": "Каскан дотор зүүдэг чихэвч",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 58000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8a836c14-6292-437c-93c6-ee24445c7d37.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8a836c14-6292-437c-93c6-ee24445c7d37.jpg",
      "https://cdn.zochil.shop/894bf01c-c728-4ceb-ba8f-fecb68e7b639.jpg",
      "https://cdn.zochil.shop/a2d5c5f7-ac39-41a8-b4aa-f0d1272ef7c1.jpg"
    ],
    "shortDescription": "EN352-1:2020 стандартыг хангасан",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457908",
    "sku": "SPT-457908",
    "name": "MSA уурхайн каск",
    "brand": "MSA",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 45000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a63657cd-6faa-442d-beb5-0cf3a02167a7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a63657cd-6faa-442d-beb5-0cf3a02167a7.jpg",
      "https://cdn.zochil.shop/4e7dd1d5-8c12-4186-b26c-e2f22af1c27e.jpg",
      "https://cdn.zochil.shop/dccd9f61-a2d6-415c-8c1c-184654cd43cc.jpg",
      "https://cdn.zochil.shop/04f0d8c8-1ea6-41d9-b544-5ce9285f4c8f.jpg",
      "https://cdn.zochil.shop/c561a803-cf93-4535-aa9b-2c9fee13f7c5.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: MSA",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457907",
    "sku": "SPT-457907",
    "name": "Битүү нүдний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 1500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7fc0541c-5d35-4981-857f-a397175fe7b0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7fc0541c-5d35-4981-857f-a397175fe7b0.jpg",
      "https://cdn.zochil.shop/ba4a34e2-5d52-493a-abf3-5a604ea3ddc5.jpg",
      "https://cdn.zochil.shop/781db348-a781-4a02-8281-f5dd4948f1eb.jpg"
    ],
    "shortDescription": "Нүд хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457905",
    "sku": "SPT-457905",
    "name": "Гагнуурын шилний запас",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/09bb92ac-b0e1-4450-813a-86d1795e6b0d.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/09bb92ac-b0e1-4450-813a-86d1795e6b0d.jpg",
      "https://cdn.zochil.shop/e1880fbf-8873-4333-ab6e-2a93b46701cb.jpg"
    ],
    "shortDescription": "Нүд хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457904",
    "sku": "SPT-457904",
    "name": "Гагнуурын нүдний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 10000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/55c0f71b-e185-410d-afaf-ca8f7fb70561.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/55c0f71b-e185-410d-afaf-ca8f7fb70561.jpg",
      "https://cdn.zochil.shop/f3627fcb-2acd-4ace-8f75-9291932fa759.jpg",
      "https://cdn.zochil.shop/022c19fe-ca22-44c4-a61f-cfb9d5910314.jpg"
    ],
    "shortDescription": "Нүд хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457899",
    "sku": "SPT-457899",
    "name": "Гагнуурын баг",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 25000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/22dbcedf-8f95-44e7-993c-ec54de101e32.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/22dbcedf-8f95-44e7-993c-ec54de101e32.jpg",
      "https://cdn.zochil.shop/8194fa44-d811-4855-bbb6-f3cb14692662.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457897",
    "sku": "SPT-457897",
    "name": "Касканд суурилуулдаг нүүр хаалт",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 5000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c896e424-6684-495f-9371-882fb7fe504d.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c896e424-6684-495f-9371-882fb7fe504d.jpg",
      "https://cdn.zochil.shop/288a0d25-33f7-461a-b83b-5608f0fae5ae.jpg",
      "https://cdn.zochil.shop/9597eb96-99d8-4adc-93d3-88beab252388.jpg",
      "https://cdn.zochil.shop/f38252ff-ebe0-460e-a876-32f1fdd2ad6c.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457888",
    "sku": "SPT-457888",
    "name": "Нүүрний хаалт",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 5500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/be9a84b3-0f44-4dc0-8f4f-308ef8c0f0c2.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/be9a84b3-0f44-4dc0-8f4f-308ef8c0f0c2.jpg",
      "https://cdn.zochil.shop/54a0c5aa-23ab-46d7-a9ad-b5e1f8b64be3.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457870",
    "sku": "SPT-457870",
    "name": "Ажлын түрийтэй гутал",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 70000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b72638a0-53e2-445e-8b95-bbe264be879b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b72638a0-53e2-445e-8b95-bbe264be879b.jpg",
      "https://cdn.zochil.shop/636ac035-e0b4-4885-8c74-22b7513214d9.jpg",
      "https://cdn.zochil.shop/1275a770-b5f9-4813-9055-09f33b9da1f6.jpg"
    ],
    "shortDescription": "Өнгө: Хар · Size: 37, 38, 39, 40, 41, 42, 43, 44",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457869",
    "sku": "SPT-457869",
    "name": "Ажлын арьсан пүүз",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 70000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1eae2f1e-efe2-42f5-ab98-b14a9a00137b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1eae2f1e-efe2-42f5-ab98-b14a9a00137b.jpg",
      "https://cdn.zochil.shop/edf11f4b-6b61-4745-bbbb-c0628ce84f05.jpg",
      "https://cdn.zochil.shop/08a8307f-6875-4509-9ac1-b6dd5a903cde.jpg"
    ],
    "shortDescription": "Онге: Хар · Size: 37, 38, 39, 40, 41, 42, 43, 44 · Хангасан стандарт: · EN20345:2011",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457867",
    "sku": "SPT-457867",
    "name": "Ажлын гутал",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 75000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ae84915f-a02a-4c74-9b4d-13a114d66b66.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ae84915f-a02a-4c74-9b4d-13a114d66b66.jpg",
      "https://cdn.zochil.shop/4915fc4c-9f65-4f27-bdd7-d3bbe63dc3de.jpg",
      "https://cdn.zochil.shop/3c14fe67-53a9-4eab-86f2-47703d2d28a9.jpg",
      "https://cdn.zochil.shop/fd651dad-f798-46b2-8987-3fba8e00730d.jpg"
    ],
    "shortDescription": "Өнгө: Хар · Size: 37, 38, 39, 40, 41, 42, 43, 44",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457866",
    "sku": "SPT-457866",
    "name": "Ажлын пүүз",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 75000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/79bc83db-ea99-404a-9408-ea36905908db.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/79bc83db-ea99-404a-9408-ea36905908db.jpg",
      "https://cdn.zochil.shop/2738057c-1ab9-40a5-885d-a695af24e045.jpg"
    ],
    "shortDescription": "Өнгө: Хар · Size: 37, 38, 39, 40, 41, 42, 43, 44 · Хангасан стандартууд: · GB21148-2020 · GB21147-2007A, HI · GB212018-1989 · GB21148-2007",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457865",
    "sku": "SPT-457865",
    "name": "Элгэн гагнуурын гутал",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 55000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d9977d92-5023-4fd4-9477-9c956f7f2272.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d9977d92-5023-4fd4-9477-9c956f7f2272.jpg",
      "https://cdn.zochil.shop/030cdb80-2bd7-42e5-91fa-d5b27cb17222.jpg",
      "https://cdn.zochil.shop/e7f2c996-9a1a-42d0-834b-c08dbcdb3ea1.jpg",
      "https://cdn.zochil.shop/d52c4f49-5751-4107-84aa-d289be08fd22.jpg"
    ],
    "shortDescription": "Өнгө: Бор · Size: 37, 38, 39, 40, 41, 42, 43, 44 · Хангасан стандартууд. · LD50-94 · GB12017-89 · GB4385-1995 · GB12011-20000",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457864",
    "sku": "SPT-457864",
    "name": "Даавуун комбинезон",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 40000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/42179272-60da-4398-a221-dd373a40e08a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/42179272-60da-4398-a221-dd373a40e08a.jpg"
    ],
    "shortDescription": "Өнгө: хар хөх · Size: 180, 185, 190",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457863",
    "sku": "SPT-457863",
    "name": "Даавуун комбинозен",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 75000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a67753d9-60d7-4ea2-9b55-93a8e15db6e7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a67753d9-60d7-4ea2-9b55-93a8e15db6e7.jpg",
      "https://cdn.zochil.shop/743a0dad-e877-4d1a-9a0b-09186a672fed.jpg",
      "https://cdn.zochil.shop/71d291f8-0fa6-4deb-a8df-61de07a9ffcb.jpg"
    ],
    "shortDescription": "Өнгө: Саарал неон · Size: 180, 185, 190",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-457862",
    "sku": "SPT-457862",
    "name": "Даавуун хантааз",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 33000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9562d937-d7a8-4cf5-b491-644bb6ed14f0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9562d937-d7a8-4cf5-b491-644bb6ed14f0.jpg",
      "https://cdn.zochil.shop/3a909cc1-b806-43c3-b251-94f760535bbc.jpg"
    ],
    "shortDescription": "Даавуун хантааз · Өнгө: Хар, саарал",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-452978",
    "sku": "SPT-452978",
    "name": "Багажны бүсний нэмэлт",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 4500,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/445f5e63-953d-401c-998f-ed5e3c22edb5.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/445f5e63-953d-401c-998f-ed5e3c22edb5.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-452977",
    "sku": "SPT-452977",
    "name": "Багажны бүсний дан бүс",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 8500,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a3b5cdd4-4be2-4afe-ae20-26e0c3c6e7e9.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a3b5cdd4-4be2-4afe-ae20-26e0c3c6e7e9.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-452971",
    "sku": "SPT-452971",
    "name": "Багажны бүс",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 48000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/506b1843-bdca-43bc-98ba-06275785a41e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/506b1843-bdca-43bc-98ba-06275785a41e.jpg",
      "https://cdn.zochil.shop/26f39fcd-d0dc-4f72-9e0d-9c36b89af96c.jpg",
      "https://cdn.zochil.shop/9e0a26d4-2398-44f3-bfe7-4925168d674f.jpg",
      "https://cdn.zochil.shop/995f9f60-60d7-4066-a1fe-ee04193f0dcc.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-452970",
    "sku": "SPT-452970",
    "name": "Шүүлтүүртэй багны запас шүүлтүүр",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 9000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/619cd921-e990-4685-9eb1-276abb14f6d5.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/619cd921-e990-4685-9eb1-276abb14f6d5.jpg",
      "https://cdn.zochil.shop/e1e632da-13c8-4ab2-a5a3-e036021705c7.jpg"
    ],
    "shortDescription": "Шүүлтүүр",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-452964",
    "sku": "SPT-452964",
    "name": "Шүүлтүүртэй баг",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 35000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/0a60d0d4-8369-4533-8dcd-23406fdb30e0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/0a60d0d4-8369-4533-8dcd-23406fdb30e0.jpg",
      "https://cdn.zochil.shop/671aa2c5-5eb7-49c9-b140-911e34adf164.jpg",
      "https://cdn.zochil.shop/078ec2a6-229e-4743-a6e7-93a416bec5a6.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-452963",
    "sku": "SPT-452963",
    "name": "Каск MSA /агааржуулагчтай/",
    "brand": "MSA",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 30000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/00cf2890-f0e9-4da6-a1f6-951ae74ecc95.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/00cf2890-f0e9-4da6-a1f6-951ae74ecc95.jpg",
      "https://cdn.zochil.shop/97481d34-9509-4ca9-b29a-67368b9b2571.jpg"
    ],
    "shortDescription": "Каск MSA · Өнгө: шар",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: MSA",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-452962",
    "sku": "SPT-452962",
    "name": "Каск MSA",
    "brand": "MSA",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 25000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/973597be-4fa0-43d9-86d0-8d8a4903ed83.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/973597be-4fa0-43d9-86d0-8d8a4903ed83.jpg",
      "https://cdn.zochil.shop/578a65a6-8fde-48b6-89a2-e300147eb4c2.jpg",
      "https://cdn.zochil.shop/5c7406f9-0640-4229-b72d-0263f7b5ffe6.jpg",
      "https://cdn.zochil.shop/e95cfad6-9e5d-4ffe-ab11-6fec03eb5510.jpg",
      "https://cdn.zochil.shop/887e69de-6cb9-42b8-b042-af3e9b15b4bc.jpg"
    ],
    "shortDescription": "Каск MSA · Өнгө: шар",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: MSA",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-452961",
    "sku": "SPT-452961",
    "name": "Каск MSA /агааржуулагчтай/",
    "brand": "MSA",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 30000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b54e88ca-e5a8-4892-97a9-2aac6277314c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b54e88ca-e5a8-4892-97a9-2aac6277314c.jpg",
      "https://cdn.zochil.shop/b554a862-8358-42fe-871e-bd48480ac5c2.jpg",
      "https://cdn.zochil.shop/0c7e56d2-32fb-467f-8d81-ffbec7ed7df8.jpg",
      "https://cdn.zochil.shop/98717861-8aee-4d05-a40a-d40c1c96d778.jpg",
      "https://cdn.zochil.shop/ca6f5e2b-5b8f-418f-a97f-2833a3114318.jpg"
    ],
    "shortDescription": "Каск MSA · Өнгө: цагаан",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: MSA",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-452960",
    "sku": "SPT-452960",
    "name": "Каск Msa",
    "brand": "MSA",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 25000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4ad79bcb-243f-4d0a-981b-17ddb436e12f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4ad79bcb-243f-4d0a-981b-17ddb436e12f.jpg",
      "https://cdn.zochil.shop/cc9c5b35-16e2-4764-9ecf-81a1f15c5294.jpg",
      "https://cdn.zochil.shop/827e6f8e-7361-48d0-84af-c8f7b6d31ece.jpg",
      "https://cdn.zochil.shop/33b80d60-68e1-43be-a336-85c7fc1a465d.jpg"
    ],
    "shortDescription": "Msa каск · Өнгө: цагаан",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: MSA",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-431673",
    "sku": "SPT-431673",
    "name": "Чихний бөглөө Honeywell",
    "brand": "HONEYWELL",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a3847f7c-68f8-4e8d-9970-2c35309d18fe.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a3847f7c-68f8-4e8d-9970-2c35309d18fe.jpg",
      "https://cdn.zochil.shop/0b71af3a-09cf-4839-a9dc-3ba2771d65c1.jpg",
      "https://cdn.zochil.shop/77d0fde6-a584-4cff-b185-16704f30d991.jpg"
    ],
    "shortDescription": "Чихний бөглөө Honeywell laserlite · 1 хайрцагт 200 хос чихний бөглөөтэй",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: HONEYWELL",
      "Үлдэгдэл: Бэлэн (1 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-413915",
    "sku": "SPT-413915",
    "name": "Дотортой хантааз",
    "brand": "safetyPT",
    "series": "Хавар намрын куртик",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 38000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3e50053f-fe1e-4724-a329-5f5940527959.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3e50053f-fe1e-4724-a329-5f5940527959.jpg"
    ],
    "shortDescription": "Хавар намрын куртик — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хавар намрын куртик",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-413914",
    "sku": "SPT-413914",
    "name": "Өвлийн арьсан бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 6500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/cae17ac8-d3c1-4574-a68c-a56b8a4ed47b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/cae17ac8-d3c1-4574-a68c-a56b8a4ed47b.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-413912",
    "sku": "SPT-413912",
    "name": "Нүдний шил цантуулахгүй сальфетк",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 4000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/cbba7a9c-4aaf-47fb-8d32-19e48e1cfbfb.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/cbba7a9c-4aaf-47fb-8d32-19e48e1cfbfb.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-413911",
    "sku": "SPT-413911",
    "name": "Багажны оосор",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 8500,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1fce9073-557a-4842-ab95-8558fb5c61b8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1fce9073-557a-4842-ab95-8558fb5c61b8.jpg",
      "https://cdn.zochil.shop/bf974346-6f71-4f1c-aaa4-a774d5603320.jpg",
      "https://cdn.zochil.shop/c5ba81a8-581e-453a-a055-cf2884b53fac.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-411424",
    "sku": "SPT-411424",
    "name": "Гагнуурын илгэн хослол",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 160000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/321a54d9-b155-4555-96a6-32fbcdb4b76b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/321a54d9-b155-4555-96a6-32fbcdb4b76b.jpg",
      "https://cdn.zochil.shop/77dcd92f-84d8-4035-aa9b-d6ecd945331e.jpg",
      "https://cdn.zochil.shop/7f3ddd9f-72b6-4e54-bd83-06d21fa82651.jpg",
      "https://cdn.zochil.shop/d1fb4506-10e3-44cf-9ed5-5987c170b567.jpg",
      "https://cdn.zochil.shop/138ec926-ede0-4cb5-a111-3418769359c5.jpg"
    ],
    "shortDescription": "Зуны хослол — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-411419",
    "sku": "SPT-411419",
    "name": "Берзинтэн бээлий /бэхэлгээтэй/",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 3500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/441f7397-321b-40ee-8d32-639ae5b3283b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/441f7397-321b-40ee-8d32-639ae5b3283b.jpg",
      "https://cdn.zochil.shop/5c596caa-401c-42a3-b3b2-13ddcdaa3b82.jpg",
      "https://cdn.zochil.shop/cf808a36-255b-4a70-bf43-2681f0627857.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-411416",
    "sku": "SPT-411416",
    "name": "Арьсан дотортой бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 9500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5eafe02b-1f41-4269-98d7-ac449cc0531f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5eafe02b-1f41-4269-98d7-ac449cc0531f.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-411412",
    "sku": "SPT-411412",
    "name": "Өвлийн дотортой бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 750,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4884019a-8acd-4efb-ab89-226f7e1e46e6.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4884019a-8acd-4efb-ab89-226f7e1e46e6.jpg",
      "https://cdn.zochil.shop/c1ffcc8f-3c89-4bd6-91b5-ce13c8301dc9.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-411411",
    "sku": "SPT-411411",
    "name": "Өвлийн дотортой өвдгөвч",
    "brand": "safetyPT",
    "series": "Хөл хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 28000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/82a015de-57f9-414d-b5c9-24af47089ca1.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/82a015de-57f9-414d-b5c9-24af47089ca1.jpg",
      "https://cdn.zochil.shop/b2385e2b-dc2c-4182-b943-84756ef6c481.jpg"
    ],
    "shortDescription": "Хөл хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Хөл хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-411408",
    "sku": "SPT-411408",
    "name": "PU-тэй өвлийн бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 3000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/55965a52-7594-427a-b731-4c4918d314db.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/55965a52-7594-427a-b731-4c4918d314db.jpg",
      "https://cdn.zochil.shop/9791bd1d-ac1b-48c7-beeb-a7d8d0a10741.jpg",
      "https://cdn.zochil.shop/de2621c0-9b39-446b-9bfb-171344b8439d.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-411397",
    "sku": "SPT-411397",
    "name": "Олон үйлдэлт гэрэл",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 20000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/fac8c483-9ea9-4e3c-924d-ce3291dc057f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/fac8c483-9ea9-4e3c-924d-ce3291dc057f.jpg"
    ],
    "shortDescription": "Цацруулагч, тууз, гэрэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-406597",
    "sku": "SPT-406597",
    "name": "Толгойн гэрэл /ухаалаг/",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 30000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b3cd9ff6-8535-4690-9003-b1d344debe8e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b3cd9ff6-8535-4690-9003-b1d344debe8e.jpg",
      "https://cdn.zochil.shop/af3a94bb-42bf-4258-b7cf-dcd6f9d2828c.jpg",
      "https://cdn.zochil.shop/11e95f88-79c2-4dc9-8c9c-0f6da61c92c1.jpg",
      "https://cdn.zochil.shop/678006aa-e33f-4d58-8f5c-042e94568b85.jpg",
      "https://cdn.zochil.shop/34c8c805-f4f8-4298-a1be-3331df5c7bbf.jpg",
      "https://cdn.zochil.shop/4953b45d-c337-4cf3-b540-1cea11cb40e2.jpg"
    ],
    "shortDescription": "Төрөл бүрийн малгайнд тогтоож болно · Толгойнд тогтоогчтой · Уян · Мэдрэгчтэй · Олон төрлөөр асна",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-403093",
    "sku": "SPT-403093",
    "name": "Ороолт малгай хамт",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 15000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5e25b793-f2dd-4f95-9352-1f2c56542842.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5e25b793-f2dd-4f95-9352-1f2c56542842.jpg",
      "https://cdn.zochil.shop/73f9be5f-fe2c-49c7-8f36-a0f267b459cf.jpg",
      "https://cdn.zochil.shop/6ad4fc2d-5d1b-440a-a2bf-79845851cf75.jpg",
      "https://cdn.zochil.shop/a5eec3d0-78db-46d8-bdec-65d76f0ff96b.jpg"
    ],
    "shortDescription": "Ороолт малгай хамт · Өнгө: Неон, улбар шар, хар, хөх",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-403092",
    "sku": "SPT-403092",
    "name": "Чихтэй малгай",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/74161d18-0354-4254-be34-aa4c4f1a525a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/74161d18-0354-4254-be34-aa4c4f1a525a.jpg"
    ],
    "shortDescription": "Чихтэй малгай · Өнгө: Хар",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-391370",
    "sku": "SPT-391370",
    "name": "Каск дотор өмсөх малгай шүүлтүүр",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 20000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4ea3bc37-e9be-4540-b130-3f6bb2676c92.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4ea3bc37-e9be-4540-b130-3f6bb2676c92.jpg",
      "https://cdn.zochil.shop/6ccacdf5-9fe1-4acc-9b44-2c1a7afbb55d.jpg",
      "https://cdn.zochil.shop/06817dd8-cbe5-48e0-8602-7d2c42c78638.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-391369",
    "sku": "SPT-391369",
    "name": "Каск дотор өмсдөг малгай",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 14000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/cdbe4a9b-b705-4b5e-84e8-885938396d28.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/cdbe4a9b-b705-4b5e-84e8-885938396d28.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-391368",
    "sku": "SPT-391368",
    "name": "Каск дотор өмсдөг малгай",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 14000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/fd232687-78c4-460a-b45b-39d6a368c26d.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/fd232687-78c4-460a-b45b-39d6a368c26d.jpg",
      "https://cdn.zochil.shop/48ec3636-2525-4dd1-9ea0-7708a9a5011e.jpg",
      "https://cdn.zochil.shop/a65e3697-1c14-4e4c-9c39-15360cf14f38.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-391364",
    "sku": "SPT-391364",
    "name": "Каскны дотор өмсдөг малгай delta",
    "brand": "DELTA PLUS",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 20000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ce952943-7634-40a2-8cb0-8cf51c89e16b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ce952943-7634-40a2-8cb0-8cf51c89e16b.jpg",
      "https://cdn.zochil.shop/5d556fb8-53ea-4188-86db-1879ffe191ab.jpg"
    ],
    "shortDescription": "Каск дотор өмсдөг малгай. Deltaplus",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: DELTA PLUS",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-391352",
    "sku": "SPT-391352",
    "name": "Өвлийн ажлын хувцас",
    "brand": "safetyPT",
    "series": "Өвлийн ажлын хос хувцас",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 160000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/76ec7450-c60c-44aa-99c2-fb3cbc5b19ec.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/76ec7450-c60c-44aa-99c2-fb3cbc5b19ec.jpg",
      "https://cdn.zochil.shop/9824841c-6acb-4601-a066-61abb01e9285.jpg"
    ],
    "shortDescription": "Өвлийн ажлын хувцас /хос/ · Мөрөвчтэй өмдтэй · Ус, тос нэвтрэхгүй оксфордын даавуу · Өнгө:Улбар шар хар",
    "specs": [
      "Ангилал: Өвлийн ажлын хос хувцас",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389783",
    "sku": "SPT-389783",
    "name": "Өвлийн ажлын бээлий 300#",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 1200,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f68cfc4d-c4dc-4699-a92f-7dfabddb31ff.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f68cfc4d-c4dc-4699-a92f-7dfabddb31ff.jpg",
      "https://cdn.zochil.shop/90ef0bf4-9305-412f-bb26-3d6da9663ecc.jpg",
      "https://cdn.zochil.shop/8c11c800-82ec-46b7-839e-4d09bb199e72.jpg"
    ],
    "shortDescription": "Өвлийн ажлын бээлий 300# · Бөөний үнэ 1000₮",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389780",
    "sku": "SPT-389780",
    "name": "Өвлийн ажлын бээлий -36",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 2200,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/89f7b4a9-c096-4edf-9288-b313dc985627.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/89f7b4a9-c096-4edf-9288-b313dc985627.jpg",
      "https://cdn.zochil.shop/c9a67dd7-2fa1-4fb4-8f0b-9d7cff4f5aaf.jpg",
      "https://cdn.zochil.shop/8ece89b6-9dca-4223-a312-232e895f7ceb.jpg"
    ],
    "shortDescription": "Өвлийн ажлын бээлий -36 · Өнгө: Хөх саарал",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389778",
    "sku": "SPT-389778",
    "name": "Чихний бөглөө тараагчийн запас3М",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 200000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/219e4bcb-99ef-4198-9580-d14ef5c25181.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/219e4bcb-99ef-4198-9580-d14ef5c25181.jpg",
      "https://cdn.zochil.shop/ed99300c-85aa-48f8-9f67-ac041e8c4b51.jpg",
      "https://cdn.zochil.shop/d7e1f1a4-f308-41ed-8ea7-a427f30fa61c.jpg"
    ],
    "shortDescription": "Чихний бөглөө тараагчийн запас 3М 500 ширхэг",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389776",
    "sku": "SPT-389776",
    "name": "Ус тосны хамгаадалттай хормогч",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 28000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b35a5fb9-b2b6-4f2c-ac18-11e938af30da.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b35a5fb9-b2b6-4f2c-ac18-11e938af30da.jpg",
      "https://cdn.zochil.shop/2dc69eb3-83ce-4020-ae7f-d7af1549ec01.jpg",
      "https://cdn.zochil.shop/de78b70f-98b5-4ce6-8879-8eeddc18b66f.jpg"
    ],
    "shortDescription": "Ус тосны хамгаалалттай, хүчил шүлтэнд тэсвэртэй хормогч",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389775",
    "sku": "SPT-389775",
    "name": "Тоос болон хийн маск шүүлтүүр",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 8000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a6561944-f612-4778-8d07-fcf606a802e6.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a6561944-f612-4778-8d07-fcf606a802e6.jpg",
      "https://cdn.zochil.shop/f050a3dc-66e0-4699-a925-675fb0ebf561.jpg"
    ],
    "shortDescription": "Тоос болон хийн хагас маскны шүүлтүүр",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389774",
    "sku": "SPT-389774",
    "name": "Тоос болон хийн хагас маск",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 25000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4b1bd9fd-c4e3-46e9-8a11-53c209c075dd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4b1bd9fd-c4e3-46e9-8a11-53c209c075dd.jpg",
      "https://cdn.zochil.shop/2851863e-6c36-4983-af4d-ead6751c0309.jpg",
      "https://cdn.zochil.shop/f876f715-4c97-48a2-a3c6-783caaee7cc4.jpg"
    ],
    "shortDescription": "Тоос болон хийн маск нэг доор",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389771",
    "sku": "SPT-389771",
    "name": "Анхны тусламжийн хэрэгсэл 18ш",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 18000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8fe1df08-35ae-48f7-b16a-a7962c692a9c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8fe1df08-35ae-48f7-b16a-a7962c692a9c.jpg"
    ],
    "shortDescription": "Анхны тусламжийн хэрэгсэл · 18 төрлийн хэрэгсэл · Эмийн сан",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-389767",
    "sku": "SPT-389767",
    "name": "Шил болж салдаг баг",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 8000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8b0d95ac-a0ea-46f5-ac98-eac82a74e1c0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8b0d95ac-a0ea-46f5-ac98-eac82a74e1c0.jpg",
      "https://cdn.zochil.shop/6c4c99cd-6406-42f5-a6d4-51978102fd0e.jpg",
      "https://cdn.zochil.shop/71246b31-6a6f-43cc-85c6-074ed749184c.jpg",
      "https://cdn.zochil.shop/e9e0b43f-c53f-48cc-a2d2-62a3ba1edc52.jpg"
    ],
    "shortDescription": "Шил болж салдаг баг · Өнгө: Тунгалаг, хар саарал, солонгон",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-386321",
    "sku": "SPT-386321",
    "name": "Төрөл бүрийн бүртгэлийн дэвтэр",
    "brand": "safetyPT",
    "series": "Хэвлэл",
    "categoryId": "measuring-print",
    "categoryIds": [
      "measuring-print"
    ],
    "priceMnt": 5000,
    "badge": "Хэмжилт",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/66c917e9-9bdd-41e0-8c34-b1b0b4b40df7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/66c917e9-9bdd-41e0-8c34-b1b0b4b40df7.jpg",
      "https://cdn.zochil.shop/e7fda073-a77d-4d7b-9723-37b3e074cdb4.jpg",
      "https://cdn.zochil.shop/03eddf3d-f15a-46fd-b18a-68bcf8770593.jpg",
      "https://cdn.zochil.shop/8a2fb922-bb7b-4e2e-838a-ea814d35aca7.jpg"
    ],
    "shortDescription": "-Хөдөлмөр хамгаалал аюулгүй ажиллагааны дэвтэр · -Ажлын байран дахь урьдчилсан зааварчилгааны бүртгэлийн журнал · -Ажлын байран дахь анхан шатны зааварчилгааны бүртгэлийн журнал · ...",
    "specs": [
      "Ангилал: Хэвлэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-381760",
    "sku": "SPT-381760",
    "name": "Багажны хормогч",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 23000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/441849b1-6a07-4f87-80d5-e2d7235165a8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/441849b1-6a07-4f87-80d5-e2d7235165a8.jpg",
      "https://cdn.zochil.shop/66da9fe1-7ee8-4ec4-8d71-88b871c72a78.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-379218",
    "sku": "SPT-379218",
    "name": "Галын гурвалжин хувин",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 18000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/86e0c9e1-01a8-4445-9221-38b850a6c3e4.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/86e0c9e1-01a8-4445-9221-38b850a6c3e4.jpg"
    ],
    "shortDescription": "Гал унтраах анхан шатны багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-379217",
    "sku": "SPT-379217",
    "name": "Хүрз",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 14000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8775429a-73be-443c-8693-a3218a61963b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8775429a-73be-443c-8693-a3218a61963b.jpg"
    ],
    "shortDescription": "Гал унтраах анхан шатны багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-379216",
    "sku": "SPT-379216",
    "name": "Галын богар дэгээ",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 11000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/aff5964b-05c3-4b86-ab9b-fcfcd3472761.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/aff5964b-05c3-4b86-ab9b-fcfcd3472761.jpg"
    ],
    "shortDescription": "Гал унтраах анхан шатны багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-379215",
    "sku": "SPT-379215",
    "name": "Галын цохиур",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 15000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/3c8e71e2-92e8-49ce-a797-3346f4c30622.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/3c8e71e2-92e8-49ce-a797-3346f4c30622.jpg"
    ],
    "shortDescription": "Гал унтраах анхан шатны багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-379214",
    "sku": "SPT-379214",
    "name": "Машины соронзтой гэрэл",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights",
      "accessories"
    ],
    "priceMnt": 35000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/add1aec6-b0d2-451d-9f09-305491d2fb4a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/add1aec6-b0d2-451d-9f09-305491d2fb4a.jpg",
      "https://cdn.zochil.shop/36a3981c-d7ba-420e-88f1-7fb15192247a.jpg"
    ],
    "shortDescription": "Цацруулагч, тууз, гэрэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-375655",
    "sku": "SPT-375655",
    "name": "Чихэвч",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 4000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e5c373ba-7908-4a9c-b4b6-4151ec402629.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e5c373ba-7908-4a9c-b4b6-4151ec402629.jpg"
    ],
    "shortDescription": "Сонсгол хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-375654",
    "sku": "SPT-375654",
    "name": "Чихэвч зөөлөвчтэй",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/64bb7ff1-6ca1-4476-b6b6-90267706a212.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/64bb7ff1-6ca1-4476-b6b6-90267706a212.jpg"
    ],
    "shortDescription": "Сонсгол хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-375653",
    "sku": "SPT-375653",
    "name": "Гагнуур баг",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 18000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/ced97355-17cf-4e0d-9758-9207398f77d4.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/ced97355-17cf-4e0d-9758-9207398f77d4.jpg",
      "https://cdn.zochil.shop/932ce4f8-b1a8-448e-95e0-558c848290b8.jpg",
      "https://cdn.zochil.shop/a8143782-7e95-435a-ace5-e3ead06f2b1e.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-375652",
    "sku": "SPT-375652",
    "name": "Нүдний шил спорт загвартай",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 2500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e66b9f2a-323a-4631-87ef-b561f87c21a1.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e66b9f2a-323a-4631-87ef-b561f87c21a1.jpg",
      "https://cdn.zochil.shop/d1c08d51-e008-49e7-9aff-e3280bc1f0a0.jpg",
      "https://cdn.zochil.shop/cb63bb02-94b5-4b34-9c75-b127e407b9f7.jpg"
    ],
    "shortDescription": "Нүд хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-373361",
    "sku": "SPT-373361",
    "name": "Нимгэн даавуун коврол",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear",
      "accessories"
    ],
    "priceMnt": 30000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/2878a563-f2bf-4bde-85f1-434a7a49f54b.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/2878a563-f2bf-4bde-85f1-434a7a49f54b.jpg",
      "https://cdn.zochil.shop/986c4d5f-d139-47f0-a4b8-9e0413462c16.jpg"
    ],
    "shortDescription": "Зуны хослол — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-373360",
    "sku": "SPT-373360",
    "name": "Неон цацруулагчтай борооны цув",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear",
      "accessories"
    ],
    "priceMnt": 16000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/911dd30e-e7cf-4ae3-a5dd-21eb06f0cda1.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/911dd30e-e7cf-4ae3-a5dd-21eb06f0cda1.jpg"
    ],
    "shortDescription": "Size:3XL",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-373359",
    "sku": "SPT-373359",
    "name": "Багажны бүс",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 18000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a3081dfc-2a1c-4b0a-9ef6-05bffaad1948.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a3081dfc-2a1c-4b0a-9ef6-05bffaad1948.jpg",
      "https://cdn.zochil.shop/4fca91eb-d18c-49c9-ad5e-74bd1f58dc27.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-373358",
    "sku": "SPT-373358",
    "name": "Багажны бүс",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 18000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/b61f2768-dfc7-48da-b0ec-c29a33e4ca4c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/b61f2768-dfc7-48da-b0ec-c29a33e4ca4c.jpg",
      "https://cdn.zochil.shop/4c3c6604-f552-4136-8223-eecad2b0527f.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-370673",
    "sku": "SPT-370673",
    "name": "Гагнуурын элгэн баг",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 25000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/bd0ab0c9-acb7-4214-9370-e475d5381e00.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/bd0ab0c9-acb7-4214-9370-e475d5381e00.jpg",
      "https://cdn.zochil.shop/046a0b7a-6260-404e-bc53-5a2b4b64222a.jpg",
      "https://cdn.zochil.shop/e8517ecd-7ea0-4f8e-8abe-02efb72edf3c.jpg",
      "https://cdn.zochil.shop/4d30c522-3579-409f-8fdd-f793fa7c5544.jpg"
    ],
    "shortDescription": "Толгой хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-370009",
    "sku": "SPT-370009",
    "name": "Цацруулагчтай наалт улаан цагаан",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 9000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/30a4438c-4be5-4f59-a52a-53ba2e0e7954.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/30a4438c-4be5-4f59-a52a-53ba2e0e7954.jpg"
    ],
    "shortDescription": "Урт: 10метр · Өргөн: 5см",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-369998",
    "sku": "SPT-369998",
    "name": "Сумтай цацруулагч наалт 5см*10м",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 9000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/74805066-7fcd-49c8-871f-d0c952b6b4b7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/74805066-7fcd-49c8-871f-d0c952b6b4b7.jpg",
      "https://cdn.zochil.shop/4872a99d-afb0-4c3d-a829-95a7f1d7b8a8.jpg",
      "https://cdn.zochil.shop/0c94b703-9a17-4a1d-b8bf-cbb503e3cd82.jpg",
      "https://cdn.zochil.shop/ebe6dae9-b1f0-4a9b-a0e1-7d6fc2c2a53b.jpg",
      "https://cdn.zochil.shop/2032d491-0a5b-491c-8a59-6ad238c93f06.jpg"
    ],
    "shortDescription": "Урт:10 метр · Өргөн: 5см",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-369996",
    "sku": "SPT-369996",
    "name": "Цацруулагчтай наалт 5см*10м",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 8000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d41011ba-8c8f-4dbd-83ed-bcd5c7c466f4.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d41011ba-8c8f-4dbd-83ed-bcd5c7c466f4.jpg",
      "https://cdn.zochil.shop/475aed9e-6e2f-4ada-95e0-a05314c0b44a.jpg",
      "https://cdn.zochil.shop/7eb7f132-8250-4878-b710-b7241ed5bd8e.jpg",
      "https://cdn.zochil.shop/6961a7bb-eca2-4940-bf4c-91e2c8bbf154.jpg"
    ],
    "shortDescription": "Өргөн: 5см · Урт: 10 метр",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-366531",
    "sku": "SPT-366531",
    "name": "EXIT аваарын гэрэл",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 20000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c665107a-fd09-4119-8731-f54e74182201.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c665107a-fd09-4119-8731-f54e74182201.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-366530",
    "sku": "SPT-366530",
    "name": "Аваарын гэрэл",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 18000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7ec3386b-163d-4bd5-9bdb-e705f12b8553.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7ec3386b-163d-4bd5-9bdb-e705f12b8553.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-366529",
    "sku": "SPT-366529",
    "name": "Нараар цэнэглэдэг аюулгүйн гэрэл",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 70000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9d379578-acbe-4dea-a310-28744c5ad2f2.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9d379578-acbe-4dea-a310-28744c5ad2f2.jpg",
      "https://cdn.zochil.shop/0cb755ae-cb1b-453a-9230-8f3cd406cd92.jpg",
      "https://cdn.zochil.shop/863eb42b-1f5e-4b38-9c71-3e4b39bbcaaf.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-365756",
    "sku": "SPT-365756",
    "name": "Гал унтраах бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "fire-safety"
    ],
    "priceMnt": 20000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/38bc7ef2-64c8-41d0-ae48-ccbc74f6f17a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/38bc7ef2-64c8-41d0-ae48-ccbc74f6f17a.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-365755",
    "sku": "SPT-365755",
    "name": "Гал унтраах бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety",
      "ppe"
    ],
    "priceMnt": 15000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/39683e9a-3967-4527-94ac-2e106924c785.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/39683e9a-3967-4527-94ac-2e106924c785.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-360626",
    "sku": "SPT-360626",
    "name": "Нүүрний баг",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 8000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7baeccd1-9df7-4d66-9e09-6bfe6f6fdb01.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7baeccd1-9df7-4d66-9e09-6bfe6f6fdb01.jpg",
      "https://cdn.zochil.shop/507255f1-09b1-4228-9a10-66a4b9e5aea8.jpg",
      "https://cdn.zochil.shop/babbfc46-bf0a-4773-a425-650feecb9492.jpg",
      "https://cdn.zochil.shop/ee429658-91a1-4060-ae6e-bbb9641b5d5e.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-359818",
    "sku": "SPT-359818",
    "name": "Гагнуур нүдний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 5000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/750d1109-daaf-42b0-a255-6fc074c70dd8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/750d1109-daaf-42b0-a255-6fc074c70dd8.jpg"
    ],
    "shortDescription": "Нүд хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-359706",
    "sku": "SPT-359706",
    "name": "Шуугиан бууруулах чихэвч deltaplus",
    "brand": "DELTA PLUS",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 42000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/52c81d59-e7ca-42bc-9092-e70487c48ef4.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/52c81d59-e7ca-42bc-9092-e70487c48ef4.jpg",
      "https://cdn.zochil.shop/a680d27a-94fc-485d-aafe-0d066cf3b0e4.jpg",
      "https://cdn.zochil.shop/8fe50b41-c559-47e2-ba41-43f6f514dcfc.jpg",
      "https://cdn.zochil.shop/b14edf36-611d-4568-b5d0-1cd84ff9fad5.jpg"
    ],
    "shortDescription": "-Шуугиан бууруулах чихэвч /28-30 децибелл/ · -Хэмжээг ихэсгэж багасгаж тааруулна. · -Тогтоогчтой. · EN352-1 (SNR30dB), ANSI S3.19-1974(NRR 28dB) стандартыг хангасан",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: DELTA PLUS",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-359705",
    "sku": "SPT-359705",
    "name": "Борооны хослол",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear",
      "accessories"
    ],
    "priceMnt": 38000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7f300964-5ab5-454f-a5e2-5c168a4f0e75.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7f300964-5ab5-454f-a5e2-5c168a4f0e75.jpg"
    ],
    "shortDescription": "Борооны хослол · Size: s, m, l",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-359091",
    "sku": "SPT-359091",
    "name": "Нүүрний баг шүүлтүүртэй",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 6000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5f7f00f9-582b-4a27-be9e-e3f4c4a324b2.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5f7f00f9-582b-4a27-be9e-e3f4c4a324b2.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн (100 ш)",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-358135",
    "sku": "SPT-358135",
    "name": "Борооны коврол",
    "brand": "safetyPT",
    "series": "Зуны хослол",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear",
      "accessories"
    ],
    "priceMnt": 38000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/aa036213-a0e1-4d35-8734-13716e5a46d6.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/aa036213-a0e1-4d35-8734-13716e5a46d6.jpg",
      "https://cdn.zochil.shop/3b8cb797-b309-418a-b348-f6dffeeb7778.jpg",
      "https://cdn.zochil.shop/0edb6038-23e3-4166-8ecc-30bf97a876cc.jpg"
    ],
    "shortDescription": "Коврол · Size: L, XL, 2XL, 3XL · Өнгө: Хар хөх",
    "specs": [
      "Ангилал: Зуны хослол",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-358134",
    "sku": "SPT-358134",
    "name": "Элгэн ханцуйвч",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe",
      "accessories"
    ],
    "priceMnt": 15000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a9934a47-de52-4f67-a646-8b0d0cd96e62.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a9934a47-de52-4f67-a646-8b0d0cd96e62.jpg",
      "https://cdn.zochil.shop/34314e8b-3b0e-4fc7-9dab-42caa28e2a72.jpg",
      "https://cdn.zochil.shop/db5c56b7-822c-4f2c-aacf-8656fa94d443.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-357915",
    "sku": "SPT-357915",
    "name": "Хөл гарын шуумаг",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 2000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f044f5e1-9764-4fd9-9e5b-4e90b30f1b06.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f044f5e1-9764-4fd9-9e5b-4e90b30f1b06.jpg",
      "https://cdn.zochil.shop/6eb68ca1-0a11-4604-aa0f-592df6d43232.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-357354",
    "sku": "SPT-357354",
    "name": "Барилгын ажил явагдаж байна",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories",
      "fire-safety"
    ],
    "priceMnt": 12000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/eb4fdc20-c2ed-48e1-a589-e3313e788dde.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/eb4fdc20-c2ed-48e1-a589-e3313e788dde.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-357353",
    "sku": "SPT-357353",
    "name": "Галын самбар 70см*50см",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 15000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/c0e168e4-92cf-4d37-94df-e3b3a86731b6.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/c0e168e4-92cf-4d37-94df-e3b3a86731b6.jpg"
    ],
    "shortDescription": "Бусад туслах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-357343",
    "sku": "SPT-357343",
    "name": "Жоотуу",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 23000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d3fa2229-172c-4377-933e-063f99ca070c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d3fa2229-172c-4377-933e-063f99ca070c.jpg"
    ],
    "shortDescription": "Гал унтраах анхан шатны багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-357342",
    "sku": "SPT-357342",
    "name": "Хувин",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 11000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/4f3263a5-25c1-46db-a23d-bb902a55dda8.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/4f3263a5-25c1-46db-a23d-bb902a55dda8.jpg"
    ],
    "shortDescription": "Гал унтраах анхан шатны багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-357340",
    "sku": "SPT-357340",
    "name": "Жоотуутай сүх",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 33000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/10e42aef-3952-4264-914e-40407851b441.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/10e42aef-3952-4264-914e-40407851b441.jpg"
    ],
    "shortDescription": "Жоотуутай сүх",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-357336",
    "sku": "SPT-357336",
    "name": "Хүрз",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 14000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/90ecb73a-3069-42f7-9093-b679d06b3809.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/90ecb73a-3069-42f7-9093-b679d06b3809.jpg",
      "https://cdn.zochil.shop/c2b328d0-d50f-4cc6-9b20-33c50eeedebd.jpg"
    ],
    "shortDescription": "1.5м модон иштэй",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-357335",
    "sku": "SPT-357335",
    "name": "Галын хөнжил 1.5м*1.5м",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety"
    ],
    "priceMnt": 30000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8f531085-2f94-4d6d-beef-1625b204b523.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8f531085-2f94-4d6d-beef-1625b204b523.jpg"
    ],
    "shortDescription": "Галын хөнжил · Хэмжээ: 1.5м*1.5м · EN-1869:1997",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356853",
    "sku": "SPT-356853",
    "name": "Гагнуурын бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 12000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/bacaa12d-bfe8-4220-9932-2377c06fa31f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/bacaa12d-bfe8-4220-9932-2377c06fa31f.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356852",
    "sku": "SPT-356852",
    "name": "Lincoln гагнуурын бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 12000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/bd5c0cde-c822-405a-b0de-d57c9e803d7d.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/bd5c0cde-c822-405a-b0de-d57c9e803d7d.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356851",
    "sku": "SPT-356851",
    "name": "Гагнуурын бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 8000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/26f10521-f9e2-4453-af1c-053bebb79044.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/26f10521-f9e2-4453-af1c-053bebb79044.jpg"
    ],
    "shortDescription": "Гар хамгаалах хэрэгсэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356850",
    "sku": "SPT-356850",
    "name": "Анхаар 200метр тууз",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights",
      "accessories"
    ],
    "priceMnt": 18000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/bb7aea4c-3aee-4ba4-a851-db7f60014a40.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/bb7aea4c-3aee-4ba4-a851-db7f60014a40.jpg"
    ],
    "shortDescription": "Цацруулагч, тууз, гэрэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356849",
    "sku": "SPT-356849",
    "name": "Аюултай 200метр тууз",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights",
      "accessories"
    ],
    "priceMnt": 18000,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/5decea1c-97a9-4ac4-95cc-beb359b34bd7.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/5decea1c-97a9-4ac4-95cc-beb359b34bd7.jpg"
    ],
    "shortDescription": "Цацруулагч, тууз, гэрэл — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356845",
    "sku": "SPT-356845",
    "name": "3М хамгаалалтын нүдний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 17000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/90dba8c1-d8a2-4711-a44c-7d469f5d8a71.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/90dba8c1-d8a2-4711-a44c-7d469f5d8a71.jpg",
      "https://cdn.zochil.shop/4f231f17-e717-42dd-b5a2-83bf43827d9e.jpg",
      "https://cdn.zochil.shop/4d3262f0-4ad2-4dfe-970d-2e60fd7730e9.jpg"
    ],
    "shortDescription": "Хамгаалалтын шил /Поликарбонат/ · Цанталт, зураас, 46м/сек хурдтай ирэх хату биетээс · хамгаална · Хэт ягаан туанаас 99.9% хамгаална · Өнгө: Толин тусгалтай линз · ANSI Z87.1-2015 ...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356844",
    "sku": "SPT-356844",
    "name": "3М хамгаалалтын нүдний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 17000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/116c4f91-d9aa-43d6-a873-ef38521b63f2.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/116c4f91-d9aa-43d6-a873-ef38521b63f2.jpg",
      "https://cdn.zochil.shop/5893cf34-3b27-424a-b210-7a57226bc516.jpg",
      "https://cdn.zochil.shop/da71b43d-a297-4fa9-a11d-0fc0098876c8.jpg"
    ],
    "shortDescription": "Хамгаалалтын шил /Поликарбонат/ · Цанталт, гялбаа, 46м/сек хурдтай ирэх хатуу биетээс хамгаална · Хэт ягаан туанаас 99.9% хамгаална. · Өнгө: Хар саарал · ANSI Z87.1-2015 · GB 14866...",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356842",
    "sku": "SPT-356842",
    "name": "EXIT фосфортой тэмдэг",
    "brand": "safetyPT",
    "series": "Гал унтраах анхан шатны багаж",
    "categoryId": "fire-safety",
    "categoryIds": [
      "fire-safety",
      "accessories"
    ],
    "priceMnt": 4000,
    "badge": "Гал унтраах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7f796884-a08d-488b-b0ff-eacfcd2d294e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7f796884-a08d-488b-b0ff-eacfcd2d294e.jpg",
      "https://cdn.zochil.shop/0a0eddab-12a3-4e8f-b35a-a451477ca2d2.jpg",
      "https://cdn.zochil.shop/0dca8367-9587-47e7-a826-9b11bdf742d1.jpg",
      "https://cdn.zochil.shop/84a18b9f-669f-4b7e-be58-b624a62b7bbb.jpg"
    ],
    "shortDescription": "Гал унтраах анхан шатны багаж — safetyPT ХАБЭА-н төрөлжсөн дэлгүүрийн чанартай бүтээгдэхүүн.",
    "specs": [
      "Ангилал: Гал унтраах анхан шатны багаж",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356341",
    "sku": "SPT-356341",
    "name": "Химийн бодисд тэсвэртэй бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 3000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/60e3b046-13ae-4188-8d60-41d484c4a20e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/60e3b046-13ae-4188-8d60-41d484c4a20e.jpg",
      "https://cdn.zochil.shop/d6ae1904-3d89-46c8-bc5f-2ff28067b5d1.jpg",
      "https://cdn.zochil.shop/bc598417-d82e-4703-9f94-d5b2edd286af.jpg",
      "https://cdn.zochil.shop/06c7767b-5966-4a02-9e8c-0af8cac18dfe.jpg"
    ],
    "shortDescription": "Химийн бодисд тэсвэртэй бээлий · Өнгө: Улаан · Урт: 27см · Материал: PVC, оёмол дотортой",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356338",
    "sku": "SPT-356338",
    "name": "Химийн бодисд тэсвэртэй бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 5000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/fcf66fdf-72c6-4799-b38e-556d2c80c43d.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/fcf66fdf-72c6-4799-b38e-556d2c80c43d.jpg",
      "https://cdn.zochil.shop/a7fca1c1-4300-4a7e-8ad4-ed04791e6284.jpg",
      "https://cdn.zochil.shop/cc7e894b-f19c-49ee-a455-51fc5f5335a2.jpg",
      "https://cdn.zochil.shop/40394f99-3e62-4521-9071-47a636963fe8.jpg"
    ],
    "shortDescription": "Химийн бодисд тэсвэртэй бээлий · Өнгө: Улаан · Урт: 45см · Материал: PVC, оёмол дотортой",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356335",
    "sku": "SPT-356335",
    "name": "Шүүлтүүр (Хийн хагас маск)",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 3500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/caae02e3-5c85-485a-ae3d-53ec4a0ec988.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/caae02e3-5c85-485a-ae3d-53ec4a0ec988.jpg"
    ],
    "shortDescription": "Хийн хагас маскны шүүлтүүр",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356334",
    "sku": "SPT-356334",
    "name": "Хийн хагас маск, хошуувч",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 11000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/27f9ce5b-c7f0-4031-8a1d-298fe961f666.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/27f9ce5b-c7f0-4031-8a1d-298fe961f666.jpg",
      "https://cdn.zochil.shop/90bee31b-24f3-44d2-aceb-fcb425a35f29.jpg"
    ],
    "shortDescription": "Хийн хагас маск",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356333",
    "sku": "SPT-356333",
    "name": "Шүүлтүүр (Тоосны хагас маск)",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/dbb32b1b-e16f-4113-9c4b-3a57ab12fcbd.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dbb32b1b-e16f-4113-9c4b-3a57ab12fcbd.jpg",
      "https://cdn.zochil.shop/785b0626-b54c-43c7-a468-6c980fbd91ce.jpg"
    ],
    "shortDescription": "Тоосны хагас маскны шүүлтүүр",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-356332",
    "sku": "SPT-356332",
    "name": "Тоосны хагас маск, хошуувч",
    "brand": "safetyPT",
    "series": "Амьсгалын замыг хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 10000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/6f1c756e-4815-433e-98fe-58ca6d170893.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/6f1c756e-4815-433e-98fe-58ca6d170893.jpg",
      "https://cdn.zochil.shop/8bfad086-39c2-4ffc-9eb6-0d7c8a211f64.jpg"
    ],
    "shortDescription": "Тоосны хагас маск",
    "specs": [
      "Ангилал: Амьсгалын замыг хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-353072",
    "sku": "SPT-353072",
    "name": "Каскны нарны хамгаалалт",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 5500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/a70d63d2-30bf-421d-8be8-94f663bcd359.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/a70d63d2-30bf-421d-8be8-94f663bcd359.jpg",
      "https://cdn.zochil.shop/0a51c7e6-e67e-408c-ad94-a1e895ecf0db.jpg"
    ],
    "shortDescription": "Касканд тогтоодог нарны хамгаалалт",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-353071",
    "sku": "SPT-353071",
    "name": "Арьсан ажлын бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 9000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/397407aa-edea-47ea-af69-0b3a08c02393.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/397407aa-edea-47ea-af69-0b3a08c02393.jpg",
      "https://cdn.zochil.shop/1acc0338-f726-460c-a153-a2301e898d65.jpg",
      "https://cdn.zochil.shop/ef53b548-3979-43bf-8033-10fca3617b35.jpg"
    ],
    "shortDescription": "Арьсан ажлын бээлий",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-353069",
    "sku": "SPT-353069",
    "name": "Арьсан ажлын бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 8000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/dfc08972-8e53-43c2-aad1-e8c94f03112f.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dfc08972-8e53-43c2-aad1-e8c94f03112f.jpg",
      "https://cdn.zochil.shop/2db77476-ec58-4c5b-b1e5-2e0cf1333a8d.jpg"
    ],
    "shortDescription": "Арьсан ажлын бээлий",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-353067",
    "sku": "SPT-353067",
    "name": "Арьсан ажлын бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 5000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/f35b1fa2-2a88-46c8-8b0b-34f16a602e58.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/f35b1fa2-2a88-46c8-8b0b-34f16a602e58.jpg",
      "https://cdn.zochil.shop/ccd0bf83-4fa2-40ec-8b32-2cc2d66ae528.jpg",
      "https://cdn.zochil.shop/7274d790-c5c3-46db-9e80-b90d496fbe28.jpg"
    ],
    "shortDescription": "Арьсан ажлын бээлий",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-353066",
    "sku": "SPT-353066",
    "name": "Механик ажлын бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8ecd6be1-2f9b-4025-a858-acd963439236.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8ecd6be1-2f9b-4025-a858-acd963439236.jpg",
      "https://cdn.zochil.shop/a64301aa-be5a-4f6b-bc23-36d035e87b6d.jpg",
      "https://cdn.zochil.shop/170b4d1f-8a07-46ba-af83-1a4a45eff27c.jpg"
    ],
    "shortDescription": "Механик ажлын арьсан бээлий",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-353058",
    "sku": "SPT-353058",
    "name": "Гагнуурын гутлын хамгаалалт",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 10000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/13735021-7e3e-44c1-80bf-951355308ce3.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/13735021-7e3e-44c1-80bf-951355308ce3.jpg",
      "https://cdn.zochil.shop/fe02ecf4-18a2-4fc4-9f64-f2a4715728ff.jpg"
    ],
    "shortDescription": "Гагнуурын элгэн гутлын хамгаалалт",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-353057",
    "sku": "SPT-353057",
    "name": "Гагнуурын элгэн хормогч",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 23000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7859a05a-aef1-4095-a81b-e9542c003156.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7859a05a-aef1-4095-a81b-e9542c003156.jpg",
      "https://cdn.zochil.shop/95260bd9-6826-43cc-9eff-c862b13b1f40.jpg"
    ],
    "shortDescription": "Гагнуурын элгэн хормогч",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-353055",
    "sku": "SPT-353055",
    "name": "Цацруулагчтай хантааз зангуутай",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 3500,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/9e06997e-d956-42fe-a01e-73fcfc338584.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/9e06997e-d956-42fe-a01e-73fcfc338584.jpg",
      "https://cdn.zochil.shop/31a07384-f126-477f-969a-c9af548ba498.jpg"
    ],
    "shortDescription": "Цацруулагчтай хантааз · Нимгэн материалтай · Өнгө: Шар, улбар шар",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351670",
    "sku": "SPT-351670",
    "name": "Нүдний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 1500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/de961a7b-5df7-4d10-abab-41f5e2797186.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/de961a7b-5df7-4d10-abab-41f5e2797186.jpg",
      "https://cdn.zochil.shop/7c898056-c83b-4ee7-8d65-4522776a9b26.jpg"
    ],
    "shortDescription": "Өнгө: Цагаан, хар, шар",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351162",
    "sku": "SPT-351162",
    "name": "Багажны оосор",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 12000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8382d900-432d-49b7-8d4b-db7f461ce84c.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8382d900-432d-49b7-8d4b-db7f461ce84c.jpg",
      "https://cdn.zochil.shop/e7a23abc-1008-4412-93fa-e995f340d9c6.jpg"
    ],
    "shortDescription": "Багажны оосор",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351156",
    "sku": "SPT-351156",
    "name": "Бороо цанталтын эсрэг наалт",
    "brand": "safetyPT",
    "series": "Бусад туслах хэрэгсэл",
    "categoryId": "accessories",
    "categoryIds": [
      "accessories"
    ],
    "priceMnt": 7000,
    "badge": "Туслах",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/1df05578-8149-473f-900d-f2ae510f5d88.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/1df05578-8149-473f-900d-f2ae510f5d88.jpg",
      "https://cdn.zochil.shop/38d3fa85-71e8-4704-aaf2-15d87d6a128b.jpg"
    ],
    "shortDescription": "Бороо, цанталтын эсрэг наалт · 2 Төрөл (Мотоциклийн хамгаалалтын дуулга, машины толь)",
    "specs": [
      "Ангилал: Бусад туслах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351146",
    "sku": "SPT-351146",
    "name": "Гарт зүүдэг гэрлэн цацруулагч",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 4500,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7594b0c5-91da-4bd9-828f-85431ba4e592.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7594b0c5-91da-4bd9-828f-85431ba4e592.jpg"
    ],
    "shortDescription": "Гарт зүүдэг гэрлэн цацруулагч · Зайгаар ажилладаг",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351145",
    "sku": "SPT-351145",
    "name": "Гуталд зүүдэг гэрлэн цацруулагч",
    "brand": "safetyPT",
    "series": "Цацруулагч, тууз, гэрэл",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights"
    ],
    "priceMnt": 4700,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/bd45c9d5-fb80-4b3f-a09c-2ff205bddc84.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/bd45c9d5-fb80-4b3f-a09c-2ff205bddc84.jpg"
    ],
    "shortDescription": "Зайгаар ажилладаг хөлөнд зүүдэг гэрэл",
    "specs": [
      "Ангилал: Цацруулагч, тууз, гэрэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351144",
    "sku": "SPT-351144",
    "name": "Цацруулагч бүс",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "reflective-lights",
    "categoryIds": [
      "reflective-lights",
      "workwear"
    ],
    "priceMnt": 7500,
    "badge": "Цацруулагч",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/7ac4b89e-66ff-4a9a-b285-455d51e2a9d0.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/7ac4b89e-66ff-4a9a-b285-455d51e2a9d0.jpg"
    ],
    "shortDescription": "Цацруулагч бүс · Өнгө: шар, ногоон, алаг",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351139",
    "sku": "SPT-351139",
    "name": "Каск дотор өмсдөг нимгэн малгай",
    "brand": "safetyPT",
    "series": "Толгой хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 5000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/518de623-f69c-4db0-9efa-852e98ad7ac2.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/518de623-f69c-4db0-9efa-852e98ad7ac2.jpg",
      "https://cdn.zochil.shop/b3a612dd-b215-4472-9ccf-fc78d845791a.jpg",
      "https://cdn.zochil.shop/658e00c0-532e-4355-b9d2-dc1dce664bfd.jpg"
    ],
    "shortDescription": "Каск дотор өмсдөг нимгэн малгай · Өнгө: Хар хөх, хар, ногоон эрээн",
    "specs": [
      "Ангилал: Толгой хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351129",
    "sku": "SPT-351129",
    "name": "3М 1100 чихний бөглөө",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 550,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/15e3bab4-629a-4af4-835a-6efdf7d62b7a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/15e3bab4-629a-4af4-835a-6efdf7d62b7a.jpg",
      "https://cdn.zochil.shop/f56eaaff-a784-4e39-aeca-34a4e07ffd4e.jpg"
    ],
    "shortDescription": "3М 1100 чихний бөглөө · Хайрцгандаа 200 хос · Нийцсэн стандартууд: EN 352-2:2002, ANSI S3.19-1974 ·",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351128",
    "sku": "SPT-351128",
    "name": "3М 1110 Чихний бөглөө",
    "brand": "safetyPT",
    "series": "Сонсгол хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 950,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/e0bc81c5-6b56-431b-b5ee-ebc6b64ec831.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/e0bc81c5-6b56-431b-b5ee-ebc6b64ec831.jpg",
      "https://cdn.zochil.shop/4e659bd1-7dc5-4c1d-a719-ade413ae8608.jpg"
    ],
    "shortDescription": "3М 1110 уяатай чихний бөглөө · Хайрцагтаа 100 хос · Нийцсэн стандартууд: EN 352-2:2002, ANSI S3.19-1974",
    "specs": [
      "Ангилал: Сонсгол хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351126",
    "sku": "SPT-351126",
    "name": "Нүдний шил /салхи,шороо/",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 3500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d2377d95-b4df-4f45-8350-9a62431c8274.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d2377d95-b4df-4f45-8350-9a62431c8274.jpg"
    ],
    "shortDescription": "Нүдний шил · /салхи шорооноос хамгаалах/",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351114",
    "sku": "SPT-351114",
    "name": "Нүдний шил",
    "brand": "safetyPT",
    "series": "Нүд хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 1500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/15830c5e-70ec-481a-8761-6ca3ce24d18a.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/15830c5e-70ec-481a-8761-6ca3ce24d18a.jpg",
      "https://cdn.zochil.shop/003bacf4-f8dc-4a64-a6c0-a22d9149c285.jpg"
    ],
    "shortDescription": "Өнгө: Цагаан, хар",
    "specs": [
      "Ангилал: Нүд хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-351112",
    "sku": "SPT-351112",
    "name": "Гагнуурын баг 1",
    "brand": "safetyPT",
    "series": "Гагнуурчны хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 7500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/44350b8f-54e2-4a0d-b85a-a900d9ea3b86.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/44350b8f-54e2-4a0d-b85a-a900d9ea3b86.jpg"
    ],
    "shortDescription": "Гагнуурын баг",
    "specs": [
      "Ангилал: Гагнуурчны хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350953",
    "sku": "SPT-350953",
    "name": "Өвлийн бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 8500,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d7a3f875-1e16-4cea-b4dc-3262879d0c87.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d7a3f875-1e16-4cea-b4dc-3262879d0c87.jpg"
    ],
    "shortDescription": "PU өвлийн бээлий (-40) · Нийцсэн стагдартууд: EN511, EN 388",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350952",
    "sku": "SPT-350952",
    "name": "Цохилтоос хамгаалах бээлий",
    "brand": "safetyPT",
    "series": "Гар хамгаалах хэрэгсэл",
    "categoryId": "ppe",
    "categoryIds": [
      "ppe"
    ],
    "priceMnt": 14000,
    "badge": "ХАБЭА",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/67faa6ac-b3be-4835-81ad-0e237d230e5e.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/67faa6ac-b3be-4835-81ad-0e237d230e5e.jpg"
    ],
    "shortDescription": "Тайрах, бутлах цохилтоос хамгаалах бээлий ·",
    "specs": [
      "Ангилал: Гар хамгаалах хэрэгсэл",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350945",
    "sku": "SPT-350945",
    "name": "Цацруулагчтай хантааз",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 7500,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/8a61ee1c-8a60-47e6-94e6-520d8312bbaa.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/8a61ee1c-8a60-47e6-94e6-520d8312bbaa.jpg",
      "https://cdn.zochil.shop/7121450f-2643-4fef-a2af-34cf23007c32.jpg"
    ],
    "shortDescription": "Цацруулагчтай хантааз",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350944",
    "sku": "SPT-350944",
    "name": "Хантааз зузаан материалтай",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 5500,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/dde7a3a4-e683-4630-bbc2-4f9aa2d5b494.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/dde7a3a4-e683-4630-bbc2-4f9aa2d5b494.jpg",
      "https://cdn.zochil.shop/7ed06910-856b-4803-8ad9-431536aa329d.jpg",
      "https://cdn.zochil.shop/ee6363ff-642d-4b15-bce8-a53199438614.jpg",
      "https://cdn.zochil.shop/536af4c9-c8cf-415b-abbe-7d2f2c83eda5.jpg"
    ],
    "shortDescription": "Цацруулагчтай хантааз · Цахилгаантай · Зузаан материалтай · Өнгө: Неон, шар, улбар шар, улаан, ногоон, цэнхэр",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  },
  {
    "id": "spt-350939",
    "sku": "01-1002",
    "name": "Хантааз зузаан материалтай",
    "brand": "safetyPT",
    "series": "Ажлын хантааз",
    "categoryId": "workwear",
    "categoryIds": [
      "workwear"
    ],
    "priceMnt": 8000,
    "badge": "Ажлын хувцас",
    "featured": false,
    "imageUrl": "https://cdn.zochil.shop/d2d1d485-5a0f-4f77-9797-f796b12bc067.jpg",
    "galleryUrls": [
      "https://cdn.zochil.shop/d2d1d485-5a0f-4f77-9797-f796b12bc067.jpg",
      "https://cdn.zochil.shop/b621055c-fbfd-45da-9e22-21ce39188e91.jpg",
      "https://cdn.zochil.shop/2f0e5300-15a1-4991-968b-5b3a4dc325fb.jpg"
    ],
    "shortDescription": "Цацруулагчтай, халаастай хантааз · Зузаан материалтай · Өнгө: Улбар шар, ногоон, шар, неон, улаан, цэнхэр · Size: Free ·",
    "specs": [
      "Ангилал: Ажлын хантааз",
      "Брэнд: safetyPT",
      "Үлдэгдэл: Бэлэн",
      "Албан ёсны чанарын баталгаа · eBarimt"
    ]
  }
];

export function getDiscountPercent(product: Product): number | null {
  if (!product.originalPriceMnt || product.originalPriceMnt <= product.priceMnt) {
    return null;
  }
  return Math.round(
    ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) * 100,
  );
}
