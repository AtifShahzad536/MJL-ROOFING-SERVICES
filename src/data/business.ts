export const BUSINESS_INFO = {
  name: 'MJL Roofing Services',
  legalName: 'MJL Roofing Services Limited',
  owner: 'Mike Ledger',
  ownerFull: 'Michael James Ledger',
  subtitle: 'Roofing & Repairs',
  phone: '07966 100558',
  phoneHref: 'tel:07966100558',
  whatsappHref: 'https://wa.me/447966100558',
  email: 'Michael.ledger@hotmail.co.uk',
  emailHref: 'mailto:Michael.ledger@hotmail.co.uk',
  base: 'Hessle, East Riding of Yorkshire',
  serviceAreaShort: 'Hessle, Hull and East Yorkshire',
  registeredOffice: '66 Bond Street, Hull, HU1 3EN',
  companyNumber: '17433545',
  proof: {
    nextdoorReviews: '29 / 29',
    nextdoorCount: 29,
    neighbourhoods: 14,
    award: '2026 Nextdoor Fave Award Winner',
  },
  areas: {
    locations: [
      {
        id: 'hessle',
        name: 'Hessle',
        subtitle: 'East Riding Base',
        caption: 'Confirmed base — prompt roof inspections and direct local service.',
        isBase: true,
      },
      {
        id: 'hull',
        name: 'Hull',
        subtitle: 'City & Suburbs',
        caption: 'Re-roofs, slate repairs, chimney repointing and fascias across Hull.',
        isBase: false,
      },
      {
        id: 'kirk-ella',
        name: 'Kirk Ella',
        subtitle: 'Village & Period Roofs',
        caption: 'Pantile repairs, leadwork, ridge tiles and guttering maintenance.',
        isBase: false,
      },
      {
        id: 'east-yorkshire',
        name: 'Surrounding East Yorkshire',
        subtitle: 'Local Villages',
        caption: 'Nearby East Yorkshire homes — final areas confirmed with Mike.',
        isBase: false,
      },
    ],
    note: 'Final service areas can be confirmed directly with Mike before launch.',
  },
} as const;

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Direct contact with Mike',
    description:
      'You deal directly with Mike Ledger from initial roof inspection through to completion—keeping communication clear and straightforward.',
  },
  {
    number: '02',
    title: 'Experienced local roofer',
    description:
      'Many years of practical roofing experience across Hessle, Hull and East Yorkshire, handling both traditional pitched roofs and flat roof repairs.',
  },
  {
    number: '03',
    title: 'Honest advice & fair billing',
    description:
      'Practical assessments of what actually needs repairing—with Nextdoor reviewers noting clear, honest invoicing.',
  },
  {
    number: '04',
    title: 'Tidy, respectful workmanship',
    description:
      'Careful protection of surrounding stonework, chimneys and gardens, leaving the property clean and watertight on completion.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Enquiry',
    description: 'Call Mike on 07966 100558, send a WhatsApp message or submit the form with a brief outline of the roof work.',
    tags: ['Phone or WhatsApp', 'Optional roof photos'],
  },
  {
    step: '02',
    title: 'Roof Inspection',
    description: 'Mike visits the property in Hessle, Hull or nearby East Yorkshire to inspect the roof, chimney or guttering in person.',
    tags: ['On-site inspection', 'Honest practical advice'],
  },
  {
    step: '03',
    title: 'Clear Written Quote',
    description: 'Receive a clear written quote setting out the agreed scope of roofing work before anything begins.',
    tags: ['Written scope', 'Agreed materials'],
  },
  {
    step: '04',
    title: 'Tidy Completion',
    description: 'Work carried out carefully and safely with clear updates and a clean, weather-tight finish.',
    tags: ['Careful workmanship', 'Clean handover'],
  },
] as const;
