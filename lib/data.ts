export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategoryId;
  subLabel?: string;
  capacity?: string;
  price?: string;
  image: string;
  /** "cover" for full-scene photos; product cut-outs default to "contain" */
  /** Ready-framed 4:3 picture for cards; without one the photo itself fills the card */
  cardImage?: string;
  description: string;
  features: string[];
  badge?: string;
  featured?: boolean;
}

export type ProductCategoryId =
  | "domestic"
  | "kent"
  | "commercial"
  | "dispensers"
  | "softeners"
  | "dm-filters"
  | "pumps"
  | "industrial"
  | "heat-pumps"
  | "spares"
  | "kangen"
  | "etp-stp"
  | "service";

export const COMPANY = {
  name: "Asian Aqua Park",
  tagline: "Pure Water Solutions for Every Need",
  since: "2003",
  yearsExperience: "22+",
  customers: "10,000+",
  phone: "98657 53435",
  phoneHref: "tel:+919865753435",
  whatsappNumber: "919865753435",
  gst: "33ARHPP2744C1Z2",
  proprietor: "S. Prakash",
  kangenDistributorId: "36000128269",
  corporateVideoId: "pyo2LlmRLFU",
  mapUrl: "https://maps.google.com/?q=11.14338000,77.34463000",
  offices: [
    {
      id: "ho",
      label: "Head Office",
      city: "Tirupur",
      lines: [
        "26/206, Pitchampalayam Road,",
        "Near Sivan Theater, NBS Road,",
        "Tirupur – 641 602, Tamil Nadu",
      ],
      mapQuery: "Pitchampalayam Road Near Sivan Theater NBS Road Tirupur 641602",
    },
    {
      id: "branch",
      label: "Branch Office",
      city: "Coimbatore",
      lines: [
        "11/538, Ponnay Gounder, NVN Layout,",
        "3rd Cross Cut, Gandhipuram,",
        "Coimbatore – 641 012, Tamil Nadu",
      ],
      mapQuery: "NVN Layout 3rd Cross Cut Gandhipuram Coimbatore",
    },
  ],
};

export const ABOUT_PILLARS = [
  {
    title: "Who We Are",
    text: "Asian Aqua Park, established in 2003, is a leading distributor of domestic water purifiers and specialist in all types of water & wastewater treatment systems.",
  },
  {
    title: "Our Mission",
    text: "To provide effective, reliable solutions for every water-related issue across homes, businesses, and industries.",
  },
  {
    title: "Experience",
    text: "With over 22 years in the industry, we have built a strong reputation for engineering quality and long-term dependability.",
  },
  {
    title: "Customer Satisfaction",
    text: "We proudly serve more than 10,000 satisfied customers across Tirupur, Coimbatore, and wider Tamil Nadu.",
  },
  {
    title: "Expert Team",
    text: "Our knowledgeable team is dedicated to testing your water and helping you choose the exact right system.",
  },
  {
    title: "Service Excellence",
    text: "We provide comprehensive sales, installation, AMC, repair, and genuine spare-parts support for all our products.",
  },
  {
    title: "Quality Assurance",
    text: "Every unit and component meets high standards of purification safety, membrane life, and build durability.",
  },
  {
    title: "Community Focus",
    text: "We are committed to enhancing the health and well-being of our community through clean, mineral-balanced water.",
  },
  {
    title: "Future Vision",
    text: "We aim to expand our reach and continue innovating in sustainable water purification, alkaline hydration, and wastewater reuse.",
  },
];

export const CATEGORIES: { id: ProductCategoryId | "all"; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "domestic", label: "Domestic RO" },
  { id: "kent", label: "Kent Purifiers" },
  { id: "commercial", label: "Commercial RO" },
  { id: "industrial", label: "Industrial RO Plants" },
  { id: "dispensers", label: "Water Dispensers" },
  { id: "softeners", label: "Water Softeners" },
  { id: "dm-filters", label: "DM Plants & Filters" },
  { id: "pumps", label: "Pumps & Dosing" },
  { id: "spares", label: "Spares & Media" },
  { id: "etp-stp", label: "ETP, STP & Water Treatment" },
  { id: "heat-pumps", label: "Heat Pumps" },
  { id: "kangen", label: "Kangen Water®" },
  { id: "service", label: "Repair Service" },
];

