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
      "Clinical learning across general pediatrics, nephrology, gastroenterology, PICO, NICO, and HDU, with additional exposure to the minor OT.",
    kind: "clinical",
  },
  {
    organization: "Bahawal Victoria Hospital",
    role: "Student intern · Accident & Emergency",
    period: "March 2026 · 1 month",
    location: "Bahawalpur, Pakistan",
    description:
      "Completed a full-time, one-month internship in the Accident and Emergency department.",
    kind: "clinical",
  },
];

export const leadershipExperience: Experience[] = [
  {
    organization: "OSIG, Khyber Medical College",
    role: "Campus ambassador",
    period: "October 2026 — Present",
    location: "Peshawar, Pakistan",
    description: "",
    kind: "leadership",
  },
  {
    organization: "Surgery Interest Group (SIG), RMU",
    role: "Campus ambassador",
    period: "July 2026 — Present",
    location: "Rawalpindi, Pakistan",
    description: "",
    kind: "leadership",
  },
  {
    organization: "Shifa e Noor Eye Care Foundation",
    role: "Volunteer · Free medical and OPD camp",
    period: "February 2026",
    location: "Wah Cantonment, Pakistan",
    description: "",
    kind: "community",
  },
  {
    organization: "Meta-Analysis Bootcamp",
    role: "Campus ambassador",
    period: "January 2026 — Present",
    location: "Wah Cantonment, Pakistan",
    description: "",
    kind: "leadership",
  },
  {
    organization: "Wah Medical College",
    role: "Academic representative",
    period: "December 2025 — Present",
    location: "Wah Cantonment, Pakistan",
    description: "",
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
  {
    organization: "Air University",
    role: "Medical student",
    period: "February 2023 — May 2025",
    location: "Karachi, Pakistan",
    description: "",
    kind: "academic",
  },
];

export const education = [
  {
    institution: "Wah Medical College",
    degree: "Bachelor of Medicine and Bachelor of Surgery (MBBS)",
    detail: "National University of Medical Sciences (NUMS)",
    period: "April 2025 — November 2027",
    current: true,
  },
  {
    institution: "Fazaia Ruth Pfau Medical College · Air University",
    degree: "MBBS studies",
    detail: "",
    period: "February 2023 — October 2025",
    current: false,
  },
  {
    institution: "Sadiq Public School",
    degree: "F.Sc. Pre-Medical",
    detail: "",
    period: "February 2018 — March 2020",
    current: false,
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
