/**
 * content.js
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for all site content and configuration.
 * Update text, prices, images, and contact details here only —
 * no need to touch any component files.
 * ─────────────────────────────────────────────────────────────
 */

// ── Booking ──────────────────────────────────────────────────
export const BOOKING_URL = '/booking'

// ── Navigation ───────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href:  '/weddings#about',
    children: [
      { label: 'Wedding',    href: '/weddings'    },
      { label: 'Graduation', href: '/graduations' },
    ],
  },
  {
    label: 'Weddings',
    href:  '/weddings',
    children: [
      { label: 'Gallery',  href: '/weddings#gallery'  },
      { label: 'Services', href: '/weddings#services' },
    ],
  },
  {
    label: 'Graduations',
    href:  '/graduations',
    children: [
      { label: 'Testimonials', href: '/graduations#gallery'  },
      { label: 'Services',     href: '/graduations#services' },
    ],
  },
  { label: 'Contact', href: '/weddings#contact' },
]

// ── Hero ─────────────────────────────────────────────────────
export const HERO = {
  eyebrow:  'SimShot Photography',
  titleLine1: 'Timeless',
  titleLine2: 'Moments,',   // rendered in italic gold
  titleLine3: 'Forever',
  subtitle:   'Wedding & Portrait Photography',
  backgroundImage: '/images/K-K-7.webp',
}

// ── About ────────────────────────────────────────────────────
export const ABOUT = {
  label: 'The Photographer',
  heading: ['Art Meets', 'Emotion'],   // second line rendered in italic gold
  paragraphs: [
    'At SimShot Photography, we believe every love story deserves to be told with intention, beauty, and honesty. We capture the quiet glances, the stolen smiles, and the moments that happen between moments.',
    'Based in the UK, we travel wherever your story takes us — from intimate ceremonies to grand celebrations. Our approach is cinematic, editorial, and deeply personal.',
  ],
  stats: [
    { value: '50+', label: 'Events'   },
    { value: '6 yrs', label: 'Experience' },
    { value: 'UK',    label: '& Worldwide' },
  ],
  // Two overlapping portrait images used in the about layout
  images: {
    primary:   { src: '/images/K-K-1.webp', alt: 'Bride portrait',   objPos: 'center top' },
    secondary: { src: '/images/K-K-8.webp', alt: 'Groom portrait',   objPos: 'center 29%' },
  },
}

// ── Gallery ──────────────────────────────────────────────────
// gridColumn / gridRow define the desktop masonry layout (12-column grid, 90px rows)
// objPos overrides object-position when the default 'center center' crops poorly
export const GALLERY_ITEMS = [
  { src: '/images/K-K-6.webp',  label: 'Ceremony', gridColumn: '1/6',  gridRow: '1/6'   },
  { src: '/images/K-K-2.webp',  label: 'Bridal',   gridColumn: '6/9',  gridRow: '1/4'   },
  { src: '/images/K-K-8.webp',  label: 'Groom',    gridColumn: '9/13', gridRow: '1/5',  objPos: 'center 29%' },
  { src: '/images/K-K-5.webp',  label: 'Couples',  gridColumn: '6/9',  gridRow: '4/8'   },
  { src: '/images/K-K-3.webp',  label: 'Bridal',   gridColumn: '9/13', gridRow: '5/9'   },
  { src: '/images/K-K-1.webp',  label: 'Bridal',   gridColumn: '1/5',  gridRow: '6/10', objPos: 'center top' },
  { src: '/images/K-K-7.webp',  label: 'Couples',  gridColumn: '5/9',  gridRow: '8/12'  },
  { src: '/images/K-K-9.webp',  label: 'Outdoor',  gridColumn: '9/13', gridRow: '9/13'  },
  { src: '/images/K-K-4.webp',  label: 'Couples',  gridColumn: '1/5',  gridRow: '10/14' },
  { src: '/images/K-K-10.webp', label: 'Outdoor',  gridColumn: '5/9',  gridRow: '12/16' },
]

export const GALLERY_FILTERS = ['All', 'Bridal', 'Couples', 'Ceremony', 'Outdoor']