export { PRODUCTS } from "./products";

export const INDUSTRIAL_SPARES_LIST = [
  "FRP / SS Vessels",
  "Filter & Multiport Valves",
  "Sand, Carbon & Resin Media",
  "Wound & Bag Filters",
  "Dosing Pumps & Tanks",
  "High-Pressure & Feed Pumps",
  "SS 304 / 316 Skids",
  "Control Panel Boards",
  "Flow Meters & Rotameters",
  "Pressure Gauges",
  "LPS / HPS Switches",
  "RO Membranes & Housings",
  "Industrial Float & Solenoid Valves",
  "Jumbo Filter Housings",
  "Antiscalant & RO Chemicals",
  "SS Storage Tanks",
  "UV Sterilizers & Ozonators",
  "UF Filtration Modules",
];

export const KANGEN_PH_LEVELS = [
  {
    ph: "11.5 pH",
    name: "Strong Kangen Water",
    color: "#5b21b6",
    bg: "#ede9fe",
    category: "Strong Kangen",
    uses: "Removes oil-based pesticides from produce, emulsifies kitchen grease, and assists tough stain cleaning without harsh chemicals.",
  },
  {
    ph: "9.5 pH",
    name: "Daily Kangen Drinking",
    color: "#3b4cca",
    bg: "#e0e7ff",
    category: "Kangen Water",
    uses: "Ideal hydrogen-rich alkaline drinking water for daily hydration, tea/coffee brewing, soups, and rice cooking.",
  },
  {
    ph: "9.0 pH",
    name: "Cooking & Hydration",
    color: "#1d4ed8",
    bg: "#dbeafe",
    category: "Kangen Water",
    uses: "Balanced alkaline water for steaming vegetables, cooking meals faster, and transitioning into higher alkaline hydration.",
  },
  {
    ph: "8.5 pH",
    name: "Beginner Alkaline",
    color: "#0284c7",
    bg: "#e0f2fe",
    category: "Kangen Water",
    uses: "Gentle starting point for first-time Kangen drinkers and everyday crisp hydration.",
  },
  {
    ph: "7.0 pH",
    name: "Clean Neutral Water",
    color: "#16a34a",
    bg: "#dcfce7",
    category: "Clean Water",
    uses: "Pure, chlorine-free neutral pH water recommended for taking medication and preparing infant formula.",
  },
  {
    ph: "6.0 pH",
    name: "Beauty Water",
    color: "#d97706",
    bg: "#fef3c7",
    category: "Beauty Water",
    uses: "Mildly acidic astringent water gentle for skin toning, hair rinsing, polishing glass, and watering acid-loving plants.",
  },
  {
    ph: "2.5 pH",
    name: "Strong Acidic Water",
    color: "#dc2626",
    bg: "#fee2e2",
    category: "Strong Acidic",
    uses: "Powerful sanitizing rinse for kitchen utensils, countertops, cutting boards, and general surface hygiene.",
  },
];

export const AUTHORIZED_BRANDS = [
  "Kent",
  "Kelvin",
  "Enagic Kangen®",
  "A.O. Smith",
  "Ariston / Racold",
  "Grundfos",
  "Aquaguard",
  "Aquafresh",
  "Pentair",
  "DOW",
  "Hydranautics",
  "Neptune",
  "Aventura",
  "UKL",
  "Atlantis",
  "Chrome",
  "Lexpro",
];

