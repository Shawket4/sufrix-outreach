// ============================================================================
// Sufrix Outreach — core types
// ============================================================================

export type District =
  | 'Zamalek'
  | 'Downtown'
  | 'Maadi'
  | 'Heliopolis'
  | 'Nasr City'
  | 'New Cairo'
  | 'Madinaty'
  | 'Mohandessin'
  | 'Dokki'
  | 'Sheikh Zayed'
  | '6 October'
  | 'Giza Other';

export type Governorate = 'Cairo' | 'Giza';

export type CafeType =
  | 'specialty'       // pure specialty coffee
  | 'roaster'         // roaster + café
  | 'cafe-bistro'     // café with light food
  | 'cafe-restaurant' // restaurant with notable coffee
  | 'dessert-cafe';   // dessert-led with coffee

export type Tier = 1 | 2 | 3;

export type Status = 'new' | 'contacted' | 'demo' | 'customer' | 'lost';

export interface Cafe {
  id: string;                     // slug, e.g. "cova-zamalek"
  name: string;
  nameAr?: string;
  chainId?: string;               // if part of a chain
  isHq?: boolean;                 // chain HQ / flagship

  // Location
  governorate: Governorate;
  district: District;
  address: string;
  lat: number;
  lng: number;

  // Contact
  instagram?: string;
  phone?: string;
  website?: string;

  // Business
  type: CafeType;
  tier?: Tier;                    // default outreach priority
  notes?: string;                 // editorial notes
}

export interface Chain {
  id: string;
  name: string;
  nameAr?: string;
  totalBranches: number;
  description?: string;
  isTargetable: boolean;          // false for mass chains like Cilantro/Starbucks
  founded?: number;
  website?: string;
  instagram?: string;
}

// ----------------------------------------------------------------------------
// User state (persisted to localStorage)
// ----------------------------------------------------------------------------

export interface CafeUserState {
  status: Status;
  userNotes: string;
  contactedAt?: string;           // ISO date
  customTier?: Tier;              // user override
  excluded?: boolean;             // user marked as not relevant
}

export interface OutreachState {
  // keyed by cafe id
  cafes: Record<string, CafeUserState>;
  version: 1;
}

// ----------------------------------------------------------------------------
// Filter / grouping state (in-memory)
// ----------------------------------------------------------------------------

export type GroupBy = 'none' | 'chain' | 'district';

export interface Filters {
  search: string;
  districts: Set<District>;       // empty = all
  statuses: Set<Status>;          // empty = all
  tiers: Set<Tier>;               // empty = all
  hideMassChains: boolean;        // hide Cilantro etc.
  hideExcluded: boolean;
  groupBy: GroupBy;
}
