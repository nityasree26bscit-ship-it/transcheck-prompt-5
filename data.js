// Icon library (inline crisp SVG paths)
window.ICONS = {
  baby: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"></circle><path d="M5 20a7 7 0 0 1 14 0"></path><path d="M12 3c1 0 2 .6 2 1.5"></path></svg>`,
  rings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="14" r="5"></circle><circle cx="15" cy="10" r="5"></circle></svg>`,
  cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`,
  idCard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"></rect><circle cx="8" cy="11" r="2"></circle><path d="M5.5 16a2.5 2.5 0 0 1 5 0"></path><line x1="14" y1="10" x2="19" y2="10"></line><line x1="14" y1="14" x2="17" y2="14"></line></svg>`,
  scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"></path><path d="M5 7h14"></path><path d="m2 15 3-8 3 8a3 3 0 0 1-6 0Z"></path><path d="m16 15 3-8 3 8a3 3 0 0 1-6 0Z"></path><path d="M8 21h8"></path></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>`,
  plane: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg>`,
  briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"></rect><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"></path><path d="M2 13h20"></path></svg>`,
  stamp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20h14"></path><path d="M19 16H5a2 2 0 0 1 2-2h2V9a3 3 0 0 1 6 0v5h2a2 2 0 0 1 2 2Z"></path></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`
};

window.SERVICES = [
  {
    id: "certified",
    title: "Certified Translation",
    badge: "Most Popular",
    badgeClass: "badge-blue",
    icon: "shield",
    iconClass: "icon-blue",
    description: "Includes a signed Certificate of Translation Accuracy accepted by immigration offices, embassies, and universities.",
    turnaround: "2–3 business days",
    price: "From $25 / page",
    searchTerm: "Certified"
  },
  {
    id: "notarised",
    title: "Notarised Translation",
    badge: "Official Seal",
    badgeClass: "badge-indigo",
    icon: "stamp",
    iconClass: "icon-indigo",
    description: "Translator affidavit signed and stamped in the presence of a licensed notary public for courts and legal filings.",
    turnaround: "3–4 business days",
    price: "From $40 / page",
    searchTerm: "Notarised"
  },
  {
    id: "express",
    title: "Express 24-Hour Service",
    badge: "Priority",
    badgeClass: "badge-amber",
    icon: "bolt",
    iconClass: "icon-amber",
    description: "Dedicated senior linguist and expedited QA review when you have an urgent visa, court, or admission deadline.",
    turnaround: "Within 24 hours",
    price: "+$18 express fee",
    searchTerm: "express"
  },
  {
    id: "multilingual",
    title: "Apostille & Legalisation Prep",
    badge: "International",
    badgeClass: "badge-teal",
    icon: "globe",
    iconClass: "icon-teal",
    description: "Formatting and sworn-translation preparation aligned with Hague Apostille and consular verification guidelines.",
    turnaround: "3–5 business days",
    price: "From $45 / doc",
    searchTerm: "Sworn"
  }
];

