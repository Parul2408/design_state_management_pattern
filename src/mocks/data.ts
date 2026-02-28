import type { Product } from '../types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Banana (Robusta)',
    category: 'Fruits & Vegetables',
    price: 48,
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&h=400&fit=crop',
    description: 'Fresh yellow bananas, 6 pieces',
    inStock: true,
    unit: '6 pieces'
  },
  {
    id: '2',
    name: 'Tomato (Local)',
    category: 'Fruits & Vegetables',
    price: 28,
    image: 'https://images.unsplash.com/photo-1546470427-e26264be0b7d?w=400&h=400&fit=crop',
    description: 'Fresh red tomatoes, locally sourced',
    inStock: true,
    unit: '500 g'
  },
  {
    id: '3',
    name: 'Onion',
    category: 'Fruits & Vegetables',
    price: 35,
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400&h=400&fit=crop',
    description: 'Fresh onions',
    inStock: true,
    unit: '1 kg'
  },
  {
    id: '4',
    name: 'Potato',
    category: 'Fruits & Vegetables',
    price: 22,
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=400&fit=crop',
    description: 'Fresh potatoes',
    inStock: true,
    unit: '1 kg'
  },
  {
    id: '5',
    name: 'Apple Shimla',
    category: 'Fruits & Vegetables',
    price: 165,
    image: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=400&h=400&fit=crop',
    description: 'Premium Shimla apples',
    inStock: true,
    unit: '1 kg'
  },
  {
    id: '6',
    name: 'Capsicum (Green)',
    category: 'Fruits & Vegetables',
    price: 45,
    image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop',
    description: 'Fresh green capsicum',
    inStock: true,
    unit: '500 g'
  },

  // Dairy & Breakfast
  {
    id: '7',
    name: 'Amul Taaza Toned Fresh Milk',
    category: 'Dairy & Breakfast',
    price: 27,
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=400&fit=crop',
    description: 'Amul Taaza Toned Fresh Milk',
    inStock: true,
    unit: '500 ml'
  },
  {
    id: '8',
    name: 'Amul Masti Curd',
    category: 'Dairy & Breakfast',
    price: 30,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop',
    description: 'Fresh curd, creamy texture',
    inStock: true,
    unit: '400 g'
  },
  {
    id: '9',
    name: 'Britannia Bread',
    category: 'Dairy & Breakfast',
    price: 35,
    image: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=400&h=400&fit=crop',
    description: '100% Whole Wheat Bread',
    inStock: true,
    unit: '400 g'
  },
  {
    id: '10',
    name: 'Amul Butter',
    category: 'Dairy & Breakfast',
    price: 56,
    image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400&h=400&fit=crop',
    description: 'Amul Salted Butter',
    inStock: true,
    unit: '100 g'
  },
  {
    id: '11',
    name: 'Amul Cheese Slices',
    category: 'Dairy & Breakfast',
    price: 140,
    image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400&h=400&fit=crop',
    description: 'Processed cheese slices',
    inStock: true,
    unit: '200 g'
  },

  // Snacks & Munchies
  {
    id: '12',
    name: 'Lays American Style Cream & Onion',
    category: 'Snacks & Munchies',
    price: 20,
    image: 'https://images.unsplash.com/photo-1588110344223-6ecb1b3a55e1?w=400&h=400&fit=crop',
    description: 'Crispy potato chips',
    inStock: true,
    unit: '48 g'
  },
  {
    id: '13',
    name: 'Kurkure Masala Munch',
    category: 'Snacks & Munchies',
    price: 20,
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop',
    description: 'Crunchy masala snack',
    inStock: true,
    unit: '55 g'
  },
  {
    id: '14',
    name: 'Haldirams Aloo Bhujia',
    category: 'Snacks & Munchies',
    price: 55,
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&h=400&fit=crop',
    description: 'Classic namkeen snack',
    inStock: true,
    unit: '200 g'
  },

  // Beverages
  {
    id: '15',
    name: 'Coca Cola',
    category: 'Beverages',
    price: 40,
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop',
    description: 'Chilled Coca Cola',
    inStock: true,
    unit: '750 ml'
  },
  {
    id: '16',
    name: 'Real Fruit Juice - Mixed Fruit',
    category: 'Beverages',
    price: 120,
    image: 'https://images.unsplash.com/photo-1622597467836-f3c7ca9d2d8c?w=400&h=400&fit=crop',
    description: '100% fruit juice',
    inStock: true,
    unit: '1 L'
  },
  {
    id: '17',
    name: 'Nescafe Classic Coffee',
    category: 'Beverages',
    price: 210,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop',
    description: 'Instant coffee powder',
    inStock: true,
    unit: '100 g'
  },

  // Bakery & Biscuits
  {
    id: '18',
    name: 'Britannia Good Day',
    category: 'Bakery & Biscuits',
    price: 35,
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=400&fit=crop',
    description: 'Butter cookies',
    inStock: true,
    unit: '150 g'
  },
  {
    id: '19',
    name: 'Parle-G Gold',
    category: 'Bakery & Biscuits',
    price: 10,
    image: 'https://images.unsplash.com/photo-1590080876925-77e061aee0dd?w=400&h=400&fit=crop',
    description: 'Classic glucose biscuits',
    inStock: true,
    unit: '100 g'
  },
  {
    id: '20',
    name: 'Oreo Original Vanilla',
    category: 'Bakery & Biscuits',
    price: 30,
    image: 'https://images.unsplash.com/photo-1481391032119-d89fee407e44?w=400&h=400&fit=crop',
    description: 'Chocolate cream biscuits',
    inStock: true,
    unit: '120 g'
  },

  // Cleaning & Household
  {
    id: '21',
    name: 'Vim Dishwash Bar',
    category: 'Cleaning & Household',
    price: 35,
    image: 'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=400&h=400&fit=crop',
    description: 'Lemon dishwash bar',
    inStock: true,
    unit: '300 g'
  },
  {
    id: '22',
    name: 'Lizol Disinfectant Surface Cleaner',
    category: 'Cleaning & Household',
    price: 215,
    image: 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop',
    description: 'Citrus floor cleaner',
    inStock: true,
    unit: '975 ml'
  },
  {
    id: '23',
    name: 'Surf Excel Matic Liquid',
    category: 'Cleaning & Household',
    price: 399,
    image: 'https://images.unsplash.com/photo-1602923194360-37122d2b8112?w=400&h=400&fit=crop',
    description: 'Front load detergent',
    inStock: false,
    unit: '2 L'
  },

  // Personal Care
  {
    id: '24',
    name: 'Dettol Original Soap',
    category: 'Personal Care',
    price: 40,
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&h=400&fit=crop',
    description: 'Antibacterial bathing soap',
    inStock: true,
    unit: '125 g'
  },
  {
    id: '25',
    name: 'Colgate Maxfresh Toothpaste',
    category: 'Personal Care',
    price: 85,
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=400&h=400&fit=crop',
    description: 'Cooling crystals toothpaste',
    inStock: true,
    unit: '150 g'
  },

  // Ice Cream & Frozen
  {
    id: '26',
    name: 'Amul Vanilla Ice Cream',
    category: 'Ice Cream & Frozen',
    price: 135,
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=400&fit=crop',
    description: 'Creamy vanilla ice cream',
    inStock: true,
    unit: '500 ml'
  },
  {
    id: '27',
    name: 'McCain French Fries',
    category: 'Ice Cream & Frozen',
    price: 175,
    image: 'https://images.unsplash.com/photo-1630384082784-95e2e5d13d0f?w=400&h=400&fit=crop',
    description: 'Ready to cook fries',
    inStock: true,
    unit: '420 g'
  },

  // Instant & Frozen Food
  {
    id: '28',
    name: 'Maggi 2-Minute Noodles',
    category: 'Instant & Frozen Food',
    price: 14,
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400&h=400&fit=crop',
    description: 'Masala instant noodles',
    inStock: true,
    unit: '70 g'
  },
  {
    id: '29',
    name: 'MTR Ready to Eat Poha',
    category: 'Instant & Frozen Food',
    price: 55,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=400&fit=crop',
    description: 'Instant breakfast poha',
    inStock: true,
    unit: '250 g'
  },

  // Eggs, Meat & Fish
  {
    id: '30',
    name: 'Country Eggs',
    category: 'Eggs, Meat & Fish',
    price: 84,
    image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop',
    description: 'Farm fresh brown eggs',
    inStock: true,
    unit: '6 pieces'
  }
];
