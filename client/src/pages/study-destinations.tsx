import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Phone,
  BookOpen,
  FileText,
  Globe,
  DollarSign,
  Star,
  Users,
  MapPin,
  Clock,
  Award,
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";

// Country data based on the provided images
const countries = [
  {
    code: "AU",
    name: "Australia",
    tuitionFee: "$25,000 - $45,000 AUD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 79+",
    keyBenefits: [
      "Post-study work visa up to 4 years",
      "High quality of life and safety",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Australia offers world-class education in a vibrant multicultural environment with excellent weather and lifestyle opportunities.",
      topUniversities: [
        "University of Melbourne (#33 World)",
        "Australian National University (#27 World)",
        "University of Sydney (#41 World)",
        "University of Queensland (#43 World)",
      ],
      livingCost: "$20,000 - $25,000 AUD/year",
      workRights: "20 hours/week during studies, unlimited during breaks",
      visaProcessingTime: "4-6 weeks",
      intakeSeasons: ["February", "July"],
      popularPrograms: ["Engineering", "Business", "Medicine", "IT", "Mining"],
    },
  },
  {
    code: "CA",
    name: "Canada",
    tuitionFee: "$15,000 - $35,000 CAD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 86+",
    keyBenefits: [
      "Pathway to permanent residency",
      "Affordable tuition compared to US/UK",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Canada provides excellent education opportunities with a clear pathway to permanent residency and affordable tuition fees.",
      topUniversities: [
        "University of Toronto (#18 World)",
        "McGill University (#31 World)",
        "University of British Columbia (#46 World)",
        "University of Waterloo (Top for Engineering)",
      ],
      livingCost: "$12,000 - $20,000 CAD/year",
      workRights: "20 hours/week during studies, unlimited during breaks",
      visaProcessingTime: "4-12 weeks",
      intakeSeasons: ["September", "January", "May"],
      popularPrograms: [
        "Engineering",
        "Computer Science",
        "Business",
        "Healthcare",
        "Natural Resources",
      ],
    },
  },
  {
    code: "CN",
    name: "China",
    tuitionFee: "$3,000 - $10,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 80+ (for English programs)",
    keyBenefits: [
      "Very affordable tuition and living costs",
      "World's second largest economy",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "China offers affordable world-class education with opportunities to learn in the world's second largest economy.",
      topUniversities: [
        "Tsinghua University (#17 World)",
        "Peking University (#18 World)",
        "Fudan University (#40 World)",
        "Shanghai Jiao Tong University (#46 World)",
      ],
      livingCost: "$3,000 - $8,000 USD/year",
      workRights: "Limited work opportunities for international students",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["September", "February"],
      popularPrograms: [
        "Engineering",
        "Business",
        "Medicine",
        "Chinese Studies",
        "Technology",
      ],
    },
  },
  {
    code: "DK",
    name: "Denmark",
    tuitionFee: "Free for EU students, $15,000-20,000 EUR/year for non-EU",
    englishRequirement: "IELTS 6.5+ or TOEFL 83+",
    keyBenefits: [
      "High quality of life and happiness index",
      "Strong focus on sustainability and innovation",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Denmark offers free education for EU students and is known for its high quality of life, innovative approach to education, and sustainability focus.",
      topUniversities: [
        "University of Copenhagen (#76 World)",
        "Technical University of Denmark (#104 World)",
        "Aarhus University (#139 World)",
        "Copenhagen Business School",
      ],
      livingCost: "$12,000 - $18,000 EUR/year",
      workRights: "20 hours/week during studies",
      visaProcessingTime: "2-3 months",
      intakeSeasons: ["September", "February"],
      popularPrograms: [
        "Engineering",
        "Business",
        "Design",
        "Renewable Energy",
        "Social Sciences",
      ],
    },
  },
  {
    code: "AE",
    name: "Dubai",
    tuitionFee: "$15,000 - $25,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Tax-free income and lifestyle",
      "Gateway between East and West",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Dubai offers a unique blend of modern education and cultural diversity in a tax-free environment, serving as a global business hub.",
      topUniversities: [
        "American University of Dubai",
        "Heriot-Watt University Dubai",
        "Murdoch University Dubai",
        "University of Wollongong Dubai",
      ],
      livingCost: "$8,000 - $15,000 USD/year",
      workRights: "Limited part-time work opportunities",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["September", "January", "May"],
      popularPrograms: [
        "Business",
        "Engineering",
        "Hospitality",
        "Finance",
        "International Relations",
      ],
    },
  },
  {
    code: "FR",
    name: "France",
    tuitionFee: "$3,000 - $15,000 EUR/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+ (for English programs)",
    keyBenefits: [
      "Rich cultural heritage and arts",
      "Affordable education with excellent quality",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "France offers world-renowned education with rich cultural heritage, excellent cuisine, and affordable tuition fees at public universities.",
      topUniversities: [
        "Sorbonne University (#44 World)",
        "École Normale Supérieure (#45 World)",
        "École Polytechnique (#61 World)",
        "University of Paris-Saclay (#69 World)",
      ],
      livingCost: "$9,000 - $15,000 EUR/year",
      workRights: "20 hours/week during studies, full-time during holidays",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["September", "February"],
      popularPrograms: [
        "Art & Design",
        "Culinary Arts",
        "Business",
        "Engineering",
        "Fashion",
      ],
    },
  },
  {
    code: "DE",
    name: "Germany",
    tuitionFee: "Free for public universities, $20,000 EUR/year for private",
    englishRequirement: "IELTS 6.5+ or TOEFL 87+",
    keyBenefits: [
      "Free education at public universities",
      "Europe's strongest economy",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Germany provides free education at public universities and is renowned for its engineering, research excellence, and strong economy.",
      topUniversities: [
        "Technical University of Munich (#37 World)",
        "LMU Munich (#46 World)",
        "Heidelberg University (#64 World)",
        "KIT Karlsruhe (#119 World)",
      ],
      livingCost: "$10,000 - $15,000 EUR/year",
      workRights: "120 full days or 240 half days per year",
      visaProcessingTime: "4-8 weeks",
      intakeSeasons: ["October", "April"],
      popularPrograms: [
        "Engineering",
        "Computer Science",
        "Business",
        "Medicine",
        "Research",
      ],
    },
  },
  {
    code: "HU",
    name: "Hungary",
    tuitionFee: "$4,000 - $12,000 EUR/year",
    englishRequirement: "IELTS 5.5+ or TOEFL 72+",
    keyBenefits: [
      "Affordable tuition and living costs",
      "Gateway to European Union",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Hungary offers affordable European education with EU membership benefits and rich cultural heritage in the heart of Europe.",
      topUniversities: [
        "University of Debrecen",
        "Eötvös Loránd University",
        "University of Szeged",
        "Budapest University of Technology",
      ],
      livingCost: "$5,000 - $8,000 EUR/year",
      workRights: "20 hours/week during studies",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["September", "February"],
      popularPrograms: [
        "Medicine",
        "Engineering",
        "Business",
        "Dentistry",
        "Veterinary",
      ],
    },
  },
  {
    code: "IN",
    name: "India",
    tuitionFee: "$2,000 - $8,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+ (varies by institution)",
    keyBenefits: [
      "Very affordable education costs",
      "Strong IT and engineering programs",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "India provides world-class education at extremely affordable costs, particularly strong in technology, engineering, and medical fields.",
      topUniversities: [
        "Indian Institute of Technology (IIT) Bombay",
        "Indian Institute of Science (IISc)",
        "Indian Institute of Technology (IIT) Delhi",
        "University of Delhi",
      ],
      livingCost: "$2,000 - $4,000 USD/year",
      workRights: "Limited work opportunities for international students",
      visaProcessingTime: "2-3 weeks",
      intakeSeasons: ["July", "January"],
      popularPrograms: [
        "Engineering",
        "IT",
        "Medicine",
        "Business",
        "Research",
      ],
    },
  },
  {
    code: "JP",
    name: "Japan",
    tuitionFee: "$8,000 - $15,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+ (for English programs)",
    keyBenefits: [
      "World leader in technology and innovation",
      "Unique blend of traditional and modern culture",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Japan offers cutting-edge technology education with unique cultural experiences and excellent research opportunities in a safe environment.",
      topUniversities: [
        "University of Tokyo (#23 World)",
        "Kyoto University (#36 World)",
        "Tokyo Institute of Technology (#56 World)",
        "Osaka University (#68 World)",
      ],
      livingCost: "$10,000 - $15,000 USD/year",
      workRights: "28 hours/week with work permit",
      visaProcessingTime: "1-3 weeks",
      intakeSeasons: ["April", "October"],
      popularPrograms: [
        "Engineering",
        "Technology",
        "Robotics",
        "Business",
        "Japanese Studies",
      ],
    },
  },
  {
    code: "MY",
    name: "Malaysia",
    tuitionFee: "$3,000 - $8,000 USD/year",
    englishRequirement: "IELTS 5.5+ or TOEFL 72+",
    keyBenefits: [
      "Very affordable tuition and living costs",
      "English-taught programs widely available",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Malaysia provides affordable quality education in English with multicultural environment and strategic location in Southeast Asia.",
      topUniversities: [
        "University of Malaya (#65 World)",
        "Universiti Putra Malaysia (#132 World)",
        "Universiti Kebangsaan Malaysia (#144 World)",
        "Universiti Sains Malaysia (#147 World)",
      ],
      livingCost: "$3,000 - $6,000 USD/year",
      workRights: "20 hours/week during holidays only",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["February", "September"],
      popularPrograms: [
        "Business",
        "Engineering",
        "Medicine",
        "IT",
        "Hospitality",
      ],
    },
  },
  {
    code: "NZ",
    name: "New Zealand",
    tuitionFee: "$20,000 - $45,000 NZD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Stunning natural beauty and outdoor lifestyle",
      "High quality of life and safety",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "New Zealand offers world-class education in one of the world's most beautiful and safe countries with excellent work opportunities.",
      topUniversities: [
        "University of Auckland (#68 World)",
        "University of Otago (#194 World)",
        "Victoria University of Wellington (#236 World)",
        "University of Canterbury (#256 World)",
      ],
      livingCost: "$15,000 - $20,000 NZD/year",
      workRights: "20 hours/week during studies, 3-year post-study work visa",
      visaProcessingTime: "4-6 weeks",
      intakeSeasons: ["February", "July"],
      popularPrograms: [
        "Agriculture",
        "Environmental Science",
        "Tourism",
        "Engineering",
        "Business",
      ],
    },
  },
  {
    code: "NO",
    name: "Norway",
    tuitionFee: "Free for all students at public universities",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Completely free education for all",
      "World's highest living standards",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Norway provides completely free education with the world's highest living standards, stunning natural beauty, and excellent research opportunities.",
      topUniversities: [
        "University of Oslo (#101 World)",
        "Norwegian University of Science and Technology (#362 World)",
        "University of Bergen (#194 World)",
        "University of Tromsø",
      ],
      livingCost: "$15,000 - $25,000 USD/year",
      workRights: "20 hours/week during studies",
      visaProcessingTime: "1-3 months",
      intakeSeasons: ["August", "January"],
      popularPrograms: [
        "Petroleum Engineering",
        "Marine Science",
        "Environmental Studies",
        "Technology",
        "Social Sciences",
      ],
    },
  },
  {
    code: "PL",
    name: "Poland",
    tuitionFee: "$2,000 - $8,000 EUR/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Very affordable tuition and living costs",
      "Rich history and cultural heritage",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Poland offers affordable European education with rich cultural heritage, growing economy, and excellent value for money in the heart of Europe.",
      topUniversities: [
        "University of Warsaw",
        "Jagiellonian University",
        "Warsaw University of Technology",
        "AGH University of Science and Technology",
      ],
      livingCost: "$5,000 - $8,000 EUR/year",
      workRights: "20 hours/week during studies",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["October", "February"],
      popularPrograms: ["Engineering", "Medicine", "Business", "IT", "Arts"],
    },
  },
  {
    code: "QA",
    name: "Qatar",
    tuitionFee: "$15,000 - $30,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Tax-free income and top salaries",
      "World-class facilities and infrastructure",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1539650116574-75c0c6d8da96?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Qatar provides world-class education with state-of-the-art facilities, tax-free lifestyle, and excellent career opportunities in the Middle East.",
      topUniversities: [
        "Qatar University",
        "Hamad Bin Khalifa University",
        "Northwestern University in Qatar",
        "Georgetown University in Qatar",
      ],
      livingCost: "$10,000 - $20,000 USD/year",
      workRights: "Limited work opportunities",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["September", "January"],
      popularPrograms: [
        "Business",
        "Engineering",
        "Medicine",
        "International Affairs",
        "Energy",
      ],
    },
  },
  {
    code: "KR",
    name: "South Korea",
    tuitionFee: "$6,000 - $12,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Advanced technology and innovation hub",
      "Rich cultural heritage and K-culture",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "South Korea offers cutting-edge technology education with rich cultural experiences, K-culture immersion, and excellent research opportunities.",
      topUniversities: [
        "Seoul National University (#37 World)",
        "KAIST (#39 World)",
        "POSTECH (#77 World)",
        "Yonsei University (#85 World)",
      ],
      livingCost: "$8,000 - $12,000 USD/year",
      workRights: "20 hours/week during studies",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["March", "September"],
      popularPrograms: [
        "Technology",
        "Engineering",
        "Business",
        "Korean Studies",
        "Design",
      ],
    },
  },
  {
    code: "SE",
    name: "Sweden",
    tuitionFee: "Free for EU students, $15,000-20,000 EUR/year for non-EU",
    englishRequirement: "IELTS 6.5+ or TOEFL 90+",
    keyBenefits: [
      "High quality of life and innovation",
      "Strong focus on sustainability",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "Sweden provides innovative education with focus on sustainability, high quality of life, and excellent work-life balance in a progressive society.",
      topUniversities: [
        "Karolinska Institute (#38 World)",
        "KTH Royal Institute of Technology (#89 World)",
        "Lund University (#87 World)",
        "University of Gothenburg (#187 World)",
      ],
      livingCost: "$12,000 - $18,000 EUR/year",
      workRights: "Unlimited work hours for EU students, limited for non-EU",
      visaProcessingTime: "1-3 months",
      intakeSeasons: ["August", "January"],
      popularPrograms: [
        "Engineering",
        "Sustainability",
        "Design",
        "Business",
        "Life Sciences",
      ],
    },
  },
  {
    code: "GB",
    name: "UK",
    tuitionFee: "$25,000 - $45,000 GBP/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 87+",
    keyBenefits: [
      "World's most prestigious universities",
      "Rich academic and cultural heritage",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1520637736862-4d197d17c90a?w=500&h=300&fit=crop&auto=format",
    detailedInfo: {
      description:
        "The UK is home to some of the world's most prestigious universities with centuries of academic excellence and rich cultural heritage.",
      topUniversities: [
        "University of Cambridge (#2 World)",
        "University of Oxford (#4 World)",
        "Imperial College London (#6 World)",
        "University College London (#8 World)",
      ],
      livingCost: "$15,000 - $25,000 GBP/year",
      workRights: "20 hours/week during studies, 2-year post-study work visa",
      visaProcessingTime: "3-6 weeks",
      intakeSeasons: ["September", "January"],
      popularPrograms: [
        "Business",
        "Engineering",
        "Medicine",
        "Law",
        "Arts & Humanities",
      ],
    },
  },
];

