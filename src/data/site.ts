// Central business + brand information for the Glatt website.
//
// NOTE: The "Get in Touch" contact details are read from the .env file so that
// a non-technical person can change them without editing code. Edit .env and
// rebuild — no code changes required.

export const brand = {
  name: 'Glatt',
  tagline: 'Decorative Solutions',
  description:
    'Glatt crafts premium decorative screws and fasteners that blend strength ' +
    'with a flawless finish — precision hardware designed to elevate every ' +
    'space it holds together.',
} as const;

// Contact details for "Get in Touch" — sourced from .env (VITE_CONTACT_*).
// Fallbacks keep the site working if a value is left blank.
export const contact = {
  name: import.meta.env.VITE_CONTACT_NAME || 'Ashok Incorporation',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'glatt.ashokincorporation@gmail.com',
  phone: import.meta.env.VITE_CONTACT_PHONE || '+91 00000 00000',
  address: import.meta.env.VITE_CONTACT_ADDRESS || 'India',
} as const;

// Distributor/seller — referenced ONLY in the "Where to Buy" section.
export const distributor = {
  name: 'Ashok Incorporation',
  role: 'Authorised distributor & seller of Glatt, Pegasus Edge Band, Ebco & Pidilite products.',
  address:
    'No. 11 & 12, Karivobanahalli, Thigarapaliya Main Road, Peenya 2nd Stage, Bengaluru, Karnataka - 560058',
  phone: '+91 79752 35285',
  mapsUrl: 'https://maps.app.goo.gl/mvwRmbFbDpBdpWLs6',
  // Keyless embeddable map centred on the distributor's location (standard view).
  mapsEmbedUrl:
    'https://www.google.com/maps?q=2F8P%2B38%20Bengaluru%2C%20Karnataka&t=m&z=18&output=embed',
} as const;

export interface Product {
  id: string;
  name: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: 'drywall',
    name: 'Drywall Screws',
    description:
      'Sharp-point, phillips bugle-head screws for fast, flush fixing of plasterboard ' +
      'to wood.',
    specs: ['Black Phosphate Coated', 'Fine thread', '13mm - 75mm length', '3.5mm Thickness'],
  },
];

// Where customers can buy Glatt products.
export interface Outlet {
  id: string;
  name: string;
  detail: string;
}

export const outlets: Outlet[] = [
  {
    id: 'distributor',
    name: `Direct from ${distributor.name}`,
    detail:
      'Order in bulk or wholesale quantities directly from our distribution team.',
  },
  {
    id: 'retail',
    name: 'Authorised Hardware Retailers',
    detail:
      'Find Glatt products at partnered hardware and building-supply stores near you.',
  },
];
