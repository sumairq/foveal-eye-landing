export interface TeamMember {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  bio: string;
  shortBio: string;
  specialties: string[];
  education: string[];
  fellowship?: string;
  pronouns?: string;
  pronouns_genitive?: string;
}

export const team: TeamMember[] = [
  {
    slug: "rasha-okonkwo",
    name: "Rasha Okonkwo",
    credentials: "MD, FACS",
    role: "Cornea & Refractive Surgeon — Medical Director",
    pronouns: "she/her",
    shortBio:
      "Fellowship-trained corneal surgeon with more than nine thousand LASIK and refractive procedures. Founded Foveal in 2011 after a decade at the Mass Eye and Ear Cornea Service.",
    bio:
      "Dr. Okonkwo's clinical interest is the marriage of refraction and surface disease — she believes that no refractive procedure should happen without first optimizing the tear film, and her published work on pre-LASIK dry eye protocols is now standard practice at three academic centers. She trains residents through a quarterly visiting program at Boston University and serves on the editorial board of the Journal of Refractive Surgery. Outside the clinic she is, by her own description, 'a very mediocre cellist and a very serious gardener.'",
    specialties: ["LASIK & SMILE", "Cataract surgery with premium IOLs", "Keratoconus and scleral lens fitting", "Dry eye disease"],
    education: ["MD — University of Pennsylvania School of Medicine", "Residency — Mass Eye and Ear (Harvard)", "Fellowship — Cornea & Refractive Surgery, Bascom Palmer"],
    fellowship: "Cornea & Refractive Surgery, Bascom Palmer Eye Institute",
  },
  {
    slug: "henrik-aaltonen",
    name: "Henrik Aaltonen",
    credentials: "MD, PhD",
    role: "Glaucoma & Anterior Segment Surgeon",
    pronouns: "he/him",
    shortBio:
      "Glaucoma specialist with research training in ocular biomechanics. Built our minimally-invasive glaucoma surgery program and runs the Friday surgical block.",
    bio:
      "Dr. Aaltonen completed a PhD in tissue biomechanics in Helsinki before clinical training in the United States. He is one of fewer than two hundred U.S. ophthalmologists who routinely perform combined cataract-MIGS procedures with three or more concurrent stents. His research on outflow physiology informs how we choose between drops, laser, and surgery — and how we explain those choices to patients. He is a hesitant but capable runner and an enthusiastic baker of sourdough.",
    specialties: ["Glaucoma — medical, laser, surgical", "Minimally invasive glaucoma surgery (MIGS)", "Complex cataract", "Narrow-angle and angle-closure disease"],
    education: ["MD — University of Helsinki", "PhD — Tissue Biomechanics, University of Helsinki", "Residency — Wills Eye Hospital", "Fellowship — Glaucoma, Wilmer Eye Institute"],
    fellowship: "Glaucoma, Wilmer Eye Institute (Johns Hopkins)",
  },
  {
    slug: "ana-soriano",
    name: "Ana Soriano",
    credentials: "MD",
    role: "Medical Retina & Diabetic Eye Disease",
    pronouns: "she/her",
    shortBio:
      "Medical retina specialist focused on AMD and diabetic retinopathy. Runs our injection program and our care-coordination relationship with the diabetes service at Tufts.",
    bio:
      "Dr. Soriano's joining of the practice in 2017 brought medical retina under one roof — meaning patients with diabetes, macular degeneration, or vein occlusions are seen, imaged, and treated without referral. She has a special interest in patient communication around chronic injection regimens and developed the practice's treat-and-extend dashboard. She also volunteers weekly at a community vision clinic in Roxbury.",
    specialties: ["Age-related macular degeneration", "Diabetic retinopathy and macular edema", "Retinal vein occlusions", "Intravitreal injection therapy"],
    education: ["MD — Boston University School of Medicine", "Residency — Tufts Medical Center", "Fellowship — Medical Retina, Massachusetts Eye and Ear"],
    fellowship: "Medical Retina, Massachusetts Eye and Ear",
  },
  {
    slug: "marcus-iyer",
    name: "Marcus Iyer",
    credentials: "OD, FAAO",
    role: "Pediatric Optometrist & Myopia Management Lead",
    pronouns: "he/him",
    shortBio:
      "Pediatric and binocular vision specialist. Built our myopia management program; sees patients ages six months through eighteen years.",
    bio:
      "Dr. Iyer's clinical training emphasized binocular vision, accommodation, and the developmental visual system — the conditions that hide behind 'reading difficulty' and 'just a tired student.' He runs our myopia management protocols (low-dose atropine, MiSight, and orthokeratology) and developed our school-letter template for IEP teams. He is the practice's primary translator for children who would rather be anywhere else, which he calls 'most of them.'",
    specialties: ["Pediatric refraction and amblyopia", "Myopia management", "Binocular vision dysfunction", "Specialty contact lenses for children"],
    education: ["OD — New England College of Optometry", "Residency — Pediatric & Binocular Vision, NECO"],
  },
];

export function getTeamMember(slug: string): TeamMember | undefined {
  return team.find((m) => m.slug === slug);
}