// Related articles data
const relatedArticles = [
  {
    id: 1,
    category: "VISA UPDATES",
    title:
      "Australia Announces New Post-Study Work Visa Extensions for International Students",
    description:
      "The Australian government has extended post-study work visa durations for graduates in key sectors including healthcare, engineering, and education, providing more opportunities for international students.",
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400&h=250&fit=crop&auto=format",
    readTime: "3 min read",
    timeAgo: "19 months ago",
    isLive: true,
    country: "Australia",
  },
  {
    id: 2,
    category: "POLICY CHANGES",
    title: "Canada Increases International Student Intake Limits for 2024",
    description:
      "Immigration, Refugees and Citizenship Canada (IRCC) has announced increased intake limits for international students, with priority given to French-speaking applicants and those in healthcare programs.",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=400&h=250&fit=crop&auto=format",
    readTime: "4 min read",
    timeAgo: "19 months ago",
    isLive: true,
    country: "Canada",
  },
  {
    id: 3,
    category: "SCHOLARSHIPS",
    title: "UK Universities Launch New Scholarship Programs Worth £50 Million",
    description:
      "Leading UK universities have announced comprehensive scholarship programs targeting international students from developing countries, covering tuition fees and living expenses.",
    image:
      "https://images.unsplash.com/photo-1520637736862-4d197d17c90a?w=400&h=250&fit=crop&auto=format",
    readTime: "5 min read",
    timeAgo: "19 months ago",
    isLive: false,
    country: "UK",
  },
  {
    id: 4,
    category: "EDUCATION TRENDS",
    title:
      "Australian Universities Partner with Tech Giants for AI Research Programs",
    description:
      "Major Australian universities announce partnerships with leading tech companies to offer specialized AI and machine learning programs with guaranteed internships.",
    image:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400&h=250&fit=crop&auto=format",
    readTime: "5 min read",
    timeAgo: "19 months ago",
    isLive: false,
    country: "Australia",
  },
];

