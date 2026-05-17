export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  inStock: boolean;
  description: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Fresh Tomatoes',
    price: 45,
    category: 'Vegetables',
    image: '🍅',
    rating: 4.5,
    inStock: true,
    description: 'Juicy and fresh tomatoes',
  },
  {
    id: 2,
    name: 'Organic Carrots',
    price: 60,
    category: 'Vegetables',
    image: '🥕',
    rating: 4.8,
    inStock: true,
    description: 'Crunchy organic carrots',
  },
  {
    id: 3,
    name: 'Green Broccoli',
    price: 75,
    category: 'Vegetables',
    image: '🥦',
    rating: 4.3,
    inStock: true,
    description: 'Fresh green broccoli',
  },
  {
    id: 4,
    name: 'Red Apples',
    price: 120,
    category: 'Fruits',
    image: '🍎',
    rating: 4.7,
    inStock: true,
    description: 'Sweet and crispy red apples',
  },
  {
    id: 5,
    name: 'Yellow Bananas',
    price: 40,
    category: 'Fruits',
    image: '🍌',
    rating: 4.9,
    inStock: true,
    description: 'Ripe yellow bananas',
  },
  {
    id: 6,
    name: 'Fresh Oranges',
    price: 100,
    category: 'Fruits',
    image: '🍊',
    rating: 4.6,
    inStock: true,
    description: 'Juicy sweet oranges',
  },
  {
    id: 7,
    name: 'Whole Wheat Bread',
    price: 50,
    category: 'Bakery',
    image: '🍞',
    rating: 4.4,
    inStock: true,
    description: 'Fresh whole wheat bread',
  },
  {
    id: 8,
    name: 'Croissants',
    price: 80,
    category: 'Bakery',
    image: '🥐',
    rating: 4.8,
    inStock: true,
    description: 'Delicious buttery croissants',
  },
  {
    id: 9,
    name: 'Fresh Milk',
    price: 65,
    category: 'Dairy',
    image: '🥛',
    rating: 4.5,
    inStock: true,
    description: 'Fresh organic milk',
  },
  {
    id: 10,
    name: 'Cheddar Cheese',
    price: 200,
    category: 'Dairy',
    image: '🧀',
    rating: 4.7,
    inStock: true,
    description: 'Premium cheddar cheese',
  },
  {
    id: 11,
    name: 'Yogurt Pack',
    price: 90,
    category: 'Dairy',
    image: '🥣',
    rating: 4.6,
    inStock: true,
    description: 'Pack of 4 yogurts',
  },
  {
    id: 12,
    name: 'Eggs Carton',
    price: 85,
    category: 'Dairy',
    image: '🥚',
    rating: 4.8,
    inStock: true,
    description: 'Fresh brown eggs (12 pack)',
  },
];

export const getProducts = (): Product[] => {
  return PRODUCTS;
};

export const getCategories = (): string[] => {
  const categories = Array.from(new Set(PRODUCTS.map((p) => p.category)));
  return ['All', ...categories];
};

export const searchProducts = (query: string, category: string): Product[] => {
  let filtered = PRODUCTS;

  if (category !== 'All') {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (query.trim()) {
    const lowerQuery = query.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );
  }

  return filtered;
};
