export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  rating?: number
}

export const sampleProducts: Product[] = [
  {
    id: "p-001",
    name: "Minimalist Desk Lamp",
    description: "A compact, energy-efficient lamp for focused work.",
    price: 39.99,
    image: "/desk-lamp-product-image.jpg",
    category: "Home Office",
    rating: 4.5,
  },
  {
    id: "p-002",
    name: "Ergonomic Keyboard",
    description: "Improve posture and reduce strain with a split-layout keyboard.",
    price: 89.0,
    image: "/ergonomic-keyboard-product-image.jpg",
    category: "Accessories",
    rating: 4.2,
  },
  {
    id: "p-003",
    name: "Noise-Canceling Headphones",
    description: "Block distractions and focus with active noise cancellation.",
    price: 129.5,
    image: "/headphones-product-image.jpg",
    category: "Audio",
    rating: 4.7,
  },
  {
    id: "p-004",
    name: "Standing Desk Converter",
    description: "Switch between sitting and standing to stay active.",
    price: 159.99,
    image: "/standing-desk-converter-product-image.jpg",
    category: "Home Office",
    rating: 4.1,
  },
  {
    id: "p-005",
    name: "Smart Mug Warmer",
    description: "Keep your coffee at the perfect temperature all day.",
    price: 24.99,
    image: "/smart-mug-warmer-product-image.jpg",
    category: "Kitchen",
    rating: 4.0,
  },
  {
    id: "p-006",
    name: "Portable SSD 1TB",
    description: "Fast, reliable storage in your pocket.",
    price: 99.99,
    image: "/portable-ssd-product-image.jpg",
    category: "Storage",
    rating: 4.6,
  },
]

export async function getProducts(): Promise<Product[]> {
  // In a real app, fetch from DB or external API here.
  return sampleProducts
}