const countryTabs = [
  "All Countries",
  "Australia",
  "Canada",
  "UK",
  "US",
  "Germany",
  "France",
];

export default function StudyDestinations() {
  const [activeTab, setActiveTab] = useState("All Countries");
  const [selectedCountry, setSelectedCountry] = useState<any>(null);

  const filteredArticles =
    activeTab === "All Countries"
      ? relatedArticles
      : relatedArticles.filter((article) => article.country === activeTab);

  // Modal component for country details
  const CountryModal = ({ country }: { country: any }) => (
    <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-3 text-2xl">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold">
            {country.code}
          </div>
          Study in {country.name}
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-6">
        {/* Country Overview */}
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Overview
          </h3>
          <p className="text-gray-700 mb-4">
            {country.detailedInfo?.description}
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-green-600" />
                <span className="font-medium">Tuition Fee:</span>
              </div>
              <p className="text-sm text-gray-600">{country.tuitionFee}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span className="font-medium">English Requirement:</span>
              </div>
              <p className="text-sm text-gray-600">
                {country.englishRequirement}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-orange-600" />
                <span className="font-medium">Living Cost:</span>
              </div>
              <p className="text-sm text-gray-600">
                {country.detailedInfo?.livingCost}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-purple-600" />
                <span className="font-medium">Visa Processing:</span>
              </div>
              <p className="text-sm text-gray-600">
                {country.detailedInfo?.visaProcessingTime}
              </p>
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Key Benefits
          </h3>
          <ul className="space-y-2">
            {country.keyBenefits.map((benefit: string, index: number) => (
              <li key={index} className="text-gray-600 flex items-start gap-2">
                <span className="text-green-500 mt-1">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Top Universities */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-500" />
            Top Universities
          </h3>
          <ul className="space-y-2">
            {country.detailedInfo?.topUniversities?.map(
              (university: string, index: number) => (
                <li
                  key={index}
                  className="text-gray-600 flex items-start gap-2"
                >
                  <span className="text-blue-500 mt-1">•</span>
                  {university}
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Additional Information */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 p-6 rounded-lg">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-teal-500" />
              Work Rights
            </h4>
            <p className="text-sm text-gray-600">
              {country.detailedInfo?.workRights}
            </p>
          </div>

          <div className="bg-white border border-gray-200 p-6 rounded-lg">
            <h4 className="font-semibold mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-red-500" />
              Intake Seasons
            </h4>
            <p className="text-sm text-gray-600">
              {country.detailedInfo?.intakeSeasons?.join(", ")}
            </p>
          </div>
        </div>

        {/* Popular Programs */}
        <div className="bg-white border border-gray-200 p-6 rounded-lg">
          <h4 className="font-semibold mb-3">Popular Study Programs</h4>
          <div className="flex flex-wrap gap-2">
            {country.detailedInfo?.popularPrograms?.map(
              (program: string, index: number) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-teal-100 text-teal-700"
                >
                  {program}
                </Badge>
              ),
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <Link href={getCountryRoute(country.code)} className="flex-1">
            <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white">
              View Universities
            </Button>
          </Link>
          <Link href="/student-application" className="flex-1">
            <Button
              variant="outline"
              className="w-full border-teal-500 text-teal-600 hover:bg-teal-50"
            >
              Apply Now
            </Button>
          </Link>
        </div>
      </div>
    </DialogContent>
  );

  // Function to get country-specific routes
  const getCountryRoute = (countryCode: string) => {
    const routes: Record<string, string> = {
      AU: "/australia-universities",
      CA: "/canada-universities",
      GB: "/uk-universities",
      US: "/usa-university",
      DE: "/germany-universities",
      FR: "/universities",
      CN: "/universities",
      DK: "/universities",
      AE: "/universities",
      HU: "/universities",
      IN: "/universities",
      JP: "/universities",
      MY: "/universities",
      NZ: "/universities",
      NO: "/universities",
      PL: "/universities",
      QA: "/universities",
      KR: "/universities",
      SE: "/universities",
    };
    return routes[countryCode] || "/universities";
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-blue-900 to-purple-900 overflow-hidden mt-20">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=400&fit=crop&auto=format')",
          }}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="text-center text-white">
            <p className="text-sm font-medium mb-2 tracking-wide">
              DTR CONSULTATION / STUDY ABROAD
            </p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Study abroad destinations
            </h1>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Learn more about exciting places where you can study.
            </p>
            <Link href="/contact">
              <Button className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg">
                <Phone className="w-4 h-4 mr-2" />
                Contact DTR
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            At DTR Consultation, we connect ambitious students with world-class
            educational opportunities across the globe.
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-8">
            Every student has unique aspirations and preferences when it comes
            to their international education journey. Whether you're seeking
            cutting-edge research facilities, vibrant cultural experiences, or
            specific career pathways, we're here to guide you toward the perfect
            academic destination that aligns with your goals and dreams.
          </p>

          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Nineteen world-class destinations
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover exceptional educational opportunities across diverse
            cultures and innovative learning environments!
          </p>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((country) => (
              <Card
                key={country.code}
                className="group relative overflow-hidden rounded-xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-100"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${country.backgroundImage}')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

                {/* Content */}
                <CardContent className="relative h-full flex flex-col justify-between p-6 text-white">
                  {/* Top section */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
                        <span className="text-2xl font-bold">
                          {country.code}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{country.name}</h3>
                  </div>

                  {/* Middle section - Requirements and Benefits */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center mb-1">
                        <span className="text-yellow-400 mr-2">💰</span>
                        <span className="text-sm font-medium">Tuition Fee</span>
                      </div>
                      <p className="text-sm opacity-90">{country.tuitionFee}</p>
                    </div>

                    <div>
                      <div className="flex items-center mb-1">
                        <span className="text-yellow-400 mr-2">📚</span>
                        <span className="text-sm font-medium">
                          English Requirement
                        </span>
                      </div>
                      <p className="text-sm opacity-90">
                        {country.englishRequirement}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center mb-2">
                        <span className="text-yellow-400 mr-2">⭐</span>
                        <span className="text-sm font-medium">
                          Key Benefits
                        </span>
                      </div>
                      <ul className="space-y-1">
                        {country.keyBenefits.map((benefit, index) => (
                          <li
                            key={index}
                            className="text-sm opacity-90 flex items-start"
                          >
                            <span className="text-green-400 mr-2 mt-1">•</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom section - Action buttons */}
                  <div className="flex gap-3 mt-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          className="flex-1 bg-teal-500 hover:bg-teal-600 text-white text-sm py-2"
                          onClick={() => setSelectedCountry(country)}
                        >
                          Learn More
                        </Button>
                      </DialogTrigger>
                      {selectedCountry?.code === country.code && (
                        <CountryModal country={selectedCountry} />
                      )}
                    </Dialog>
                    <Link href="/student-application" className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full border-white text-black hover:bg-white hover:text-gray-900 text-sm py-2"
                      >
                        Apply Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Related Articles Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-gray-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">
                Related Articles
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest education news, policy changes, and
              opportunities from around the world. Our curated articles help you
              make informed decisions about your international education
              journey.
            </p>
          </div>

          {/* Article Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {countryTabs.map((tab) => (
              <Button
                key={tab}
                onClick={() => setActiveTab(tab)}
                variant={activeTab === tab ? "default" : "outline"}
                className={`px-4 py-2 rounded-full text-sm ${
                  activeTab === tab
                    ? "bg-teal-500 text-white hover:bg-teal-600"
                    : "border-gray-300 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab}
              </Button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <Card
                key={article.id}
                className="group overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {article.isLive && (
                      <Badge className="bg-red-500 text-white text-xs px-2 py-1">
                        🔴 LIVE • {article.country}
                      </Badge>
                    )}
                    {!article.isLive && (
                      <Badge className="bg-teal-500 text-white text-xs px-2 py-1">
                        {article.country}
                      </Badge>
                    )}
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge
                      variant="secondary"
                      className="bg-white/90 text-gray-700 text-xs"
                    >
                      {article.readTime}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <Badge className="bg-gray-100 text-gray-700 text-xs mb-3">
                    {article.category}
                  </Badge>
                  <p className="text-sm text-gray-500 mb-2">
                    {article.timeAgo}
                  </p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {article.description}
                  </p>
                  <Link href="/events">
                    <Button
                      variant="outline"
                      className="text-teal-600 border-teal-600 hover:bg-teal-50 text-sm"
                    >
                      Read full article →
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-blue-100 rounded-full transform translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-100 to-pink-100 rounded-full transform -translate-x-12 translate-y-12"></div>

            <div className="relative">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                DTR can help you
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Enter your details and one of our expert counsellors will reach
                out to connect you to the right course, country, university —
                and even scholarships!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-lg">
                    <Phone className="w-4 h-4 mr-2" />
                    Enquire now
                  </Button>
                </Link>
                <Link href="/resources">
                  <Button
                    variant="outline"
                    className="border-teal-500 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-lg"
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    Download Guide
                  </Button>
                </Link>
              </div>
            </div>

            {/* Consultant Image - Right side */}
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 hidden lg:block">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&auto=format"
                  alt="DTR Consultant"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DTR Contact Form Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Form Section */}
              <div className="p-8 lg:p-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  DTR can help you
                </h2>
                <p className="text-gray-600 mb-8">
                  Enter your details and one of our expert counsellors will reach out to connect you to the right course, country, university — and even scholarships!
                </p>

                <form className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                        First name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="Enter your first name"
                        className="mt-1"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                        Last name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Enter your last name"
                        className="mt-1"
                        required
                      />
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                        Email address <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        className="mt-1"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="mobile" className="text-sm font-medium text-gray-700">
                        Mobile number <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex mt-1">
                        <select className="border border-gray-300 rounded-l-md px-3 py-2 bg-gray-50 text-sm">
                          <option>+880</option>
                          <option>+1</option>
                          <option>+44</option>
                          <option>+61</option>
                        </select>
                        <Input
                          id="mobile"
                          placeholder="Enter your mobile number"
                          className="rounded-l-none border-l-0"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Preference Fields */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="destination" className="text-sm font-medium text-gray-700">
                        Your preferred study destination <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select destination" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="australia">Australia</SelectItem>
                          <SelectItem value="canada">Canada</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="usa">United States</SelectItem>
                          <SelectItem value="germany">Germany</SelectItem>
                          <SelectItem value="france">France</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="startDate" className="text-sm font-medium text-gray-700">
                        When would you like to start? <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select intake" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2024-fall">Fall 2024</SelectItem>
                          <SelectItem value="2025-spring">Spring 2025</SelectItem>
                          <SelectItem value="2025-fall">Fall 2025</SelectItem>
                          <SelectItem value="2026-spring">Spring 2026</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Additional Preferences */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="counselling" className="text-sm font-medium text-gray-700">
                        Preferred mode of counselling <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select mode" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="online">Online</SelectItem>
                          <SelectItem value="in-person">In Person</SelectItem>
                          <SelectItem value="phone">Phone Call</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="funding" className="text-sm font-medium text-gray-700">
                        How would you fund your education? <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select funding" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="self">Self Funded</SelectItem>
                          <SelectItem value="scholarship">Scholarship</SelectItem>
                          <SelectItem value="loan">Education Loan</SelectItem>
                          <SelectItem value="family">Family Support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Study Level and Office */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="studyLevel" className="text-sm font-medium text-gray-700">
                        Preferred study level <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                          <SelectItem value="master">Master's Degree</SelectItem>
                          <SelectItem value="phd">PhD</SelectItem>
                          <SelectItem value="diploma">Diploma</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="office" className="text-sm font-medium text-gray-700">
                        Nearest DTR Office <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select office" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dhaka">Dhaka, Bangladesh</SelectItem>
                          <SelectItem value="sydney">Sydney, Australia</SelectItem>
                          <SelectItem value="toronto">Toronto, Canada</SelectItem>
                          <SelectItem value="london">London, UK</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <Checkbox id="terms" />
                      <Label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                        I agree to <Link href="/terms" className="text-teal-600 underline">DTR Terms</Link> and <Link href="/privacy" className="text-teal-600 underline">privacy policy</Link> <span className="text-red-500">*</span>
                      </Label>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Checkbox id="contact" />
                      <Label htmlFor="contact" className="text-sm text-gray-600 leading-relaxed">
                        Please contact me by phone, email or SMS to assist with my enquiry
                      </Label>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Checkbox id="updates" />
                      <Label htmlFor="updates" className="text-sm text-gray-600 leading-relaxed">
                        I would like to receive updates and offers from DTR
                      </Label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-medium">
                    <Phone className="w-4 h-4 mr-2" />
                    Enquire now
                  </Button>
                </form>
              </div>

              {/* Image Section */}
              <div className="relative bg-gradient-to-br from-orange-400 to-orange-600 lg:min-h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400/90 to-orange-600/90"></div>
                <div className="relative h-full flex items-center justify-center p-8">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&auto=format"
                    alt="DTR Consultant"
                    className="w-full max-w-sm h-auto rounded-lg shadow-lg object-cover"
                  />
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white font-bold">
                    🎓
                  </div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white font-bold">
                    ✓
                  </div>
                  <div className="absolute top-1/2 right-0 w-6 h-6 bg-purple-400 rounded-full flex items-center justify-center text-white font-bold">
                    💜
                  </div>
                  <div className="absolute bottom-1/3 left-0 w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                    ⭐
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