// ── Services / Packages ──────────────────────────────────────
export const SERVICES = [
  {
    num:   '01',
    name:  'The Essentials',
    desc:  '6 hours of coverage, one photographer, fully edited digital gallery of 400+ images, online delivery within 4 weeks.',
    price: 'From £599',
    features: [
      '6 Hours of Coverage',
      'One Photographer',
      '400+ Fully Edited Digital Images',
      'Private Online Gallery',
      'Online Delivery within 4 Weeks',
      'Complimentary Consultation',
    ],
  },
  {
    num:   '02',
    name:  'The Signature',
    desc:  'Full day coverage up to 10 hours, engagement & bridal sessions, 700+ edited images, premium USB delivery.',
    price: 'From £899',
    features: [
      'Full Day Coverage (up to 10 Hours)',
      'One Photographer',
      'Engagement & Bridal Sessions',
      '700+ Fully Edited Digital Images',
      'Premium USB Delivery',
      'Private Online Gallery',
      'Online Delivery within 3 Weeks',
      'Complimentary Consultation',
    ],
  },
  {
    num:   '03',
    name:  'The Bespoke',
    desc:  'Unlimited coverage, second shooter, engagement & bridal sessions, fine art prints, luxury album.',
    price: 'From £1,500',
    features: [
      'Unlimited Coverage',
      'Second Shooter',
      'Engagement & Bridal Sessions',
      'Fine Art Prints',
      'Luxury Wedding Album',
      'Private Online Gallery',
      'Priority Delivery',
      'Complimentary Consultation & Planning Session',
    ],
  },
]

// ── Testimonial / Quote ──────────────────────────────────────
export const QUOTE = {
  text:            'Photography is the story I fail to put into words. SimShot gave us images we will cherish for a lifetime.',
  attribution:     'K & K, Leicester 2025',
  backgroundImage: '/images/K-K-4.webp',
}

// ── Contact ──────────────────────────────────────────────────
export const CONTACT = {
  label:   'Get In Touch',
  heading: ['Let\'s Create', 'Something', 'Beautiful'],
  intro:   'Every wedding is a new story waiting to be told. Share your vision and let\'s craft something extraordinary together.',
  details: [
    { label: 'Email', value: 'simshot93@gmail.com' },
    { label: 'Based', value: 'Leicester, United Kingdom'     },
  ],
  formFields: ['Your Name', 'Email Address', 'Wedding Date'],
}

// ── Graduation Services ───────────────────────────────────
export const GRADUATION_SERVICES = [
  {
    name:  'Signature',
    desc:  'A classic graduation portrait session designed to celebrate your achievement with timeless images.',
    price: '£200',
    features: [
      'Graduation Portrait Session (Before or After Your Ceremony)',
      'Private Online Gallery',
      '1 Location',
      'Complimentary Consultation',
      'Personalised Shoot Planning',
      '5 Fully Edited Photos',
      '2-hour Shoot',
      'High Resolution Images for Printing or Posting',
      'Delivery within 14 Days',
      'Family and friends are welcome for Group photos',
      'Professional posing direction & location guidance',
    ],
  },
  {
    name:  'Prestige',
    desc:  'Ideal for graduates wanting a more personalised shoot with greater flexibility and creative freedom.',
    price: '£350',
    features: [
      'Graduation Portrait Session (Before or After Your Ceremony)',
      'Private Online Gallery',
      '2 Locations + 2 Outfit Changes',
      'Complimentary Consultation',
      'Personalised Shoot Planning',
      '10 Fully Edited Photos',
      '4-hour Shoot',
      'High Resolution Images for Printing or Posting',
      'Delivery within 7 Days',
      'Family and friends are welcome for Group photos',
      'Professional posing direction & location guidance',
    ],
  },
  {
    name:  'Elite',
    desc:  'Our most exclusive graduation experience, offering complete creative freedom with no time limits.',
    price: '£500',
    features: [
      'Graduation Portrait Session (Before or After Your Ceremony)',
      'Private Online Gallery',
      '3 Locations + Unlimited Outfit Changes',
      'Complimentary Consultation',
      'Personalised Shoot Planning',
      '20 Premium Retouched Images',
      'Unlimited Session Time',
      'High Resolution Images for Printing or Posting',
      'Delivery within 5-7 Days',
      'Family and friends welcome for Group photos',
      'Professional posing direction & location guidance',
    ],
  },
]

