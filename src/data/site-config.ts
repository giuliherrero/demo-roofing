/**
 * GIULITEC ROOFING TEMPLATE — CENTRAL CONFIGURATION
 * -------------------------------------------------
 * Everything client-specific lives here. Anything marked [PLACEHOLDER] must be
 * replaced (or hidden with `enabled: false`) before a site goes live.
 * Domain: set `site` in astro.config.ts.
 * Brand colors: edit the tokens at the top of src/styles/global.css.
 */
import type { ImageMetadata } from 'astro';
import heroImage from '~/assets/images/hero-metal-roof.webp';
import crewImage from '~/assets/images/crew-shingles.jpeg';
import tileImage from '~/assets/images/tile-roof-install.jpeg';

export interface Img {
  src: ImageMetadata;
  alt: string;
  /** Tailwind object-position class, e.g. "object-[30%_50%]" */
  position?: string;
}

const hero: Img = {
  src: heroImage,
  alt: 'Standing seam metal roof on a brick and stucco building under a clear sky',
  position: 'object-[60%_50%]',
};
const crew: Img = {
  src: crewImage,
  alt: 'Two roofers in hard hats nailing asphalt shingles on a pitched roof',
  position: 'object-[55%_50%]',
};
const tile: Img = {
  src: tileImage,
  alt: 'Roofer installing dark profiled roofing panels next to a brick chimney',
  position: 'object-[50%_50%]',
};

