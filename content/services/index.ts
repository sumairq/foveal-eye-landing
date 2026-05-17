import type { Service } from "./_types";

export const services: Service[] = [
  // ── 1. Comprehensive Eye Exams ──────────────────────────
  {
    slug: "comprehensive-eye-exams",
    title: "Comprehensive Eye Exams",
    shortTitle: "Eye Exams",
    category: "Diagnostic",
    lede:
      "A ninety-minute consultation that maps every layer of the eye — from tear film to optic nerve — and translates the findings into language you can act on.",
    hero: {
      eyebrow: "Diagnostic — 90 min",
      heading: "Read the eye like a",
      headingItalic: "manuscript.",
      sub: "Twelve instruments, one chart, no shortcuts. Our exam is the foundation of every other service we provide.",
    },
    intro: {
      heading: "An exam that reads forward and back.",
      body: [
        "Most clinics will check your prescription and call it done. We pair refraction with corneal topography, OCT of the retina, anterior segment imaging, and a slit-lamp narrative — then sit with you and explain what each layer means.",
        "Because we keep the same instruments across visits, year-over-year comparisons catch subtle changes long before they become symptomatic.",
      ],
    },
    meta: {
      duration: "90 minutes",
      recovery: "None — dilation wears off in 3–4 hours",
      comfort: "Drops only; no needles, no touch",
      results: "Full report and digital images in your portal",
    },
    concerns: [
      {
        title: "Annual screening",
        body: "Catch refractive drift, early cataract, and elevated pressure before symptoms appear.",
      },
      {
        title: "Headaches & eye strain",
        body: "Often a binocular vision or accommodation issue — measurable with the right instruments.",
      },
      {
        title: "Family history of disease",
        body: "Glaucoma, macular degeneration, and diabetic eye disease are tracked with imaging baselines.",
      },
      {
        title: "Vision changes after 40",
        body: "Presbyopia, dry eye, and lens changes converge. We pull them apart.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Intake and history",
        body: "Twenty quiet minutes with a technician — medical history, medications, occupational visual demands, and any worry you'd like us to hold.",
      },
      {
        number: "02",
        title: "Refraction and imaging",
        body: "Auto- and manual refraction, OCT of the macula and optic nerve, corneal topography, and intraocular pressure with a non-contact tonometer.",
      },
      {
        number: "03",
        title: "Doctor consultation",
        body: "A board-certified ophthalmologist reviews every image with you, answers questions, and writes a plan.",
      },
      {
        number: "04",
        title: "Plan and portal",
        body: "All findings, images, and recommendations land in your secure portal before you reach the elevator.",
      },
    ],
    benefits: [
      { label: "Twelve diagnostic tests", body: "Far beyond the standard refraction-and-pressure visit." },
      { label: "Same-day imaging review", body: "OCT and topography read in front of you, not mailed two weeks later." },
      { label: "Annual comparison", body: "Side-by-side imaging tracks disease decades before it speaks." },
      { label: "No upselling", body: "We don't sell frames. The exam is the product." },
    ],
    expectations: [
      {
        heading: "Before",
        body: "Wear your current glasses or contacts. Bring sunglasses for the ride home — pupils stay dilated three to four hours.",
      },
      {
        heading: "During",
        body: "You'll move between four rooms. Nothing touches your eye except a single drop. Plan ninety minutes door-to-door.",
      },
      {
        heading: "After",
        body: "Reading and screens are blurry until dilation clears. Driving is fine for most people with sunglasses, but bring a companion if you're unsure.",
      },
    ],
    faqsKey: "exams",
    related: ["dry-eye-therapy", "glaucoma-care", "contact-lens-fitting"],
  },

  // ── 2. LASIK & Vision Correction ────────────────────────
  {
    slug: "lasik-vision-correction",
    title: "LASIK & Vision Correction",
    shortTitle: "LASIK",
    category: "Surgical",
    lede:
      "Bladeless femtosecond LASIK, performed by a single surgeon who has done it more than nine thousand times. The decision should be slow; the procedure is quick.",
    hero: {
      eyebrow: "Surgical — 12 min per eye",
      heading: "Wake up to a world",
      headingItalic: "in focus.",
      sub: "A two-laser procedure for nearsightedness, farsightedness, and astigmatism. Most patients see 20/20 the next morning.",
    },
    intro: {
      heading: "The mechanics of the procedure.",
      body: [
        "LASIK reshapes the cornea so light focuses precisely on the retina. We use the WaveLight EX500 and FS200 lasers — wavefront-optimized ablation and bladeless flap creation in a single climate-controlled suite.",
        "More important than the lasers is the candidacy workup. About one in four patients who consult with us is told a different procedure is safer. We will tell you the same.",
      ],
    },
    meta: {
      duration: "12 minutes per eye",
      recovery: "24 hours to functional, 1 week to refined",
      comfort: "Numbing drops; mild pressure for 30 seconds",
      results: "20/20 or better in 96% of our candidates",
    },
    concerns: [
      { title: "Myopia (nearsightedness)", body: "Corrected up to −10.00 D in eligible candidates." },
      { title: "Hyperopia (farsightedness)", body: "Treated up to +5.00 D depending on corneal anatomy." },
      { title: "Astigmatism", body: "Up to 6.00 D of regular astigmatism reshaped in a single session." },
      { title: "Contact lens fatigue", body: "The most common reason patients schedule a consult — comfort, not just vision." },
    ],
    process: [
      {
        number: "01",
        title: "Candidacy workup",
        body: "Three hours of imaging: Pentacam, epithelial mapping, dry eye assessment, and wavefront. We tell you yes, no, or 'consider an alternative.'",
      },
      {
        number: "02",
        title: "Surgical consultation",
        body: "Your surgeon — not a coordinator — reviews every image and walks you through outcomes, risks, and the day-of experience.",
      },
      {
        number: "03",
        title: "The procedure",
        body: "Twelve minutes of laser per eye. You stare at a green light; we do the rest. Awake, comfortable, both eyes the same day.",
      },
      {
        number: "04",
        title: "One-day, one-week, one-year",
        body: "Three included follow-ups in the first year. Lifetime enhancement guarantee for qualifying patients.",
      },
    ],
    benefits: [
      { label: "Bladeless and quiet", body: "Femtosecond flap creation — no blade, no clicks, 18-second exposure." },
      { label: "Wavefront-optimized", body: "The ablation profile is shaped to your unique corneal topography." },
      { label: "Single-surgeon promise", body: "The doctor who measured your eyes is the doctor who treats them." },
      { label: "Lifetime guarantee", body: "Free enhancement if your prescription drifts within five years, for life if you maintain annual exams." },
    ],
    expectations: [
      { heading: "Before", body: "Stop contact lens wear two weeks prior. No mascara or moisturizer the morning of." },
      { heading: "During", body: "You'll be in the laser suite about twenty minutes. The actual lasering is under sixty seconds per eye." },
      { heading: "After", body: "Goggles for a four-hour nap, drops for a week, and a follow-up the next morning. Most patients return to work in 48 hours." },
    ],
    faqsKey: "lasik",
    related: ["comprehensive-eye-exams", "dry-eye-therapy", "contact-lens-fitting"],
  },

  // ── 3. Cataract Surgery ────────────────────────────────
  {
    slug: "cataract-surgery",
    title: "Cataract Surgery",
    shortTitle: "Cataract",
    category: "Surgical",
    lede:
      "A fifteen-minute outpatient procedure that has restored more sight than any other operation in history — and a chance to also correct the prescription you've worn since childhood.",
    hero: {
      eyebrow: "Surgical — 15 min outpatient",
      heading: "Trade the cloud",
      headingItalic: "for clarity.",
      sub: "Modern cataract surgery replaces the eye's natural lens with a precision-engineered implant tuned to the life you want to live.",
    },
    intro: {
      heading: "More than removing a cloud.",
      body: [
        "Cataract is universal: by 75, more than half of people have one significant enough to affect daily life. The good news is that the procedure to remove it is also the best opportunity you may ever have to reduce your dependence on glasses.",
        "We offer the full lens spectrum — monofocal, extended depth-of-focus, trifocal, and toric — and we'll spend the time to match the implant to your reading habits, your driving, and your tolerance for compromise.",
      ],
    },
    meta: {
      duration: "15 minutes per eye, two-week gap",
      recovery: "1–3 days to functional vision",
      comfort: "Numbing drops; light oral sedation if desired",
      results: "98% achieve 20/40 or better, the legal driving standard",
    },
    concerns: [
      { title: "Cloudy or yellow vision", body: "Especially at night, with halos around headlights." },
      { title: "Glasses no longer help", body: "Frequent prescription changes that don't quite solve the blur." },
      { title: "Difficulty reading", body: "Trouble even with good light — a sign the lens has stiffened and clouded together." },
      { title: "Glare from oncoming traffic", body: "Often the first symptom patients accept as 'just getting older.'" },
    ],
    process: [
      { number: "01", title: "Biometry", body: "We measure the eye to a fraction of a millimeter using optical biometry — the foundation of implant accuracy." },
      { number: "02", title: "Implant consultation", body: "A focused conversation about the trade-offs between monofocal distance, blended monovision, and premium multifocal implants." },
      { number: "03", title: "Surgery day", body: "Fifteen minutes in the operating room, ninety minutes from arrival to home. You'll be awake but comfortable." },
      { number: "04", title: "The recovery", body: "Most patients see usable distance the next morning. Both eyes are typically done two weeks apart." },
    ],
    benefits: [
      { label: "Femtosecond-assisted option", body: "Laser precision for the capsulotomy and astigmatic correction when indicated." },
      { label: "Premium IOL portfolio", body: "Including Symfony, PanOptix, Vivity, and Toric options to address presbyopia and astigmatism." },
      { label: "Reduced glasses dependence", body: "Many premium-IOL patients see well at distance, intermediate, and near without correction." },
      { label: "Lifetime follow-up", body: "Your file stays open — annual checks of the implant and retina are included." },
    ],
    expectations: [
      { heading: "Before", body: "We'll stop blood thinners only if your prescribing physician agrees. No eating after midnight." },
      { heading: "During", body: "You'll see soft light and color during the fifteen-minute procedure. No pain, mild pressure for under a minute." },
      { heading: "After", body: "Eye shield for the first night, drops for two to four weeks, and follow-ups at one day, one week, and one month." },
    ],
    faqsKey: "cataract",
    related: ["comprehensive-eye-exams", "glaucoma-care", "retina-care"],
  },

  // ── 4. Glaucoma Care ────────────────────────────────────
  {
    slug: "glaucoma-care",
    title: "Glaucoma Care",
    shortTitle: "Glaucoma",
    category: "Therapeutic",
    lede:
      "Glaucoma is patient and quiet. So is our program. We use imaging, pressure trends, and minimally invasive surgery to keep your optic nerve unchanged for decades.",
    hero: {
      eyebrow: "Therapeutic — Ongoing care",
      heading: "Catch the quiet",
      headingItalic: "disease early.",
      sub: "OCT, visual fields, and a structured medication and surgical pathway. We protect the optic nerve before it ever announces itself.",
    },
    intro: {
      heading: "A disease measured in decades.",
      body: [
        "Glaucoma rarely hurts. It rarely blurs. It quietly thins the optic nerve over years, and by the time most patients notice their peripheral vision, the loss is permanent.",
        "Our program treats glaucoma the way oncologists treat slow-growing cancers — with imaging baselines, pressure trends, drops calibrated to your physiology, and minimally invasive surgical options when needed.",
      ],
    },
    meta: {
      duration: "60 min initial workup, 20 min follow-ups",
      recovery: "None for drops; 1 week for MIGS procedures",
      comfort: "Drops, laser, or minimally invasive surgery",
      results: "Stable optic nerve in 94% of patients in our program",
    },
    concerns: [
      { title: "Elevated eye pressure", body: "Pressures above 21 mmHg, or rising trends in any range — both deserve attention." },
      { title: "Family history of glaucoma", body: "First-degree relatives carry up to 4× the risk; we screen aggressively." },
      { title: "Thin corneas", body: "Discovered during your exam — a known risk factor we incorporate into your trend." },
      { title: "Suspicious optic nerve cupping", body: "Often picked up incidentally on a routine exam. Worth a deeper look." },
    ],
    process: [
      { number: "01", title: "Workup", body: "OCT of the optic nerve and ganglion cell layer, baseline visual field, pachymetry, and gonioscopy — the structural and functional baseline." },
      { number: "02", title: "Risk stratification", body: "We don't treat numbers; we treat people. Your pressure, anatomy, age, and family history all weigh in." },
      { number: "03", title: "Treatment ladder", body: "Drops first when warranted, selective laser trabeculoplasty as needed, and MIGS or filtering surgery for advanced cases." },
      { number: "04", title: "Follow-up cadence", body: "Visual field and OCT every six to twelve months for life. We compare to your own baseline, not population averages." },
    ],
    benefits: [
      { label: "Pristine baseline imaging", body: "Year-one OCT becomes the reference point for the rest of your life." },
      { label: "SLT before drops, when possible", body: "Selective laser trabeculoplasty can be first-line — fewer drops, fewer side effects." },
      { label: "MIGS expertise", body: "iStent, Hydrus, and goniotomy procedures combined with cataract surgery for compounded benefit." },
      { label: "Care coordination", body: "Your primary doctor sees every report. Diabetes and hypertension management is part of the conversation." },
    ],
    expectations: [
      { heading: "Before", body: "Bring all current drops and the bottles. Allow ninety minutes for the first workup." },
      { heading: "During", body: "Most steps are imaging-based and contact-free. The visual field test takes about ten minutes." },
      { heading: "After", body: "A written plan with target pressure, follow-up timing, and any new prescriptions. Reports go to your primary." },
    ],
    faqsKey: "glaucoma",
    related: ["comprehensive-eye-exams", "cataract-surgery", "retina-care"],
  },

  // ── 5. Dry Eye Therapy ──────────────────────────────────
  {
    slug: "dry-eye-therapy",
    title: "Dry Eye Therapy",
    shortTitle: "Dry Eye",
    category: "Therapeutic",
    lede:
      "Tear film disease is a moving target. We diagnose its three sub-types separately and treat each with the right tool — meibomian gland expression, IPL, prescription drops, or punctal occlusion.",
    hero: {
      eyebrow: "Therapeutic — Multi-modal",
      heading: "Treat the cause,",
      headingItalic: "not the symptom.",
      sub: "Tear film imaging, meibography, osmolarity testing — and the right blend of in-office and home therapy for your specific sub-type.",
    },
    intro: {
      heading: "Three diseases under one name.",
      body: [
        "Dry eye is at least three different conditions — aqueous deficient, evaporative, and inflammatory — and most patients have a blend. Lubricating drops alone help fewer than half.",
        "We start with diagnostics — osmolarity, MMP-9, meibography, tear film breakup time — and then build a treatment plan that matches your sub-type. Most patients feel meaningful improvement within four to six weeks.",
      ],
    },
    meta: {
      duration: "60 min workup, 30 min follow-ups",
      recovery: "None for in-office procedures",
      comfort: "Topical, comfortable, no needles",
      results: "82% report symptom relief at 12 weeks",
    },
    concerns: [
      { title: "Burning and grit", body: "Often worse at the end of the day or in air-conditioned spaces." },
      { title: "Fluctuating vision", body: "Sharp one moment, blurry the next — a hallmark of unstable tear film." },
      { title: "Contact lens intolerance", body: "Lenses that used to be comfortable are no longer wearable past mid-day." },
      { title: "Watery eyes paradox", body: "Counter-intuitive: reflex tearing is often a symptom of underlying dryness." },
    ],
    process: [
      { number: "01", title: "Comprehensive workup", body: "Tear osmolarity, MMP-9 inflammatory marker, meibography of the glands, and tear film breakup imaging." },
      { number: "02", title: "Sub-type classification", body: "Aqueous-deficient, evaporative, or mixed — the protocol is different for each." },
      { number: "03", title: "Layered therapy", body: "Lid hygiene, prescription drops (Restasis, Cequa, Xiidra), in-office meibomian expression, IPL, or punctal plugs as indicated." },
      { number: "04", title: "Six-week reassessment", body: "We measure again — osmolarity, meibography, symptoms — and adjust before committing to long-term therapy." },
    ],
    benefits: [
      { label: "Objective measurement", body: "We don't guess by symptoms — we measure tear film and inflammation." },
      { label: "In-office procedures", body: "Meibomian gland expression and IPL when conservative care isn't enough." },
      { label: "Coordinated with surgery", body: "Optimizing tear film before LASIK or cataract surgery dramatically improves outcomes." },
      { label: "Honest cadence", body: "Some patients need quarterly visits; many need only annual. We tell you which you are." },
    ],
    expectations: [
      { heading: "Before", body: "Avoid eye drops the morning of testing — they distort the osmolarity reading." },
      { heading: "During", body: "No needles, no biopsies. The most uncomfortable step is a faint tickle from the osmolarity probe." },
      { heading: "After", body: "A written protocol with your specific drops, lid regimen, and in-office cadence. Improvement is usually felt around week four." },
    ],
    faqsKey: "dryEye",
    related: ["comprehensive-eye-exams", "lasik-vision-correction", "contact-lens-fitting"],
  },

  // ── 6. Pediatric Eye Care ───────────────────────────────
  {
    slug: "pediatric-eye-care",
    title: "Pediatric Eye Care",
    shortTitle: "Pediatric",
    category: "Specialty",
    lede:
      "Vision develops until about age eight — and quietly, in only one eye at a time. We screen, patch, treat amblyopia, and manage strabismus with patience and a room full of toys.",
    hero: {
      eyebrow: "Specialty — Ages 6 mo – 18 yr",
      heading: "Catch the small",
      headingItalic: "while it's still small.",
      sub: "Amblyopia, strabismus, refractive screening, and myopia management — delivered in a room designed for children, not for adults.",
    },
    intro: {
      heading: "A different kind of exam room.",
      body: [
        "Children don't read eye charts the way adults do. Our pediatric room uses pictures, animations, and trained technicians who know the difference between a tired four-year-old and a four-year-old with refractive amblyopia.",
        "We focus on the conditions that develop before age eight, when the visual pathway is still plastic. Amblyopia caught at five is fully reversible. At nine, it usually isn't.",
      ],
    },
    meta: {
      duration: "45 minutes",
      recovery: "None",
      comfort: "Play-based; cycloplegic drops when needed",
      results: "Amblyopia treatment success > 90% under age 7",
    },
    concerns: [
      { title: "Squinting or head tilting", body: "Subtle posture clues that one eye is doing more work than the other." },
      { title: "Crossed or wandering eye", body: "Especially after age 4 — should be evaluated promptly." },
      { title: "School performance changes", body: "Vision is often the unrecognized variable behind reading struggles." },
      { title: "Family history of myopia", body: "Myopia management protocols can slow progression by 50% in eligible children." },
    ],
    process: [
      { number: "01", title: "Play-based screening", body: "Cards, lights, and animations — your child won't realize they're being tested." },
      { number: "02", title: "Cycloplegic refraction", body: "Drops that relax accommodation reveal the true prescription. Done only when clinically needed." },
      { number: "03", title: "Treatment plan", body: "Glasses, patching, atropine drops, or vision therapy — calibrated to your child's age and motivation." },
      { number: "04", title: "Cadence visits", body: "Every three to six months until visual development stabilizes around age 8." },
    ],
    benefits: [
      { label: "Pediatric-trained technicians", body: "The exam is run by people who do this every day, not adults with kid props." },
      { label: "Myopia management program", body: "Low-dose atropine, MiSight contact lenses, and orthokeratology — we offer the full toolkit." },
      { label: "Calm space", body: "Separate waiting area with books, a low couch, and a slightly different smell than the surgical floor." },
      { label: "School-aware reporting", body: "Letters to schools, IEP teams, and pediatricians written in plain language." },
    ],
    expectations: [
      { heading: "Before", body: "Bring previous prescriptions if any. A favorite stuffed animal is welcome." },
      { heading: "During", body: "Plan forty-five minutes. If cycloplegic drops are needed, add twenty minutes for them to take effect." },
      { heading: "After", body: "Drops blur near vision for 24 hours. School and screens are fine; reading homework can wait a day." },
    ],
    faqsKey: "pediatric",
    related: ["comprehensive-eye-exams", "contact-lens-fitting"],
  },

  // ── 7. Retina Care ──────────────────────────────────────
  {
    slug: "retina-care",
    title: "Retina Care",
    shortTitle: "Retina",
    category: "Specialty",
    lede:
      "OCT angiography, intravitreal injections, and surgical referral when warranted. The retina is the back of the camera — when it fails, everything in front of it stops mattering.",
    hero: {
      eyebrow: "Specialty — Medical retina",
      heading: "The most precious",
      headingItalic: "tissue we treat.",
      sub: "Macular degeneration, diabetic eye disease, vein occlusions, and retinal tears — diagnosed with OCT-A and managed with the right cadence of imaging and injections.",
    },
    intro: {
      heading: "Imaging is everything.",
      body: [
        "The retina is one cell layer thick. A change of fifty microns can be the difference between watching television and giving up reading. We image it at three-micron resolution.",
        "Our medical retina program treats the most common diseases — AMD, diabetic retinopathy, retinal vein occlusions — and coordinates with surgical retinal specialists for detachments and macular holes.",
      ],
    },
    meta: {
      duration: "45–60 min imaging visits",
      recovery: "Minimal for imaging; 24 hr for injections",
      comfort: "Topical anesthetic for injections",
      results: "Stable or improved vision in 87% of AMD patients at 2 years",
    },
    concerns: [
      { title: "Sudden distortion", body: "Straight lines that look bent — a possible sign of macular fluid. Same-day urgent." },
      { title: "Floaters with flashes", body: "Could indicate a retinal tear. Always evaluated within 24 hours." },
      { title: "Diabetic eye disease", body: "Annual screening is essential; OCT-A finds neovascularization before bleeding." },
      { title: "Age-related macular degeneration", body: "Family history doubles risk; early detection radically changes outcomes." },
    ],
    process: [
      { number: "01", title: "OCT and OCT-A", body: "Three-dimensional imaging of every retinal layer and the blood vessels feeding them." },
      { number: "02", title: "Diagnosis and staging", body: "Dry vs. wet AMD, mild vs. proliferative diabetic retinopathy — staging guides everything that follows." },
      { number: "03", title: "Treatment", body: "Intravitreal anti-VEGF injections (Eylea, Vabysmo) on a treat-and-extend protocol; laser when indicated." },
      { number: "04", title: "Monitoring", body: "OCT every four to twelve weeks during active treatment, every six months during stable phases." },
    ],
    benefits: [
      { label: "OCT-A in every retina visit", body: "Non-invasive angiography that replaces most dye-injection scans." },
      { label: "Treat-and-extend protocols", body: "Personalized injection intervals — most patients reach 12-week intervals within two years." },
      { label: "Coordinated medical care", body: "Diabetes-related findings go directly to your endocrinologist and primary." },
      { label: "Surgical retina partnership", body: "Established referral relationships when detachment surgery or membrane peeling is needed." },
    ],
    expectations: [
      { heading: "Before", body: "Bring all systemic medications, especially diabetes therapies. Plan for dilation each visit." },
      { heading: "During", body: "Imaging is contact-free. Injections, when needed, take under five minutes including anesthetic." },
      { heading: "After", body: "Mild floaters or a small bubble after injection — both resolve within 24 hours. Reading is fine the same evening." },
    ],
    faqsKey: "retina",
    related: ["comprehensive-eye-exams", "cataract-surgery", "glaucoma-care"],
  },

  // ── 8. Contact Lens Fitting ─────────────────────────────
  {
    slug: "contact-lens-fitting",
    title: "Contact Lens Fitting",
    shortTitle: "Contacts",
    category: "Diagnostic",
    lede:
      "From first-time soft lenses to scleral lenses for keratoconus — a fitting that begins with corneal topography and ends with comfort you can actually wear all day.",
    hero: {
      eyebrow: "Diagnostic — 90 min fit",
      heading: "Lenses that disappear",
      headingItalic: "on the eye.",
      sub: "Topography-driven fitting, dry-eye optimization, and a thirty-day comfort guarantee. We refit at no charge if the first design doesn't earn its place.",
    },
    intro: {
      heading: "A fit, not a sale.",
      body: [
        "Most contact-lens problems aren't problems with contact lenses — they're problems with the fit. We start with corneal topography, tear film assessment, and lid anatomy, and only then choose the lens design.",
        "We dispense soft daily, soft monthly, multifocal, toric, scleral, and orthokeratology (overnight) designs. We're not aligned to any manufacturer and we don't carry inventory pressure.",
      ],
    },
    meta: {
      duration: "90 minutes initial, 30 min follow-up",
      recovery: "Same day",
      comfort: "Trial lens for thirty days",
      results: "97% of new wearers comfortable past 10 hours",
    },
    concerns: [
      { title: "First-time wearer", body: "We teach insertion, removal, and a hygiene routine that takes under two minutes." },
      { title: "Comfort failure", body: "Lenses that used to work now don't — often a tear film issue, sometimes a lid issue." },
      { title: "Astigmatism or presbyopia", body: "Toric and multifocal lenses are sophisticated; the fit determines everything." },
      { title: "Keratoconus or post-LASIK ectasia", body: "Scleral lenses can restore 20/20 vision when glasses can't." },
    ],
    process: [
      { number: "01", title: "Corneal topography", body: "We map your cornea before we pick a lens. The fit is based on geometry, not guesswork." },
      { number: "02", title: "Tear film assessment", body: "If the tear film won't support a lens, we treat that first. Otherwise the fit will fail." },
      { number: "03", title: "Trial and adapt", body: "You leave with a trial pair. We see you again in two to four weeks with the lens still on the eye." },
      { number: "04", title: "Annual review", body: "Lens material, hygiene, and ocular surface checked yearly — included in your contact lens fee." },
    ],
    benefits: [
      { label: "Topography-driven", body: "Especially critical for toric and irregular cornea fits." },
      { label: "Brand-neutral", body: "We choose the lens; we don't sell the brand." },
      { label: "Scleral and orthokeratology", body: "Specialty designs for keratoconus, post-surgical eyes, and myopia management." },
      { label: "Comfort guarantee", body: "Free refit within 30 days if the lens doesn't pass an 'all-day wear' test." },
    ],
    expectations: [
      { heading: "Before", body: "Don't wear contacts for at least four hours before the fitting. Bring your current lenses." },
      { heading: "During", body: "Plan ninety minutes — most of it is imaging and instruction, not waiting." },
      { heading: "After", body: "You'll leave wearing the trial pair. We'll text-check on day three and see you again at three weeks." },
    ],
    faqsKey: "contactLens",
    related: ["comprehensive-eye-exams", "dry-eye-therapy", "pediatric-eye-care"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}

export function generateServiceStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}
