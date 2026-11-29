import heroTruckFallback from '../assets/images/hero_truck_ncr_1795939981613.jpg';
import tataAceFallback from '../assets/images/fleet_tata_ace_1795939982650.jpg';
import boleroPickupFallback from '../assets/images/fleet_bolero_pickup_1795939981658.jpg';

export type TruckId = 'tata-ace' | 'bolero-pickup';
export type NcrAreaId = 'Delhi' | 'Noida' | 'Gurugram' | 'Faridabad' | 'Ghaziabad';
export type LoadTierId = 'light' | '1rk' | '1bhk' | '2bhk';
export type LabourOptionId = 'none' | '1-helper' | '2-helpers' | '3-helpers';

export interface TruckSpec {
  id: TruckId;
  name: string;
  subtitle: string;
  capacityKg: number;
  capacityLabel: string;
  deckDimensions: string;
  description: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  whatsappQuickText: string;
  primaryImageUrl: string;
  fallbackImageUrl: string;
  imageAlt: string;
  baseLocalFareInr: number;
}

export interface NcrAreaInfo {
  id: NcrAreaId;
  label: string;
  hubs: string[];
  note: string;
}

export interface LoadTier {
  id: LoadTierId;
  label: string;
  weightRange: string;
  recommendedTruck: TruckId;
  loadMultiplier: number;
  exampleItems: string;
}

export interface LabourOption {
  id: LabourOptionId;
  label: string;
  shortLabel: string;
  helperCount: number;
  chargeInr: number;
  description: string;
}

export const CONTACT_INFO = {
  brandName: 'Pareek Packers & Movers',
  serviceTag: 'Delhi NCR Local Truck Service',
  establishedYear: '2016',
  phone1Display: '+91 97110 64308',
  phone1Short: '9711064308',
  phone1Href: 'tel:+919711064308',
  whatsapp1Digits: '919711064308',
  phone2Display: '+91 88102 88313',
  phone2Short: '8810288313',
  phone2Href: 'tel:+918810288313',
  whatsapp2Digits: '918810288313',
  email: 'pareekpackersmovers3007@gmail.com',
  hours: 'Daily 6:00 AM – 10:30 PM',
};

export const HERO_MEDIA = {
  primaryImageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDn4O9b5C7QoWJjY1PhUCQzuEniIsipzczM0bOSMcjNZnuDJEs2b46FSneBJBIYX2A-RvBsbO0TkLMzgWYn78HfRW_lskZsFZFsC8SstdsVKhXthr18glhyeLjG8q7LO7XWvGhCr59ueeHnKCuMdi9HOSkPikTNEW7t-zWbSCuJmnKWFdm-pipWRjp0u8AsRkd3-IisPT_p-I4r02ExGw3oUTPPBybsSSEPpjlA8FXy3XVn3AWo-0pL',
  fallbackImageUrl: heroTruckFallback,
  alt: 'White Tata Ace cargo truck parked on a sunlit residential street in Delhi NCR',
};

export const FLEET_TRUCKS: TruckSpec[] = [
  {
    id: 'tata-ace',
    name: 'Tata Ace',
    subtitle: '1 RK / 1 BHK local household moves',
    capacityKg: 750,
    capacityLabel: '750 kg',
    deckDimensions: '7 ft × 4.8 ft',
    description:
      'Tata Ace mini truck with compact 7 ft × 4.8 ft deck. Easy entry for narrow lanes and society gates.',
    phoneDisplay: '+91 97110 64308',
    phoneHref: 'tel:+919711064308',
    whatsappDigits: '919711064308',
    whatsappQuickText: 'Book Tata Ace for Local Delhi NCR Shift',
    primaryImageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAlDMFwVp3U0I_fkoORaHRFJ598jEBVMYdiTSF-7GeqVwO4zvvjPD-oHmcR-TSlhDWv7rOKXPth5ZTKObdufDLdgtihzInrXP8ExAsIoIZvNckaENfGMrEz5FV2qGPgPL1ylaGrT_Mfitm_8pxbk6EIntAK9kdrWAAx1J9_52hangVBTowRHsra3AvycoxycrYyKqz0zncnhbTk_NjyIUS4h3X4bbcolLNxSXZSfYPZP_eTo_bP5THC',
    fallbackImageUrl: tataAceFallback,
    imageAlt: 'White Tata Ace mini cargo truck',
    baseLocalFareInr: 850,
  },
  {
    id: 'bolero-pickup',
    name: 'Bolero Pickup',
    subtitle: '1 BHK–2 BHK & heavy furniture',
    capacityKg: 1250,
    capacityLabel: '1,250 kg',
    deckDimensions: '8 ft × 5.5 ft',
    description:
      'Bolero Pickup flatbed truck with 8 ft × 5.5 ft deck. Built for full appliances, sofas, and 2 BHK local loads.',
    phoneDisplay: '+91 88102 88313',
    phoneHref: 'tel:+918810288313',
    whatsappDigits: '918810288313',
    whatsappQuickText: 'Book Bolero Pickup for Local Delhi NCR Shift',
    primaryImageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC1JpzG5encjZTbqQcJNTc0pplOLyrHxtKk4KoS5g5ezzgSrwmECyKsm-ANm_apATFwsXlWR401exne_-QsdX9VupcmqoYT1NbqAplR8NdFSpVVZ5l2oGPcH2jI636p6G8YYZjif-HEopfSM7uv7oGd2A0ms5KMVqnQ8yXLGBS1Y6QhsI_NsZjy0bJY8IWHSqT5pJawV8zQp0HepI5rYU4iQP8fetn8b4OTDuE1vxqqTF-YDehp4VZRgRaP7_o',
    fallbackImageUrl: boleroPickupFallback,
    imageAlt: 'Bolero Pickup flatbed truck',
    baseLocalFareInr: 1250,
  },
];

