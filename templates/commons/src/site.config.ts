export const site = {
  name: 'Watershed Trust',
  tagline: 'Restoring riverbanks, public footpaths and open water data',
  description:
    'An independent riparian and open-water stewardship trust funding willow-stake bank restoration, public river footpaths, and CC0 hydrological sensor telemetry.',
  url: 'https://example.com',
  lang: 'en',
  email: 'stewards@example.com',
  emails: {
    grants: 'grants@example.com',
    volunteer: 'fieldwork@example.com',
    audit: 'ledger@example.com',
  },
  organization: {
    legalName: 'Watershed Riparian & Open Water Trust',
    charterCode: 'Civic Commons Charter #WT-2019-408',
    address: 'Old Mill Weir House, 14 Towpath Lane, Brackenford BF4 2RW',
    founded: 2019,
    basins: ['Alderbrook Catchment', 'Kestrel Marsh', 'Northfork Weir'],
    dataLicense: 'CC0 1.0 Public Domain Dedication',
    hours: 'Towpath Office: Tue–Sat 08:30–17:00 · Field Telemetry: 24/7 Open Feed',
  },
  stewardStatus: {
    cycle: 'FY 2026 Open Ledger',
    note: '84.0% Field Works · 11.0% CC0 Sensors · 5.0% Audit & Ops',
  },
  allocation: {
    fieldPct: 84.0,
    sensorPct: 11.0,
    opsPct: 5.0,
    unitCosts: {
      willowMetre: 14.0,
      boardwalkPlank: 28.0,
      telemetryDay: 2.75,
    },
  },
  social: [
    { label: 'CC0 Hydrological Feed', href: 'https://data.example.org/watershed-trust' },
    { label: 'Open Hardware & Schematics', href: 'https://code.example.org/watershed-trust' },
    { label: 'Catchment Field Archive', href: 'https://commons.example.org/watershed-trust' },
  ],
  nav: [
    { label: 'Projects', href: '/projects/' },
    { label: 'Transparency', href: '/transparency/' },
    { label: 'Events', href: '/events/' },
    { label: 'Dispatches', href: '/dispatches/' },
    { label: 'About', href: '/about/' },
  ],
  cta: {
    primary: { label: 'Fund a Riverbank', href: '/donate/' },
    secondary: { label: 'Inspect Open Ledger', href: '/transparency/' },
    volunteer: { label: 'Join a Workday', href: '/events/' },
  },
  announcement: {
    text: 'Autumn Planting & Buoy Deployment — 640 m of Alderbrook bank & 4 solar DO stations open for funding',
    href: '/projects/',
  },
  footer: {
    blurb:
      'Every contribution is accounted for to the exact cent in our quarterly public ledger: live willow-stake bank stabilization, oak stiles along public rights-of-way, and CC0 water-quality telemetry.',
    columns: [
      {
        title: 'Field & Grants',
        links: [
          { label: 'Active Basin Projects', href: '/projects/' },
          { label: 'Field Dispatches', href: '/dispatches/' },
          { label: 'Volunteer Workdays', href: '/events/' },
          { label: 'RSS Dispatch Feed', href: '/dispatches/rss.xml' },
        ],
      },
      {
        title: 'Public Ledger',
        links: [
          { label: 'Open Financial Ledger', href: '/transparency/' },
          { label: 'Impact & Gift Splitter', href: '/donate/' },
          { label: 'Charter & Trustees', href: '/about/' },
          { label: 'Contact & Grant Desk', href: '/contact/' },
        ],
      },
      {
        title: 'Catchments',
        links: [
          { label: 'Alderbrook Revetment', href: '/projects/alderbrook-willow-revetment/' },
          { label: 'Kestrel Marsh Boardwalk', href: '/projects/kestrel-marsh-boardwalk/' },
          { label: 'Northfork DO Buoy Array', href: '/projects/northfork-telemetry-buoys/' },
          { label: 'Headwater Gravel Spawning', href: '/projects/headwater-spawning-gravels/' },
        ],
      },
      {
        title: 'Governance & Policies',
        links: [
          { label: 'Privacy Policy', href: '/privacy/' },
          { label: 'Terms & Commons License', href: '/terms/' },
          { label: 'Donation Refund Policy', href: '/refund/' },
        ],
      },
    ],
  },
  volunteerUrl: '',
  payments: {
    currency: 'USD',
    symbol: '$',
    links: {
      'steward-monthly': '',
      'single-gift': '',
      'patron-reach': '',
      'patron-catchment': '',
    } as Record<string, string>,
  },
  formEndpoint: '',
  affiliateHosts: [] as string[],
  ads: {
    adsenseClient: '',
    slots: {
      dispatches: '',
    },
  },
};

export type SiteConfig = typeof site;