export const site = {
  /** [PLACEHOLDER] Demo company. Replace for each client. */
  company: {
    name: 'Summit Ridge Roofing',
    shortName: 'Summit Ridge',
    tagline: 'Roofing contractor',
    legalName: 'Summit Ridge Roofing LLC',
    foundedNote: '', // e.g. "Family owned since 2009" — leave empty unless true
  },

  contact: {
    phoneDisplay: '(555) 010-0199', // [PLACEHOLDER] 555-01xx numbers are reserved for fiction
    phoneHref: '+15550100199', // digits only, used in tel: links
    email: 'hello@example-roofing.com', // [PLACEHOLDER]
    address: '123 Main Street, Your City, ST 00000', // [PLACEHOLDER] set to '' to hide
    serviceAreaSummary: 'Your City and surrounding communities', // [PLACEHOLDER]
    serviceAreas: ['Your City', 'Neighboring Town', 'Another Suburb', 'County Name'], // [PLACEHOLDER]
    hours: [
      { days: 'Monday – Friday', time: '7:00 AM – 5:00 PM' },
      { days: 'Saturday', time: 'By appointment' },
      { days: 'Sunday', time: 'Closed' },
    ], // [PLACEHOLDER]
    social: [
      { name: 'Facebook', href: '#', icon: 'facebook' },
      { name: 'Instagram', href: '#', icon: 'instagram' },
    ] as { name: string; href: string; icon: string }[], // [PLACEHOLDER] remove entries without a real URL
  },

  /**
   * Lead form. Set `endpoint` to a Formspree / Getform / Basin / custom API URL
   * that accepts a JSON POST. While empty, the form validates but tells the
   * visitor it is not connected (it never pretends to send).
   */
  form: {
    endpoint: '',
    demoNotice: 'Demo mode: this form is not connected to a backend yet.',
    successTitle: 'Request received',
    successText: 'Thank you. A member of our team will contact you shortly to schedule your free estimate.',
    errorText: 'Something went wrong. Please try again or call us directly.',
    services: ['Roof Replacement', 'Roof Repair', 'Storm Damage', 'Roof Inspection', 'Residential Roofing', 'Commercial Roofing', 'Not sure yet'],
  },

  cta: {
    primary: 'Get a Free Estimate',
    call: 'Call Now',
    inspection: 'Request an Inspection',
    work: 'View Our Work',
    contact: 'Contact Our Team',
    final: 'Request Your Free Estimate',
  },

  hero: {
    lines: ['Protecting your home', 'starts at the top.'],
    description:
      'Roof replacement, repair and storm damage restoration for homeowners and property owners. Clear estimates, careful workmanship, and a crew that treats your property with respect.',
    image: hero,
    quickCard: { title: 'Start your free estimate', button: 'Get a Free Estimate' },
  },

  /** Each item can be switched off. Only keep claims the business can prove. */
  trust: [
    { label: 'Free estimates', enabled: true, icon: 'clipboard-check' },
    { label: 'Residential & commercial', enabled: true, icon: 'building' },
    { label: 'Licensed & insured', enabled: false, icon: 'shield-check' }, // [PLACEHOLDER] enable only with real license/insurance
    { label: 'Storm damage specialists', enabled: true, icon: 'cloud-lightning' },
  ],

  about: {
    title: 'A roofing crew that shows up, explains the work and finishes it right.',
    paragraphs: [
      'Your roof is the part of your property that takes the weather so everything beneath it does not have to. We approach every roof, from a small repair to a full replacement, with the same attention to detail.',
      'You will know what we found, what we recommend and what it costs before any work begins. [PLACEHOLDER: add two or three sentences about the owner, the team and how the company started.]',
    ],
    commitments: [
      { title: 'Straight answers', text: 'Plain-language explanations of what your roof needs and what it does not.' },
      { title: 'Careful workmanship', text: 'Proper preparation, flashing and cleanup on every job, large or small.' },
      { title: 'Respect for your property', text: 'Protected landscaping, tidy work areas and a magnet sweep at the end of the day.' },
    ],
    imagePrimary: crew,
    imageSecondary: hero,
    cta: { label: 'Meet the team', href: '#contact' },
  },

  services: {
    title: 'Roofing services',
    intro: 'From a single leak to a complete tear-off, we handle the full scope. Pick the service that fits, or ask us what your roof needs.',
    items: [
      { id: 'replacement', title: 'Roof Replacement', icon: 'home', image: crew, text: 'Complete tear-off and installation with quality underlayment, flashing and ventilation, built around your home and budget.' },
      { id: 'repair', title: 'Roof Repair', icon: 'hammer', image: tile, text: 'Leaks, missing shingles, damaged flashing and worn penetrations, fixed at the source instead of patched over.' },
      { id: 'storm', title: 'Storm Damage Restoration', icon: 'cloud-lightning', image: hero, text: 'Hail, wind and fallen-debris damage documented clearly so you can move forward with your insurance carrier.' },
      { id: 'residential', title: 'Residential Roofing', icon: 'home', image: crew, text: 'Asphalt shingle, metal and tile systems for single-family homes and townhomes.' },
      { id: 'commercial', title: 'Commercial Roofing', icon: 'building', image: hero, text: 'Roofing for offices, retail and multi-unit properties, scheduled to limit disruption to your operations.' },
      { id: 'inspection', title: 'Roof Inspections', icon: 'search', image: tile, text: 'A thorough roof-to-gutter inspection with photos and an honest written summary.' },
    ] as { id: string; title: string; icon: string; image: Img; text: string; enabled?: boolean }[],
    cta: 'Request this service',
  },

  whyUs: {
    title: 'What it is like to work with us',
    items: [
      { title: 'Professional workmanship', text: 'Every layer of the roof system gets the same care, including the parts nobody sees from the street.' },
      { title: 'Clear communication', text: 'You get updates before, during and after the job, and a direct line to a real person.' },
      { title: 'Reliable scheduling', text: 'We give you a realistic start window and tell you promptly if weather moves it.' },
      { title: 'Quality materials', text: 'We recommend products suited to your home, climate and budget, and explain the trade-offs.' },
      { title: 'Attention to detail', text: 'Flashing, ventilation, edges and cleanup are part of the job, not extras.' },
      { title: 'Customer-focused service', text: 'Questions are welcome at any stage. Our job is to make a big decision feel manageable.' },
    ],
  },

  gallery: {
    title: 'Recent work',
    intro: 'A look at roofs we have installed and repaired. [PLACEHOLDER: replace with real project photos and captions.]',
    items: [
      { image: hero, category: 'Metal Roofing', title: 'Standing seam metal roof', size: 'lg' },
      { image: crew, category: 'Roof Replacement', title: 'Asphalt shingle installation', size: 'md' },
      { image: tile, category: 'Roof Repair', title: 'Panel replacement around a chimney', size: 'md' },
      { image: { ...hero, position: 'object-[15%_30%]' }, category: 'Commercial', title: 'Low-profile hip roof detail', size: 'sm' },
      { image: { ...crew, position: 'object-[20%_80%]' }, category: 'Residential', title: 'Shingle courses and ridge line', size: 'sm' },
    ] as { image: Img; category: string; title: string; size: 'lg' | 'md' | 'sm' }[],
    cta: { label: 'Get a free estimate', href: '#contact' },
  },

  process: {
    title: 'How it works',
    steps: [
      { title: 'Request your free estimate', text: 'Call us or send the form. Tell us what is going on with your roof.', icon: 'phone' },
      { title: 'Schedule your roof inspection', text: 'We look at the roof, take photos and answer your questions on site.', icon: 'calendar' },
      { title: 'Receive your roofing proposal', text: 'A written proposal with scope, materials and pricing, with no pressure.', icon: 'file-text' },
      { title: 'Get the job done', text: 'We schedule the work, protect your property and clean up when we finish.', icon: 'hammer' },
    ],
  },

  testimonials: {
    title: 'What homeowners say',
    /** Shows a visible "Placeholder" badge on each card while true. Set false only with real, permissioned reviews. */
    showPlaceholderBadge: true,
    items: [
      { quote: 'Placeholder testimonial. Replace with a real customer review about communication and the quality of the finished roof.', name: 'Customer Name', detail: 'City, ST — Roof Replacement' },
      { quote: 'Placeholder testimonial. Replace with a real review about a repair or storm damage project.', name: 'Customer Name', detail: 'City, ST — Roof Repair' },
      { quote: 'Placeholder testimonial. Replace with a real review from a commercial or property-management client.', name: 'Customer Name', detail: 'City, ST — Commercial' },
    ],
  },

  faqs: {
    title: 'Common questions',
    items: [
      { q: 'How do I know if my roof needs to be replaced?', a: 'Common signs include curling or missing shingles, granules in the gutters, leaks or stains on ceilings, daylight in the attic and a roof that is reaching the end of its expected lifespan. A professional inspection is the most reliable way to tell whether you need a repair or a replacement.' },
      { q: 'How long does a roof replacement take?', a: 'Many residential replacements are completed in one to a few days, depending on roof size, complexity, materials and weather. We will give you a realistic window in your proposal.' },
      { q: 'Do you offer free roofing estimates?', a: 'Yes. Request an estimate by phone or through the form and we will arrange a time to look at your roof.' },
      { q: 'What should I do after storm or hail damage?', a: 'Stay off the roof, take photos of any visible damage from the ground, protect your belongings from leaks where it is safe to do so and schedule an inspection. Review your policy and contact your insurance carrier about the claim process.' },
      { q: 'Do you provide residential and commercial roofing?', a: 'Yes. We work on single-family homes as well as commercial and multi-unit properties. Tell us about your building and we will confirm the right approach.' },
      { q: 'What roofing materials do you work with?', a: 'We install asphalt shingles, metal roofing and tile-style systems. [PLACEHOLDER: edit this list to match the materials the company actually installs.]' },
    ],
  },

  finalCta: {
    title: 'Your roof deserves the best.',
    text: 'Tell us about your roof and get a clear, no-pressure estimate.',
  },

  contactSection: {
    title: 'Request your free estimate',
    text: 'Fill out the form and we will get back to you. Prefer to talk? Call us directly.',
    privacy: 'We only use your information to respond to your request.',
  },

  seo: {
    title: 'Roofing Contractor in Your City, ST | Free Estimates | Summit Ridge Roofing',
    description:
      'Roof replacement, roof repair and storm damage restoration for homes and businesses in Your City, ST. Request a free roofing estimate today.',
    ogImage: hero.src,
    /** Turn on only after phone, address and areas above are real. Outputs RoofingContractor JSON-LD. */
    schema: { enabled: false, priceRange: '' },
  },

  footer: {
    description: 'Residential and commercial roofing contractor serving Your City and surrounding communities. [PLACEHOLDER]',
    legal: [{ label: 'Privacy Policy', href: '#' }, { label: 'Terms', href: '#' }],
  },

  nav: [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ],
};

export type SiteConfig = typeof site;