export const NCR_AREAS: NcrAreaInfo[] = [
  {
    id: 'Delhi',
    label: 'Delhi',
    hubs: ['Rohini', 'Dwarka', 'Janakpuri', 'Laxmi Nagar', 'Saket', 'Pitampura'],
    note: 'Local shifting across North, South, East & West Delhi residential colonies and DDA pockets.',
  },
  {
    id: 'Noida',
    label: 'Noida',
    hubs: ['Sector 15–62', 'Noida Extension', 'Sector 137', 'Sector 76', 'Greater Noida West'],
    note: 'Gate-friendly truck entry for high-rise RWA societies and expressway sectors.',
  },
  {
    id: 'Gurugram',
    label: 'Gurugram',
    hubs: ['DLF Phases 1–5', 'Sohna Road', 'Sector 56', 'Palam Vihar', 'MG Road'],
    note: 'Reliable local shifting across DLF, Sohna Road, and Gurugram residential sectors.',
  },
  {
    id: 'Faridabad',
    label: 'Faridabad',
    hubs: ['NIT Faridabad', 'Sector 15–21', 'Greater Faridabad', 'Ballabgarh', 'Greenfields'],
    note: 'Direct local coverage across Faridabad sectors and residential neighborhoods.',
  },
  {
    id: 'Ghaziabad',
    label: 'Ghaziabad',
    hubs: ['Indirapuram', 'Vaishali', 'Vasundhara', 'Raj Nagar Ext.', 'Crossings Republik'],
    note: 'Fast local dispatch across Indirapuram, Vaishali, Vasundhara, and Ghaziabad sectors.',
  },
];

export const LOAD_TIERS: LoadTier[] = [
  {
    id: 'light',
    label: 'Few Items / PG',
    weightRange: 'Up to 400 kg',
    recommendedTruck: 'tata-ace',
    loadMultiplier: 0,
    exampleItems: 'Mattress, desk, chair, 6–10 cartons, cooler',
  },
  {
    id: '1rk',
    label: '1 RK / Studio',
    weightRange: '400 – 750 kg',
    recommendedTruck: 'tata-ace',
    loadMultiplier: 250,
    exampleItems: 'Single/double bed, small fridge, washing machine, 12 cartons',
  },
  {
    id: '1bhk',
    label: '1 BHK Full Load',
    weightRange: '750 – 1,000 kg',
    recommendedTruck: 'bolero-pickup',
    loadMultiplier: 450,
    exampleItems: 'Sofa set, double bed, fridge, almirah, dining table, boxes',
  },
  {
    id: '2bhk',
    label: '2 BHK / Heavy',
    weightRange: '1,000 – 1,250 kg',
    recommendedTruck: 'bolero-pickup',
    loadMultiplier: 750,
    exampleItems: 'Full 2 BHK furniture, 2 beds, large appliances, wardrobe',
  },
];

export const LABOUR_OPTIONS: LabourOption[] = [
  {
    id: 'none',
    label: 'Truck Only (No Labour)',
    shortLabel: 'No Labour',
    helperCount: 0,
    chargeInr: 0,
    description: 'Truck and driver only — you arrange your own loading and unloading.',
  },
  {
    id: '1-helper',
    label: '1 Labour Helper',
    shortLabel: '1 Helper',
    helperCount: 1,
    chargeInr: 500,
    description: '1 trained helper for loading & unloading light items alongside you.',
  },
  {
    id: '2-helpers',
    label: '2 Labour Helpers',
    shortLabel: '2 Helpers',
    helperCount: 2,
    chargeInr: 1000,
    description: 'Recommended for 1 RK / 1 BHK shifting with beds, fridge, and washing machine.',
  },
  {
    id: '3-helpers',
    label: '3 Labour Helpers',
    shortLabel: '3 Helpers',
    helperCount: 3,
    chargeInr: 1500,
    description: 'Full crew for 2 BHK homes, heavy sofas, almirahs, and multi-floor stairs.',
  },
];

export function calculateLocalLoadEstimate(params: {
  truckId: TruckId;
  loadTierId: LoadTierId;
  pickupArea: NcrAreaId;
  dropArea: NcrAreaId;
  labourOptionId: LabourOptionId;
}): {
  minFare: number;
  maxFare: number;
  baseCharge: number;
  loadCharge: number;
  labourCharge: number;
} {
  const truck = FLEET_TRUCKS.find((t) => t.id === params.truckId) ?? FLEET_TRUCKS[0];
  const load = LOAD_TIERS.find((l) => l.id === params.loadTierId) ?? LOAD_TIERS[1];
  const labour = LABOUR_OPTIONS.find((o) => o.id === params.labourOptionId) ?? LABOUR_OPTIONS[0];

  const crossZoneAdjustment = params.pickupArea === params.dropArea ? 0 : 250;
  const baseCharge = truck.baseLocalFareInr;
  const loadCharge = load.loadMultiplier + crossZoneAdjustment;
  const labourCharge = labour.chargeInr;
  const rawTotal = baseCharge + loadCharge + labourCharge;

  const minFare = Math.round(rawTotal / 50) * 50;
  const maxFare = minFare + 300;

  return {
    minFare,
    maxFare,
    baseCharge,
    loadCharge,
    labourCharge,
  };
}
