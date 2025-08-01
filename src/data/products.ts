import { Product } from '../types/product';

const products: Product[] = [
  {
    id: '1',
    name: 'Premium Leather Sofa Set',
    description: 'Luxurious 3-piece leather sofa set crafted from genuine Italian leather. Features deep cushioning and sturdy hardwood frame for lasting comfort and elegance.',
    price: 1299,
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Living Room',
    material: 'Leather',
    dimensions: '210cm x 90cm x 85cm',
    color: 'Brown',
    rating: 4.8,
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Modern Oak Dining Table',
    description: 'Elegant dining table made from solid oak wood with a sleek modern design. Seats up to 6 people comfortably, perfect for family gatherings.',
    price: 899,
    images: [
      'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1395964/pexels-photo-1395964.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Living Room',
    material: 'Oak Wood',
    dimensions: '180cm x 90cm x 75cm',
    color: 'Natural',
    rating: 4.6,
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Executive Office Chair',
    description: 'Ergonomic executive chair with premium leather upholstery and adjustable features. Designed for long hours of comfortable work with lumbar support.',
    price: 549,
    images: [
      'https://images.pexels.com/photos/159839/office-home-house-desk-159839.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Office',
    material: 'Leather',
    dimensions: '65cm x 65cm x 120cm',
    color: 'Black',
    rating: 4.7,
    inStock: true,
    featured: true
  },
  {
    id: '4',
    name: 'Queen Size Platform Bed',
    description: 'Contemporary platform bed with built-in nightstands and LED lighting. Made from engineered wood with a rich walnut finish.',
    price: 799,
    images: [
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Bedroom',
    material: 'Engineered Wood',
    dimensions: '160cm x 200cm x 40cm',
    color: 'Walnut',
    rating: 4.5,
    inStock: true,
    featured: true
  },
  {
    id: '5',
    name: 'Glass Coffee Table',
    description: 'Modern glass coffee table with chrome legs. Features tempered glass top and lower shelf for magazines and decorative items.',
    price: 349,
    images: [
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Living Room',
    material: 'Glass',
    dimensions: '120cm x 60cm x 45cm',
    color: 'Clear',
    rating: 4.3,
    inStock: true
  },
  {
    id: '6',
    name: '6-Drawer Dresser',
    description: 'Spacious bedroom dresser with 6 drawers and mirror. Crafted from solid wood with smooth gliding drawers and elegant handles.',
    price: 649,
    images: [
      'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Bedroom',
    material: 'Solid Wood',
    dimensions: '150cm x 45cm x 85cm',
    color: 'White',
    rating: 4.4,
    inStock: true
  },
  {
    id: '7',
    name: 'L-Shaped Office Desk',
    description: 'Spacious L-shaped desk perfect for home office setup. Features cable management, keyboard tray, and plenty of storage space.',
    price: 459,
    images: [
      'https://images.pexels.com/photos/159839/office-home-house-desk-159839.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Office',
    material: 'MDF',
    dimensions: '150cm x 120cm x 75cm',
    color: 'Espresso',
    rating: 4.2,
    inStock: true
  },
  {
    id: '8',
    name: 'Outdoor Patio Set',
    description: 'Weather-resistant patio furniture set including table and 4 chairs. Made from aluminum frame with UV-resistant fabric cushions.',
    price: 759,
    images: [
      'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Outdoor',
    material: 'Aluminum',
    dimensions: '120cm x 70cm x 75cm',
    color: 'Gray',
    rating: 4.1,
    inStock: true
  },
  {
    id: '9',
    name: 'Reclining Armchair',
    description: 'Comfortable reclining armchair with premium fabric upholstery. Features manual reclining mechanism and padded armrests.',
    price: 689,
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Living Room',
    material: 'Fabric',
    dimensions: '85cm x 90cm x 100cm',
    color: 'Navy Blue',
    rating: 4.6,
    inStock: true
  },
  {
    id: '10',
    name: 'Bookshelf Unit',
    description: '5-tier bookshelf perfect for organizing books, decor, and storage. Made from durable engineered wood with adjustable shelves.',
    price: 299,
    images: [
      'https://images.pexels.com/photos/159839/office-home-house-desk-159839.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Office',
    material: 'Engineered Wood',
    dimensions: '80cm x 30cm x 180cm',
    color: 'Oak',
    rating: 4.0,
    inStock: true
  },
  {
    id: '11',
    name: 'Nightstand Set',
    description: 'Matching pair of nightstands with 2 drawers each. Features soft-close drawers and modern handles, perfect for bedroom storage.',
    price: 389,
    images: [
      'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Bedroom',
    material: 'MDF',
    dimensions: '50cm x 40cm x 60cm',
    color: 'White',
    rating: 4.3,
    inStock: true
  },
  {
    id: '12',
    name: 'Outdoor Lounge Chair',
    description: 'Comfortable outdoor lounge chair with adjustable backrest. Weather-resistant aluminum frame with quick-dry fabric.',
    price: 259,
    images: [
      'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Outdoor',
    material: 'Aluminum',
    dimensions: '60cm x 150cm x 90cm',
    color: 'Beige',
    rating: 4.2,
    inStock: true
  }
];

export const getAllProducts = (): Product[] => products;

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => 
    product.category.toLowerCase() === category.toLowerCase()
  );
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.featured === true);
};

export const searchProducts = (query: string): Product[] => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery) ||
    product.category.toLowerCase().includes(lowercaseQuery)
  );
};