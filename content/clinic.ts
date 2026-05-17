export const clinic = {
  name: "Foveal Eye Clinic",
  tagline: "Sharper vision, gently delivered.",
  established: 2011,
  legalName: "Foveal Eye Clinic, P.C.",
  description:
    "An independent ophthalmology practice combining surgical precision with the unhurried care of a private clinic. We see the eye as the body's most articulate organ — and treat it accordingly.",

  address: {
    street: "144 Linden Mews",
    suite: "Suite 2A",
    city: "Boston",
    region: "MA",
    postal: "02116",
    country: "US",
  },

  phone: "+1 (617) 555-0144",
  phoneDisplay: "(617) 555-0144",
  email: "hello@fovealeyeclinic.com",
  bookingUrl: "/contact",

  hours: [
    { day: "Mon – Thu", time: "8:00 – 18:00" },
    { day: "Fri",       time: "8:00 – 16:00" },
    { day: "Sat",       time: "9:00 – 13:00 (surgical mornings)" },
    { day: "Sun",       time: "Closed" },
  ],

  social: {
    instagram: "https://instagram.com/fovealeye",
    linkedin: "https://linkedin.com/company/foveal-eye-clinic",
    google: "https://g.page/foveal-eye-clinic",
  },

  geo: { lat: 42.3489, lng: -71.0795 },

  accreditations: [
    "American Academy of Ophthalmology",
    "American Society of Cataract & Refractive Surgery",
    "Joint Commission Accredited",
  ],
} as const;

export type Clinic = typeof clinic;
