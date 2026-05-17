/**
 * Real photography catalog. All files live under /public/images and are
 * served through next/image. Service-level helper returns either a real
 * photo or `null` so the rendering component can fall back to its
 * generative SVG panel.
 */
export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const heroImage: ImageAsset = {
  src: "/images/hero-eyes.jpg",
  alt: "Close-up portrait of a child with bright green-blue eyes",
  width: 1920,
  height: 1280,
};

export const aboutImage: ImageAsset = {
  src: "/images/about-eyes-pair.jpg",
  alt: "Two adult eyes shown side-by-side in warm light",
  width: 1456,
  height: 819,
};

export const technologyImage: ImageAsset = {
  src: "/images/technology-slit-lamp.jpg",
  alt: "A clinician examines a patient at the slit lamp",
  width: 960,
  height: 640,
};

const SERVICE_IMAGES: Record<string, ImageAsset> = {
  "comprehensive-eye-exams": {
    src: "/images/service-eye-exam.jpg",
    alt: "Young patient at the slit lamp during a comprehensive eye exam",
    width: 1456,
    height: 1942,
  },
  "pediatric-eye-care": {
    src: "/images/service-pediatric.jpg",
    alt: "A child sits at an autorefractor during a pediatric eye exam",
    width: 1456,
    height: 1942,
  },
  "cataract-surgery": {
    src: "/images/service-cataract.jpg",
    alt: "An adult patient at an auto-refractor / keratometer",
    width: 1920,
    height: 1280,
  },
  "contact-lens-fitting": {
    src: "/images/service-contact-lens.jpg",
    alt: "A young patient seated for a contact lens fitting consultation",
    width: 1456,
    height: 971,
  },
};

/**
 * Returns the real photo for a service slug, or `null` if no photo is
 * assigned — callers should fall back to their generative SVG panel.
 */
export function getServiceImage(slug: string): ImageAsset | null {
  return SERVICE_IMAGES[slug] ?? null;
}

const TEAM_IMAGES: Record<string, ImageAsset> = {
  "rasha-okonkwo": {
    src: "/images/team-rasha-okonkwo.jpg",
    alt: "Portrait of Dr. Rasha Okonkwo in front of an eye chart",
    width: 960,
    height: 1440,
  },
  "henrik-aaltonen": {
    src: "/images/team-henrik-aaltonen.jpg",
    alt: "Portrait of Dr. Henrik Aaltonen",
    width: 1920,
    height: 1280,
  },
  "ana-soriano": {
    src: "/images/team-ana-soriano.jpg",
    alt: "Portrait of Dr. Ana Soriano",
    width: 1920,
    height: 1280,
  },
  "marcus-iyer": {
    src: "/images/team-marcus-iyer.jpg",
    alt: "Portrait of Dr. Marcus Iyer",
    width: 960,
    height: 1440,
  },
};

export function getTeamImage(slug: string): ImageAsset | null {
  return TEAM_IMAGES[slug] ?? null;
}
