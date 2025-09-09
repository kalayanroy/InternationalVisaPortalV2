import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Search,
  Globe,
  GraduationCap,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { useLocation } from "wouter";

const categories = [
  { id: "countries", name: "Countries", icon: Globe, active: true },
  {
    id: "universities",
    name: "Universities",
    icon: GraduationCap,
    active: false,
  },
  { id: "courses", name: "Courses", icon: BookOpen, active: false },
];

const popularUniversity = [
  "Australia",
  "Canada",
  "United States",
  "United Kingdom",
];

const popularFields = [
  "Engineering",
  "Business",
  "Medicine",
  "Computer Science",
  "MBA",
];

const popularCourseLevels = ["Undergraduate", "Postgraduate", "PhD", "Diploma"];

const allCountries = [
  {
    code: "AU",
    name: "Australia",
    universities: "26 Universities",
    description: "Top education destination with excellent work opportunities",
    route: "/australia-universities",
    logo: "http://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg",
  },
  {
    code: "CA",
    name: "Canada",
    universities: "15+ Universities",
    description: "Affordable education with immigration pathways",
    route: "/canada-university",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Flag_of_Canada_%28by_Boracasli%29.svg/1920px-Flag_of_Canada_%28by_Boracasli%29.svg.png",
  },
  {
    code: "UK",
    name: "United Kingdom",
    universities: "22 Universities",
    description: "Historic universities with world-class research",
    route: "/uk-universities",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg/1920px-Flag_of_the_United_Kingdom_%281-2%29.svg.png",
  },
  {
    code: "US",
    name: "United States",
    universities: "100+ Universities",
    description: "Leading innovation and research opportunities",
    route: "/usa-university",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_the_United_States.svg",
  },
  {
    code: "CN",
    name: "China",
    universities: "15+ Universities",
    description: "China offers affordable education with rapid economic growth",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_the_People%27s_Republic_of_China.svg",
  },
  {
    code: "DK",
    name: "Denmark",
    universities: "15+ Universities",
    description:
      "Denmark offers high-quality education with focus on innovation",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg",
  },
  {
    code: "AE",
    name: "Dubai",
    universities: "15+ Universities",
    description:
      "Dubai offers modern education in a tax-free environment with excellent business opportunities",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_the_United_Arab_Emirates.svg",
  },
  {
    code: "HU",
    name: "Hungary",
    universities: "15+ Universities",
    description:
      "Hungary offers affordable European education with strong programs in medicine and engineering",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Flag_of_Hungary.svg",
  },
  {
    code: "IN",
    name: "India",
    universities: "15+ Universities",
    description:
      "India offers affordable education with strong technical programs and rich cultural experiences",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg",
  },
  {
    code: "DE",
    name: "Germany",
    universities: "18+ Universities",
    description: "World-class engineering and research programs",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg",
  },
  {
    code: "FR",
    name: "France",
    universities: "12+ Universities",
    description: "Excellence in business and luxury management",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg",
  },
  {
    code: "NZ",
    name: "New Zealand",
    universities: "8+ Universities",
    description: "Beautiful landscapes with quality education",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Flag_of_New_Zealand.svg",
  },
  {
    code: "JP",
    name: "Japan",
    universities: "10+ Universities",
    description: "Technology innovation and cultural diversity",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/en/9/9e/Flag_of_Japan.svg",
  },
  {
    code: "KR",
    name: "South Korea",
    universities: "8+ Universities",
    description: "Advanced technology and competitive programs",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/09/Flag_of_South_Korea.svg",
  },
  {
    code: "MY",
    name: "Malaysia",
    universities: "8+ Universities",
    description:
      "Malaysia offers affordable, quality education in English with a multicultural environment and tropical lifestyle",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/66/Flag_of_Malaysia.svg",
  },
  {
    code: "NO",
    name: "Norway",
    universities: "8+ Universities",
    description:
      "Norway offers free, high-quality education with excellent living standards and natural beauty",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Flag_of_Norway.svg",
  },
  {
    code: "PO",
    name: "Poland",
    universities: "8+ Universities",
    description:
      "Poland offers affordable European education with rich history and growing economic opportunities.",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/12/Flag_of_Poland.svg",
  },
  {
    code: "QA",
    name: "Qatar",
    universities: "8+ Universities",
    description:
      "Qatar offers modern education with world-class facilities in a tax-free environment with excellent infrastructure",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/6/65/Flag_of_Qatar.svg",
  },
  {
    code: "SE",
    name: "Sweden",
    universities: "8+ Universities",
    description:
      "Sweden offers high-quality education with focus on innovation, sustainability, and excellent quality of life.",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Sweden.svg",
  },
];

