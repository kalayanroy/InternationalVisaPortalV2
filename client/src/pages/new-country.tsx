import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Globe,
  DollarSign,
  BookOpen,
  Star,
  Users,
  MapPin,
  Clock,
  Award,
  ExternalLink,
  Search,
  Filter,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

// Country data with index-based access
const countries = [
  {
    id: 1,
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
      "World-class education system",
      "Beautiful landscapes and climate",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2130&auto=format&fit=crop",
    detailedInfo: {
      description:
        "Australia offers world-class education in a vibrant multicultural environment with excellent weather and lifestyle opportunities. The country is known for its innovative research, high academic standards, and welcoming international student community.",
      livingCost: "$20,000 - $25,000 AUD/year",
      workRights: "20 hours/week during studies, unlimited during breaks",
      visaProcessingTime: "4-6 weeks",
      intakeSeasons: ["February", "July"],
      popularPrograms: ["Engineering", "Business", "Medicine", "IT", "Mining"],
    },
    universities: [
      {
        name: "Academies Australasia Pty Limited (AAPoly)(VET Courses)",
        ranking: "",
        tuition: "",
        programs: [
          "Information Technology",
          "Hospitality",
          "Business and Law",
          "Diploma",
        ],
      },
      {
        name: "ACFE (Australian College of Further Education)",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Health and Community Services",
          "Tourism and Hospitality",
          "Diploma",
        ],
      },
      {
        name: "Adelaide College of Technical Education",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Education and Training",
          "Science and Engineering",
          "Undergraduate",
          "Postgraduate",
        ],
      },
      {
        name: "AGB TRAINING",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Science and Engineering",
          "Postgraduate",
          "Undergraduate",
        ],
      },
      {
        name: "AHTS Training & Education",
        ranking: "",
        tuition: "",
        programs: [
          "Maritime Studies",
          "Business and Law",
          "Undergraduate",
          "Postgraduate",
        ],
      },
      {
        name: "AIBT ‐ Australia Institute of Business & Technology (Brighton pacific)",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Science and Engineering",
          "Health",
          "Diploma",
          "Undergraduate",
          "Postgraduate",
        ],
      },
      {
        name: "Albright‐Institute of Business and language",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Humanities and Social Sciences",
          "Languages and Communication",
          "Postgraduate",
          "Undergraduate",
        ],
      },
      {
        name: "Angad Australian Institute of Technology Pty Ltd",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Science and Engineering",
          "Education",
          "Postgraduate",
          "Diploma",
          "Undergraduate",
        ],
      },
      {
        name: "APEIRO Institute",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Science and Engineering",
          "Education",
          "Diploma",
          "Undergraduate",
          "Postgraduate",
        ],
      },
      {
        name: "Ashton College",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Health and Community Services",
          "Postgraduate",
          "Diploma",
        ],
      },
      {
        name: "Asia Pacific International College (APIC)",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Science and Engineering",
          "Education",
          "Undergraduate",
          "Postgraduate",
        ],
      },
      {
        name: "Astral Skills Institute of Australia",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Science and Engineering",
          "Health and Community Services",
          "Diploma",
          "Undergraduate",
          "Postgraduate",
        ],
      },
      {
        name: "Australian Institute of Higher Education",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Science and Engineering",
          "Postgraduate",
          "Undergraduate",
        ],
      },
      {
        name: "Australian Institute of Engineering",
        ranking: "",
        tuition: "",
        programs: [
          "Science and Engineering",
          "Business and Law",
          "Postgraduate",
          "Undergraduate",
        ],
      },
      {
        name: "Australian Institute of Entrepreneurship",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Diploma",
          "Undergraduate",
          "Postgraduate",
        ],
      },
      {
        name: "Cambridge International College (CIC)",
        ranking: "",
        tuition: "",
        programs: [
          "Business and Law",
          "Diploma",
          "Undergraduate",
          "Postgraduate",
        ],
      },
    ],
  },
  {
    id: 2,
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
      "Safe and welcoming environment",
      "Strong job market for graduates",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1519832979-6fa011b87667?q=80&w=2070&auto=format&fit=crop",
    detailedInfo: {
      description:
        "Canada offers excellent education with post-graduation work opportunities in a safe, multicultural environment. Known for its research excellence, diverse academic programs, and pathway to permanent residency.",
      livingCost: "$12,000 - $18,000 CAD/year",
      workRights: "20 hours/week during studies, full-time during breaks",
      visaProcessingTime: "4-8 weeks",
      intakeSeasons: ["September", "January", "May"],
      popularPrograms: [
        "Engineering",
        "Business",
        "Computer Science",
        "Medicine",
        "Arts",
      ],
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
        programs: [
          "Engineering",
          "Computer Science",
          "Business",
          "Medicine",
          "Arts",
        ],
      },
    ],
  },
  {
    id: 3,
    code: "CN",
    name: "China",
    fullName: "Study in China",
    tuitionFee: "$3,000 - $10,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 80+ (for English programs)",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_the_People%27s_Republic_of_China.svg",
    keyBenefits: [
      "Very affordable tuition and living costs",
      "World's second largest economy opportunities",
      "Rich cultural experience",
      "Growing international recognition",
      "Gateway to Asian markets",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=2070&auto=format&fit=crop",
    detailedInfo: {
      description:
        "China offers affordable world-class education with rapidly growing international recognition. Experience one of the world's oldest civilizations while studying in modern, well-equipped universities.",
      livingCost: "$2,000 - $5,000 USD/year",
      workRights: "Part-time work opportunities available",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["September", "February"],
      popularPrograms: [
        "Engineering",
        "Business",
        "Medicine",
        "Chinese Studies",
        "Economics",
      ],
    },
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
    id: 4,
    code: "DK",
    name: "Denmark",
    fullName: "Study in Denmark",
    tuitionFee: "Free for EU students, $15,000-20,000 EUR/year for others",
    englishRequirement: "IELTS 6.5+ or TOEFL 83+",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg",
    keyBenefits: [
      "High quality of life and happiness index",
      "Strong focus on sustainability and innovation",
      "Work-life balance culture",
      "English-taught programs available",
      "EU member benefits",
    ],
    backgroundImage:
      "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=2070&auto=format&fit=crop",
    detailedInfo: {
      description:
        "Denmark offers innovative education in a country known for its high quality of life, sustainability focus, and progressive social values. Experience Scandinavian culture while studying in a highly developed nation.",
      livingCost: "$12,000 - $18,000 EUR/year",
      workRights: "20 hours/week during studies for non-EU students",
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
];

export default function NewCountry() {
  const { id } = useParams();
  const [country, setCountry] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [programFilter, setProgramFilter] = useState("All Programs");
  const [sortBy, setSortBy] = useState("ranking");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Find country by ID
    const countryName = id || "Australia";
    const foundCountry = countries.find((c) => c.name === countryName);
    setCountry(foundCountry || countries[0]); // Default to first country if not found
  }, [id]);

  // Filter and sort universities
  const filteredUniversities =
    country?.universities
      ?.filter((university: any) => {
        const matchesSearch =
          university.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          university.programs.some((program: string) =>
            program.toLowerCase().includes(searchTerm.toLowerCase()),
          );
        const matchesProgram =
          programFilter === "All Programs" ||
          university.programs.includes(programFilter);
        return matchesSearch && matchesProgram;
      })
      ?.sort((a: any, b: any) => {
        if (sortBy === "ranking") {
          const aNum = parseInt(a.ranking.replace(/[^\d]/g, ""));
          const bNum = parseInt(b.ranking.replace(/[^\d]/g, ""));
          return aNum - bNum;
        } else if (sortBy === "tuition") {
          const aNum = parseInt(a.tuition.replace(/[^\d]/g, ""));
          const bNum = parseInt(b.tuition.replace(/[^\d]/g, ""));
          return aNum - bNum;
        } else {
          return a.name.localeCompare(b.name);
        }
      }) || [];

  // Get all unique programs for filter dropdown
  const allPrograms =
    country?.universities?.reduce((programs: string[], university: any) => {
      university.programs.forEach((program: string) => {
        if (!programs.includes(program)) {
          programs.push(program);
        }
      });
      return programs;
    }, []) || [];

  if (!country) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">
            Loading Country Information...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <div
        className="relative h-96 bg-cover bg-center mt-10"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(20, 184, 166, 0.1)), url('${country.backgroundImage}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="text-white">
            <div className="flex items-center mb-6">
              <Link href="/study-destinations">
                <Button
                  variant="outline"
                  className="border-white text-teal-600 hover:bg-white hover:text-blue-600 mr-4"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Destinations
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center p-3 shadow-lg">
                <img
                  src={country.logo}
                  alt={`${country.name} flag`}
                  className="w-16 h-10 object-cover rounded-md"
                  style={{ aspectRatio: "3/2" }}
                />
              </div>
              <div>
                <h1 className="text-5xl md:text-6xl font-bold mb-2">
                  {country.fullName}
                </h1>
                <p className="text-xl opacity-90 max-w-2xl">
                  {country.detailedInfo.description.slice(0, 120)}...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          {/* Country Overview */}
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Globe className="w-6 h-6 text-blue-600" />
              Study Overview
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed text-lg">
              {country.detailedInfo.description}
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <DollarSign className="w-6 h-6 text-green-600" />
                  <span className="font-semibold text-lg">Tuition Fee</span>
                </div>
                <p className="text-gray-600">{country.tuitionFee}</p>
              </div>
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                  <span className="font-semibold text-lg">
                    English Requirement
                  </span>
                </div>
                <p className="text-gray-600">{country.englishRequirement}</p>
              </div>
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <DollarSign className="w-6 h-6 text-orange-600" />
                  <span className="font-semibold text-lg">Living Cost</span>
                </div>
                <p className="text-gray-600">
                  {country.detailedInfo.livingCost}
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-6 h-6 text-purple-600" />
                  <span className="font-semibold text-lg">Visa Processing</span>
                </div>
                <p className="text-gray-600">
                  {country.detailedInfo.visaProcessingTime}
                </p>
              </div>
            </div>
          </div>

          {/* Key Benefits & Additional Info */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white border-2 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Star className="w-6 h-6 text-yellow-500" />
                Benefits
              </h3>
              <ul className="space-y-4">
                {country.keyBenefits.map((benefit: string, index: number) => (
                  <li
                    key={index}
                    className="text-gray-700 flex items-start gap-3 text-lg"
                  >
                    <span className="text-green-500 mt-1 text-xl">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <div className="bg-white border-2 rounded-2xl p-8">
                <h4 className="font-bold mb-4 flex items-center gap-3 text-xl">
                  <Users className="w-5 h-5 text-teal-500" />
                  Work Rights
                </h4>
                <p className="text-gray-600 text-lg">
                  {country.detailedInfo.workRights}
                </p>
              </div>

              <div className="bg-white border-2 rounded-2xl p-8">
                <h4 className="font-bold mb-4 flex items-center gap-3 text-xl">
                  <MapPin className="w-5 h-5 text-red-500" />
                  Intake Seasons
                </h4>
                <p className="text-gray-600 text-lg">
                  {country.detailedInfo.intakeSeasons.join(", ")}
                </p>
              </div>
              <div className="bg-white border-2 rounded-2xl p-8">
                <h4 className="font-bold mb-4 flex items-center gap-3 text-xl">
                  <Award className="w-5 h-5 text-red-500" />
                  Popular Study Programs Popular Study Programs
                </h4>
                <p className="text-gray-600 text-lg">
                  {country.detailedInfo.popularPrograms.map(
                    (program: string, index: number) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-teal-100 text-teal-700 px-4 py-2 text-base"
                      >
                        {program}
                      </Badge>
                    ),
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Universities List */}
          <div>
            <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Award className="w-8 h-8 text-blue-500" />
              Top Universities & Programs
            </h3>

            {/* Filter Controls */}
            <div className="bg-white border rounded-xl p-6 mb-8 shadow-sm">
              <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                {/* Search */}
                <div className="flex-1 max-w-md">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Search universities or programs..."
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
                      value={programFilter}
                      onChange={(e) => setProgramFilter(e.target.value)}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-teal-500 focus:ring-teal-500"
                    >
                      <option value="All Programs">All Programs</option>
                      {allPrograms.map((program) => (
                        <option key={program} value={program}>
                          {program}
                        </option>
                      ))}
                    </select>
                  </div>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:border-teal-500 focus:ring-teal-500"
                  >
                    <option value="ranking">Sort by Ranking</option>
                    <option value="tuition">Sort by Tuition</option>
                    <option value="name">Sort by Name</option>
                  </select>
                </div>
              </div>

              {/* Results counter */}
              <div className="mt-4">
                <p className="text-sm text-gray-600">
                  Showing {filteredUniversities.length} of{" "}
                  {country.universities.length} universities
                  {searchTerm && ` for "${searchTerm}"`}
                  {programFilter !== "All Programs" && ` in ${programFilter}`}
                </p>
              </div>
            </div>

            {/* Universities Grid - 3x3 Layout */}
            {filteredUniversities.length === 0 ? (
              <div className="text-center py-16">
                <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  No universities found
                </h3>
                <p className="text-gray-500">
                  Try adjusting your search terms or filters
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredUniversities.map((university: any, index: number) => (
                  <Card
                    key={index}
                    className="border-2 hover:border-teal-300 hover:shadow-xl transition-all duration-300 h-full"
                  >
                    <CardContent className="p-6 h-full flex flex-col">
                      {/* University Header */}
                      <div className="mb-4">
                        <h4 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                          {university.name}
                        </h4>
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <Badge
                            variant="outline"
                            className="text-blue-600 border-blue-200 font-semibold text-sm"
                          >
                            {university.ranking}
                          </Badge>
                          <span className="text-lg font-semibold text-green-600 flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            <span className="text-sm">
                              {university.tuition.split("/")[0]}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Programs */}
                      <div className="flex-1 mb-4">
                        <h5 className="font-semibold mb-2 text-gray-700 text-sm">
                          Programs:
                        </h5>
                        <div className="flex flex-wrap gap-1">
                          {university.programs
                            .slice(0, 3)
                            .map((program: string, idx: number) => (
                              <Badge
                                key={idx}
                                variant="secondary"
                                className="bg-blue-50 text-blue-700 text-xs px-2 py-1"
                              >
                                {program}
                              </Badge>
                            ))}
                          {university.programs.length > 3 && (
                            <Badge
                              variant="secondary"
                              className="bg-gray-100 text-gray-600 text-xs px-2 py-1"
                            >
                              +{university.programs.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 mt-auto">
                        <Link href="/student-application" className="flex-1">
                          <Button className="bg-teal-600 hover:bg-teal-700 text-white w-full text-sm py-2">
                            Apply Now
                          </Button>
                        </Link>
                        <Link
                          href={`/university/${university.name}`}
                          className="flex-2"
                        >
                          <Button
                            variant="outline"
                            className="border-teal-500 text-teal-600 hover:bg-teal-50 px-3 py-2"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Journey?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Take the next step towards your international education in{" "}
              {country.name}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/student-application">
                <Button className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 text-lg">
                  Apply Now
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-white text-teal-600 hover:bg-white hover:text-teal-600 px-8 py-3 text-lg"
                >
                  Get Expert Guidance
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
