import { imageMeta } from "./imageMeta.generated";

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

function img(src: string, alt: string): SiteImage {
  const m = imageMeta[src as keyof typeof imageMeta];
  return {
    src,
    width: m?.width ?? 1200,
    height: m?.height ?? 800,
    alt,
  };
}

const catalogAlt = {
  arganOil: "1 L bottle of pure Moroccan argan oil with batch label — wholesale cosmetic argan oil from Marrakech",
  blackSoap: "Moroccan black soap (Beldi) paste in a clay bowl with wooden spoon — bulk and private label",
  roseWater: "Moroccan rose water spray bottle on dried Damask rose buds — bulk and private label",
  nilaPowder: "Moroccan blue nila powder and stones in a bulk bag — wholesale and private label",
  pricklyPearOil: "1 L bottle of Moroccan prickly pear seed oil with batch label, between cactus plants — bulk supply from Marrakech",
  ghassoulClay: "Moroccan ghassoul clay powder in a clay bowl with wooden scoop — bulk and private label from the Atlas Mountains",
  orangeBlossomWater: "Moroccan orange blossom water — neroli hydrosol, bulk supply",
  akerFassi: "Aker fassi red powder in a bulk tub — traditional Moroccan cosmetic pigment for wholesale",
  sidrPowder: "Green sidr leaf powder with a wooden spoon — bulk and private label for hair and skin care",
  orangeBlossomShowerGel: "Orange blossom shower gel in a pump bottle with fresh orange blossoms — bulk and private label",
  arganFaceSerumOil: "Prickly pear and argan face serum oil in a glass dropper bottle with cut prickly pear fruit",
  arganAntiAgingCream: "Argan anti-aging day cream in an open glass jar with argan nuts — private label skincare",
  pricklyPearAntiWrinkleCream: "Prickly pear anti-wrinkle night cream in an open jar with cactus and prickly pear fruit",
  arganBodyMilk: "Argan oil body milk in a pump bottle with argan nuts and a swatch of lotion",
  arganOilConditioner: "Argan oil hair conditioner in a 200 ml tube with argan nuts — bulk and private label hair care",
  taliouineSaffron: "Pure Moroccan Taliouine saffron threads with a saffron crocus flower and wooden spoon",
  moroccanKohl: "Traditional Moroccan kohl powder in a glass jar with gold lid and wooden applicator",
  arganFootScrub: "Argan and mint foot scrub in an open glass jar with mint leaves, argan nuts and salt crystals",
  arganLipBalm: "Argan oil lip balm in an open gold tin with argan nuts — bulk and private label lip care",
} as const;

