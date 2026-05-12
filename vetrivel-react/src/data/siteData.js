// ─── Site Data ────────────────────────────────────────────────────────────────
// All static content extracted from the original vetriveldevelopers.com homepage

export const siteInfo = {
  name: 'Vetrivel Developers',
  tagline: 'Your Vision, Our Commitment.',
  phone: '+91 9876543210',
  email: 'info@vetriveldevelopers.com',
  address1: '403/AM. S ROAD Kattayan villai,',
  address2: 'Agasteeswaram, Kanniyakumari Tamil Nadu - 629003',
  hours1: '24/7',
  hours2: 'Monday to Friday',
  whatsappOwner: '919489142927',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63188.989480447875!2d77.4150323!3d8.1713051!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b04f0dfc0ddc7b7%3A0x809a9e32a95d3ed1!2sNagercoil%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1774215098205!5m2!1sen!2sin',
  socials: {
    facebook: 'https://www.facebook.com/share/18GJn9gQMy/',
    instagram: 'https://www.instagram.com/vetriveldevelopers?igsh=dW05ZDgxY2t0Z29w',
    youtube: 'https://youtube.com/@vetriveldevelopersnagercoil?si=O-JcIDYa9KI3Rmv2',
  },
}

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Properties', path: '/properties' },
  { label: 'Property', path: '/properties' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

export const heroContent = {
  title: 'Welcome to Vetrivel Developer',
  subtitle:
    'At Vetri Vel Developers, we help you find the right property with trust and transparency. Based in Nagercoil, we offer DTCP-approved plots, ready homes, and investment properties across Kanyakumari, ensuring safe and valuable real estate solutions.',
}

export const properties = [
  {
    id: 1,
    title: 'Light and modern apartment',
    type: 'Apartment',
    status: 'For Rent',
    statusClass: 'for-rent',
    beds: 4,
    baths: 2,
    area: 1200,
    price: '₹4,500',
    pricePostfix: '/mo',
    image: '/images/prop1.jpg',
    featured: true,
    href: '/property/modern-apartment-on-the-bay',
  },
  {
    id: 2,
    title: 'Design apartment',
    type: 'Apartment',
    status: 'For Sale',
    statusClass: 'for-sale',
    beds: 3,
    baths: 2,
    area: 2560,
    price: '₹8,76,000',
    pricePostfix: '',
    image: '/images/prop2.jpg',
    featured: true,
    href: '/property/penthouse-apartment',
  },
  {
    id: 3,
    title: 'New apartment nice view',
    type: 'Apartment',
    status: 'For Rent',
    statusClass: 'for-rent',
    beds: 3,
    baths: 1,
    area: 1789,
    price: '₹11,000',
    pricePostfix: '/mo',
    image: '/images/prop3.jpg',
    featured: true,
    href: '/property/luxury-apartment-ocean-view',
  },
  {
    id: 4,
    title: 'Complex',
    type: 'Apartment',
    status: 'For Rent',
    statusClass: 'for-rent',
    beds: 5,
    baths: 3,
    area: 3450,
    price: '₹5,600',
    pricePostfix: '/mo',
    image: '/images/prop4.jpg',
    featured: false,
    href: '/property/complex-building-ocean-front',
  },
  {
    id: 5,
    title: 'Green view design',
    type: 'Apartment',
    status: 'For Rent',
    statusClass: 'for-rent',
    beds: 1,
    baths: 1,
    area: 1760,
    price: '₹3,500',
    pricePostfix: '/mo',
    image: '/images/prop5.jpg',
    featured: false,
    href: '/property/apartment-for-rent-in-downtown',
  },
  {
    id: 6,
    title: 'Modern loft apartment',
    type: 'Apartment',
    status: 'For Rent',
    statusClass: 'for-rent',
    beds: 1,
    baths: 1,
    area: 1678,
    price: '₹3,750',
    pricePostfix: '/mo',
    image: '/images/prop6.jpg',
    featured: false,
    href: '/property/modern-day-apartment',
  },
]

export const propertyCategories = [
  { label: 'Apartment', count: 17, image: '/images/cat-apartment.jpg', href: '/property-type/apartment' },
  { label: 'Office', count: 3, image: '/images/cat-office.jpg', href: '/property-type/office' },
  { label: 'Shop', count: 3, image: '/images/cat-shop.jpg', href: '/property-type/shop' },
  { label: 'Single Family Home', count: 12, image: '/images/cat-house.jpg', href: '/property-type/single-family-home' },
  { label: 'Studio', count: 7, image: '/images/cat-studio.jpg', href: '/property-type/studio' },
  { label: 'Villa', count: 11, image: '/images/cat-villa.jpg', href: '/property-type/villa' },
]

export const counters = [
  { target: 565, label: 'Project Completed', icon: 'https://img.icons8.com/fluency/96/brick-wall.png', suffix: '' },
  { target: 1024, label: 'Active Properties', icon: 'https://img.icons8.com/fluency/96/real-estate.png', suffix: '+' },
  { target: 500, label: 'Happy Clients', icon: 'https://img.icons8.com/fluency/96/confetti.png', suffix: '+' },
  { target: 5, label: 'Years Experience', icon: 'https://img.icons8.com/color/96/medal2.png', suffix: '+' },
]

export const features = [
  {
    icon: 'https://vetriveldevelopers.com/wp-content/uploads/2020/02/people-1.png',
    title: 'Dedicated Customer Support',
    body: 'From first enquiry to final deal, we are always here to guide you. We make your property experience smooth, simple, and stress-free.',
  },
  {
    icon: 'https://vetriveldevelopers.com/wp-content/uploads/2020/02/donut-chart-1-1.png',
    title: 'Verified Property Listings',
    body: 'We provide only genuine and verified property listings. Each property is checked for accuracy and legal clarity.',
  },
  {
    icon: 'https://vetriveldevelopers.com/wp-content/uploads/2020/02/shacking-hands-1.png',
    title: 'Manage Real Estate Inquiries',
    body: 'Easily handle and track all customer enquiries in one place. Never miss a potential lead and convert enquiries into successful deals.',
  },
  {
    icon: 'https://vetriveldevelopers.com/wp-content/uploads/2020/02/balance.png',
    title: 'Start Your Property Journey',
    body: 'Begin your real estate journey with a simple and hassle-free process. We guide you at every step to help you make the right decision.',
  },
  {
    icon: 'https://vetriveldevelopers.com/wp-content/uploads/2020/02/bar-chart-stats-up.png',
    title: 'Ready-to-Move Properties',
    body: 'Explore a wide range of ready-to-move properties. Choose from verified homes that are available immediately.',
  },
  {
    icon: 'https://vetriveldevelopers.com/wp-content/uploads/2020/02/bar-chart-board.png',
    title: 'Flexible Property Options',
    body: 'Explore a variety of properties that suit your needs and budget. Find the perfect property that matches your lifestyle.',
  },
]

export const searchLocations = ['Kanyakumari', 'Nagercoil']
export const searchAreas = [
  'Asaripallam','Boothapandi','Chettikulam','Colachel','Eathamozhi',
  'Kottar','Kuzhithurai','Marthandam','Meenakshipuram','NGO Colony',
  'Parvathipuram','Suchindram','Thuckalay','Vadasery','Vellamadam','Vetturnimadam',
]
export const propertyStatuses = ['For Rent','For Sale','Foreclosures','New Construction','New Listing','Open House','Reduced Price','Resale']

export const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'Properties', path: '/properties' },
  { label: 'Property', path: '/properties' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
]
