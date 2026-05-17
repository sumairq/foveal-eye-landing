export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
  service?: string;
  rating: 5;
}

export const testimonials: Testimonial[] = [
  {
    id: "lasik-1",
    quote:
      "I waited eight years to do LASIK. Within twenty minutes of finishing the consult I'd scheduled the surgery. The team made the decision feel obvious instead of risky.",
    author: "Imani R.",
    context: "LASIK, age 32",
    service: "lasik-vision-correction",
    rating: 5,
  },
  {
    id: "cataract-1",
    quote:
      "Dr. Okonkwo took an hour explaining the lens choices. By the end I knew exactly what I was choosing and why. Both eyes done, no glasses for the first time since I was eleven.",
    author: "Robert H.",
    context: "Cataract, age 68",
    service: "cataract-surgery",
    rating: 5,
  },
  {
    id: "glaucoma-1",
    quote:
      "I'd been on drops for six years before someone explained the trade-offs honestly. We did SLT and I've been off two of my three medications for fourteen months.",
    author: "Devra K.",
    context: "Glaucoma, age 57",
    service: "glaucoma-care",
    rating: 5,
  },
  {
    id: "exam-1",
    quote:
      "First exam where someone showed me the actual images of my retina and walked through what each layer meant. I felt like a participant, not a patient.",
    author: "Jules M.",
    context: "Annual exam, age 41",
    service: "comprehensive-eye-exams",
    rating: 5,
  },
  {
    id: "dryeye-1",
    quote:
      "Three years of artificial tears that didn't work. They tested my actual tear chemistry, found inflammation, and the prescription drops solved it in five weeks.",
    author: "Sasha W.",
    context: "Dry eye, age 49",
    service: "dry-eye-therapy",
    rating: 5,
  },
  {
    id: "ped-1",
    quote:
      "My daughter is four. The technician spent the whole exam making it feel like a game. We caught her amblyopia early — six months later her vision is normal in both eyes.",
    author: "Priya & Anand T.",
    context: "Pediatric, parent",
    service: "pediatric-eye-care",
    rating: 5,
  },
  {
    id: "retina-1",
    quote:
      "I was terrified of injections. They took the time to walk me through each step. Two years in, my macular degeneration is stable and the visits feel routine.",
    author: "George L.",
    context: "Retina, age 72",
    service: "retina-care",
    rating: 5,
  },
  {
    id: "contact-1",
    quote:
      "Every fitting I'd ever had ended with 'you'll get used to it.' This one ended with lenses I actually forget I'm wearing.",
    author: "Mira S.",
    context: "Contact lens, age 28",
    service: "contact-lens-fitting",
    rating: 5,
  },
];

export function getTestimonialsForService(slug: string): Testimonial[] {
  return testimonials.filter((t) => t.service === slug);
}