window.CATEGORIES = [
  {
    id: "birth",
    name: "Birth Certificates",
    group: "civil",
    icon: "baby",
    colorClass: "icon-blue",
    badgeClass: "badge-blue",
    description: "Long-form, short-form, and hospital birth records formatted accurately for citizenship, passport, and visa applications.",
    turnaround: "1–2 days",
    startingPrice: "$25",
    examples: ["Long-form Birth Cert", "Short-form Record", "Hospital Certificate"]
  },
  {
    id: "marriage",
    name: "Marriage Certificates",
    group: "civil",
    icon: "rings",
    colorClass: "icon-rose",
    badgeClass: "badge-rose",
    description: "Civil marriage certificates, licenses, and divorce decrees translated with verified seal and registry details.",
    turnaround: "1–2 days",
    startingPrice: "$28",
    examples: ["Marriage Certificate", "Marriage License", "Divorce Decree"]
  },
  {
    id: "education",
    name: "Educational Certificates",
    group: "academic",
    icon: "cap",
    colorClass: "icon-amber",
    badgeClass: "badge-amber",
    description: "University degrees, high school diplomas, academic transcripts, and course grading scales for global admissions.",
    turnaround: "2–3 days",
    startingPrice: "$30",
    examples: ["University Diploma", "Academic Transcript", "Degree Certificate"]
  },
  {
    id: "identity",
    name: "Identity Documents",
    group: "identity",
    icon: "idCard",
    colorClass: "icon-teal",
    badgeClass: "badge-teal",
    description: "Government-issued photo IDs including passports, national ID cards, driver's licences, and residence permits.",
    turnaround: "24–48 hrs",
    startingPrice: "$22",
    examples: ["Passport", "National ID Card", "Driver's Licence"]
  },
  {
    id: "legal",
    name: "Legal Documents",
    group: "legal",
    icon: "scale",
    colorClass: "icon-indigo",
    badgeClass: "badge-indigo",
    description: "Sworn and notarised translations for powers of attorney, affidavits, court orders, and binding contracts.",
    turnaround: "2–4 days",
    startingPrice: "$40",
    examples: ["Power of Attorney", "Court Order", "Affidavit"]
  },
  {
    id: "clearance",
    name: "Police & Background Records",
    group: "legal",
    icon: "shield",
    colorClass: "icon-emerald",
    badgeClass: "badge-emerald",
    description: "Police clearance certificates, criminal background checks, and good conduct letters required for residency.",
    turnaround: "1–2 days",
    startingPrice: "$27",
    examples: ["Police Clearance", "Good Conduct Letter", "Background Check"]
  },
  {
    id: "immigration",
    name: "Immigration & Travel Records",
    group: "other",
    icon: "plane",
    colorClass: "icon-slate",
    badgeClass: "badge-slate",
    description: "Visa stamps, entry/exit logs, sponsorship letters, and travel permits translated cleanly for border authorities.",
    turnaround: "1–2 days",
    startingPrice: "$25",
    examples: ["Visa Approval", "Entry/Exit Record", "Travel Permit"]
  },
  {
    id: "employment",
    name: "Employment & Financial Records",
    group: "other",
    icon: "briefcase",
    colorClass: "icon-blue",
    badgeClass: "badge-blue",
    description: "Tax returns, bank statements, payslips, and employment verification letters for mortgages and work permits.",
    turnaround: "2–3 days",
    startingPrice: "$32",
    examples: ["Bank Statement", "Tax Return", "Employment Letter"]
  }
];