// ── Graduations Testimonials ─────────────────────────────
export const GRADUATIONS_TESTIMONIALS = [
  {
    name:   'Ayakan',
    quote:  'The Photographer is a real professional ! The atmosphere is nice during the photoshoot and Simba will help you with the poses and  background !',
    photos: [
      '/images/Graduations/Ayakan/A-1.webp',
      '/images/Graduations/Ayakan/A-2.webp',
      '/images/Graduations/Ayakan/A-3.webp',
      '/images/Graduations/Ayakan/A-4.webp',
      '/images/Graduations/Ayakan/A-5.webp',
      '/images/Graduations/Ayakan/A-6.webp',
      '/images/Graduations/Ayakan/A-7.webp',
      '/images/Graduations/Ayakan/A-8.webp',
      '/images/Graduations/Ayakan/A-10.webp',
      '/images/Graduations/Ayakan/A-11.webp',
      '/images/Graduations/Ayakan/A-12.webp',
      '/images/Graduations/Ayakan/A-14.webp',
    ],
  },
  {
    name:   'Simi',
    quote:  'Simba was really friendly and walked me through all the poses and ideas he had for this shoot. Really enjoyed the creativity put into this shoot. I was able to express my own ideas also and the things that I thought worked and didn\'t work. All the photos came out lovely. Overall enjoyed my time!',
    photos: [
      '/images/Graduations/Simi/Simi-2.webp',
      '/images/Graduations/Simi/Simi-5.webp',
      '/images/Graduations/Simi/Simi-7.webp',
      '/images/Graduations/Simi/Simi-10.webp',
      '/images/Graduations/Simi/Simi-11.webp',
      '/images/Graduations/Simi/Simi-12.webp',
      '/images/Graduations/Simi/Simi-13.webp',
      '/images/Graduations/Simi/Simi-17.webp',
      '/images/Graduations/Simi/Simi-18.webp',
      '/images/Graduations/Simi/Simi-21.webp',
      '/images/Graduations/Simi/Simi-22.webp',
      '/images/Graduations/Simi/Simi-25.webp',
      '/images/Graduations/Simi/Simi-26.webp',
      '/images/Graduations/Simi/Simi-27.webp',
      '/images/Graduations/Simi/Simi-30.webp',
      '/images/Graduations/Simi/Simi-31.webp',
    ],
  },
  {
    name:   'Joshua',
    quote:  'Totally professional with stunning pics. I totally recommend Simshot Photography',
    photos: [
      '/images/Graduations/Joshua/Josh-1.webp',
      '/images/Graduations/Joshua/Josh-2.webp',
      '/images/Graduations/Joshua/Josh-3.webp',
      '/images/Graduations/Joshua/Josh-5.webp',
      '/images/Graduations/Joshua/Josh-6.webp',
      '/images/Graduations/Joshua/Josh-7.webp',
      '/images/Graduations/Joshua/Josh-10.webp',
      '/images/Graduations/Joshua/Josh-11.webp',
      '/images/Graduations/Joshua/Josh-12.webp',
      '/images/Graduations/Joshua/Josh-13.webp',
      '/images/Graduations/Joshua/Josh-15.webp',
      '/images/Graduations/Joshua/Josh-25.webp',
    ],
  },
  {
    name:   'Chidera',
    quote:  'The shooting experience on the day was fantastic. Sim Shot really was intentional with capturing the best angles and using the perfect backgrounds around Campus, they went through various poses with me professionally, and ofcourse captured some poses I had in mind too. Overall, it was a fun experience and I highly recommend their services!',
    photos: [
      '/images/Graduations/Chidera/A+C-1.webp',
      '/images/Graduations/Chidera/A+C-2.webp',
      '/images/Graduations/Chidera/A+C-3.webp',
      '/images/Graduations/Chidera/A+C-4.webp',
      '/images/Graduations/Chidera/A+C-8.webp',
      '/images/Graduations/Chidera/A+C-9.webp',
      '/images/Graduations/Chidera/A+C-10.webp',
      '/images/Graduations/Chidera/A+C-11.webp',
    ],
  },
]

// ── Footer ───────────────────────────────────────────────────
export const FOOTER = {
   copyright: '© 2025 SimShot Photography. All rights reserved.',
  logo:      '/images/SimShot_logo.jpg',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/sim_shot' },
    { label: 'TikTok',  href: 'https://www.tiktok.com/@sim_shot' },
  ],
}
