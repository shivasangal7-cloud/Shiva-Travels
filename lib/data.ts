export type Package = {
  id: string; slug: string; name: string; destination: string; duration: string;
  price_per_person: string; summary: string; image_url: string; highlights: string[];
};

export const samplePackages: Package[] = [
  {
    id: "1",
    slug: "dharamshala-kangra",
    name: "Dharamshala & Kangra Tour",
    destination: "Dharamshala & Kangra",
    duration: "3 nights / 4 days",
    price_per_person: "Best In Market",
    summary: "Explore beautiful monasteries, Kangra Fort, tea gardens and stunning Himalayan views.",
    image_url: "https://6b09b56c128ea790bfe837ee.imgix.net/sandbox/dhmm.webp",
    highlights: [
      "McLeod Ganj sightseeing",
      "Kangra Fort visit",
      "Dal Lake and Bhagsunag",
      "Hotel stay and transfers"
    ]
  },
  {
    id: "2",
    slug: "baijnath-mandi",
    name: "Baijnath & Mandi Getaway",
    destination: "Baijnath & Mandi",
    duration: "2 nights / 3 days",
    price_per_person: "Best In Market",
    summary: "Discover ancient temples, beautiful valleys and the cultural heritage of Himachal.",
    image_url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Baijnath Temple",
      "Mandi sightseeing",
      "Scenic mountain views",
      "Hotel stay and transfers"
    ]
  },
  {
    id: "3",
    slug: "bir-billing",
    name: "Bir-Billing Adventure",
    destination: "Bir-Billing",
    duration: "2 nights / 3 days",
    price_per_person: "Best in Market",
    summary: "Enjoy the beautiful village of Bir, mountain cafes and the famous paragliding destination Billing.",
    image_url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Bir village sightseeing",
      "Billing viewpoint",
      "Paragliding option",
      "Hotel or homestay"
    ]
  },
  {
    id: "4",
    slug: "manali-escape",
    name: "Manali Mountain Escape",
    destination: "Manali",
    duration: "4 nights / 5 days",
    price_per_person: "Best in Market",
    summary: "Enjoy a relaxing mountain holiday with Solang Valley, local sightseeing and comfortable stays.",
    image_url: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Hotel stay with breakfast",
      "Solang Valley excursion",
      "Local sightseeing",
      "Private cab options"
    ]
  },
  {
    id: "5",
    slug: "dalhousie-khajjiar",
    name: "Dalhousie & Khajjiar Escape",
    destination: "Dalhousie & Khajjiar",
    duration: "3 nights / 4 days",
    price_per_person: "Best in Market",
    summary: "Experience colonial charm, peaceful pine forests and the beautiful meadows of Khajjiar.",
    image_url: "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Dalhousie sightseeing",
      "Khajjiar excursion",
      "Panchpula visit",
      "Hotel stay and transfers"
    ]
  },
  {
    id: "6",
    slug: "chamba-chowari",
    name: "Chamba & Chowari Experience",
    destination: "Chamba & Chowari",
    duration: "3 nights / 4 days",
    price_per_person: "Best in Market",
    summary: "Explore traditional Himachali culture, scenic valleys, local temples and the beautiful landscapes of Chamba and Chowari.",
    image_url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85",
    highlights: [
      "Chamba town sightseeing",
      "Chowari valley visit",
      "Local temples and culture",
      "Hotel stay and transfers"
    ]
  }
];

