import { Category, Destination, CultureItem, TravelTip } from './types';

export const DESTINATIONS: Destination[] = [
  // Mountains & Nature
  {
    id: '1',
    name: 'Ziarat Valley',
    description: 'Famous for its juniper forests and the Quaid-e-Azam Residency.',
    category: Category.MOUNTAINS,
    imageUrl: 'https://picsum.photos/id/1018/800/600',
  },
  {
    id: '2',
    name: 'Urak Valley',
    description: 'Known as the land of orchards, producing high-quality apples and cherries.',
    category: Category.MOUNTAINS,
    imageUrl: 'https://picsum.photos/id/1036/800/600',
  },
  {
    id: '3',
    name: 'Hanna Lake',
    description: 'A turquoise water lake nestled among the mountains near Quetta.',
    category: Category.MOUNTAINS,
    imageUrl: 'https://picsum.photos/id/1043/800/600',
  },
  {
    id: '4',
    name: 'Moola Chotok',
    description: 'A hidden paradise featuring cascading waterfalls and natural pools.',
    category: Category.MOUNTAINS,
    imageUrl: 'https://picsum.photos/id/1039/800/600',
  },
  {
    id: '5',
    name: 'Pir Ghaib Waterfall',
    description: 'A stunning waterfall located in the Bolan Valley, surrounded by date palms.',
    category: Category.MOUNTAINS,
    imageUrl: 'https://picsum.photos/id/1040/800/600',
  },
  // Beaches & Sea
  {
    id: '6',
    name: 'Gwadar Port & Marine Drive',
    description: 'The gateway to the future, featuring deep blue waters and modern infrastructure.',
    category: Category.BEACHES,
    imageUrl: 'https://picsum.photos/id/1050/800/600',
  },
  {
    id: '7',
    name: 'Kund Malir Beach',
    description: 'A pristine golden beach located along the Makran Coastal Highway.',
    category: Category.BEACHES,
    imageUrl: 'https://picsum.photos/id/1041/800/600',
  },
  {
    id: '8',
    name: 'Astola Island',
    description: 'Known as the "Island of the Seven Hills", a paradise for eco-tourism.',
    category: Category.BEACHES,
    imageUrl: 'https://picsum.photos/id/1042/800/600',
  },
  {
    id: '9',
    name: 'Ormara Beach',
    description: 'A unique hammerhead-shaped peninsula offering breathtaking views.',
    category: Category.BEACHES,
    imageUrl: 'https://picsum.photos/id/1044/800/600',
  },
  // Wildlife
  {
    id: '10',
    name: 'Hingol National Park',
    description: 'The largest national park in Pakistan, home to ibex, gazelles, and unique landscapes.',
    category: Category.WILDLIFE,
    imageUrl: 'https://picsum.photos/id/1062/800/600',
  },
  {
    id: '11',
    name: 'Princess of Hope',
    description: 'A natural rock formation standing tall along the Makran Coast.',
    category: Category.WILDLIFE,
    imageUrl: 'https://picsum.photos/id/1069/800/600',
  },
  // History
  {
    id: '12',
    name: 'Mehrgarh',
    description: 'One of the most important Neolithic archaeological sites in the world.',
    category: Category.HISTORY,
    imageUrl: 'https://picsum.photos/id/1070/800/600',
  },
  {
    id: '13',
    name: 'Hinglaj Mata Temple',
    description: 'An ancient and sacred Hindu temple located in Hingol National Park.',
    category: Category.HISTORY,
    imageUrl: 'https://picsum.photos/id/1072/800/600',
  },
];

export const CULTURE_ITEMS: CultureItem[] = [
  {
    id: 'c1',
    title: 'Balochi Cuisine',
    description: 'Savor the taste of Sajji (roasted lamb), Kaak (stone bread), and Dumpukht.',
    imageUrl: 'https://picsum.photos/id/292/600/400',
  },
  {
    id: 'c2',
    title: 'Handicrafts',
    description: 'Intricate embroidery (Doch), rugs, and leatherwork are hallmarks of local art.',
    imageUrl: 'https://picsum.photos/id/324/600/400',
  },
  {
    id: 'c3',
    title: 'Folk Music',
    description: 'Soulful melodies played on the Suroz and Benju tell stories of love and valor.',
    imageUrl: 'https://picsum.photos/id/453/600/400',
  },
];

export const TRAVEL_TIPS: TravelTip[] = [
  {
    id: 't1',
    title: 'Best Time to Visit',
    content: 'October to March is ideal for the coast. Summer is great for Ziarat.',
    icon: '☀️',
  },
  {
    id: 't2',
    title: 'Safety First',
    content: 'Always travel in groups and stick to main highways during the day.',
    icon: '🛡️',
  },
  {
    id: 't3',
    title: 'Dress Code',
    content: 'Modest clothing is recommended to respect local cultural values.',
    icon: '👗',
  },
];
