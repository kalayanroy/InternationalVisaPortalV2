import { BookOpen, Laptop, Heart, Plane, FileText, CreditCard, Languages, DollarSign, GraduationCap, Camera, TrendingUp } from "lucide-react";

export interface University {
  name: string;
  location: string;
  code: string;
  ranking: string;
  fees: string;
  color: string;
  codeColor: string;
  universityLogo: string;
}

export interface Course {
  title: string;
  duration: string;
  tuition: string;
  ielts: string;
  icon: any;
}

export interface CountryData {
  code: string;
  name: string;
  universities: string;
  description: string;
  route: string;
  heroImage: string;
  flagImage?: string;
  popularCourses: Course[];
  topUniversities: University[];
  admissionRequirements: Array<{
    title: string;
    description: string;
    icon: any;
  }>;
  costs: {
    tuition: string;
    living: string;
    total: string;
  };
  visaRequirements: string[];
  workPermit: string;
  postStudyWork: string;
}

// Additional countries with basic data structure
const additionalCountries = [
  "denmark", "dubai", "hungary", "india", "germany", "france", "new-zealand", 
  "japan", "south-korea", "malaysia", "norway", "poland", "qatar", "sweden"
];

// Generate basic country data for additional countries
const generateBasicCountryData = (countryKey: string, countryInfo: any): CountryData => {
  const defaultCourses: Course[] = [
    {
      title: "Bachelor of Business",
      duration: "3-4 Years",
      tuition: "Contact for fees",
      ielts: "6.0-6.5 Overall",
      icon: BookOpen,
    },
    {
      title: "Master of Technology",
      duration: "1-2 Years", 
      tuition: "Contact for fees",
      ielts: "6.5-7.0 Overall",
      icon: Laptop,
    },
    {
      title: "Healthcare Programs",
      duration: "2-6 Years",
      tuition: "Contact for fees", 
      ielts: "6.5-7.5 Overall",
      icon: Heart,
    },
    {
      title: "Hospitality Management",
      duration: "1-3 Years",
      tuition: "Contact for fees",
      ielts: "6.0-6.5 Overall",
      icon: Plane,
    },
  ];

  const defaultUniversities: University[] = [
    {
      name: `${countryInfo.name} National University`,
      location: `${countryInfo.name}`,
      code: "UNI1",
      ranking: "Top 100",
      fees: "Contact for fees",
      color: "bg-blue-50 border-blue-200",
      codeColor: "bg-blue-500 text-white",
      universityLogo: "/assets/1.png",
    },
    {
      name: `${countryInfo.name} Technical Institute`,
      location: `${countryInfo.name}`,
      code: "UNI2", 
      ranking: "Top 200",
      fees: "Contact for fees",
      color: "bg-green-50 border-green-200",
      codeColor: "bg-green-500 text-white",
      universityLogo: "/assets/2.png",
    },
    {
      name: `${countryInfo.name} Business School`,
      location: `${countryInfo.name}`,
      code: "UNI3",
      ranking: "Top 300",
      fees: "Contact for fees", 
      color: "bg-purple-50 border-purple-200",
      codeColor: "bg-purple-500 text-white",
      universityLogo: "/assets/3.png",
    }
  ];

  const defaultAdmissionReqs = [
    {
      title: "Academic Transcripts",
      description: "Official academic records",
      icon: FileText,
    },
    {
      title: "English Proficiency",
      description: "IELTS/TOEFL scores",
      icon: Languages,
    },
    {
      title: "Financial Proof",
      description: "Proof of funds",
      icon: DollarSign,
    },
    {
      title: "Valid Passport",
      description: "Current passport copy",
      icon: CreditCard,
    },
    {
      title: "Statement of Purpose",
      description: "Personal statement",
      icon: FileText,
    },
    {
      title: "Health Certificate",
      description: "Medical examination",
      icon: Heart,
    },
    {
      title: "Recommendation Letters",
      description: "Academic references",
      icon: GraduationCap,
    },
    {
      title: "Passport Photos",
      description: "Recent photos",
      icon: Camera,
    },
  ];

  return {
    code: countryInfo.code,
    name: countryInfo.name,
    universities: countryInfo.universities,
    description: countryInfo.description,
    route: `/country/${countryKey}`,
    heroImage: "/assets/Hero_page_3.jpg",
    popularCourses: defaultCourses,
    topUniversities: defaultUniversities,
    admissionRequirements: defaultAdmissionReqs,
    costs: {
      tuition: "Contact for details",
      living: "Contact for details", 
      total: "Contact for details"
    },
    visaRequirements: [
      "Student visa application",
      "Letter of acceptance",
      "Financial support proof",
      "Health examination",
      "Background check"
    ],
    workPermit: "Contact for work permit details",
    postStudyWork: "Contact for post-study work information"
  };
};

