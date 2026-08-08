export type Stat = { value: string; label: string };
export type Step = { num: string; title: string; desc: string };
export type Pie = { name: string; description: string; price: string; toppings: string };
export type Review = { name: string; role: string; quote: string };

export type LandingData = {
  hero: { eyebrow: string; heading: string; accent: string; description: string };
  stats: Stat[];
  howIntro: string;
  steps: Step[];
  pies: Pie[];
  reviews: Review[];
  footer: { heading: string; accent: string; address: string };
};

const DATA: LandingData = {
  hero: {
    eyebrow: 'Fresh out the oven · Via Roma 14',
    heading: 'Build the pizza you',
    accent: 'want',
    description:
      'Seventy-two hour dough, twelve hours of sauce. You pick what goes on top, we fire it at 480°C for ninety seconds.',
  },
  stats: [
    { value: '21', label: 'Toppings' },
    { value: '90s', label: 'In the oven' },
    { value: '4km', label: 'We deliver' },
  ],
  howIntro: 'No checkboxes. Drag what you want onto the dough and watch the price move with you.',
  steps: [
    { num: 'Step 01', title: 'Pick your base', desc: 'Size, crust, sauce, cheese. Four taps and the dough is yours.' },
    { num: 'Step 02', title: 'Choose toppings', desc: 'They settle onto your pie with one satisfying tap.' },
    { num: 'Step 03', title: 'Place the order', desc: 'Live price, no forms to wade through.' },
  ],
  pies: [
    { name: 'Margherita', description: 'Tomato, fior di latte, basil', price: '€11.00', toppings: 'Mozzarella|Basil' },
    {
      name: 'Diavola',
      description: 'Tomato, pepperoni, chilli',
      price: '€14.00',
      toppings: 'Pepperoni|Chilli|Mozzarella',
    },
    {
      name: 'Garden',
      description: 'Mushroom, olive, onion, basil',
      price: '€13.00',
      toppings: 'Mushroom|Olive|Red onion|Basil',
    },
  ],
  reviews: [
    {
      name: 'Marco R.',
      role: 'Regular · since 2023',
      quote: 'Dragged extra basil on at midnight. Still blistered and hot in fourteen minutes — exactly how I built it.',
    },
    {
      name: 'Giulia T.',
      role: 'Via Roma local',
      quote: 'The builder is stupid simple. My Diavola landed with every topping where I dropped it.',
    },
    {
      name: 'Luca B.',
      role: 'Delivery inside 4 km',
      quote: 'Stuffed crust changed my life. One tap loads the house Margherita and I tweak from there.',
    },
  ],
  footer: { heading: 'Get one', accent: 'in the oven', address: 'Via Roma 14 · Open 12:00 — 23:00' },
};

// Simulate ~120ms average server latency with ±40ms jitter
export async function getLandingData(): Promise<LandingData> {
  await new Promise(r => setTimeout(r, 100 + Math.random() * 80));
  return DATA;
}
