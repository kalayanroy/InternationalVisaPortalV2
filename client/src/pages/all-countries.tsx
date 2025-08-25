import { useState } from "react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import {
  ArrowLeft,
  Globe,
  DollarSign,
  BookOpen,
  Star,
  Users,
  MapPin,
  Search,
  Clock,
  Award,
  Filter,
  Grid,
  List,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

const countries = [
  {
    code: "AU",
    name: "Australia",
    fullName: "Study in Australia",
    tuitionFee: "$25,000 - $45,000 AUD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 79+",
    logo: "http://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg",
    keyBenefits: [
      "Post-study work visa up to 4 years",
      "High quality of life and safety",
      "Multicultural environment",
    ],
    backgroundImage: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2130&auto=format&fit=crop",
    detailedInfo: {
      description: "Australia offers world-class education in a vibrant multicultural environment with excellent weather and lifestyle opportunities.",
      livingCost: "$20,000 - $25,000 AUD/year",
      workRights: "20 hours/week during studies, unlimited during breaks",
      visaProcessingTime: "4-6 weeks",
      intakeSeasons: ["February", "July"],
      popularPrograms: ["Engineering", "Business", "Medicine", "IT", "Mining"],
    },
    universities: [
      {
        name: "University of Melbourne",
        ranking: "#33 World",
        tuition: "$45,000 AUD/year",
        programs: ["Engineering", "Business", "Medicine", "Law", "Arts"],
      },
      {
        name: "Australian National University",
        ranking: "#27 World",
        tuition: "$42,000 AUD/year",
        programs: ["Law", "Computer Science", "Arts", "Science", "Engineering"],
      },
      {
        name: "University of Sydney",
        ranking: "#41 World",
        tuition: "$48,000 AUD/year",
        programs: ["Medicine", "Engineering", "Business", "Law", "Arts"],
      },
      {
        name: "University of Queensland",
        ranking: "#43 World",
        tuition: "$44,000 AUD/year",
        programs: ["Medicine", "Engineering", "Business", "Science", "Health"],
      },
    ],
  },
  {
    code: "CA",
    name: "Canada",
    fullName: "Study in Canada",
    tuitionFee: "$15,000 - $35,000 CAD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 80+",
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Canada_%28Pantone%29.svg",
    keyBenefits: [
      "Post graduation work permit",
      "Affordable tuition compared to US/UK",
      "High quality of life",
    ],
    backgroundImage: "https://images.unsplash.com/photo-1519832979-6fa011b87667?q=80&w=2070&auto=format&fit=crop",
    detailedInfo: {
      description: "Canada offers excellent education with post-graduation work opportunities in a safe, multicultural environment.",
      livingCost: "$12,000 - $18,000 CAD/year",
      workRights: "20 hours/week during studies, full-time during breaks",
      visaProcessingTime: "4-8 weeks",
      intakeSeasons: ["September", "January", "May"],
      popularPrograms: ["Engineering", "Business", "Computer Science", "Medicine", "Arts"],
    },
    universities: [
      {
        name: "University of Toronto",
        ranking: "#18 World",
        tuition: "$35,000 CAD/year",
        programs: ["Medicine", "Engineering", "Business", "Law", "Arts"],
      },
      {
        name: "McGill University",
        ranking: "#31 World",
        tuition: "$28,000 CAD/year",
        programs: ["Law", "Medicine", "Arts", "Science", "Engineering"],
      },
      {
        name: "University of British Columbia",
        ranking: "#46 World",
        tuition: "$32,000 CAD/year",
        programs: ["Engineering", "Computer Science", "Business", "Medicine", "Arts"],
      },
    ],
  },
  {
    code: "CN",
    name: "Study in China",
    tuitionFee: "$3,000 - $10,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 80+ (for English programs)",
    keyBenefits: [
      "Very affordable and low living costs",
      "World's second largest economy",
    ],
    universities: [
      {
        name: "Tsinghua University",
        ranking: "#17 World",
        tuition: "$8,000 USD/year",
        programs: ["Engineering", "Computer Science", "Business"],
      },
      {
        name: "Peking University",
        ranking: "#18 World",
        tuition: "$7,500 USD/year",
        programs: ["Liberal Arts", "Medicine", "Law"],
      },
      {
        name: "Fudan University",
        ranking: "#40 World",
        tuition: "$6,000 USD/year",
        programs: ["Economics", "Medicine", "International Relations"],
      },
    ],
  },
  {
    code: "DK",
    name: "Study in Denmark",
    tuitionFee: "Free for EU students, $15,000-20,000 EUR/year for others",
    englishRequirement: "IELTS 6.5+ or TOEFL 83+",
    keyBenefits: [
      "High quality of life and happiness index",
      "Strong focus on sustainability and innovation",
    ],
    universities: [
      {
        name: "University of Copenhagen",
        ranking: "#79 World",
        tuition: "€15,000 EUR/year",
        programs: ["Medicine", "Science", "Humanities"],
      },
      {
        name: "Technical University of Denmark",
        ranking: "#103 World",
        tuition: "€18,000 EUR/year",
        programs: ["Engineering", "Technology", "Science"],
      },
      {
        name: "Aarhus University",
        ranking: "#119 World",
        tuition: "€16,000 EUR/year",
        programs: ["Business", "Arts", "Science"],
      },
    ],
  },
  {
    code: "AE",
    name: "Study in Dubai",
    tuitionFee: "$15,000 - $25,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Tax-free income and lifestyle",
      "Gateway between East and West",
    ],
    universities: [
      {
        name: "American University of Dubai",
        ranking: "Regional Leader",
        tuition: "$22,000 USD/year",
        programs: ["Business", "Engineering", "Architecture"],
      },
      {
        name: "Heriot-Watt University Dubai",
        ranking: "UK Branch",
        tuition: "$18,000 USD/year",
        programs: ["Engineering", "Business", "Psychology"],
      },
      {
        name: "Murdoch University Dubai",
        ranking: "Australian Branch",
        tuition: "$20,000 USD/year",
        programs: ["Business", "IT", "Media"],
      },
    ],
  },
  {
    code: "FR",
    name: "Study in France",
    tuitionFee: "$3,000 - $15,000 EUR/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+ (for English programs)",
    keyBenefits: [
      "Rich cultural heritage and arts",
      "Affordable education with excellent quality",
    ],
    universities: [
      {
        name: "Sorbonne University",
        ranking: "#72 World",
        tuition: "€10,000 EUR/year",
        programs: ["Arts", "Medicine", "Science"],
      },
      {
        name: "École Normale Supérieure",
        ranking: "#45 World",
        tuition: "€12,000 EUR/year",
        programs: ["Philosophy", "Literature", "Sciences"],
      },
      {
        name: "Sciences Po",
        ranking: "Top Political Science",
        tuition: "€15,000 EUR/year",
        programs: ["Political Science", "International Relations", "Economics"],
      },
    ],
  },
  {
    code: "DE",
    name: "Germany",
    fullName: "Study in Germany",
    tuitionFee: "Free for public universities, €20,000 EUR/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 87+",
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg",
    keyBenefits: [
      "Free education at public universities",
      "Europe's strongest economy",
      "Strong research opportunities",
    ],
    backgroundImage: "https://images.unsplash.com/photo-1618259278412-2819cbdea4dc?q=80&w=1121&auto=format&fit=crop",
    detailedInfo: {
      description: "Germany provides free education at public universities and is renowned for its engineering, research excellence, and strong economy.",
      livingCost: "$10,000 - $15,000 EUR/year",
      workRights: "120 full days or 240 half days per year",
      visaProcessingTime: "4-8 weeks",
      intakeSeasons: ["October", "April"],
      popularPrograms: ["Engineering", "Computer Science", "Business", "Medicine", "Research"],
    },
    universities: [
      {
        name: "Technical University of Munich",
        ranking: "#37 World",
        tuition: "Free (Public)",
        programs: ["Engineering", "Computer Science", "Natural Sciences", "Medicine", "Management"],
      },
      {
        name: "LMU Munich",
        ranking: "#46 World",
        tuition: "Free (Public)",
        programs: ["Medicine", "Law", "Economics", "Science", "Humanities"],
      },
      {
        name: "Heidelberg University",
        ranking: "#64 World",
        tuition: "Free (Public)",
        programs: ["Medicine", "Life Sciences", "Humanities", "Law", "Economics"],
      },
    ],
  },
  {
    code: "UK",
    name: "United Kingdom",
    fullName: "Study in United Kingdom",
    tuitionFee: "$25,000 - $45,000 GBP/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 87+",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg",
    keyBenefits: [
      "World's most prestigious universities",
      "Rich academic and cultural heritage",
      "2-year post-study work visa",
    ],
    backgroundImage: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=1171&auto=format&fit=crop",
    detailedInfo: {
      description: "The UK is home to some of the world's most prestigious universities with centuries of academic excellence and rich cultural heritage.",
      livingCost: "$15,000 - $25,000 GBP/year",
      workRights: "20 hours/week during studies, 2-year post-study work visa",
      visaProcessingTime: "3-6 weeks",
      intakeSeasons: ["September", "January"],
      popularPrograms: ["Business", "Engineering", "Medicine", "Law", "Arts & Humanities"],
    },
    universities: [
      {
        name: "University of Cambridge",
        ranking: "#2 World",
        tuition: "$45,000 GBP/year",
        programs: ["Engineering", "Medicine", "Law", "Business", "Natural Sciences"],
      },
      {
        name: "University of Oxford",
        ranking: "#4 World",
        tuition: "$43,000 GBP/year",
        programs: ["Medicine", "Law", "Business", "Engineering", "Humanities"],
      },
      {
        name: "Imperial College London",
        ranking: "#6 World",
        tuition: "$42,000 GBP/year",
        programs: ["Engineering", "Medicine", "Science", "Business", "Computing"],
      },
    ],
  },
  {
    code: "US",
    name: "United States",
    fullName: "Study in United States",
    tuitionFee: "$30,000 - $60,000 USD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 100+",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_the_United_States.svg",
    keyBenefits: [
      "World's top universities and research facilities",
      "Diverse academic programs and career opportunities",
      "Optional Practical Training (OPT) for work experience",
    ],
    backgroundImage: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=1200&auto=format&fit=crop",
    detailedInfo: {
      description: "The USA hosts the world's leading universities and offers unparalleled opportunities for academic and career advancement across all fields.",
      livingCost: "$15,000 - $25,000 USD/year",
      workRights: "On-campus work during studies, OPT after graduation",
      visaProcessingTime: "2-4 months",
      intakeSeasons: ["Fall (August)", "Spring (January)", "Summer (May)"],
      popularPrograms: ["Engineering", "Business", "Computer Science", "Medicine", "Liberal Arts"],
    },
    universities: [
      {
        name: "Harvard University",
        ranking: "#1 World",
        tuition: "$60,000 USD/year",
        programs: ["Business", "Medicine", "Law", "Engineering", "Liberal Arts"],
      },
      {
        name: "Stanford University",
        ranking: "#3 World",
        tuition: "$58,000 USD/year",
        programs: ["Engineering", "Computer Science", "Business", "Medicine", "Liberal Arts"],
      },
      {
        name: "MIT",
        ranking: "#5 World",
        tuition: "$57,000 USD/year",
        programs: ["Engineering", "Computer Science", "Science", "Business", "Architecture"],
      },
    ],
  },
];

