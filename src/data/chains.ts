import type { Chain } from '../types';

// Mass chains are kept in the data so they can be filtered out / hidden.
// `isTargetable: false` means they're unlikely sales targets — international
// or huge local chains with central IT decisions.

export const CHAINS: Chain[] = [
  // === High-priority targets (independent multi-branch operators) ===
  {
    id: 'cake-cafe',
    name: 'Cake Cafe',
    nameAr: 'كيك كافيه',
    totalBranches: 6,
    description: 'Started in Zamalek 2013. Now in Sheikh Zayed, 6 October, New Cairo, Hacienda North Coast.',
    isTargetable: true,
    founded: 2013,
    instagram: 'cakecafe.eg',
  },
  {
    id: 'social-specialty',
    name: 'Social Specialty Coffee',
    nameAr: 'سوشيال',
    totalBranches: 5,
    description: 'Started Sheikh Zayed, expanded to Zamalek and New Cairo. Online order + pickup.',
    isTargetable: true,
    instagram: 'socialspeciality',
  },
  {
    id: 'seven-fortunes',
    name: 'Seven Fortunes Coffee Roasters',
    nameAr: 'سيڤن فورتشنز',
    totalBranches: 5,
    description: 'Roaster. Pioneered the Egyptian Spanish latte. Sells filter coffee pouches.',
    isTargetable: true,
    instagram: 'sevenfortunes',
    website: 'sevenfortunes.com',
  },
  {
    id: '30-north',
    name: '30 North',
    nameAr: 'ثلاثون نورث',
    totalBranches: 4,
    description: 'Roaster + café. Named after Cairo geocoordinates. Recently opened at Grand Egyptian Museum.',
    isTargetable: true,
    instagram: '30north.coffee',
    website: '30north.coffee',
  },
  {
    id: 'shaheen',
    name: 'Shaheen Coffee',
    nameAr: 'شاهين',
    totalBranches: 4,
    description: 'Multi-location roaster across Cairo and Giza.',
    isTargetable: true,
    instagram: 'shaheencoffee',
    website: 'shaheencoffee.com',
  },
  {
    id: 'koffee-kulture',
    name: 'Koffee Kulture',
    nameAr: 'كوفي كلتشر',
    totalBranches: 2,
    description: 'Sheikh Zayed and New Cairo (U-Venues Mall). Signature pistachio latte.',
    isTargetable: true,
    instagram: 'koffeekulture',
  },
  {
    id: 'raf',
    name: 'RAF Specialty Coffee',
    nameAr: 'راف',
    totalBranches: 6,
    description: 'Multi-branch specialty bar. Drive-thru option in New Cairo and Zayed. Pet-friendly.',
    isTargetable: true,
    instagram: 'rafcoffee.eg',
  },
  {
    id: 'dancing-goat',
    name: 'Dancing Goat',
    nameAr: 'دانسنج جوت',
    totalBranches: 4,
    description: 'New Cairo: O1, St. Roll (Leven Square), Garden 8, District 5.',
    isTargetable: true,
    instagram: 'dancinggoat.eg',
  },
  {
    id: 'brown-nose',
    name: 'Brown Nose Coffee',
    nameAr: 'براون نوز',
    totalBranches: 3,
    description: "Started as an annex to Dara's ice cream. Now O1, Waterway, Rehab.",
    isTargetable: true,
    instagram: 'brownnose.eg',
  },
  {
    id: 'sip',
    name: 'Sip',
    nameAr: 'سيپ',
    totalBranches: 2,
    description: 'Lebanese-inspired specialty café. Zamalek + Marouf.',
    isTargetable: true,
    instagram: 'sip_eg',
  },
  {
    id: 'eish-malh',
    name: 'Eish & Malh',
    nameAr: 'عيش وملح',
    totalBranches: 3,
    description: 'Italian restaurant chain — notable coffee program.',
    isTargetable: true,
    instagram: 'eishandmalh',
  },
  {
    id: 'everyday-roastery',
    name: 'Everyday Roastery',
    nameAr: 'إيڤريداي',
    totalBranches: 8,
    description: 'Cloud-kitchen roaster — delivery-only across 8 districts via Talabat.',
    isTargetable: true,
    instagram: 'everyday.roastery.egypt',
  },

  // === Mass chains (kept for completeness, hideable) ===
  {
    id: 'cilantro',
    name: 'Cilantro',
    nameAr: 'سيلانترو',
    totalBranches: 100,
    description: '100+ branches across Egypt. Mass chain — likely uses central POS.',
    isTargetable: false,
  },
  {
    id: 'second-cup',
    name: 'Second Cup',
    nameAr: 'سيكوند كاب',
    totalBranches: 20,
    description: 'International chain. Bin Hendi franchise. Central system.',
    isTargetable: false,
  },
  {
    id: 'costa-coffee',
    name: 'Costa Coffee',
    nameAr: 'كوستا',
    totalBranches: 30,
    description: 'UK chain. Central IT.',
    isTargetable: false,
  },
  {
    id: 'starbucks',
    name: 'Starbucks',
    nameAr: 'ستاربكس',
    totalBranches: 60,
    description: 'US chain. Will not switch POS.',
    isTargetable: false,
  },
  {
    id: 'attibassi',
    name: 'AttiBassi',
    nameAr: 'أتيباسي',
    totalBranches: 6,
    description: 'Italian-style chain in malls.',
    isTargetable: false,
  },
];

export function getChain(id: string | undefined): Chain | undefined {
  if (!id) return undefined;
  return CHAINS.find(c => c.id === id);
}
