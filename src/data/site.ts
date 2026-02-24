export const siteInfo = {
  name: 'Olde Tyme Pastries',
  legalName: 'Olde Tyme Pastries Inc.',
  tagline: 'Classic pastries baked fresh every day.',
  description:
    'Olde Tyme Pastries is a neighborhood bakery offering handmade pastries, custom cakes, coffee, and catering trays for every occasion.',
  phoneDisplay: '(555) 014-7788',
  phoneHref: 'tel:+15550147788',
  email: 'hello@oldetymepastries.com',
  address: {
    street: '123 Main Street',
    city: 'Hometown',
    region: 'ON',
    postalCode: 'A1A 1A1',
    country: 'CA'
  },
  mapsLink: 'https://maps.google.com/?q=123+Main+Street+Hometown+ON',
  orderLink: 'https://example.com/ordering',
  website: 'https://oldetymepastries.example.com'
} as const;

export const navigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Custom Cakes', href: '/custom-cakes' },
  { label: 'Catering', href: '/catering' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Order', href: '/order' }
] as const;

export const businessHours = [
  { label: 'Monday - Friday', value: '7:00 AM - 5:00 PM' },
  { label: 'Saturday', value: '8:00 AM - 4:00 PM' },
  { label: 'Sunday', value: '8:00 AM - 2:00 PM' }
] as const;

export const openingHoursSchema = [
  {
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '07:00',
    closes: '17:00'
  },
  {
    dayOfWeek: ['Saturday'],
    opens: '08:00',
    closes: '16:00'
  },
  {
    dayOfWeek: ['Sunday'],
    opens: '08:00',
    closes: '14:00'
  }
] as const;
