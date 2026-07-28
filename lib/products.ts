export interface PaymentProduct {
  id: string;
  name: string;
  description: string;
  priceInCents: number;
}

export const PAYMENT_PRODUCTS: PaymentProduct[] = [
  { id: 'p1', name: 'Organic Heirloom Tomatoes', description: 'Sun-ripened heritage tomatoes.', priceInCents: 1200 },
  { id: 'p2', name: 'Wild Forest Berries', description: 'A hand-sorted selection of wild berries.', priceInCents: 1600 },
  { id: 'p3', name: 'Estate Cold-Pressed Olive Oil', description: 'Single-estate early-harvest extra virgin olive oil.', priceInCents: 4200 },
  { id: 'p4', name: 'Wildwood Hearth Sourdough', description: 'Slow-fermented, stone-hearth sourdough.', priceInCents: 900 },
  { id: 'p5', name: 'Uji Ceremonial Matcha', description: 'First-harvest stone-ground matcha from Uji.', priceInCents: 3800 },
  { id: 'p6', name: 'Raw Linden Forest Honey', description: 'Unfiltered, cold-extracted forest honey.', priceInCents: 2400 },
  { id: 'p7', name: 'Artisanal Cultured Butter', description: 'Grass-fed cultured cream, slowly churned.', priceInCents: 1400 },
  { id: 'p8', name: 'Sparkling Lavender Botanical Elixir', description: 'An organic sparkling botanical infusion.', priceInCents: 1800 },
];

export const PAYMENT_PRODUCTS_BY_ID = new Map(
  PAYMENT_PRODUCTS.map((product) => [product.id, product]),
);