export const DISTRIBUTOR_BRANDS = [
  { name: "Chrome RO System", image: "/images/brands/chrome.jpg", width: 600, height: 400 },
  { name: "Kent Health Care Products", image: "/images/brands/kent.jpg", width: 600, height: 400 },
  { name: "Prolife Drinking Water System", image: "/images/brands/prolife.jpg", width: 600, height: 400 },
  { name: "C.R.I. Pumps", image: "/images/brands/cri-pumps.jpg", width: 600, height: 400 },
  { name: "Biovia", image: "/images/brands/biovia.jpg", width: 600, height: 400 },
  { name: "Zebrox Water Purifier", image: "/images/brands/zebrox.jpg", width: 600, height: 400 },
  { name: "Otayo Advanced Membrane Technology", image: "/images/brands/otayo.jpg", width: 600, height: 400 },
  { name: "HJC RO Membrane", image: "/images/brands/hjc.jpg", width: 600, height: 400 },
  { name: "Flonix Technology", image: "/images/brands/flonix.jpg", width: 600, height: 400 },
];

export const CLIENTS = [
  { name: "Ramraj Cotton", capacity: "1000 LPH", image: "/images/clients/ramraj.webp", width: 1000, height: 179 },
  { name: "Sri Kumaran Hospital", capacity: "1000 LPH", image: "/images/clients/sri-kumaran-hospital.webp", width: 687, height: 700 },
  { name: "Oriyon Natural Flavours Pvt Ltd", capacity: "6000 LPH", image: "/images/clients/oriyon.webp", width: 1000, height: 208 },
  { name: "CNS Hospitals", capacity: "500 LPH", image: "/images/clients/cns-hospitals.webp", width: 1000, height: 427 },
  { name: "Andaman and Nicobar Command", capacity: "4000 LPH", image: "/images/clients/andaman-nicobar-command.webp", width: 700, height: 700 },
  { name: "Adil Textiles Pvt. Ltd", capacity: "2000 & 3000 LPH", image: "/images/clients/adil-textiles.webp", width: 841, height: 700 },
  { name: "Umapathy Farms", capacity: "100 & 150 LPH", image: "/images/clients/umapathy-farms.webp", width: 820, height: 504 },
  { name: "Selvi Furniture", capacity: "250 LPH", image: "/images/clients/selvi-furniture.webp", width: 1000, height: 409 },
  { name: "Hero Fashion", capacity: "2000 LPH", image: "/images/clients/hero-fashion.webp", width: 800, height: 328 },
  { name: "RP Modern Rice Mill", capacity: "1000 & 6000 LPH", image: "/images/clients/rp-modern-rice-mill.webp", width: 676, height: 648 },
  { name: "Christy Apparels Pvt Ltd", capacity: "500 & 1000 LPH", image: "/images/clients/christy-apparels.webp", width: 1000, height: 111 },
];

export const CUSTOMER_REVIEWS = [
  {
    name: "G. Loganathan",
    location: "Coimbatore, Tamil Nadu",
    product: "Water Softening Plant",
    rating: 5,
    note: "Reliable softener performance and supportive response throughout installation.",
  },
  {
    name: "Control System",
    location: "Tiruppur, Tamil Nadu",
    product: "Water Softening Plant",
    rating: 5,
    note: "Trusted local partner for commercial hard-water treatment and timely spares.",
  },
  {
    name: "V. S. Arunachalam",
    location: "Coimbatore, Tamil Nadu",
    product: "Kent RO Water Purifier",
    rating: 5,
    note: "Quick delivery, genuine product quality, and helpful service team.",
  },
  {
    name: "Shashi Kumar",
    location: "Thrissur, Kerala",
    product: "Multiport Valves & Spares",
    rating: 5,
    note: "Prompt communication and genuine industrial spares for our plant.",
  },
  {
    name: "Sabu",
    location: "Bengaluru, Karnataka",
    product: "Stainless Steel Water Dispenser",
    rating: 5,
    note: "Sturdy SS construction built for heavy everyday commercial usage.",
  },
];
