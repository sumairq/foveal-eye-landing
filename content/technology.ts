export interface Equipment {
  slug: string;
  name: string;
  shortName: string;
  manufacturer: string;
  purpose: string;
  description: string;
  usedFor: string[];
  category: "Imaging" | "Diagnostic" | "Surgical" | "Therapeutic";
}

export const equipment: Equipment[] = [
  {
    slug: "oct-spectralis",
    name: "Heidelberg Spectralis OCT-2",
    shortName: "OCT",
    manufacturer: "Heidelberg Engineering",
    purpose: "Cross-sectional retinal imaging at micron resolution",
    description:
      "Spectral-domain optical coherence tomography that captures the retina, optic nerve, and anterior segment in three-micron axial detail. Pattern-tracked acquisition allows year-over-year comparison of the exact same retinal locations.",
    usedFor: ["Macular degeneration", "Diabetic retinopathy", "Glaucoma", "Annual screening"],
    category: "Imaging",
  },
  {
    slug: "oct-angiography",
    name: "Optovue Solix OCT-A",
    shortName: "OCT-A",
    manufacturer: "Optovue / Visionix",
    purpose: "Dye-free angiography of retinal microvasculature",
    description:
      "Optical coherence tomography angiography images retinal and choroidal blood vessels without intravenous fluorescein. Replaces traditional dye studies for the majority of macular and diabetic evaluations.",
    usedFor: ["Neovascular AMD", "Diabetic eye disease", "Vein occlusions"],
    category: "Imaging",
  },
  {
    slug: "pentacam",
    name: "Pentacam HR",
    shortName: "Pentacam",
    manufacturer: "Oculus",
    purpose: "Three-dimensional corneal topography and tomography",
    description:
      "Rotating Scheimpflug imaging maps the anterior and posterior corneal surfaces, pachymetry, and anterior chamber depth in a single scan. The foundation of refractive surgery candidacy and complex contact lens fitting.",
    usedFor: ["LASIK candidacy", "Keratoconus screening", "Toric IOL planning", "Scleral lens design"],
    category: "Imaging",
  },
  {
    slug: "wavelight-ex500",
    name: "WaveLight EX500 Excimer Laser",
    shortName: "EX500",
    manufacturer: "Alcon",
    purpose: "Wavefront-optimized corneal ablation",
    description:
      "500-Hz excimer laser with active multi-dimensional eye tracking and wavefront-optimized ablation profiles. Ablation rate is fast enough to minimize stromal hydration shifts.",
    usedFor: ["LASIK", "PRK", "Refractive enhancement"],
    category: "Surgical",
  },
  {
    slug: "wavelight-fs200",
    name: "WaveLight FS200 Femtosecond Laser",
    shortName: "FS200",
    manufacturer: "Alcon",
    purpose: "Bladeless corneal flap creation",
    description:
      "Femtosecond laser that creates a precise corneal flap in approximately six seconds. Eliminates the microkeratome and the variability associated with mechanical flap creation.",
    usedFor: ["LASIK flap creation", "Femtosecond-assisted cataract"],
    category: "Surgical",
  },
  {
    slug: "centurion-vision",
    name: "Centurion Vision System",
    shortName: "Centurion",
    manufacturer: "Alcon",
    purpose: "Phacoemulsification for cataract surgery",
    description:
      "Active fluidics phacoemulsification platform with intraoperative aberrometry integration via ORA. Maintains stable anterior chamber dynamics for the most efficient cataract removal.",
    usedFor: ["Cataract surgery", "Premium IOL implantation"],
    category: "Surgical",
  },
  {
    slug: "iolmaster-700",
    name: "IOLMaster 700",
    shortName: "IOLMaster",
    manufacturer: "Zeiss",
    purpose: "Optical biometry for implant calculation",
    description:
      "Swept-source optical biometry that measures axial length, corneal curvature, anterior chamber depth, and lens thickness in a single capture. Drives sub-millimeter implant accuracy.",
    usedFor: ["Cataract surgery planning", "Refractive lens exchange"],
    category: "Diagnostic",
  },
  {
    slug: "humphrey-3",
    name: "Humphrey Field Analyzer 3",
    shortName: "HFA",
    manufacturer: "Zeiss",
    purpose: "Standard automated perimetry",
    description:
      "The reference standard for visual field testing in glaucoma. Our protocol uses both 24-2 and 10-2 strategies for advanced disease, with year-over-year guided progression analysis.",
    usedFor: ["Glaucoma monitoring", "Neuro-ophthalmic disease"],
    category: "Diagnostic",
  },
  {
    slug: "lipiview-ii",
    name: "LipiView II / LipiScan",
    shortName: "LipiView",
    manufacturer: "Johnson & Johnson Vision",
    purpose: "Meibomian gland imaging and tear film interferometry",
    description:
      "Dynamic meibography and tear film lipid layer measurement. The basis for diagnosing evaporative dry eye and guiding in-office thermal pulsation therapy.",
    usedFor: ["Dry eye diagnosis", "Pre-LASIK assessment", "Contact lens evaluation"],
    category: "Diagnostic",
  },
];
