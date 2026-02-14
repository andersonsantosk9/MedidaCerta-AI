import { Product, MeasurementHistory } from "./types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Camiseta Básica Premium',
    brand: 'Urban Style',
    price: 89.90,
    image: 'https://picsum.photos/400/600?random=1',
    category: 'top',
    fitType: 'regular',
    measurements: { chest: 100, length: 72, waist: 96 }
  },
  {
    id: '2',
    name: 'Jaqueta Jeans Vintage',
    brand: 'Denim Co.',
    price: 249.90,
    image: 'https://picsum.photos/400/600?random=2',
    category: 'top',
    fitType: 'oversized',
    measurements: { chest: 110, length: 70, waist: 108 }
  },
  {
    id: '3',
    name: 'Calça Chino Slim',
    brand: 'Office Wear',
    price: 159.90,
    image: 'https://picsum.photos/400/600?random=3',
    category: 'bottom',
    fitType: 'slim',
    measurements: { waist: 84, hips: 98, length: 105 }
  },
  {
    id: '4',
    name: 'Vestido Midi Floral',
    brand: 'Summer Vibes',
    price: 189.90,
    image: 'https://picsum.photos/400/600?random=4',
    category: 'full',
    fitType: 'regular',
    measurements: { chest: 90, waist: 70, hips: 96 }
  }
];

export const INITIAL_MEASUREMENTS = {
  height: 0,
  weight: 0,
  chest: 0,
  waist: 0,
  hips: 0,
  shoulder: 0,
  armLength: 0,
  inseam: 0
};

export const MOCK_HISTORY: MeasurementHistory[] = [
  {
    date: '2023-10-15',
    measurements: { ...INITIAL_MEASUREMENTS, weight: 78, waist: 88, chest: 102 }
  },
  {
    date: '2023-11-20',
    measurements: { ...INITIAL_MEASUREMENTS, weight: 76.5, waist: 86, chest: 101 }
  },
  {
    date: '2023-12-28',
    measurements: { ...INITIAL_MEASUREMENTS, weight: 77, waist: 86, chest: 101 }
  },
  {
    date: '2024-02-10',
    measurements: { ...INITIAL_MEASUREMENTS, weight: 75, waist: 84, chest: 100 }
  }
];