const allUniversities = [
  {
    name: "University of Melbourne",
    country: "Australia",
    ranking: "#33 Globally",
    type: "Public",
    tuition: "$45,000/year",
    route: "/study-destinations",
    logo: "https://upload.wikimedia.org/wikipedia/en/a/ab/The_University_of_Melbourne_Logo.png", // ভাইকার পাদ (Coat of arms/logo) হিসেবে ব্যবহৃত :contentReference[oaicite:1]{index=1}
    url: "https://www.unimelb.edu.au/", // অফিসিয়াল ওয়েবসাইট :contentReference[oaicite:2]{index=2}
  },
  {
    name: "University of Sydney",
    country: "Australia",
    ranking: "#41 Globally",
    type: "Public",
    tuition: "$47,000/year",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/37/The_University_of_Sydney_Logo.svg/1920px-The_University_of_Sydney_Logo.svg.png", // Wikipedia–তে coat-of-arms পাওয়া যায়
    url: "https://www.sydney.edu.au/", // অফিসিয়াল ওয়েবসাইট (Wikipedia external)
  },
  {
    name: "Harvard University",
    country: "United States",
    ranking: "#3 Globally",
    type: "Private",
    tuition: "$54,000/year",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Harvard_University_logo.svg/1920px-Harvard_University_logo.svg.png", // Wikipedia coat-of-arms
    url: "https://www.harvard.edu/", // অফিসিয়াল ওয়েবসাইট
  },
  {
    name: "MIT",
    country: "United States",
    ranking: "#1 Globally",
    type: "Private",
    tuition: "$56,000/year",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/MIT_Logo_and_Wordmark.svg/1920px-MIT_Logo_and_Wordmark.svg.png", // Wikipedia logo
    url: "https://www.mit.edu/", // অফিসিয়াল ওয়েবসাইট
  },
  {
    name: "Oxford University",
    country: "United Kingdom",
    ranking: "#2 Globally",
    type: "Public",
    tuition: "$40,000/year",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/University_of_Oxford.svg/1920px-University_of_Oxford.svg.png", // Wikipedia
    url: "https://www.ox.ac.uk/", // অফিসিয়াল ওয়েবসাইট
  },
  {
    name: "Cambridge University",
    country: "United Kingdom",
    ranking: "#5 Globally",
    type: "Public",
    tuition: "$42,000/year",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/2/2b/University_of_Cambridge_logo.svg/1920px-University_of_Cambridge_logo.svg.png", // Wikipedia
    url: "https://www.cam.ac.uk/", // অফিসিয়াল ওয়েবসাইট
  },
  {
    name: "University of Toronto",
    country: "Canada",
    ranking: "#21 Globally",
    type: "Public",
    tuition: "$35,000/year",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/04/Utoronto_coa.svg/1024px-Utoronto_coa.svg.png", // Wikipedia
    url: "https://www.utoronto.ca/", // অফিসিয়াল
  },
  {
    name: "McGill University",
    country: "Canada",
    ranking: "#31 Globally",
    type: "Public",
    tuition: "$32,000/year",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/11/Mcgill_univ_ca_logo.png", // Wikipedia
    url: "https://www.mcgill.ca/", // অফিসিয়াল
  },
  {
    name: "Technical University Munich",
    country: "Germany",
    ranking: "#50 Globally",
    type: "Public",
    tuition: "$15,000/year",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Logo_of_the_Technical_University_of_Munich.svg/1920px-Logo_of_the_Technical_University_of_Munich.svg.png", // Wikipedia
    url: "https://www.tum.de/", // অফিসিয়াল
  },
  {
    name: "Sorbonne University",
    country: "France",
    ranking: "#72 Globally",
    type: "Public",
    tuition: "$12,000/year",
    logo: "https://upload.wikimedia.org/wikipedia/en/thumb/f/fc/Sorbonne_University_Logo.svg/1920px-Sorbonne_University_Logo.svg.png", // Wikipedia
    url: "https://www.sorbonne-universite.fr/", // অফিসিয়াল
  },
];