/** Canonical WebP paths under /public/images/ */
export const siteImages = {
  heroHome: img(
    "/images/moroccan-argan-oil-dropper-bottles.webp",
    "Frosted glass dropper bottles of pure Moroccan argan oil with gold collars, filled and labelled at Morocco Cosmetic",
  ),
  catalog: {
    arganOil: img("/images/catalog/argan-oil.webp", catalogAlt.arganOil),
    blackSoap: img("/images/catalog/black-soap.webp", catalogAlt.blackSoap),
    roseWater: img("/images/catalog/rose-water.webp", catalogAlt.roseWater),
    nilaPowder: img("/images/catalog/blue-nila.webp", catalogAlt.nilaPowder),
    pricklyPearOil: img("/images/catalog/prickly-pear-oil.webp", catalogAlt.pricklyPearOil),
    ghassoulClay: img("/images/catalog/ghassoul-clay.webp", catalogAlt.ghassoulClay),
    orangeBlossomWater: img(
      "/images/catalog/orange-blossom-water.webp",
      catalogAlt.orangeBlossomWater,
    ),
    akerFassi: img("/images/catalog/aker-fassi.webp", catalogAlt.akerFassi),
    sidrPowder: img("/images/catalog/sidr-powder.webp", catalogAlt.sidrPowder),
    orangeBlossomShowerGel: img("/images/catalog/orange-blossom-shower-gel.webp", catalogAlt.orangeBlossomShowerGel),
    arganFaceSerumOil: img("/images/catalog/argan-face-serum-oil.webp", catalogAlt.arganFaceSerumOil),
    arganAntiAgingCream: img("/images/catalog/argan-anti-aging-cream.webp", catalogAlt.arganAntiAgingCream),
    pricklyPearAntiWrinkleCream: img("/images/catalog/prickly-pear-anti-wrinkle-cream.webp", catalogAlt.pricklyPearAntiWrinkleCream),
    arganBodyMilk: img("/images/catalog/argan-body-milk.webp", catalogAlt.arganBodyMilk),
    arganOilConditioner: img("/images/catalog/argan-oil-conditioner.webp", catalogAlt.arganOilConditioner),
    taliouineSaffron: img("/images/catalog/taliouine-saffron.webp", catalogAlt.taliouineSaffron),
    moroccanKohl: img("/images/catalog/moroccan-kohl.webp", catalogAlt.moroccanKohl),
    arganFootScrub: img("/images/catalog/argan-foot-scrub.webp", catalogAlt.arganFootScrub),
    arganLipBalm: img("/images/catalog/argan-lip-balm.webp", catalogAlt.arganLipBalm),
  },
  factory: {
    productionLine: img(
      "/images/factory/production-line.webp",
      "Morocco Cosmetic production line — bottled products packed at our Marrakech facility",
    ),
    qualityDocuments: img(
      "/images/factory/quality-documents.webp",
      "Morocco Cosmetic factory — bulk Moroccan cosmetic products ready for export",
    ),
    exportPallet: img(
      "/images/factory/export-pallet.webp",
      "Pallet of strapped cartons ready for export from Marrakech",
    ),
    bulkProduction: img(
      "/images/factory/bulk-production.webp",
      "Bulk jars and argan oil on the production bench in Marrakech",
    ),
    orderPacking: img(
      "/images/factory/order-packing.webp",
      "Sealed export carton beside filled bottles at Morocco Cosmetic",
    ),
  },
  manufacture: {
    pureOils: "/images/manufacture/pure-oils.webp",
    blackSoap: "/images/manufacture/black-soap.webp",
    ghassoulClay: "/images/manufacture/ghassoul-clay.webp",
    floralWaters: "/images/manufacture/floral-waters.webp",
    botanicalPowders: "/images/manufacture/botanical-powders.webp",
    hammamKits: "/images/manufacture/hammam-kits.webp",
  },
  heroSlides: {
    bulkSupply: img(
      "/images/hero/argan-oil-5l-jerrycans-bulk-supply.webp",
      "Rows of labelled 5 L argan oil jerrycans ready for bulk supply at our Marrakech facility",
    ),
    arganTree: img(
      "/images/hero/argan-oil-bottles-argan-tree.webp",
      "Argan oil in 5 L and 1 L bottles under an argan tree in southern Morocco",
    ),
  },
  benefitsGallery: {
    arganBottles: img(
      "/images/benefits/argan-oil-5l-1l-bottles-argan-tree.webp",
      "Argan oil in a 5 L jerrycan and 1 L bottles with batch labels, under an argan tree in Morocco",
    ),
    ibcContainer: img(
      "/images/benefits/argan-oil-ibc-container-1000l-pallet.webp",
      "1,000 L IBC container of argan oil wrapped on a pallet in our filling area, ready for bulk export",
    ),
    palletShipment: img(
      "/images/benefits/fedex-pallet-shipment-wrapped.webp",
      "Export pallet wrapped and taped for FedEx shipment from our Marrakech facility",
    ),
  },
  benefitsHero: img(
    "/images/benefits-hero.webp",
    "Moroccan natural cosmetics ingredients and wellness benefits",
  ),
  paymentMethods: img(
    "/images/payment-methods.webp",
    "Payment methods accepted by Morocco Cosmetic",
  ),
  shippingPartners: img(
    "/images/shipping-partners.webp",
    "Logistics and transport partners for Morocco Cosmetic exports",
  ),
} as const;
