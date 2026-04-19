import { Product, Service, BlogPost, VideoFeature } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Kylin Schumann Resonance Hub',
    price: 135,
    currency: 'USD',
    description: 'A structural masterpiece designed to bridge biological rhythms with Earth’s 7.83Hz magnetic core. Meticulously engineered for deep forest-based neurological rest.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=90&w=2400',
    category: 'frequency',
    features: ['7.83Hz Stabilization', 'Neural Entrainment', 'USB-C Restoration']
  },
  {
    id: 'p2',
    name: 'Sacred Pyramid of Light',
    price: 89,
    currency: 'USD',
    description: 'A crystalline energy tower infused with the Flower of Life. Crafted to deflect digital dissonance and restore geometric harmony to your sanctuary.',
    image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=90&w=2400',
    category: 'crystal',
    features: ['Gold-Infused Geometry', 'Digital Detoxification', 'Hand-Cast Orgonite'],
    personalizationOptions: {
      allowEngraving: true,
      inclusionOptions: ['Clear Quartz', 'Rose Quartz', 'Amethyst']
    }
  },
  {
    id: 'p3',
    name: 'Heritage Sound Sanctuary Bowl',
    price: 245,
    currency: 'USD',
    description: 'Hand-hammered by master artisans. Tones are tuned to high-vibration 432Hz to bypass the mind and speak directly to the cellular spirit. Inspired by tidal echoes.',
    image: 'https://images.unsplash.com/photo-1471970394675-61b43a5d129a?auto=format&fit=crop&q=90&w=2400',
    category: 'bowl',
    features: ['Masters Tuning', '432Hz Alignment', 'Silk Cushion Included'],
    personalizationOptions: {
      allowEngraving: true
    }
  },
  {
    id: 'p4',
    name: 'Celestial Amethyst Matrix',
    price: 75,
    currency: 'USD',
    description: 'A sprawling geometric cluster of deep violet amethyst. Sourced from the high-altitude formations of the ancient Appalachian range.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=90&w=2400',
    category: 'crystal',
    features: ['High-Altitude Source', 'Spiritual Clarity', 'Natural Formation']
  },
  {
    id: 'p5',
    name: 'Frosted Quartz Sound Bowl',
    price: 185,
    currency: 'USD',
    description: 'A pure frosted quartz bowl tuned to the Heart Chakra. Its deep, resonant vibration creates a bridge between physical rest and riverbank alignment.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=90&w=2400',
    category: 'bowl',
    features: ['99.9% Pure Quartz', 'Heart Chakra Tuned', 'Suede Mallet Included']
  },
  {
    id: 'p6',
    name: 'Iridescent Aura Singing Bowl',
    price: 210,
    currency: 'USD',
    description: 'Infused with precious metals to create a shimmering aura finish. This bowl produces overtones that facilitate deep meditative states in natural light.',
    image: 'https://images.unsplash.com/photo-1510172951991-856a65426ecf?auto=format&fit=crop&q=90&w=2400',
    category: 'bowl',
    features: ['Metal-Infused Finish', 'Multi-Layered Harmonics', 'Crown Chakra Focus']
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'The 7.83Hz Signature Ritual',
    duration: 90,
    price: 195,
    description: 'A full-body energetic reset using high-precision frequency hubs and manual release. Performed amidst the colonial cedar scent of Williamsburg.',
    image: 'https://images.unsplash.com/photo-1542365887-11499f1ddee5?auto=format&fit=crop&q=90&w=2400',
    location: 'Williamsburg, VA'
  },
  {
    id: 's2',
    name: 'Pyramidal Space Cleansing',
    duration: 60,
    price: 125,
    description: 'Experience the restorative power of sacred geometry. A guided session focusing on deep grounding amidst Virginia’s rolling hills.',
    image: 'https://images.unsplash.com/photo-1533467688526-a9559f626a4b?auto=format&fit=crop&q=90&w=2400',
    location: 'Williamsburg, VA'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Forest Muse: Navigating Digital Dissonance',
    excerpt: 'How Virginia’s ancient woodlands help us return to the Mother Frequency of 7.83Hz.',
    coverImage: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=90&w=1600',
    date: 'April 12, 2026',
    author: 'Kylin Muse Editorial'
  },
  {
    id: 'b2',
    title: 'Sacred Riverbeds: Yorktown’s Energetic Currents',
    excerpt: 'Unlocking the power of aquatic alignment for clarity and focus in your home sanctuary.',
    coverImage: 'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&q=90&w=1600',
    date: 'March 28, 2026',
    author: 'Design Sanctuary Team'
  },
  {
    id: 'b3',
    title: 'Modern Alchemist: A Sunrise Ritual',
    excerpt: 'Transform your morning into a grounding ceremony with frequency entrainment overlooking the James River.',
    coverImage: 'https://images.unsplash.com/photo-1470252649358-96bf5188ce42?auto=format&fit=crop&q=90&w=1600',
    date: 'March 15, 2026',
    author: 'Ritual Master'
  },
  {
    id: 'b4',
    title: 'Sound as a Living Organism',
    excerpt: 'Exploring how 432Hz tones physically reshape the water molecules within our bodies, like rain on a Blue Ridge canopy.',
    coverImage: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=90&w=1600',
    date: 'February 20, 2026',
    author: 'Science of Soul Body'
  }
];

export const VIDEOS: VideoFeature[] = [
  {
    id: 'v1',
    title: 'The Forest Frequency',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-forest-trees-sunlight-morning-13233-preview.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=90&w=800'
  },
  {
    id: 'v2',
    title: 'Riverbank Meditation',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-river-flow-with-rocks-and-pine-trees-12344-preview.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=90&w=800'
  },
  {
    id: 'v3',
    title: 'Mist and Mountain',
    url: 'https://assets.mixkit.co/videos/preview/mixkit-clouds-and-mountain-peaks-3331-preview.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=90&w=800'
  }
];