const allCourses = [
  {
    name: "Computer Science",
    field: "Technology",
    duration: "4 years",
    level: "Bachelor",
    popularity: "High",
    shortform: "CS",
  },
  {
    name: "Business Administration",
    field: "Business",
    duration: "4 years",
    level: "Bachelor",
    popularity: "High",
    shortform: "BA",
  },
  {
    name: "Mechanical Engineering",
    field: "Engineering",
    duration: "4 years",
    level: "Bachelor",
    popularity: "High",
    shortform: "ME",
  },
  {
    name: "Medicine",
    field: "Healthcare",
    duration: "6 years",
    level: "Bachelor",
    popularity: "Very High",
    shortform: "Med",
  },
  {
    name: "International MBA",
    field: "Business",
    duration: "2 years",
    level: "Master",
    popularity: "High",
    shortform: "IMBA",
  },
  {
    name: "Data Science",
    field: "Technology",
    duration: "2 years",
    level: "Master",
    popularity: "Very High",
    shortform: "DS",
  },
  {
    name: "Artificial Intelligence",
    field: "Technology",
    duration: "2 years",
    level: "Master",
    popularity: "Very High",
    shortform: "AI",
  },
  {
    name: "Finance",
    field: "Business",
    duration: "4 years",
    level: "Bachelor",
    popularity: "High",
    shortform: "Fin",
  },
  {
    name: "Civil Engineering",
    field: "Engineering",
    duration: "4 years",
    level: "Bachelor",
    popularity: "Medium",
    shortform: "CE",
  },
  {
    name: "Psychology",
    field: "Social Sciences",
    duration: "4 years",
    level: "Bachelor",
    popularity: "Medium",
    shortform: "Psy",
  },
];

