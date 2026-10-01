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
  email: 'admin@grace-familymedicalclinic.com',
  emailHref: 'mailto:admin@grace-familymedicalclinic.com',

  // Online booking (AVA EMR central booking)
  bookingUrl:
    'https://www.avaemr.ca/central_booking/booking_endpoints/b46cf523-9495-4164-8d29-1ebaf0ebc1ba/appointment_types',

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
