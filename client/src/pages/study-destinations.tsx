import { useState, useEffect } from "react";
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
  ExternalLink,
  Calendar,
  Eye,
} from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useQuery } from "@tanstack/react-query";

// Country data based on the provided images
const countries = [
  {
    code: "AU",
    name: "Australia",
    tuitionFee: "$25,000 - $45,000 AUD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 79+",
    logo: "http://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg",
    keyBenefits: [
      "Post-study work visa up to 4 years",
      "High quality of life and safety",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2130&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    code: "CN",
    name: "China",
    tuitionFee: "$3,000 - $10,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 80+ (for English programs)",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_the_People%27s_Republic_of_China.svg",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_the_United_Arab_Emirates.svg",
    keyBenefits: [
      "Tax-free income and lifestyle",
      "Gateway between East and West",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    logo: "https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg",
    keyBenefits: [
      "Rich cultural heritage and arts",
      "Affordable education with excellent quality",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1701939802524-0043a927a3bf?q=80&w=687&auto=format&fit=crop",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg",
    keyBenefits: [
      "Free education at public universities",
      "Europe's strongest economy",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1618259278412-2819cbdea4dc?q=80&w=1121&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Flag_of_Hungary.svg",
    keyBenefits: [
      "Affordable tuition and living costs",
      "Gateway to European Union",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1616432902940-b7a1acbc60b3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg",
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
    logo: "https://upload.wikimedia.org/wikipedia/en/9/9e/Flag_of_Japan.svg",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/66/Flag_of_Malaysia.svg",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Flag_of_New_Zealand.svg",
    keyBenefits: [
      "Stunning natural beauty and outdoor lifestyle",
      "High quality of life and safety",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Norway.svg",
    keyBenefits: [
      "Completely free education for all",
      "World's highest living standards",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/12/Flag_of_Poland.svg",
    keyBenefits: [
      "Very affordable tuition and living costs",
      "Rich history and cultural heritage",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1519197924294-4ba991a11128?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/65/Flag_of_Qatar.svg",
    keyBenefits: [
      "Tax-free income and top salaries",
      "World-class facilities and infrastructure",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1537345532964-7c8f0749f8b8?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/09/Flag_of_South_Korea.svg",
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
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Sweden.svg",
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
    code: "UK",
    name: "United Kingdom",
    tuitionFee: "$25,000 - $45,000 GBP/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 87+",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg/1920px-Flag_of_the_United_Kingdom_%281-2%29.svg.png",
    keyBenefits: [
      "World's most prestigious universities",
      "Rich academic and cultural heritage",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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
  {
    code: "US",
    name: "United States",
    tuitionFee: "$30,000 - $60,000 USD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 100+",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_the_United_States.svg",
    keyBenefits: [
      "World's top universities and research opportunities",
      "Diverse academic programs and career prospects",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=1200&auto=format&fit=crop",
    detailedInfo: {
      description:
        "The USA offers unparalleled educational opportunities with world-leading universities, cutting-edge research facilities, and diverse academic programs.",
      topUniversities: [
        "Harvard University (#3 World)",
        "Stanford University (#5 World)", 
        "MIT (#1 World)",
        "University of California Berkeley (#7 World)",
      ],
      livingCost: "$15,000 - $30,000 USD/year",
      workRights: "Limited on-campus work, Optional Practical Training (OPT) after graduation",
      visaProcessingTime: "2-8 weeks",
      intakeSeasons: ["August", "January"],
      popularPrograms: [
        "Computer Science",
        "Business Administration",
        "Engineering",
        "Medicine",
        "Liberal Arts",
      ],
    },
  },
];

// Country tabs for education news filtering
const countryTabs = [
  { name: "All News", code: "all" },
  { name: "USA", code: "US" },
  { name: "Canada", code: "CA" },
  { name: "UK", code: "GB" },
  { name: "Australia", code: "AU" },
  { name: "Germany", code: "DE" },
  { name: "Singapore", code: "SG" },
];

export default function StudyDestinations() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  const [activeNewsTab, setActiveNewsTab] = useState("all");
  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  // Education news API query with country filtering
  const { data: educationNews, isLoading: newsLoading } = useQuery({
    queryKey: ["/api/education/news", activeNewsTab],
    queryFn: async () => {
      const url =
        activeNewsTab === "all"
          ? "/api/education/news"
          : `/api/education/news?country=${activeNewsTab}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch education news");
      return response.json();
    },
  });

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
              className="w-full border-teal-500 text-teal-600 hover:bg-teal-50 hover:text-black"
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

      {/* Modern Introduction Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-white to-blue-50 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile-First Responsive Layout */}
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            {/* Left Content - Text Section */}
            <div className="lg:col-span-7 mb-12 lg:mb-0">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-teal-100 text-teal-800 text-sm font-medium mb-6">
                <Globe className="w-4 h-4 mr-2" />
                Global Education Partners
              </div>

              {/* Main Heading - Responsive Typography */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Connect with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-green-500">
                  World-Class
                </span>{" "}
                Educational Opportunities
              </h2>

              {/* Description */}
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
                Every student has unique aspirations and preferences for their
                international education journey. We guide you toward the perfect
                academic destination that aligns with your goals and dreams.
              </p>

              {/* Stats Row - Mobile Responsive Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 py-6 border-t border-b border-gray-200">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-teal-600">
                    19
                  </div>
                  <div className="text-sm text-gray-600">Destinations</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-teal-600">
                    500+
                  </div>
                  <div className="text-sm text-gray-600">Universities</div>
                </div>
                <div className="text-center col-span-2 sm:col-span-1">
                  <div className="text-2xl sm:text-3xl font-bold text-teal-600">
                    95%
                  </div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white px-8 py-3 text-base font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  Explore Destinations
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
                <Link href="/contact">
                  <Button
                    variant="outline"
                    className="border-2 border-gray-200 hover:border-teal-300 text-gray-700 hover:text-teal-700 px-8 py-3 text-base font-semibold rounded-xl transition-all duration-300"
                  >
                    Get Expert Guidance
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Content - Visual Elements */}
            <div className="lg:col-span-5">
              <div className="relative">
                {/* Main Visual Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-8 border">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-teal-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="h-8 w-8 text-teal-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      World-Class Destinations
                    </h3>
                    <p className="text-gray-600">
                      Discover exceptional educational opportunities across
                      diverse cultures and innovative learning environments
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center">
                        <Award className="h-3 w-3 text-teal-600" />
                      </div>
                      <span className="text-gray-700">
                        Top-ranked Universities
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                        <Users className="h-3 w-3 text-green-600" />
                      </div>
                      <span className="text-gray-700">Cultural Diversity</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                        <MapPin className="h-3 w-3 text-blue-600" />
                      </div>
                      <span className="text-gray-700">
                        Global Career Opportunities
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Elements - Hidden on Mobile */}
                <div className="hidden lg:block absolute -top-4 -left-4 bg-white rounded-2xl shadow-lg p-3 border">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center">
                      <Star className="h-4 w-4 text-amber-600" />
                    </div>
                    <div className="text-sm">
                      <div className="font-semibold text-gray-900">
                        Top Ranked
                      </div>
                      <div className="text-xs text-gray-600">
                        Global Recognition
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden lg:block absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg p-3 border">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <Clock className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="text-sm">
                      <div className="font-semibold text-gray-900">
                        Fast Track
                      </div>
                      <div className="text-xs text-gray-600">
                        Quick Processing
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
              <Globe className="w-4 h-4 mr-2" />
              Study Destinations
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Choose Your Perfect Study Destination
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore world-class educational opportunities across diverse cultures and innovative learning environments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {countries.map((country) => (
              <Card
                key={country.code}
                className="group relative overflow-hidden rounded-2xl border-0 shadow-lg hover:shadow-2xl transition-all duration-300 h-[420px]"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${country.backgroundImage}')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

                {/* Content */}
                <CardContent className="relative h-full flex flex-col justify-between p-6 text-white">
                  {/* Top section with standardized logo */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      {/* Standardized Logo Container */}
                      <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center p-2 shadow-lg">
                        <img
                          src={(country as any).logo}
                          alt={`${country.name} flag`}
                          className="w-12 h-8 object-cover rounded-md"
                          style={{ aspectRatio: '3/2' }}
                        />
                      </div>
                      {/* Country Code Badge */}
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1.5">
                        <span className="text-sm font-bold tracking-wider">
                          {country.code}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{country.name}</h3>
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

      {/* Latest Education News Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-teal-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">
                Latest Education News
              </h2>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest education news, policy changes, and
              opportunities from around the world. Our curated articles help you
              make informed decisions about your international education
              journey.
            </p>
          </div>

          {/* News Country Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {countryTabs.map((tab) => (
              <Button
                key={tab.code}
                onClick={() => setActiveNewsTab(tab.code)}
                variant={activeNewsTab === tab.code ? "default" : "outline"}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeNewsTab === tab.code
                    ? "bg-teal-500 text-white hover:bg-teal-600 shadow-md"
                    : "border-gray-300 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.name}
              </Button>
            ))}
          </div>

          {/* Loading State */}
          {newsLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="animate-pulse">
                  <div className="h-48 bg-gray-300"></div>
                  <CardContent className="p-6 space-y-4">
                    <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                    <div className="h-6 bg-gray-300 rounded"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-300 rounded"></div>
                      <div className="h-4 bg-gray-300 rounded w-5/6"></div>
                    </div>
                    <div className="h-8 bg-gray-300 rounded"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Education News Articles Grid */}
          {!newsLoading && educationNews?.articles && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {educationNews.articles.map((article: any) => (
                <Card
                  key={article.id}
                  className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-0 shadow-md"
                >
                  <div className="relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 flex">
                      <Badge className="bg-teal-500/90 text-white text-xs px-2 py-1 backdrop-blur-sm">
                        {article.country}
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <Badge className="mb-3 text-xs px-3 py-1 bg-blue-50 text-blue-700 border border-blue-200">
                      {article.category}
                    </Badge>
                    <h3 className="font-bold text-lg mb-3 text-gray-900 line-clamp-2 group-hover:text-teal-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                      {article.description}
                    </p>
                    <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {article.source}
                      </span>
                      <span>
                        {new Date(article.publishedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          className="w-full bg-gradient-to-r from-teal-500 to-blue-500 text-white hover:from-teal-600 hover:to-blue-600 transition-all duration-300"
                          onClick={() => setSelectedArticle(article)}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Read Full Article
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <div className="flex items-start gap-4">
                            <div className="flex-1">
                              <DialogTitle className="text-2xl font-bold text-gray-900 mb-2 leading-tight">
                                {article.title}
                              </DialogTitle>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {new Date(
                                    article.publishedAt,
                                  ).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                  })}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Globe className="w-4 h-4" />
                                  {article.source}
                                </span>
                                <Badge className="bg-teal-100 text-teal-700">
                                  {article.country}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </DialogHeader>

                        <div className="mt-6">
                          <div className="prose max-w-none">
                            <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6 rounded-lg mb-6">
                              <p className="text-lg text-gray-700 font-medium leading-relaxed">
                                {article.description}
                              </p>
                            </div>

                            <div className="text-gray-700 leading-relaxed space-y-4">
                              {article.fullArticle
                                .split("\n\n")
                                .map((paragraph: string, index: number) => (
                                  <p key={index} className="text-base">
                                    {paragraph}
                                  </p>
                                ))}
                            </div>

                            <div className="mt-8 pt-6 border-t border-gray-200">
                              <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-500">
                                  Published by <strong>{article.source}</strong>
                                </div>
                                <Badge className="bg-green-100 text-green-700">
                                  Latest Update
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* No Articles Message */}
          {!newsLoading && educationNews?.articles?.length === 0 && (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                No articles found
              </h3>
              <p className="text-gray-500">
                There are no education news articles available for the selected
                country.
              </p>
            </div>
          )}

          {/* News Summary Footer */}
          {!newsLoading && educationNews && (
            <div className="mt-12 text-center">
              <div className="bg-white rounded-lg p-6 shadow-md inline-block">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>
                    <strong className="text-teal-600">
                      {educationNews.totalCount}
                    </strong>{" "}
                    articles available
                  </span>
                  <span>•</span>
                  <span>
                    Last updated: <strong>{educationNews.lastUpdated}</strong>
                  </span>
                </div>
              </div>
            </div>
          )}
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
                  Enter your details and one of our expert counsellors will
                  reach out to connect you to the right course, country,
                  university — and even scholarships!
                </p>

                <form className="space-y-6">
                  {/* Name Fields */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="firstName"
                        className="text-sm font-medium text-gray-700"
                      >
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
                      <Label
                        htmlFor="lastName"
                        className="text-sm font-medium text-gray-700"
                      >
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
                      <Label
                        htmlFor="email"
                        className="text-sm font-medium text-gray-700"
                      >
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
                      <Label
                        htmlFor="mobile"
                        className="text-sm font-medium text-gray-700"
                      >
                        Mobile number <span className="text-red-500">*</span>
                      </Label>
                      <div className="flex mt-1">
                        <select className="border border-gray-300 rounded-l-md px-3 py-2 bg-gray-50 text-sm">
                          <option value="+61">+61</option>
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                          <option value="+91">+91</option>
                          <option value="+86">+86</option>
                          <option value="+880">+880</option>
                          <option value="+49">+49</option>
                          <option value="+55">+55</option>
                          <option value="+93">+93</option>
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
                      <Label
                        htmlFor="destination"
                        className="text-sm font-medium text-gray-700"
                      >
                        Your preferred study destination{" "}
                        <span className="text-red-500">*</span>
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
                      <Label
                        htmlFor="startDate"
                        className="text-sm font-medium text-gray-700"
                      >
                        When would you like to start?{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select intake" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2024-fall">Fall 2024</SelectItem>
                          <SelectItem value="2025-spring">
                            Spring 2025
                          </SelectItem>
                          <SelectItem value="2025-fall">Fall 2025</SelectItem>
                          <SelectItem value="2026-spring">
                            Spring 2026
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Additional Preferences */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="counselling"
                        className="text-sm font-medium text-gray-700"
                      >
                        Preferred mode of counselling{" "}
                        <span className="text-red-500">*</span>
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
                      <Label
                        htmlFor="funding"
                        className="text-sm font-medium text-gray-700"
                      >
                        How would you fund your education?{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select funding" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="self">Self Funded</SelectItem>
                          <SelectItem value="scholarship">
                            Scholarship
                          </SelectItem>
                          <SelectItem value="loan">Education Loan</SelectItem>
                          <SelectItem value="family">Family Support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Study Level and Office */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label
                        htmlFor="studyLevel"
                        className="text-sm font-medium text-gray-700"
                      >
                        Preferred study level{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bachelor">
                            Bachelor's Degree
                          </SelectItem>
                          <SelectItem value="master">
                            Master's Degree
                          </SelectItem>
                          <SelectItem value="phd">PhD</SelectItem>
                          <SelectItem value="diploma">Diploma</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label
                        htmlFor="office"
                        className="text-sm font-medium text-gray-700"
                      >
                        Nearest DTR Office{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select office" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="dhaka">
                            Dhaka, Bangladesh
                          </SelectItem>
                          <SelectItem value="sydney">
                            Sydney, Australia
                          </SelectItem>
                          <SelectItem value="toronto">
                            Toronto, Canada
                          </SelectItem>
                          <SelectItem value="london">London, UK</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <Checkbox id="terms" />
                      <Label
                        htmlFor="terms"
                        className="text-sm text-gray-600 leading-relaxed"
                      >
                        I agree to{" "}
                        <Link href="/terms" className="text-teal-600 underline">
                          DTR Terms
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/privacy"
                          className="text-teal-600 underline"
                        >
                          privacy policy
                        </Link>{" "}
                        <span className="text-red-500">*</span>
                      </Label>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Checkbox id="contact" />
                      <Label
                        htmlFor="contact"
                        className="text-sm text-gray-600 leading-relaxed"
                      >
                        Please contact me by phone, email or SMS to assist with
                        my enquiry
                      </Label>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Checkbox id="updates" />
                      <Label
                        htmlFor="updates"
                        className="text-sm text-gray-600 leading-relaxed"
                      >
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
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400/90 to-teal-600/90"></div>
                <div className="relative h-full flex items-center justify-center p-8">
                  <img
                    src="https://plus.unsplash.com/premium_photo-1691962725005-15134a5c4259?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="DTR Consultant"
                    className="w-full max-w-lg h-auto rounded-lg shadow-lg object-cover"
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