window.DOCUMENTS = [
  // Birth Certificates
  {
    id: "birth-long",
    title: "Long-Form Birth Certificate",
    categoryId: "birth",
    description: "Full civil registry birth certificate listing parents' names, hospital details, and official registrar seals.",
    certification: "Certified",
    turnaround: "1–2 business days",
    expressAvailable: true,
    price: 25,
    popular: true,
    keywords: ["dob", "date of birth", "newborn", "vital record", "civil registry", "citizenship", "uscis", "birth"],
    acceptedBy: ["Embassies", "Immigration Offices", "Passport Agencies"],
    requirements: ["Clear scan or photo of both front and back", "Ensure stamps and handwritten notes are legible", "Include any apostille page if attached"]
  },
  {
    id: "birth-short",
    title: "Short-Form Birth Certificate",
    categoryId: "birth",
    description: "Summary extract of birth registration confirming name, date, and place of birth for routine filings.",
    certification: "Certified",
    turnaround: "24–48 hours",
    expressAvailable: true,
    price: 22,
    popular: false,
    keywords: ["extract", "dob", "short birth", "abbreviated", "vital record"],
    acceptedBy: ["Schools", "DMV / Licensing Offices", "Employers"],
    requirements: ["High-resolution PDF or JPG scan", "Verify spelling matches passport", "Specify target country format"]
  },
  {
    id: "birth-hospital",
    title: "Hospital Birth Record / Certificate",
    categoryId: "birth",
    description: "Medical facility birth confirmation sheet used when the official civil certificate is pending.",
    certification: "Certified",
    turnaround: "2 business days",
    expressAvailable: true,
    price: 28,
    popular: false,
    keywords: ["hospital", "delivery", "maternity", "newborn record", "infant"],
    acceptedBy: ["Civil Registries", "Consulates", "Insurance Providers"],
    requirements: ["Clear photo showing hospital letterhead", "Doctor's signature must be visible", "Include mother and child full names"]
  },

  // Marriage Certificates
  {
    id: "marriage-cert",
    title: "Official Marriage Certificate",
    categoryId: "marriage",
    description: "Government-issued marriage record with spouse details, registration number, officiant signature, and stamps.",
    certification: "Certified",
    turnaround: "1–2 business days",
    expressAvailable: true,
    price: 28,
    popular: true,
    keywords: ["wedding", "spouse", "husband", "wife", "marital status", "family visa", "green card", "marriage"],
    acceptedBy: ["Immigration Services", "Embassies", "Banks & Insurers"],
    requirements: ["Scan all pages including marginal annotations", "Confirm exact transliteration of both spouses' names", "Include registrar seal in frame"]
  },
  {
    id: "marriage-license",
    title: "Marriage License Application",
    categoryId: "marriage",
    description: "Official authorisation record permitting a couple to legally marry in a domestic or foreign jurisdiction.",
    certification: "Notarised",
    turnaround: "2–3 business days",
    expressAvailable: true,
    price: 36,
    popular: false,
    keywords: ["license", "wedding permit", "civil union", "registry office", "fiance"],
    acceptedBy: ["City Halls", "Foreign Consulates", "Family Courts"],
    requirements: ["Submit complete signed form", "Keep clerk file numbers uncropped", "Select notarised option if requested by county"]
  },
  {
    id: "divorce-decree",
    title: "Divorce Decree / Dissolution Order",
    categoryId: "marriage",
    description: "Final court judgment legally ending a marriage, required for remarriage or updated civil records.",
    certification: "Notarised",
    turnaround: "2–4 business days",
    expressAvailable: true,
    price: 42,
    popular: false,
    keywords: ["divorce", "dissolution", "separation", "court decree", "remarriage", "single status"],
    acceptedBy: ["Family Courts", "Immigration Offices", "Civil Registries"],
    requirements: ["Upload every page of the final judgment", "Include judge's stamp and filing date", "Highlight any name-change clauses"]
  },

  // Educational Certificates
  {
    id: "edu-diploma",
    title: "University Diploma / Degree Certificate",
    categoryId: "education",
    description: "Bachelor's, Master's, or Doctoral degree award certificate preserving official titles, honours, and university seals.",
    certification: "Certified",
    turnaround: "1–2 business days",
    expressAvailable: true,
    price: 30,
    popular: true,
    keywords: ["degree", "diploma", "bachelor", "master", "phd", "graduation", "university", "college", "study visa"],
    acceptedBy: ["Universities", "Credential Evaluators (WES)", "Employers"],
    requirements: ["Include both Latin and native-language versions if issued", "Ensure embossed university seal is visible", "Provide preferred name spelling"]
  },
  {
    id: "edu-transcript",
    title: "Academic Transcript / Marksheet",
    categoryId: "education",
    description: "Course-by-course academic record with grades, credits, GPA, and grading legend formatted in clean tables.",
    certification: "Certified",
    turnaround: "2–3 business days",
    expressAvailable: true,
    price: 34,
    popular: true,
    keywords: ["transcript", "marksheet", "grades", "gpa", "credits", "school report", "semester", "marks"],
    acceptedBy: ["Universities", "WES / ECE", "Scholarship Boards"],
    requirements: ["Upload front and back (grading key is often on reverse)", "Include all semesters sequentially", "Keep table columns crisp and readable"]
  },
  {
    id: "edu-highschool",
    title: "High School / Secondary Certificate",
    categoryId: "education",
    description: "Secondary school completion certificate, matriculation record, or board exam results for undergraduate entry.",
    certification: "Certified",
    turnaround: "1–2 business days",
    expressAvailable: true,
    price: 26,
    popular: false,
    keywords: ["high school", "secondary", "matric", "a-levels", "baccalaureate", "12th grade", "10th grade"],
    acceptedBy: ["Colleges", "Vocational Institutes", "Immigration Offices"],
    requirements: ["Scan all subjects and final percentages", "Ensure board stamp is clear", "Mention if a notarised copy is needed"]
  },

  // Identity Documents
  {
    id: "id-passport",
    title: "Passport Bio & Stamp Pages",
    categoryId: "identity",
    description: "Official translation of passport identity page, renewal endorsements, and entry/exit visa stamps.",
    certification: "Certified",
    turnaround: "24 hours",
    expressAvailable: true,
    price: 22,
    popular: true,
    keywords: ["passport", "travel document", "bio page", "mrz", "id", "identification", "nationality"],
    acceptedBy: ["Banks", "Embassies", "Government Portals"],
    requirements: ["Include the full two-page spread", "Ensure MRZ code at the bottom is readable", "Attach stamped pages if required for residency"]
  },
  {
    id: "id-national",
    title: "National ID Card",
    categoryId: "identity",
    description: "Front-and-back translation of government-issued identity cards with photo, serial number, and issue authority.",
    certification: "Certified",
    turnaround: "24–48 hours",
    expressAvailable: true,
    price: 22,
    popular: false,
    keywords: ["national id", "identity card", "citizen card", "aadhaar", "cedula", "dni", "id card"],
    acceptedBy: ["KYC / Banks", "Immigration", "Employers"],
    requirements: ["Upload both front and reverse sides", "Do not crop barcode or hologram edges", "Avoid glare over printed fields"]
  },
  {
    id: "id-drivers",
    title: "Driver's Licence",
    categoryId: "identity",
    description: "Certified translation of foreign driving licences including vehicle classes, restrictions, and expiry dates.",
    certification: "Certified",
    turnaround: "24 hours",
    expressAvailable: true,
    price: 24,
    popular: false,
    keywords: ["driver", "driving license", "licence", "dmv", "car rental", "permit", "vehicle"],
    acceptedBy: ["DMV / Licensing Bureaus", "Car Rental Agencies", "Insurers"],
    requirements: ["Scan both front and back sides", "Ensure vehicle class table is clear", "Verify date format (DD/MM vs MM/DD)"]
  },

  // Legal Documents
  {
    id: "legal-poa",
    title: "Power of Attorney (POA)",
    categoryId: "legal",
    description: "Legal authorisation granting an agent power to act on property, financial, or personal legal matters abroad.",
    certification: "Notarised",
    turnaround: "2–3 business days",
    expressAvailable: true,
    price: 44,
    popular: true,
    keywords: ["poa", "attorney", "authorization", "proxy", "notary", "delegate", "property", "legal"],
    acceptedBy: ["Notaries", "Property Registries", "Courts & Law Firms"],
    requirements: ["Upload signed or draft POA document", "Confirm legal names of grantor and agent", "Select notarised or sworn certificate as instructed"]
  },
  {
    id: "legal-court",
    title: "Court Order / Judgment",
    categoryId: "legal",
    description: "Official translation of civil, criminal, or family court rulings with exact docket numbers and clerk certifications.",
    certification: "Sworn",
    turnaround: "3–4 business days",
    expressAvailable: true,
    price: 48,
    popular: false,
    keywords: ["court", "judgment", "ruling", "verdict", "custody", "subpoena", "docket", "litigation"],
    acceptedBy: ["Courts", "Immigration Attorneys", "Government Agencies"],
    requirements: ["Provide complete multi-page order", "Include clerk stamp and certification seal", "Clarify preferred terminology if represented by counsel"]
  },
  {
    id: "legal-affidavit",
    title: "Sworn Affidavit / Declaration",
    categoryId: "legal",
    description: "Written statement of fact made under oath, commonly required for support letters, name changes, or legal disputes.",
    certification: "Notarised",
    turnaround: "2 business days",
    expressAvailable: true,
    price: 38,
    popular: false,
    keywords: ["affidavit", "sworn statement", "declaration", "oath", "name change", "statutory"],
    acceptedBy: ["Courts", "Consulates", "Universities"],
    requirements: ["Include notary jurat/stamp page", "Keep paragraph numbering intact", "Check exact spelling of declarant name"]
  },
  {
    id: "legal-contract",
    title: "Commercial / Lease Contract",
    categoryId: "legal",
    description: "Accurate translation of rental agreements, service contracts, and NDAs preserving clause numbering and obligations.",
    certification: "Certified",
    turnaround: "3–5 business days",
    expressAvailable: true,
    price: 45,
    popular: false,
    keywords: ["contract", "agreement", "lease", "rental", "nda", "terms", "clause", "business"],
    acceptedBy: ["Law Firms", "Corporate Legal", "Landlords"],
    requirements: ["Upload editable PDF or clean scan", "Include schedules and addendums", "Note any preferred glossary terms"]
  },

  // Police & Background Records
  {
    id: "clear-police",
    title: "Police Clearance Certificate (PCC)",
    categoryId: "clearance",
    description: "Official certificate confirming absence of criminal record, required for long-term visas and permanent residency.",
    certification: "Certified",
    turnaround: "1–2 business days",
    expressAvailable: true,
    price: 27,
    popular: false,
    keywords: ["police", "pcc", "criminal record", "clearance", "background", "character certificate"],
    acceptedBy: ["Immigration Offices", "Embassies", "Licensing Boards"],
    requirements: ["Scan full document with barcode/QR code", "Verify issuing police authority name", "Keep issuance date clearly visible"]
  },
  {
    id: "clear-conduct",
    title: "Certificate of Good Conduct",
    categoryId: "clearance",
    description: "Government-issued vetting letter confirming clean civil and legal standing for overseas work or study.",
    certification: "Sworn",
    turnaround: "2 business days",
    expressAvailable: true,
    price: 30,
    popular: false,
    keywords: ["good conduct", "vetting", "criminal check", "integrity", "residency"],
    acceptedBy: ["Foreign Ministries", "Healthcare Employers", "Consulates"],
    requirements: ["Upload original colour scan", "Include embossed or ink stamp", "Confirm destination country requirements"]
  },

  // Immigration & Travel Records
  {
    id: "imm-visa",
    title: "Visa Approval & Residence Permit",
    categoryId: "immigration",
    description: "Translation of residency cards, visa stickers, and approval notices for banking, housing, and school enrollment.",
    certification: "Certified",
    turnaround: "24–48 hours",
    expressAvailable: true,
    price: 25,
    popular: false,
    keywords: ["visa", "residence permit", "green card", "work permit", "immigration", "sticker", "brp"],
    acceptedBy: ["Banks", "Universities", "Employers"],
    requirements: ["Scan front and back of permit card", "Ensure permit number and expiry date are legible", "Include accompanying approval letter if needed"]
  },
  {
    id: "imm-travel",
    title: "Entry / Exit Movement Record",
    categoryId: "immigration",
    description: "Border agency travel history report documenting arrival and departure dates for citizenship residency calculations.",
    certification: "Certified",
    turnaround: "2 business days",
    expressAvailable: true,
    price: 29,
    popular: false,
    keywords: ["travel history", "entry", "exit", "border", "stamps", "citizenship", "movement"],
    acceptedBy: ["Immigration Attorneys", "Citizenship Offices", "Tax Advisors"],
    requirements: ["Provide all pages chronologically", "Note desired date format (YYYY-MM-DD)", "Keep port codes intact"]
  },

  // Employment & Financial Records
  {
    id: "emp-bank",
    title: "Bank Statement / Proof of Funds",
    categoryId: "employment",
    description: "Financial statements showing account balances and transactions formatted accurately for visa and mortgage reviews.",
    certification: "Certified",
    turnaround: "2 business days",
    expressAvailable: true,
    price: 32,
    popular: false,
    keywords: ["bank", "statement", "proof of funds", "financial", "mortgage", "balance", "account"],
    acceptedBy: ["Visa Officers", "Mortgage Lenders", "Universities"],
    requirements: ["Include bank header and account holder name", "Redact sensitive card digits only if allowed by recipient", "Preserve original currency symbols"]
  },
  {
    id: "emp-tax",
    title: "Tax Return / Assessment Notice",
    categoryId: "employment",
    description: "Annual income tax filings and official revenue assessment summaries translated with exact numeric verification.",
    certification: "Certified",
    turnaround: "2–3 business days",
    expressAvailable: true,
    price: 35,
    popular: false,
    keywords: ["tax", "return", "income", "irs", "hmrc", "revenue", "assessment", "fiscal"],
    acceptedBy: ["Immigration Offices", "Lenders", "Accountants"],
    requirements: ["Submit complete tax year PDF", "Include official revenue agency stamp", "Flag any supplemental schedules"]
  },
  {
    id: "emp-letter",
    title: "Employment Verification Letter",
    categoryId: "employment",
    description: "Official HR letter confirming job title, tenure, salary, and employment status for visas or tenancy checks.",
    certification: "Certified",
    turnaround: "24–48 hours",
    expressAvailable: true,
    price: 26,
    popular: false,
    keywords: ["employment", "job", "hr letter", "salary", "reference", "work", "experience letter"],
    acceptedBy: ["Embassies", "Landlords", "Credential Boards"],
    requirements: ["Must be on company letterhead", "Include HR signature and contact info", "Specify target language spelling of company name"]
  },
  {
    id: "emp-payslip",
    title: "Salary Slip / Payslip",
    categoryId: "employment",
    description: "Monthly or biweekly earnings statement showing gross pay, deductions, and net income for official verification.",
    certification: "Certified",
    turnaround: "24–48 hours",
    expressAvailable: true,
    price: 24,
    popular: false,
    keywords: ["payslip", "pay stub", "salary", "wages", "payroll", "earnings"],
    acceptedBy: ["Visa Centres", "Banks", "Rental Agencies"],
    requirements: ["Upload clear PDF per pay period", "Keep employer tax ID legible", "Ensure currency codes match original"]
  }
];
