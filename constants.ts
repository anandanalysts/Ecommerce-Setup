/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, JournalArticle } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Organic Heirloom Tomatoes',
    tagline: 'Sun-ripened heritage.',
    description: 'Grown in biodynamic soil and harvested at peak ripeness. Intense, rich flavor with a delicate sun-warmed fragrance.',
    longDescription: 'Our organic heirloom tomatoes are grown in mineral-rich, biodynamic soil on a family farm. Sourced from heritage seeds handed down through generations, these tomatoes are dry-farmed to concentrate their complex natural sugars. Picked carefully at dawn, they arrive at your kitchen with their deep, earthy fragrance fully intact—perfect for a simple caprese salad or rustic gazpacho.',
    price: 120,
    category: 'Produce',
    imageUrl: 'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Biodynamic Certified', 'Heritage Seeds', 'Dry-Farmed Concentration', 'Hand-picked at Dawn']
  },
  {
    id: 'p2',
    name: 'Wild Forest Berries',
    tagline: 'Foraged sweetness.',
    description: 'A hand-sorted selection of wild blackberries, mountain raspberries, and woodland blueberries.',
    longDescription: 'Harvested from the shaded margins of pristine ancient forests, our wild berries are completely untouched by pesticides or commercial breeding. These wild berries are naturally lower in water content and significantly higher in flavor density and active antioxidants. They burst with an intensely rich, tart sweetness that cultivated varieties simply cannot match.',
    price: 240,
    category: 'Produce',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1518635017498-87f514b751ba?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Wild Foraged', 'Naturally Antioxidant-Rich', 'Sustainably Harvested', 'Delivered Chilled']
  },
  {
    id: 'p3',
    name: 'Estate Cold-Pressed Olive Oil',
    tagline: 'Liquid gold.',
    description: 'Single-estate early-harvest extra virgin olive oil. Robust, peppery, with notes of fresh-cut herbs.',
    longDescription: 'Crafted exclusively from early-harvest Koroneiki olives on a high-altitude, solar-powered estate. The olives are cold-pressed within two hours of mechanical harvesting to lock in maximum polyphenols and maintain an exceptionally low acidity level (under 0.2%). Features a vibrant, deep-emerald hue, herbaceous green tomato aromas, and a wonderfully sharp, peppery finish.',
    price: 650,
    category: 'Pantry',
    imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Single-Estate Origin', 'Cold-Pressed < 2 Hours', 'High Polyphenol Count', 'Low Acidity (< 0.2%)']
  },
  {
    id: 'p4',
    name: 'Wildwood Hearth Sourdough',
    tagline: 'Slow fermentation, stone hearth.',
    description: 'Baked daily with stone-ground heirloom flour and a natural 50-year-old sourdough culture.',
    longDescription: 'Our signature loaf is baked in a hand-built stone hearth. We source organic heritage wheat which is stone-ground on-site to preserve natural minerals, vitamins, and oils. Fermented slowly for 36 hours using our native sourdough starter, it boasts a deeply caramelized, bubbly crust, a complex, moist custard-like crumb, and an easily digestible gluten structure.',
    price: 140,
    category: 'Bakery',
    imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['36-Hour Natural Rise', 'Stone-Ground Heritage Wheat', 'Hearth-Baked Daily', 'Easily Digestible']
  },
  {
    id: 'p5',
    name: 'Uji Ceremonial Matcha',
    tagline: 'Pure calm focus.',
    description: 'First-harvest, stone-ground green tea powder from shade-grown leaves in Uji, Japan.',
    longDescription: 'Sourced directly from a multigenerational family farm in the misty hills of Uji, Kyoto. The tea bushes are carefully shade-grown under straw screens for 30 days prior to harvesting, multiplying L-theanine and chlorophyll levels. The finest tencha leaves are hand-sorted, gently de-stemmed, and stone-mill ground to a vibrant jade powder that brews into a sweet, creamy elixir with zero bitterness.',
    price: 850,
    category: 'Beverages',
    imageUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1582731252758-955d52cf53b4?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Uji Kyoto Origin', 'Spring First-Harvest', 'Shade-Grown 30 Days', 'Mill-Ground by Hand']
  },
  {
    id: 'p6',
    name: 'Raw Linden Forest Honey',
    tagline: 'Nectar of the canopy.',
    description: 'Unfiltered, cold-extracted honey harvested from remote organic linden reserves.',
    longDescription: 'Harvested deep within dense linden forests, far from any urban or chemical agricultural influence. This rare raw honey is extracted completely cold without any pasteurization or heat treatment, preserving all original forest pollens, enzymes, and delicate medicinal properties. It presents a beautiful light amber color, an aromatic herbal body, and a clean finish.',
    price: 420,
    category: 'Pantry',
    imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['100% Raw & Unfiltered', 'Single-Forest Origin', 'Active Honey Enzymes', 'Cold-Extracted']
  },
  {
    id: 'p7',
    name: 'Artisanal Cultured Butter',
    tagline: 'Grass-fed, slow churned.',
    description: 'Cultured cream churned slowly to 84% butterfat. Exceptionally creamy with a light, tangy complexity.',
    longDescription: 'Made from the cream of grass-fed heritage cows grazing on nutrient-rich wild pastures. The fresh cream is fermented with active probiotic cultures for 24 hours to develop its signature hazelnut aroma and rich complexity, then churned in small wooden drums. Molded and hand-wrapped, this butter contains 84% butterfat, giving it a silk-smooth mouthfeel and beautiful yellow color.',
    price: 250,
    category: 'Bakery',
    imageUrl: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Grass-Fed Cream', '84% Butterfat', 'Probiotic Cultured', 'Traditional Drum Churned']
  },
  {
    id: 'p8',
    name: 'Sparkling Lavender botanical elixir',
    tagline: 'Pure botanic tranquility.',
    description: 'An effervescent brew infused with organic lavender, chamomile blossoms, and sweet lemon balm.',
    longDescription: 'Brewed with pure alpine spring water and organic extracts of English lavender, roman chamomile, and lemon balm. This botanical elixir is designed to calm the nervous system and clear the mind. Lightly carbonated and sweetened with a touch of raw agave, it is the perfect non-alcoholic evening ritual or refreshing daytime coolant.',
    price: 180,
    category: 'Beverages',
    imageUrl: 'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      'https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&q=80&w=1000'
    ],
    features: ['Organic Botanical Blend', 'No Added Cane Sugar', 'Calming L-Theanine Infused', 'Non-Alcoholic']
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 1,
    title: "The Art of Slow Sourdough",
    date: "April 12, 2026",
    excerpt: "Why natural wild yeast and heritage grains are crucial for restoring both gut health and sensory peace.",
    image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1000",
    content: React.createElement(React.Fragment, null,
      React.createElement("p", { className: "mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53]" },
        "In our rush to optimize, commercial bread baking has replaced patience with chemical yeasts and rapid enzymes. What was once a slow, transformative alchemy of 36 hours has been compressed into 45 minutes of mechanical expansion. And our bodies are feeling the consequence."
      ),
      React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
        "True fermentation is a dialogue between wild yeast, lactic acid bacteria, and time. During a slow, cool rise, these organisms pre-digest the flour starches and break down gluten proteins into easily absorbed amino acids. Minerals previously locked inside the wheat are unlocked, yielding bread that is exceptionally gentle on the digestive tract."
      ),
      React.createElement("blockquote", { className: "border-l-2 border-[#2C2A26] pl-6 italic text-xl text-[#2C2A26] my-10 font-serif" },
        "\"To bake slowly is to engage in a quiet rebellion of quality against speed.\""
      ),
      React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
        "At Uma General Mart, our hearth loaves are baked with wheat ground on stone mills just hours before mixing. This preserves the wheat germ—the heart of the grain containing healthy fats and vitamins. Every loaf rises with wild starter cultures that have been nurtured for half a century, carrying the scent of the forest floor and fresh air."
      )
    )
  },
  {
    id: 2,
    title: "Living Off the Regenerative Soil",
    date: "March 28, 2026",
    excerpt: "A conversation with biodynamic grower Clara Vance on soil microbiomes and cultivating nutrient density.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000",
    content: React.createElement(React.Fragment, null,
      React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
        "Most agricultural models look at soil as an empty glass that must be synthetically filled. In regenerative farming, the soil is treated as a complex living organism, boasting billions of fungi, bacteria, and insects working in beautiful mutual symbiosis."
      ),
      React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
        "\"When you feed soil synthetic nitrogen, you feed the crop directly but destroy the underground mycorrhizal network,\" Clara says, walking along rows of vibrant heirloom tomato vines. \"That network is how plants draw deep trace minerals. Without it, produce grows large but remains nutritionally empty. Scent and flavor are the plant's natural expression of mineral complexity.\""
      ),
      React.createElement("div", { className: "my-12 p-8 bg-[#EBE7DE] font-serif text-[#2C2A26] italic text-center" },
        React.createElement("p", null, "The soil is dark and moist"),
        React.createElement("p", null, "Crawling with unseen wisdom."),
        React.createElement("p", null, "The tomato takes what it needs"),
        React.createElement("p", null, "And returns sweetness to the tongue."),
        React.createElement("p", null, "This is the simple economy"),
        React.createElement("p", null, "Of the regenerative earth.")
      ),
      React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
        "By focusing on organic compost cover-cropping and avoiding chemical tilling, Clara's farm raises vegetables that hold up to 300% more iron, calcium, and antioxidants compared to conventional supermarket varieties. You can taste the difference instantly in our heirlooms: they are incredibly meaty, balanced, and fragrant."
      )
    )
  },
  {
    id: 3,
    title: "The Silent Geometry of Green Tea",
    date: "March 15, 2026",
    excerpt: "Nurturing daily focus: morning matcha preparation and the calming chemistry of L-theanine.",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=1000",
    content: React.createElement(React.Fragment, null,
      React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
        "The modern morning is often dominated by rapid adrenaline spikes—the quick buzz of dark espressos consumed while rushing past emails. But there is a different path: an ancient energy that elevates focus without raising tension."
      ),
      React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
        "Shade-grown ceremonial green tea represents a miraculous botanical chemistry. By depriving the tea bushes of direct sunlight for weeks before harvesting, the plant hoards amino acids—particularly L-theanine. This compound crosses the blood-brain barrier, encouraging alpha brain waves associated with deep relaxation and calm, alert mindfulness."
      ),
      React.createElement("div", { className: "my-12 p-8 bg-[#2C2A26] text-[#F5F2EB] font-serif italic text-center" },
        React.createElement("p", null, "A ceramic bowl, warm to touch"),
        React.createElement("p", null, "A whisk of fine bamboo,"),
        React.createElement("p", null, "Bright green powder yields forest froth,"),
        React.createElement("p", null, "The mind settles like still water.")
      )
    )
  }
];

export const BRAND_NAME = 'Uma General Mart';
export const PRIMARY_COLOR = 'emerald-900'; 
export const ACCENT_COLOR = 'amber-600';
