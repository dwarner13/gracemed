/**
 * Single source of truth for Grace Family Medical Clinic contact information.
 * Update values here to change them everywhere (header, footer, CTAs, schema, etc.).
 */
export const clinic = {
  name: 'Grace Family Medical Clinic',

  // Phone
  phoneDisplay: '(780) 669-9215',
  phoneHref: 'tel:7806699215',
  phoneE164: '+17806699215',

  // Fax
  faxDisplay: '(780) 798-2274',
  faxHref: 'tel:+17807982274',

  // Email
  email: 'admin@gracefamilymedicalclinic.com',
  emailHref: 'mailto:admin@gracefamilymedicalclinic.com',

  // Address
  addressLine1: '14717 40 Ave NW',
  addressLine2: 'Edmonton, AB T6R 1N1',
  streetAddress: '14717 40 Ave NW',
  city: 'Edmonton',
  region: 'AB',
  postalCode: 'T6R 1N1',
  country: 'CA',

  // Hours
  hoursSummary: 'Mon & Thu: 9am-4pm | Tue, Wed & Fri: 9am-5pm | Sat-Sun: Closed',
  hours: [
    { day: 'Monday', time: '9:00 AM – 4:00 PM' },
    { day: 'Tuesday', time: '9:00 AM – 5:00 PM' },
    { day: 'Wednesday', time: '9:00 AM – 5:00 PM' },
    { day: 'Thursday', time: '9:00 AM – 4:00 PM' },
    { day: 'Friday', time: '9:00 AM – 5:00 PM' },
    { day: 'Saturday', time: 'Closed' },
    { day: 'Sunday', time: 'Closed' },
    { day: 'Statutory Holidays', time: 'Closed' },
  ],
  // Schema.org openingHoursSpecification (24h times)
  openingHoursSpec: [
    { days: ['Monday', 'Thursday'], opens: '09:00', closes: '16:00' },
    { days: ['Tuesday', 'Wednesday', 'Friday'], opens: '09:00', closes: '17:00' },
  ],
} as const;

// Public appointment-specific links supplied by the clinic.
export const bookingOptions = [
  { label: 'New Consult (Meet and Greet)', url: 'https://www.avaemr.ca/bookings/b46cf523-9495-4164-8d29-1ebaf0ebc1ba' },
  { label: 'Walk-In', url: 'https://www.avaemr.ca/bookings/5ff9d977-468a-4373-b6a7-45d6fb183e06' },
  { label: 'Follow-Up', url: 'https://www.avaemr.ca/bookings/6b31b29e-97e5-483f-8800-412a236411e9' },
  { label: 'Prescription Refill', url: 'https://www.avaemr.ca/bookings/8cfbbffc-8171-4f7b-8867-e8e237f20ca8' },
  { label: 'Pap Smear / IUD', url: 'https://www.avaemr.ca/bookings/019215f4-5e27-42cd-b02d-5ed66d35b5c1' },
  { label: 'Form', url: 'https://www.avaemr.ca/bookings/c4350395-74a1-4931-9d46-2df92b1926b0' },
  { label: 'Annual Physical', url: 'https://www.avaemr.ca/bookings/da4c8ce0-fee4-4858-9255-7fb9cfd63188' },
  { label: 'WCB/OIS', url: 'https://www.avaemr.ca/bookings/280c9f11-35ad-4ee7-8c9e-ebcf275fe6ce' },
];