export default function FindPerfectMatch() {
  const [activeCategory, setActiveCategory] = useState("countries");
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [, setLocation] = useLocation();

  // ✅ Updated Country Click
  const handleCountryClick = (countryName: string) => {
    const encodedName = encodeURIComponent(countryName);
    setLocation(`/find-courses?country=${encodedName}`);
  };

  // Filter data based on search query and category
  const getFilteredData = () => {
    const query = searchQuery.toLowerCase().trim();

    switch (activeCategory) {
      case "countries":
        if (!query) return allCountries;
        return allCountries.filter(
          (country) =>
            country.name.toLowerCase().includes(query) ||
            country.description.toLowerCase().includes(query),
        );

      case "universities":
        if (!query) return allUniversities;
        return allUniversities.filter(
          (university) =>
            university.name.toLowerCase().includes(query) ||
            university.country.toLowerCase().includes(query),
        );

      case "courses":
        if (!query) return allCourses;
        return allCourses.filter(
          (course) =>
            course.name.toLowerCase().includes(query) ||
            course.field.toLowerCase().includes(query),
        );

      default:
        return [];
    }
  };

  const handleSearch = () => {
    setShowResults(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleFieldClick = (field: string) => {
    setSearchQuery(field);
    setActiveCategory("courses");
    setShowResults(true);
  };

  const handleCourseLevelClick = (level: string) => {
    // Redirect to find-courses page with level parameter
    setLocation(`/find-courses?level=${encodeURIComponent(level)}`);
  };

  /*const handleCountryClick = (countryName: string) => {
    const country = allCountries.find((c) => c.name === countryName);
    if (country && country.route) {
      setLocation(country.route);
    } else {
      setSearchQuery(countryName);
      setShowResults(true);
    }
  };*/

  const handleUniversityClick = (universityName: string) => {
    // Redirect to courses page with university name as parameter
    const encodedName = encodeURIComponent(universityName);
    setLocation(`/courses/university/${encodedName}`);
  };

  const handleCourseClick = (courseName: string) => {
    // Redirect to course details page with course name as parameter
    const encodedName = encodeURIComponent(courseName);
    setLocation(`/courses/details/${encodedName}`);
  };

  const resetSearch = () => {
    setSearchQuery("");
    setShowResults(false);
  };

  const truncateText = (text: string, length: number) => {
    if (typeof window !== "undefined" && window.innerWidth < 640) {
      return text.length > length ? text.slice(0, length) + "…" : text;
    }
    return text;
  };

  const filteredData = getFilteredData();

  return (
    <section className="py-8 bg-gradient-to-br from-teal-50 via-cyan-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Find Your University
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Search universities, courses, and countries to discover your ideal
            study destination
          </p>
        </div>

        {/* Search Tabs */}
        <div className="flex justify-center mb-6">
          <div
            className="bg-white rounded-full p-1 shadow-lg border 
                          flex overflow-x-auto whitespace-nowrap no-scrollbar"
          >
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "ghost"}
                  className={`
                    rounded-full transition-all duration-300
                    px-3 py-2 sm:px-6 sm:py-3
                    ${
                      activeCategory === category.id
                        ? "bg-teal-600 text-white shadow-md"
                        : "text-gray-600 hover:text-teal-600 hover:bg-teal-50"
                    }
                  `}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {/* icon size mobile এ ছোট, বড় স্ক্রিনে normal */}
                  <IconComponent className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />

                  {/* font size mobile এ ছোট */}
                  <span className="text-xs sm:text-sm md:text-base">
                    {category.name}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder={`Search ${activeCategory}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="pl-12 pr-20 py-4 text-lg rounded-full border-gray-200 focus:border-teal-500 focus:ring-teal-500 shadow-lg"
            />
            <Button
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full px-6 bg-teal-600 hover:bg-teal-700"
            >
              Search
            </Button>
          </div>
        </div>

        {/* Popular Fields or Course Levels */}
        <div className="text-center mb-6">
          <div className="flex flex-wrap justify-center gap-3">
            {activeCategory === "countries"
              ? popularUniversity.map((country) => (
                  <Badge
                    key={country}
                    variant="outline"
                    className="px-4 py-2 text-sm bg-white hover:bg-teal-50 hover:border-teal-300 cursor-pointer transition-colors"
                    onClick={() => handleCountryClick(country)}
                  >
                    {country}
                  </Badge>
                ))
              : activeCategory === "universities"
                ? popularFields.map((field) => (
                    <Badge
                      key={field}
                      variant="outline"
                      className="px-4 py-2 text-sm bg-white hover:bg-teal-50 hover:border-teal-300 cursor-pointer transition-colors"
                      onClick={() => handleFieldClick(field)}
                    >
                      {field}
                    </Badge>
                  ))
                : activeCategory === "courses"
                  ? popularCourseLevels.map((level) => (
                      <Badge
                        key={level}
                        variant="outline"
                        className="px-4 py-2 text-sm bg-white hover:bg-teal-50 hover:border-teal-300 cursor-pointer transition-colors"
                        onClick={() => handleCourseLevelClick(level)}
                      >
                        {level}
                      </Badge>
                    ))
                  : null}
          </div>
        </div>

        {/* Search Results or Popular Content */}
        {showResults && searchQuery ? (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {activeCategory === "countries" && (
                  <Globe className="w-5 h-5 text-teal-600" />
                )}
                {activeCategory === "universities" && (
                  <GraduationCap className="w-5 h-5 text-teal-600" />
                )}
                {activeCategory === "courses" && (
                  <BookOpen className="w-5 h-5 text-teal-600" />
                )}
                <h3 className="text-xl font-semibold text-gray-900">
                  Search Results for "{searchQuery}" ({filteredData.length}{" "}
                  results)
                </h3>
              </div>
              <Button
                variant="outline"
                onClick={resetSearch}
                className="text-gray-600 hover:text-teal-600"
              >
                Clear Search
              </Button>
            </div>

            {filteredData.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>
                  No {activeCategory} found matching "{searchQuery}"
                </p>
                <Button
                  variant="outline"
                  onClick={resetSearch}
                  className="mt-4"
                >
                  View All {activeCategory}
                </Button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {filteredData.map((item, index) => (
                  <Card
                    key={index}
                    className="hover:shadow-lg transition-all duration-300 cursor-pointer group border-gray-200 hover:border-teal-300"
                    onClick={() => {
                      if (activeCategory === "countries") {
                        handleCountryClick(item.name);
                      } else if (activeCategory === "universities") {
                        handleUniversityClick(item.name);
                      } else if (activeCategory === "courses") {
                        handleCourseClick(item.name);
                      }
                    }}
                  >
                    <CardContent className="p-6">
                      {activeCategory === "countries" && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <img
                              src={(item as any).logo}
                              alt={`${(item as any).logo} logo`}
                              width={80}
                              height={80}
                              className="w12 h12 object-contain rounded-md"
                            />
                            <div>
                              <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                {item.name}
                              </h4>
                              <p className="text-sm text-blue-600 font-medium">
                                {(item as any).universities}
                              </p>
                              <p className="text-sm text-gray-600 mt-1">
                                {(item as any).description}
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                        </div>
                      )}

                      {activeCategory === "universities" && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <img
                              src={(item as any).logo}
                              alt={`${(item as any).logo} logo`}
                              width={80}
                              height={80}
                              className="w12 h12 object-contain rounded-md"
                            />
                            <div>
                              <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                {item.name}
                              </h4>
                              <p className="text-sm text-blue-600 font-medium">
                                {(item as any).ranking} •{" "}
                                {(item as any).country}
                              </p>
                              <p className="text-sm text-gray-600 mt-1">
                                {(item as any).type} • {(item as any).tuition}
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                        </div>
                      )}

                      {activeCategory === "courses" && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
                              {(item as any).shortform}
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                {item.name}
                              </h4>
                              <p className="text-sm text-blue-600 font-medium">
                                {(item as any).level} • {(item as any).duration}
                              </p>
                              <p className="text-sm text-gray-600 mt-1">
                                {(item as any).field} • Popularity:{" "}
                                {(item as any).popularity}
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-5 h-5 text-blue-600" />
              <h3 className="text-xl font-semibold text-gray-900">
                Popular Countries
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {allCountries.slice(0, 4).map((country) => (
                <Card
                  key={country.code}
                  className="hover:shadow-lg transition-all duration-300 cursor-pointer group border-gray-200 hover:border-blue-300"
                  onClick={() => handleCountryClick(country.name)}
                >
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 md:gap-4">
                        <img
                          src={(country as any).logo}
                          alt={`${(country as any).logo} logo`}
                          width={80}
                          height={50}
                          className="w-12 h-12 object-contain rounded-md"
                        />
                        <div>
                          <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors text-sm md:text-base">
                            {country.name}
                          </h4>
                          <p className="text-xs text-blue-600 font-medium md:text-sm">
                            {country.universities}
                          </p>
                          <p className="text-xs text-gray-600 mt-1 md:text-sm">
                            {truncateText(country.description, 50)}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
