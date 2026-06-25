/**
 * content.js
 * ─────────────────────────────────────────────────────────────
 * Single source of truth for all site content and configuration.
 * Update text, prices, images, and contact details here only —
 * no need to touch any component files.
 * ─────────────────────────────────────────────────────────────
 */

// ── Navigation ───────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  {
    label: 'Weddings',
    href:  '/#gallery',
    children: [
      { label: 'Gallery',  href: '/#gallery'  },
      { label: 'Services', href: '/#services' },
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
  { label: 'Contact', href: '/#contact' },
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
  },
  {
    num:   '02',
    name:  'The Signature',
    desc:  'Full day coverage up to 10 hours, engagement & bridal sessions,  700+ edited images, premium USB delivery.',
    price: 'From £899',
  },
  {
    num:   '03',
    name:  'The Bespoke',
    desc:  'Unlimited coverage, second shooter, engagement & bridal sessions, fine art prints, luxury album',
    price: 'From £1,500',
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
    { label: 'Phone', value: '+44 (0) 77105 306 58'         },
    { label: 'Based', value: 'Leicester, United Kingdom'     },
  ],
  formFields: ['Your Name', 'Email Address', 'Wedding Date'],
}

// ── Graduations Testimonials ─────────────────────────────
export const GRADUATIONS_TESTIMONIALS = [
  {
    name:   'Ayakan',
    quote:  'I booked SimShot Photography for my graduation portraits, and I couldn\'t be happier with the entire experience. SimShot was highly professional. He arrived on time, fully prepared, and equipped with high-end gear. He made the session very comfortable and guided me through poses effortlessly. The photos turned out stunning and were delivered within just a few days. I would 100% recommend SimShot Photography and will definitely be booking again in the future.',
    photos: [
      '/images/Graduations/Ayakan/A+C-5.webp',
      '/images/Graduations/Ayakan/A+C-6.webp',
      '/images/Graduations/Ayakan/A+C-7.webp',
      '/images/Graduations/Ayakan/A+C-12.webp',
    ],
  },
  {
    name:   'Chidera',
    quote:  'Working with SimShot Photography was a great experience. During the entire session, I enjoyed a high level of professionalism, good communication with the entire team, attention to detail, and high-quality pictures which created wonderful memories. I was comfortable and enjoyed working with SimShot Photography — they truly provided me with great memories. Highly recommended.',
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