export default function AllCountries() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [selectedCountry, setSelectedCountry] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState<"name" | "tuition" | "popularity">("name");

  // Filter and sort countries
  const filteredCountries = countries
    .filter(country => 
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.detailedInfo?.popularPrograms?.some(program => 
        program.toLowerCase().includes(searchTerm.toLowerCase())
      ) ||
      country.universities?.some(uni => 
        uni.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "tuition":
          return a.tuitionFee.localeCompare(b.tuitionFee);
        default:
          return 0;
      }
    });

  const UniversityModal = ({ country }: { country: any }) => (
    <DialogContent className="max-w-6xl max-h-[85vh] overflow-y-auto scrollbar-thin">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-3 text-2xl mb-4">
          <div className="w-16 h-16 bg-white shadow-lg rounded-xl flex items-center justify-center p-2">
            <img
              src={country.logo}
              alt={`${country.name} flag`}
              className="w-12 h-8 object-cover rounded-md"
              style={{ aspectRatio: "3/2" }}
            />
          </div>
          Study in {country.name} - Complete Guide
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-8">
        {/* Country Overview */}
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6 rounded-xl border">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Globe className="w-6 h-6 text-teal-600" />
            Study Overview
          </h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            {country.detailedInfo?.description}
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span className="font-semibold">Tuition Fee</span>
              </div>
              <p className="text-sm text-gray-600">{country.tuitionFee}</p>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <span className="font-semibold">English Requirement</span>
              </div>
              <p className="text-sm text-gray-600">{country.englishRequirement}</p>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-5 h-5 text-orange-600" />
                <span className="font-semibold">Living Cost</span>
              </div>
              <p className="text-sm text-gray-600">{country.detailedInfo?.livingCost}</p>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-purple-600" />
                <span className="font-semibold">Visa Processing</span>
              </div>
              <p className="text-sm text-gray-600">{country.detailedInfo?.visaProcessingTime}</p>
            </div>
          </div>
        </div>

        {/* Key Benefits & Additional Info */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border rounded-xl p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Key Benefits
            </h3>
            <ul className="space-y-3">
              {country.keyBenefits.map((benefit: string, index: number) => (
                <li key={index} className="text-gray-700 flex items-start gap-3">
                  <span className="text-green-500 mt-1 text-lg">✓</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white border rounded-xl p-6">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-teal-500" />
                Work Rights
              </h4>
              <p className="text-sm text-gray-600">{country.detailedInfo?.workRights}</p>
            </div>
            
            <div className="bg-white border rounded-xl p-6">
              <h4 className="font-bold mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500" />
                Intake Seasons
              </h4>
              <p className="text-sm text-gray-600">{country.detailedInfo?.intakeSeasons?.join(", ")}</p>
            </div>
          </div>
        </div>

        {/* Popular Programs */}
        <div className="bg-white border rounded-xl p-6">
          <h4 className="font-bold mb-4 text-lg">Popular Study Programs</h4>
          <div className="flex flex-wrap gap-3">
            {country.detailedInfo?.popularPrograms?.map((program: string, index: number) => (
              <Badge key={index} variant="secondary" className="bg-teal-100 text-teal-700 px-3 py-1">
                {program}
              </Badge>
            ))}
          </div>
        </div>

        {/* Universities List */}
        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Award className="w-6 h-6 text-blue-500" />
            Top Universities & Programs
          </h3>
          <div className="grid gap-6">
            {country.universities.map((university: any, index: number) => (
              <Card key={index} className="border-2 hover:border-teal-300 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{university.name}</h4>
                      <div className="flex flex-wrap items-center gap-4">
                        <Badge variant="outline" className="text-blue-600 border-blue-200 font-semibold">
                          {university.ranking}
                        </Badge>
                        <span className="text-lg font-semibold text-green-600 flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {university.tuition}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Link href="/student-application">
                        <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                          Apply Now
                        </Button>
                      </Link>
                      <Button variant="outline" className="border-teal-500 text-teal-600 hover:bg-teal-50">
                        More Details
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold mb-3 text-gray-700">Available Programs & Courses:</h5>
                    <div className="flex flex-wrap gap-2">
                      {university.programs.map((program: string, idx: number) => (
                        <Badge key={idx} variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 cursor-default">
                          {program}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DialogContent>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 text-white py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Study Destinations Worldwide
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-4xl mx-auto">
              Discover world-class education opportunities across the globe. Compare universities, programs, costs, and find your perfect study destination.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white shadow-sm sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search countries, universities, or programs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>
            </div>
            
            {/* Controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-500" />
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-teal-500 focus:ring-teal-500"
                >
                  <option value="name">Sort by Name</option>
                  <option value="tuition">Sort by Tuition</option>
                  <option value="popularity">Sort by Popularity</option>
                </select>
              </div>
              
              <div className="flex border border-gray-300 rounded-md">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-r-none"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-l-none"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Results counter */}
          <div className="mt-4">
            <p className="text-sm text-gray-600">
              Showing {filteredCountries.length} of {countries.length} study destinations
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </div>
        </div>
      </div>

      {/* Countries Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredCountries.length === 0 ? (
          <div className="text-center py-16">
            <Globe className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No destinations found</h3>
            <p className="text-gray-500">Try adjusting your search terms or filters</p>
          </div>
        ) : (
          <div className={viewMode === "grid" ? "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-6"}>
            {filteredCountries.map((country) => (
              <Card
                key={country.code}
                className={`group relative overflow-hidden hover:shadow-xl transition-all duration-300 border-2 hover:border-teal-300 ${
                  viewMode === "list" ? "flex flex-col md:flex-row" : "h-[500px]"
                }`}
                style={{
                  backgroundImage: `linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(20, 184, 166, 0.9)), url('${country.backgroundImage}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <CardContent className={`p-6 text-white h-full flex flex-col ${
                  viewMode === "list" ? "md:flex-row md:items-center" : ""
                }`}>
                  {/* Country Header */}
                  <div className={`${viewMode === "list" ? "flex items-center gap-6 flex-1" : "text-center mb-6"}}`}>
                    <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center p-2 shadow-lg mx-auto">
                      <img
                        src={country.logo}
                        alt={`${country.name} flag`}
                        className="w-12 h-8 object-cover rounded-md"
                        style={{ aspectRatio: "3/2" }}
                      />
                    </div>
                    <div className={viewMode === "list" ? "" : "mt-4"}>
                      <h3 className="text-2xl font-bold mb-2">{country.name}</h3>
                      <p className="text-sm opacity-90">{country.detailedInfo?.description?.slice(0, 100)}...</p>
                    </div>
                  </div>

                  {/* Info Sections */}
                  <div className={`flex-1 ${viewMode === "list" ? "grid grid-cols-2 gap-4 mx-8" : "space-y-4"}}`}>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm font-semibold">Tuition Fee</span>
                      </div>
                      <p className="text-sm">{country.tuitionFee}</p>
                    </div>

                    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="w-4 h-4 text-green-400" />
                        <span className="text-sm font-semibold">English Requirement</span>
                      </div>
                      <p className="text-sm">{country.englishRequirement}</p>
                    </div>

                    {viewMode === "grid" && (
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Star className="w-4 h-4 text-blue-400" />
                          <span className="text-sm font-semibold">Key Benefits</span>
                        </div>
                        <ul className="space-y-1">
                          {country.keyBenefits.slice(0, 2).map((benefit, index) => (
                            <li key={index} className="text-xs flex items-start gap-2">
                              <span className="text-yellow-400 mt-0.5">•</span>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className={`flex gap-3 mt-6 ${viewMode === "list" ? "" : "mt-auto"}}`}>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          className="flex-1 bg-white/20 backdrop-blur-sm hover:bg-white hover:text-gray-900 text-white border border-white/30 transition-all duration-300"
                          onClick={() => setSelectedCountry(country)}
                        >
                          <BookOpen className="w-4 h-4 mr-2" />
                          Learn More
                        </Button>
                      </DialogTrigger>
                      {selectedCountry && (
                        <UniversityModal country={selectedCountry} />
                      )}
                    </Dialog>

                    <Link href="/student-application" className="flex-1">
                      <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white transition-all duration-300">
                        Apply Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-3xl p-12 text-white">
            <h2 className="text-4xl font-bold mb-6">Ready to Start Your Global Education Journey?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
              Get personalized guidance from our education experts and find the perfect university and program for your career goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/student-application">
                <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                  Start Your Application
                </Button>
              </Link>
              <Link href="/consultation">
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold">
                  Book Free Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
