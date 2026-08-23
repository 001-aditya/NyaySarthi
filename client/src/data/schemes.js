export const mockSchemes = [
  {
    id: "pmay",
    name: "PM Awas Yojana (Gramin)",
    description: "Financial assistance for eligible rural households to support housing construction.",
    eligibility: "Likely Eligible",
    reason: "Profile matches income and location criteria based on available information.",
    checks: ["Uttar Pradesh", "Annual income ₹1.8L", "Rural family"],
    missing: [],
    documents: ["Aadhaar card", "Income certificate", "Land ownership documents", "Bank account details"],
    source: "Ministry of Rural Development",
    sourceSection: "PMAY-G Guidelines, Section 3"
  },
  {
    id: "ujjwala",
    name: "Ujjwala Yojana",
    description: "LPG connection support for eligible households under the BPL category.",
    eligibility: "May Be Eligible",
    reason: "Income criteria may be met, but applicant gender and BPL status need verification.",
    checks: ["Uttar Pradesh", "Income requirement"],
    missing: ["BPL card status", "Female applicant confirmation"],
    documents: ["BPL card", "Aadhaar card", "Bank account passbook", "Passport-size photo"],
    source: "Ministry of Petroleum & Natural Gas",
    sourceSection: "PMUY Guidelines, Eligibility"
  },
  {
    id: "pmkisan",
    name: "PM-KISAN",
    description: "Income support of ₹6,000 per year for eligible landholding farmer families.",
    eligibility: "More Information Needed",
    reason: "Landholding and farmer status details are required to assess eligibility.",
    checks: [],
    missing: ["Landholding status", "Farmer registration details", "Family income declaration"],
    documents: ["Land records", "Aadhaar card", "Bank account details", "Farmer ID if available"],
    source: "Department of Agriculture",
    sourceSection: "PM-KISAN Operational Guidelines"
  }
];
