export interface Experience {
  organization: string;
  role: string;
  period: string;
  location: string;
  description: string;
  kind: "clinical" | "leadership" | "community" | "academic";
}

export const clinicalExperience: Experience[] = [
  {
    organization: "Shaukat Khanum Memorial Cancer Hospital & Research Centre",
    role: "Clinical elective · Surgical Oncology (Orthopedic Oncology)",
    period: "September 2026 · 15 days",
    location: "Lahore, Pakistan",
    description:
      "Rotations through OPD, operating theatre, and ward, with supervised exposure to patient assessment, perioperative care, procedures, and multidisciplinary case discussions.",
    kind: "clinical",
  },
  {
    organization: "Combined Military Hospital (CMH)",
    role: "Pediatrics observership",
    period: "July 2026 · 1 month",
    location: "Rawalpindi, Pakistan",
    description:
      "Clinical learning across PICU, NICU, HDU, general pediatrics, nephrology, gastroenterology, and the minor OT. Took part in assessment, patient care, and case discussions; received a letter of recommendation.",
    kind: "clinical",
  },
  {
    organization: "Bahawal Victoria Hospital",
    role: "Student intern · Accident & Emergency",
    period: "March 2026 · 1 month",
    location: "Bahawalpur, Pakistan",
    description:
      "Completed a one-month Accident & Emergency internship, gaining supervised experience in history taking, examination, CPR/BLS, suturing, IV access, phlebotomy, catheter/NG/OG tube insertion, and wound care.",
    kind: "clinical",
  },
];

export const leadershipExperience: Experience[] = [
  {
    organization: "OSIG, Khyber Medical College",
    role: "Campus ambassador",
    period: "October 2026 — Present",
    location: "Peshawar, Pakistan",
    description: "Represented the Oncology Student Interest Group and supported student engagement.",
    kind: "leadership",
  },
  {
    organization: "Surgery Interest Group (SIG), RMU",
    role: "Campus ambassador",
    period: "July 2026 — Present",
    location: "Rawalpindi, Pakistan",
    description: "Represented the Surgery Interest Group and promoted multidisciplinary student engagement.",
    kind: "leadership",
  },
  {
    organization: "Shifa e Noor Eye Care Foundation",
    role: "Volunteer · Free medical and OPD camp",
    period: "February 2026",
    location: "Wah Cantonment, Pakistan",
    description: "Supported a free medical and OPD camp for underprivileged patients.",
    kind: "community",
  },
  {
    organization: "Meta-Analysis Bootcamp",
    role: "Campus ambassador",
    period: "January 2026 — Present",
    location: "Wah Cantonment, Pakistan",
    description: "Promoted the bootcamp and handled outreach and registration at Wah Medical College.",
    kind: "leadership",
  },
  {
    organization: "Wah Medical College",
    role: "Academic representative",
    period: "December 2025 — Present",
    location: "Wah Cantonment, Pakistan",
    description: "Elected class representative coordinating academic matters between students and faculty.",
    kind: "leadership",
  },
  {
    organization: "ILFE Welfare Society",
    role: "Volunteer · Rehabilitation and medical camp",
    period: "November 2025",
    location: "Hasan Abdal, Pakistan",
    description:
      "Volunteered at a free rehabilitation and medical camp for children with autism and children from underserved communities.",
    kind: "community",
  },
];

export const education = [
  {
    institution: "Wah Medical College",
    degree: "Bachelor of Medicine and Bachelor of Surgery (MBBS)",
    detail: "Affiliated with National University of Medical Sciences (NUMS), Rawalpindi",
    period: "Final year · 5th year",
    current: true,
  },
] as const;

export const conferencePresentations = [
  {
    title: "Poster presentation",
    event: "21st Annual Research Center Conference",
    organization: "King Fahad Medical City, Riyadh",
    period: "27–28 January 2027",
    detail: "Abstract accepted · Presentation ID 170",
  },
  {
    title: "Model presentation",
    event: "ANATCON 2024 · 9th International Conference of Anatomy",
    organization: "Karachi, Pakistan",
    period: "April 2024",
    detail: "",
  },
] as const;

export const scholarshipsAndAwards = [
  {
    title: "Merit-Based Scholarship",
    organization: "Wah Medical College",
    period: "2024",
  },
  {
    title: "Need-Based Scholarship",
    organization: "Wah Medical College",
    period: "2024",
  },
] as const;

export const conferencesAndCourses = [
  "Mastering External Ventricular Drain Management in the Perioperative Period · Aga Khan University · April 2026 · 1 AMA PRA Category 1 credit",
  "Flood Disaster Treatment MasterClass · Aga Khan University · April 2026 · 3 AMA PRA Category 1 credits",
  "Critical Care Essentials for Nurses & Allied Health Staff · Aga Khan University · Online",
  "Conference on the Uses of AI in Medical Sciences · Wah Medical College · April 2025 · 18 CME hours",
] as const;

export const publications = [
  {
    type: "Systematic review & meta-analysis",
    title:
      "Low-dose combination antihypertensive therapy versus standard therapy in adults with hypertension",
    authors:
      "Ali M, Marofi M, Zehra M, Ahmed MU",
    journal: "BMC Cardiovascular Disorders",
    detail: "2026 · Volume 26 · Issue 1",
    doi: "https://doi.org/10.1186/s12872-026-06712-w",
  },
] as const;

export const clinicalSkills = [
  "History taking",
  "Clinical examination",
  "CPR / BLS",
  "Suturing",
  "IV access",
  "Phlebotomy",
  "Wound care",
  "Internal medicine",
];
