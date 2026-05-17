import type { ServiceFAQKey } from "./services/_types";

export interface FAQ {
  q: string;
  a: string;
}

export const faqs: Record<ServiceFAQKey, FAQ[]> = {
  general: [
    {
      q: "Do you accept insurance?",
      a: "Yes — we are in-network with most major medical and vision plans, including Blue Cross Blue Shield, Aetna, Cigna, Harvard Pilgrim, VSP, and EyeMed. We verify benefits before every visit so you'll know your out-of-pocket cost in advance.",
    },
    {
      q: "How do I book a first appointment?",
      a: "Use the contact form, call the practice during business hours, or email hello@fovealeyeclinic.com. New-patient slots are usually available within ten days; same-week is often possible for established patients.",
    },
    {
      q: "Where do you operate?",
      a: "Surgical cases are performed at Foveal Surgical Suite, our on-site Joint Commission-accredited operating room. Cases requiring general anesthesia are scheduled at Mass Eye and Ear.",
    },
    {
      q: "Do you offer financing?",
      a: "Yes — we partner with CareCredit and Alphaeon for procedures not fully covered by insurance, including refractive surgery and premium IOL upgrades. Most plans are interest-free for 24 months.",
    },
    {
      q: "What languages do you speak?",
      a: "Our clinicians and staff collectively speak English, Spanish, Tamil, Finnish, French, and Portuguese. Professional interpretation in additional languages is available with advance notice.",
    },
  ],
  exams: [
    {
      q: "How long does a comprehensive exam take?",
      a: "Plan ninety minutes. That's intake (20 min), imaging (30 min), doctor consultation (30 min), and review (10 min). We don't rush any of it.",
    },
    {
      q: "Will my eyes be dilated?",
      a: "For most comprehensive exams, yes. Pupils take three to four hours to return to normal — bring sunglasses and plan accordingly. Driving is fine for most adults with sunglasses.",
    },
    {
      q: "How often should I have a comprehensive exam?",
      a: "Annually for most adults over forty, every two years for healthy adults under forty, and more frequently if you have diabetes, glaucoma, or a family history of eye disease.",
    },
    {
      q: "Do you sell glasses?",
      a: "No — we are an ophthalmology practice, not an optical shop. Your prescription is yours to fill anywhere. We can recommend several local opticians whose work we trust.",
    },
  ],
  lasik: [
    {
      q: "Am I a candidate for LASIK?",
      a: "About 75% of consultations result in a recommendation to proceed. The most common reasons we recommend against LASIK are thin corneas, irregular topography, untreated dry eye, or unrealistic expectations. We will tell you which we think applies.",
    },
    {
      q: "What's the difference between LASIK and SMILE?",
      a: "LASIK creates a flap; SMILE creates a small lenticule extracted through a tiny incision. Both are excellent. We choose between them based on prescription, corneal anatomy, and lifestyle (e.g., contact sports favor SMILE).",
    },
    {
      q: "How long does it take to recover?",
      a: "Most patients see well enough to drive the next morning. Full refinement of vision takes about a week. Night halos and dryness can persist for 2–4 weeks and typically resolve.",
    },
    {
      q: "What does LASIK cost?",
      a: "Our all-inclusive fee is $2,400 per eye for standard LASIK and $2,800 per eye for SMILE, including all pre-op imaging and one year of follow-up. Financing is available.",
    },
  ],
  cataract: [
    {
      q: "When should I have cataract surgery?",
      a: "When the cataract is affecting daily life — driving at night, reading, watching television, glare from oncoming headlights. It's a quality-of-life decision, not a strict measurement.",
    },
    {
      q: "Which lens implant should I choose?",
      a: "It depends on how you use your eyes. We'll spend most of our consultation on this. Monofocal lenses give the sharpest distance vision; multifocal and EDOF lenses reduce dependence on reading glasses at a small cost in night vision.",
    },
    {
      q: "Is the surgery painful?",
      a: "No. You'll feel mild pressure for about a minute. Most patients describe it as 'less than a dental cleaning.' Light sedation is available if anxiety is a concern.",
    },
    {
      q: "Why are both eyes done two weeks apart?",
      a: "It allows us to confirm the outcome of the first eye, including how well you tolerate the implant, before committing the second. It also gives the first eye a chance to fully settle.",
    },
  ],
  glaucoma: [
    {
      q: "I have no symptoms. Why do I need treatment?",
      a: "Because glaucoma rarely causes symptoms until permanent vision loss has occurred. The point of treatment is to prevent loss you wouldn't otherwise notice — until it was too late.",
    },
    {
      q: "Are drops forever?",
      a: "Often, but not always. Selective laser trabeculoplasty (SLT) can replace one or more drops in many patients. MIGS at the time of cataract surgery often reduces drop burden as well.",
    },
    {
      q: "Will I go blind?",
      a: "Most patients in our program never develop functional vision loss. The risk depends heavily on how early disease is caught, how well pressure is controlled, and whether the patient sticks with the protocol.",
    },
    {
      q: "Can I exercise with glaucoma?",
      a: "Yes — aerobic exercise actually lowers intraocular pressure. We advise against extreme inverted yoga poses for patients with advanced disease, but otherwise life continues normally.",
    },
  ],
  dryEye: [
    {
      q: "Why don't artificial tears fix my dry eye?",
      a: "Because dry eye is at least three different conditions — aqueous deficient, evaporative, and inflammatory — and lubricating drops only address one mechanism. We diagnose your sub-type before recommending therapy.",
    },
    {
      q: "Does diet affect dry eye?",
      a: "Yes, modestly. Omega-3 supplementation (2–3 grams daily) helps about a third of patients with evaporative dry eye. We're honest about who is likely to benefit and who isn't.",
    },
    {
      q: "Can dry eye affect LASIK candidacy?",
      a: "Significantly. Untreated dry eye is the leading correctable reason patients are not candidates. We can often treat it first, then revisit candidacy in 8–12 weeks.",
    },
  ],
  pediatric: [
    {
      q: "When should my child first see an eye doctor?",
      a: "Pediatricians screen at well-child visits. A first comprehensive exam with us is appropriate around age 3 — or earlier if there's any concern, family history, or noticed eye-turning.",
    },
    {
      q: "What is amblyopia ('lazy eye')?",
      a: "A developmental condition where one eye doesn't learn to see clearly during the critical period (birth to age 7–8). It is fully treatable in young children and largely irreversible later.",
    },
    {
      q: "Can myopia really be slowed down?",
      a: "Yes. Low-dose atropine drops, MiSight 1-day contact lenses, and orthokeratology can each reduce myopia progression by 30–60% in eligible children. We screen and tailor the protocol.",
    },
  ],
  retina: [
    {
      q: "What is OCT-A and why do you use it instead of dye?",
      a: "OCT angiography images retinal blood vessels without injecting fluorescein dye. It's faster, contact-free, and replaces dye-based studies for the majority of patients with AMD and diabetic eye disease.",
    },
    {
      q: "Do injections hurt?",
      a: "Most patients describe a brief sting followed by mild pressure. With topical anesthetic and an experienced clinician, the injection itself takes under five seconds. Many patients work the same day.",
    },
    {
      q: "How often will I need injections?",
      a: "Initially as often as every four weeks; once stable, intervals extend to 8, 12, and sometimes 16 weeks under treat-and-extend protocols. The goal is the longest stable interval, not a fixed number.",
    },
  ],
  contactLens: [
    {
      q: "Can I switch from glasses to contacts at any age?",
      a: "Yes — we've fitted first-time wearers from age 9 to 78. Comfort and motivation matter more than age.",
    },
    {
      q: "What is orthokeratology (ortho-k)?",
      a: "Rigid lenses worn overnight that gently reshape the cornea while you sleep. You see clearly the next day without lenses or glasses. Used for myopia management in children and as a daytime-lens-free option for adults.",
    },
    {
      q: "Do scleral lenses really help keratoconus?",
      a: "Yes. Scleral lenses vault the irregular cornea and create a smooth optical surface. Many patients who'd been told nothing more could be done see 20/20 again in scleral lenses.",
    },
  ],
};

export function getFAQs(key: ServiceFAQKey): FAQ[] {
  return faqs[key] ?? [];
}