export const countriesData: Record<string, CountryData> = {
  "australia": {
    code: "AU",
    name: "Australia",
    universities: "43+ Universities",
    description: "World-class education with excellent post-study work opportunities",
    route: "/australia-universities",
    heroImage: "/assets/Australia.png",
    popularCourses: [
      {
        title: "Bachelor of Business Administration",
        duration: "3 Years",
        tuition: "$28,000 AUD/year",
        ielts: "6.0 Overall (5.5 minimum)",
        icon: BookOpen,
      },
      {
        title: "Master of Information Technology",
        duration: "2 Years",
        tuition: "$32,000 AUD/year",
        ielts: "6.5 Overall",
        icon: Laptop,
      },
      {
        title: "Bachelor of Nursing",
        duration: "3 Years",
        tuition: "$33,000 AUD/year",
        ielts: "7.0 Overall (7.0 minimum)",
        icon: Heart,
      },
      {
        title: "Diploma of Hospitality Management",
        duration: "1-2 Years",
        tuition: "$18,000 AUD/year",
        ielts: "5.5 Overall",
        icon: Plane,
      },
    ],
    topUniversities: [
      {
        name: "Australian National University",
        location: "Canberra, ACT",
        code: "ANU",
        ranking: "#27",
        fees: "$47,000+ AUD/year",
        color: "bg-blue-50 border-blue-200",
        codeColor: "bg-blue-500 text-white",
        universityLogo: "data:image/png;base64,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",
      },
      {
        name: "Bond University",
        location: "Gold Coast, QLD",
        code: "BU",
        ranking: "#451-500",
        fees: "$52,000+ AUD/year",
        color: "bg-purple-50 border-purple-200",
        codeColor: "bg-purple-500 text-white",
        universityLogo: "/assets/BondUniversity.jpg",
      },
      {
        name: "Charles Darwin University",
        location: "Darwin, NT",
        code: "CDU",
        ranking: "#651-700",
        fees: "$28,000+ AUD/year",
        color: "bg-green-50 border-green-200",
        codeColor: "bg-green-500 text-white",
        universityLogo: "/assets/CDU.jpg",
      },
    ],
    admissionRequirements: [
      {
        title: "Academic Transcripts",
        description: "Completed academic records",
        icon: FileText,
      },
      {
        title: "Valid Passport",
        description: "Current passport copy",
        icon: CreditCard,
      },
      {
        title: "English Proficiency",
        description: "IELTS, PTE, or TOEFL",
        icon: Languages,
      },
      {
        title: "Financial Proof",
        description: "Sufficient funds evidence",
        icon: DollarSign,
      },
      {
        title: "Statement of Purpose",
        description: "Personal statement (SOP)",
        icon: FileText,
      },
      {
        title: "GTE Statement",
        description: "Genuine Temporary Entrant",
        icon: GraduationCap,
      },
      {
        title: "Health Cover",
        description: "OSHC Insurance",
        icon: Heart,
      },
      {
        title: "Passport Photos",
        description: "Recent passport-size photos",
        icon: Camera,
      },
    ],
    costs: {
      tuition: "$25,000 - $55,000 AUD/year",
      living: "$21,000 - $26,000 AUD/year",
      total: "$46,000 - $81,000 AUD/year"
    },
    visaRequirements: [
      "Student visa (subclass 500)",
      "Genuine Temporary Entrant (GTE) statement",
      "Overseas Student Health Cover (OSHC)",
      "Financial capacity evidence",
      "English language proficiency"
    ],
    workPermit: "20 hours/week during studies, full-time during breaks",
    postStudyWork: "2-4 years depending on qualification level"
  },

  "china": {
    code: "CN",
    name: "China",
    universities: "15+ Universities",
    description: "China offers affordable education with rapid economic growth",
    route: "/china-universities",
    heroImage: "/assets/Hero_page_3.jpg",
    popularCourses: [
      {
        title: "Bachelor of Chinese Language",
        duration: "4 Years",
        tuition: "$3,000 - $10,000 USD/year",
        ielts: "HSK Level 4 or IELTS 6.0",
        icon: Languages,
      },
      {
        title: "Master of Business Administration",
        duration: "2-3 Years",
        tuition: "$8,000 - $25,000 USD/year",
        ielts: "HSK Level 5 or IELTS 6.5",
        icon: BookOpen,
      },
      {
        title: "Bachelor of Medicine",
        duration: "6 Years",
        tuition: "$6,000 - $12,000 USD/year",
        ielts: "IELTS 6.5 Overall",
        icon: Heart,
      },
      {
        title: "Master of Engineering",
        duration: "2-3 Years",
        tuition: "$4,000 - $8,000 USD/year",
        ielts: "HSK Level 4 or IELTS 6.0",
        icon: Laptop,
      },
    ],
    topUniversities: [
      {
        name: "Tsinghua University",
        location: "Beijing",
        code: "THU",
        ranking: "#17",
        fees: "$8,000 - $15,000 USD/year",
        color: "bg-purple-50 border-purple-200",
        codeColor: "bg-purple-500 text-white",
        universityLogo: "/assets/1.png",
      },
      {
        name: "Peking University",
        location: "Beijing",
        code: "PKU",
        ranking: "#12",
        fees: "$6,000 - $12,000 USD/year",
        color: "bg-red-50 border-red-200",
        codeColor: "bg-red-500 text-white",
        universityLogo: "/assets/2.png",
      },
      {
        name: "Fudan University",
        location: "Shanghai",
        code: "FDU",
        ranking: "#40",
        fees: "$5,000 - $10,000 USD/year",
        color: "bg-blue-50 border-blue-200",
        codeColor: "bg-blue-500 text-white",
        universityLogo: "/assets/3.png",
      },
      {
        name: "Shanghai Jiao Tong University",
        location: "Shanghai",
        code: "SJTU",
        ranking: "#46",
        fees: "$6,000 - $11,000 USD/year",
        color: "bg-green-50 border-green-200",
        codeColor: "bg-green-500 text-white",
        universityLogo: "/assets/4.png",
      },
      {
        name: "Zhejiang University",
        location: "Hangzhou",
        code: "ZJU",
        ranking: "#42",
        fees: "$5,500 - $9,500 USD/year",
        color: "bg-yellow-50 border-yellow-200",
        codeColor: "bg-yellow-500 text-white",
        universityLogo: "/assets/5.png",
      },
      {
        name: "University of Science and Technology",
        location: "Hefei",
        code: "USTC",
        ranking: "#89",
        fees: "$4,000 - $8,000 USD/year",
        color: "bg-indigo-50 border-indigo-200",
        codeColor: "bg-indigo-500 text-white",
        universityLogo: "/assets/6.png",
      }
    ],
    admissionRequirements: [
      {
        title: "Academic Transcripts",
        description: "Completed academic records",
        icon: FileText,
      },
      {
        title: "Valid Passport",
        description: "Current passport copy",
        icon: CreditCard,
      },
      {
        title: "Chinese Proficiency",
        description: "HSK Level 4-6 or English IELTS",
        icon: Languages,
      },
      {
        title: "Financial Proof",
        description: "Bank statements and sponsorship",
        icon: DollarSign,
      },
      {
        title: "Statement of Purpose",
        description: "Personal statement and study plan",
        icon: FileText,
      },
      {
        title: "Health Certificate",
        description: "Medical examination report",
        icon: Heart,
      },
      {
        title: "Recommendation Letters",
        description: "2-3 academic recommendations",
        icon: GraduationCap,
      },
      {
        title: "Passport Photos",
        description: "Recent passport-size photos",
        icon: Camera,
      },
    ],
    costs: {
      tuition: "$3,000 - $25,000 USD/year",
      living: "$3,000 - $8,000 USD/year",
      total: "$6,000 - $33,000 USD/year"
    },
    visaRequirements: [
      "X1 or X2 student visa",
      "JW202 or JW201 form from Chinese university",
      "Health certificate and physical examination",
      "No criminal record certificate",
      "Financial proof of support"
    ],
    workPermit: "Part-time work with university permission",
    postStudyWork: "Limited work opportunities, focus on academic exchange"
  },

  "usa": {
    code: "US",
    name: "United States",
    universities: "50+ Universities",
    description: "Home to world's top universities with cutting-edge research opportunities",
    route: "/usa-universities",
    heroImage: "/assets/Hero_page_4.jpg",
    popularCourses: [
      {
        title: "Master of Business Administration",
        duration: "2 Years",
        tuition: "$50,000 - $80,000 USD/year",
        ielts: "7.0 Overall (6.5 minimum)",
        icon: BookOpen,
      },
      {
        title: "Master of Computer Science",
        duration: "2 Years",
        tuition: "$45,000 - $75,000 USD/year",
        ielts: "6.5 Overall",
        icon: Laptop,
      },
      {
        title: "Bachelor of Engineering",
        duration: "4 Years",
        tuition: "$35,000 - $60,000 USD/year",
        ielts: "6.5 Overall",
        icon: TrendingUp,
      },
      {
        title: "Master of Public Health",
        duration: "2 Years",
        tuition: "$40,000 - $65,000 USD/year",
        ielts: "7.0 Overall",
        icon: Heart,
      },
    ],
    topUniversities: [
      {
        name: "Harvard University",
        location: "Cambridge, MA",
        code: "HU",
        ranking: "#2",
        fees: "$70,000+ USD/year",
        color: "bg-red-50 border-red-200",
        codeColor: "bg-red-600 text-white",
        universityLogo: "/assets/1.png",
      },
      {
        name: "Stanford University",
        location: "Stanford, CA",
        code: "SU",
        ranking: "#3",
        fees: "$68,000+ USD/year",
        color: "bg-green-50 border-green-200",
        codeColor: "bg-green-600 text-white",
        universityLogo: "/assets/2.png",
      },
      {
        name: "MIT",
        location: "Cambridge, MA",
        code: "MIT",
        ranking: "#1",
        fees: "$65,000+ USD/year",
        color: "bg-blue-50 border-blue-200",
        codeColor: "bg-blue-600 text-white",
        universityLogo: "/assets/3.png",
      }
    ],
    admissionRequirements: [
      {
        title: "Academic Transcripts",
        description: "Official transcripts from all institutions",
        icon: FileText,
      },
      {
        title: "Standardized Tests",
        description: "SAT/ACT for undergrad, GRE/GMAT for grad",
        icon: GraduationCap,
      },
      {
        title: "English Proficiency",
        description: "TOEFL iBT or IELTS scores",
        icon: Languages,
      },
      {
        title: "Financial Documents",
        description: "I-20 form and financial support proof",
        icon: DollarSign,
      },
      {
        title: "Statement of Purpose",
        description: "Personal essay and goals",
        icon: FileText,
      },
      {
        title: "Letters of Recommendation",
        description: "2-3 academic/professional references",
        icon: GraduationCap,
      },
      {
        title: "Valid Passport",
        description: "Passport valid for 6+ months",
        icon: CreditCard,
      },
      {
        title: "Application Fee",
        description: "Non-refundable application fee",
        icon: DollarSign,
      },
    ],
    costs: {
      tuition: "$30,000 - $80,000 USD/year",
      living: "$15,000 - $25,000 USD/year",
      total: "$45,000 - $105,000 USD/year"
    },
    visaRequirements: [
      "F-1 student visa",
      "I-20 form from SEVP-approved school",
      "SEVIS fee payment",
      "Financial proof for full program duration",
      "Intent to return to home country"
    ],
    workPermit: "20 hours/week on-campus, limited off-campus with authorization",
    postStudyWork: "12 months OPT (Optional Practical Training), 24-month STEM extension available"
  },

  "canada": {
    code: "CA",
    name: "Canada",
    universities: "25+ Universities",
    description: "Excellent education with pathway to permanent residency",
    route: "/canada-universities",
    heroImage: "/assets/Hero_page_5.jpg",
    popularCourses: [
      {
        title: "Master of Engineering",
        duration: "2 Years",
        tuition: "$25,000 - $35,000 CAD/year",
        ielts: "6.5 Overall (6.0 minimum)",
        icon: Laptop,
      },
      {
        title: "Bachelor of Business",
        duration: "4 Years",
        tuition: "$22,000 - $30,000 CAD/year",
        ielts: "6.5 Overall",
        icon: BookOpen,
      },
      {
        title: "Diploma in Healthcare",
        duration: "2 Years",
        tuition: "$18,000 - $25,000 CAD/year",
        ielts: "6.5 Overall",
        icon: Heart,
      },
      {
        title: "Certificate in Hospitality",
        duration: "1 Year",
        tuition: "$15,000 - $20,000 CAD/year",
        ielts: "6.0 Overall",
        icon: Plane,
      },
    ],
    topUniversities: [
      {
        name: "University of Toronto",
        location: "Toronto, ON",
        code: "UT",
        ranking: "#18",
        fees: "$30,000+ CAD/year",
        color: "bg-blue-50 border-blue-200",
        codeColor: "bg-blue-500 text-white",
        universityLogo: "/assets/1.png",
      },
      {
        name: "McGill University",
        location: "Montreal, QC",
        code: "MU",
        ranking: "#24",
        fees: "$28,000+ CAD/year",
        color: "bg-red-50 border-red-200",
        codeColor: "bg-red-500 text-white",
        universityLogo: "/assets/2.png",
      },
      {
        name: "University of British Columbia",
        location: "Vancouver, BC",
        code: "UBC",
        ranking: "#34",
        fees: "$32,000+ CAD/year",
        color: "bg-green-50 border-green-200",
        codeColor: "bg-green-500 text-white",
        universityLogo: "/assets/3.png",
      }
    ],
    admissionRequirements: [
      {
        title: "Academic Transcripts",
        description: "Official transcripts and certificates",
        icon: FileText,
      },
      {
        title: "English Proficiency",
        description: "IELTS, TOEFL, or CELPIP scores",
        icon: Languages,
      },
      {
        title: "Statement of Purpose",
        description: "Letter of intent and study plan",
        icon: FileText,
      },
      {
        title: "Financial Proof",
        description: "Proof of funds for tuition and living",
        icon: DollarSign,
      },
      {
        title: "Valid Passport",
        description: "Valid passport copy",
        icon: CreditCard,
      },
      {
        title: "Letters of Recommendation",
        description: "Academic or professional references",
        icon: GraduationCap,
      },
      {
        title: "Medical Exam",
        description: "Health examination if required",
        icon: Heart,
      },
      {
        title: "Police Clearance",
        description: "Criminal background check",
        icon: FileText,
      },
    ],
    costs: {
      tuition: "$15,000 - $40,000 CAD/year",
      living: "$12,000 - $18,000 CAD/year",
      total: "$27,000 - $58,000 CAD/year"
    },
    visaRequirements: [
      "Study permit",
      "Letter of acceptance from DLI",
      "Proof of financial support",
      "Medical exam (if required)",
      "Police certificate (if required)"
    ],
    workPermit: "20 hours/week during studies, full-time during breaks",
    postStudyWork: "1-3 years Post-Graduation Work Permit (PGWP)"
  },

  "uk": {
    code: "GB",
    name: "United Kingdom",
    universities: "35+ Universities",
    description: "Historic universities with world-renowned academic excellence",
    route: "/uk-universities",
    heroImage: "/assets/Hero_page_6.jpg",
    popularCourses: [
      {
        title: "Master of Business Administration",
        duration: "1 Year",
        tuition: "£25,000 - £45,000/year",
        ielts: "7.0 Overall (6.5 minimum)",
        icon: BookOpen,
      },
      {
        title: "Master of Computer Science",
        duration: "1 Year",
        tuition: "£20,000 - £35,000/year",
        ielts: "6.5 Overall",
        icon: Laptop,
      },
      {
        title: "Bachelor of Medicine",
        duration: "5-6 Years",
        tuition: "£35,000 - £50,000/year",
        ielts: "7.5 Overall (7.0 minimum)",
        icon: Heart,
      },
      {
        title: "Master of Engineering",
        duration: "1 Year",
        tuition: "£22,000 - £38,000/year",
        ielts: "6.5 Overall",
        icon: TrendingUp,
      },
    ],
    topUniversities: [
      {
        name: "University of Oxford",
        location: "Oxford, England",
        code: "OX",
        ranking: "#4",
        fees: "£35,000+ GBP/year",
        color: "bg-blue-50 border-blue-200",
        codeColor: "bg-blue-600 text-white",
        universityLogo: "/assets/1.png",
      },
      {
        name: "University of Cambridge",
        location: "Cambridge, England",
        code: "CAM",
        ranking: "#3",
        fees: "£32,000+ GBP/year",
        color: "bg-green-50 border-green-200",
        codeColor: "bg-green-600 text-white",
        universityLogo: "/assets/2.png",
      },
      {
        name: "Imperial College London",
        location: "London, England",
        code: "ICL",
        ranking: "#6",
        fees: "£30,000+ GBP/year",
        color: "bg-purple-50 border-purple-200",
        codeColor: "bg-purple-600 text-white",
        universityLogo: "/assets/3.png",
      }
    ],
    admissionRequirements: [
      {
        title: "Academic Transcripts",
        description: "Official academic records",
        icon: FileText,
      },
      {
        title: "English Proficiency",
        description: "IELTS or TOEFL scores",
        icon: Languages,
      },
      {
        title: "Personal Statement",
        description: "UCAS personal statement",
        icon: FileText,
      },
      {
        title: "Reference Letters",
        description: "Academic references",
        icon: GraduationCap,
      },
      {
        title: "Financial Proof",
        description: "Maintenance funds evidence",
        icon: DollarSign,
      },
      {
        title: "Valid Passport",
        description: "Current passport",
        icon: CreditCard,
      },
      {
        title: "TB Test",
        description: "Tuberculosis test (if required)",
        icon: Heart,
      },
      {
        title: "CAS Number",
        description: "Confirmation of Acceptance for Studies",
        icon: FileText,
      },
    ],
    costs: {
      tuition: "£15,000 - £50,000 GBP/year",
      living: "£12,000 - £18,000 GBP/year",
      total: "£27,000 - £68,000 GBP/year"
    },
    visaRequirements: [
      "Student visa (Tier 4)",
      "CAS from licensed sponsor",
      "Financial requirements met",
      "English language requirement",
      "Academic Technology Approval Scheme (if applicable)"
    ],
    workPermit: "20 hours/week during term, full-time during holidays",
    postStudyWork: "2 years Graduate Route visa"
  },

  // Additional countries from user data
  "denmark": generateBasicCountryData("denmark", {
    code: "DK",
    name: "Denmark",
    universities: "15+ Universities",
    description: "Denmark offers high-quality education with focus on innovation"
  }),

  "dubai": generateBasicCountryData("dubai", {
    code: "AE",
    name: "Dubai",
    universities: "15+ Universities",
    description: "Dubai offers modern education in a tax-free environment with excellent business opportunities"
  }),

  "hungary": generateBasicCountryData("hungary", {
    code: "HU",
    name: "Hungary",
    universities: "15+ Universities",
    description: "Hungary offers affordable European education with strong programs in medicine and engineering"
  }),

  "india": generateBasicCountryData("india", {
    code: "IN",
    name: "India",
    universities: "15+ Universities",
    description: "India offers affordable education with strong technical programs and rich cultural experiences"
  }),

  "germany": generateBasicCountryData("germany", {
    code: "DE",
    name: "Germany",
    universities: "18+ Universities",
    description: "World-class engineering and research programs"
  }),

  "france": generateBasicCountryData("france", {
    code: "FR",
    name: "France",
    universities: "12+ Universities",
    description: "Excellence in business and luxury management"
  }),

  "new-zealand": generateBasicCountryData("new-zealand", {
    code: "NZ",
    name: "New Zealand",
    universities: "8+ Universities",
    description: "Beautiful landscapes with quality education"
  }),

  "japan": generateBasicCountryData("japan", {
    code: "JP",
    name: "Japan",
    universities: "10+ Universities",
    description: "Technology innovation and cultural diversity"
  }),

  "south-korea": generateBasicCountryData("south-korea", {
    code: "KR",
    name: "South Korea",
    universities: "8+ Universities",
    description: "Advanced technology and competitive programs"
  }),

  "malaysia": generateBasicCountryData("malaysia", {
    code: "MY",
    name: "Malaysia",
    universities: "8+ Universities",
    description: "Malaysia offers affordable, quality education in English with a multicultural environment and tropical lifestyle"
  }),

  "norway": generateBasicCountryData("norway", {
    code: "NO",
    name: "Norway",
    universities: "8+ Universities",
    description: "Norway offers free, high-quality education with excellent living standards and natural beauty"
  }),

  "poland": generateBasicCountryData("poland", {
    code: "PO",
    name: "Poland",
    universities: "8+ Universities",
    description: "Poland offers affordable European education with rich history and growing economic opportunities"
  }),

  "qatar": generateBasicCountryData("qatar", {
    code: "QA",
    name: "Qatar",
    universities: "8+ Universities",
    description: "Qatar offers modern education with world-class facilities in a tax-free environment with excellent infrastructure"
  }),

  "sweden": generateBasicCountryData("sweden", {
    code: "SE",
    name: "Sweden",
    universities: "8+ Universities",
    description: "Sweden offers high-quality education with focus on innovation, sustainability, and excellent quality of life"
  })
};