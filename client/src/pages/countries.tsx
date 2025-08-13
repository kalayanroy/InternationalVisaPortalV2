import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  Search,
  MapPin,
  Users,
  GraduationCap,
  Building2,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  Award,
  FileText,
  CheckCircle,
  Home,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/header";

const countriesData = [
  {
    id: "canada",
    name: "Canada",
    code: "CA",
    flag: "🇨🇦",
    universities: "500+ Unis",
    description:
      "World-class education with post-graduation work opportunities",
    topUniversities: [
      "University of Toronto",
      "McGill University",
      "University of British Columbia",
    ],
    popularPrograms: [
      "Computer Science",
      "Business",
      "Engineering",
      "Medicine",
    ],
    averageTuition: "$30,000 - $60,000 CAD",
    livingCost: "$15,000 - $25,000 CAD",
    workRights: "20 hours/week during studies, full-time during breaks",
  },
  {
    id: "australia",
    name: "Australia",
    code: "AU",
    flag: "🇦🇺",
    universities: "300+ Unis",
    description:
      "High-quality education in a vibrant multicultural environment",
    topUniversities: [
      "University of Melbourne",
      "Australian National University",
      "University of Sydney",
    ],
    popularPrograms: [
      "Engineering",
      "Business Administration",
      "Medicine",
      "IT",
    ],
    averageTuition: "$35,000 - $70,000 AUD",
    livingCost: "$20,000 - $30,000 AUD",
    workRights: "20 hours/week during studies, unlimited during breaks",
  },
  {
    id: "uk",
    name: "United Kingdom",
    code: "GB",
    flag: "🇬🇧",
    universities: "400+ Unis",
    description: "Historic institutions with globally recognized degrees",
    topUniversities: [
      "Oxford University",
      "Cambridge University",
      "Imperial College London",
    ],
    popularPrograms: ["Business", "Law", "Medicine", "Engineering"],
    averageTuition: "£15,000 - £45,000 GBP",
    livingCost: "£12,000 - £20,000 GBP",
    workRights: "20 hours/week during studies, full-time during holidays",
  },
  {
    id: "usa",
    name: "United States",
    code: "US",
    flag: "🇺🇸",
    universities: "1000+ Unis",
    description: "Leading research universities with extensive program options",
    topUniversities: ["Harvard University", "Stanford University", "MIT"],
    popularPrograms: [
      "Computer Science",
      "Business",
      "Engineering",
      "Medicine",
    ],
    averageTuition: "$40,000 - $80,000 USD",
    livingCost: "$15,000 - $35,000 USD",
    workRights: "On-campus work allowed, limited off-campus opportunities",
  },
  {
    id: "germany",
    name: "Germany",
    code: "DE",
    flag: "🇩🇪",
    universities: "250+ Unis",
    description:
      "Affordable quality education with strong industry connections",
    topUniversities: [
      "Technical University of Munich",
      "University of Heidelberg",
      "Humboldt University",
    ],
    popularPrograms: [
      "Engineering",
      "Computer Science",
      "Business",
      "Medicine",
    ],
    averageTuition: "€500 - €25,000 EUR",
    livingCost: "€8,000 - €15,000 EUR",
    workRights: "120 full days or 240 half days per year",
  },
  {
    id: "singapore",
    name: "Singapore",
    code: "SG",
    flag: "🇸🇬",
    universities: "50+ Unis",
    description: "Asia's education hub with excellent career prospects",
    topUniversities: [
      "National University of Singapore",
      "Nanyang Technological University",
    ],
    popularPrograms: [
      "Business",
      "Engineering",
      "Computer Science",
      "Medicine",
    ],
    averageTuition: "$30,000 - $50,000 SGD",
    livingCost: "$15,000 - $25,000 SGD",
    workRights: "16 hours/week during studies with permit",
  },
];

const topUniversities = [
  {
    name: "Harvard University",
    country: "United States",
    ranking: "#3 World",
    flag: "🇺🇸",
  },
  {
    name: "University of Toronto",
    country: "Canada",
    ranking: "#21 World",
    flag: "🇨🇦",
  },
  {
    name: "University of Melbourne",
    country: "Australia",
    ranking: "#33 World",
    flag: "🇦🇺",
  },
  {
    name: "Oxford University",
    country: "United Kingdom",
    ranking: "#4 World",
    flag: "🇬🇧",
  },
];

const popularCourses = [
  { name: "Computer Science", demand: "High Demand", icon: "💻" },
  { name: "Business Administration", demand: "Popular", icon: "📊" },
  { name: "Engineering", demand: "High Salary", icon: "⚙️" },
  { name: "Medicine", demand: "Prestigious", icon: "🏥" },
];

const testimonials = [
  {
    id: 1,
    name: "Aisha Patel",
    university: "Oxford University, UK",
    avatar: "A",
    color: "bg-purple-500",
    rating: 5,
    comment:
      "I never thought I could get into Oxford! DTR's personalized approach helped me craft the perfect application. Their support was invaluable throughout the entire journey.",
  },
  {
    id: 2,
    name: "David Kim",
    university: "MIT, United States",
    avatar: "D",
    color: "bg-red-500",
    rating: 5,
    comment:
      "Getting into MIT seemed impossible, but DTR's expert guidance made it happen. They helped me showcase my strengths and navigate the competitive application process.",
  },
  {
    id: 3,
    name: "Lisa Rodriguez",
    university: "TU Munich, Germany",
    avatar: "L",
    color: "bg-orange-500",
    rating: 5,
    comment:
      "Studying engineering in Germany was my dream. DTR not only helped with applications but also prepared me for the cultural transition. Excellent service!",
  },
  {
    id: 4,
    name: "Raj Sharma",
    university: "University of Toronto, Canada",
    avatar: "R",
    color: "bg-teal-500",
    rating: 5,
    comment:
      "The team understood my goals and matched me with Toronto university. Their expertise of international programs was exceptional!",
  },
  {
    id: 5,
    name: "Michael Chen",
    university: "University of Toronto, Canada",
    avatar: "M",
    color: "bg-blue-500",
    rating: 4,
    comment:
      "Great assistance was outstanding! Worried about the complex application process, but their team handled everything professionally. Now I'm doing computer science in Canada.",
  },
  {
    id: 6,
    name: "Sarah Johnson",
    university: "University of Sydney, Australia",
    avatar: "S",
    color: "bg-green-500",
    rating: 5,
    comment:
      "The visa process seemed daunting, but DTR made it smooth and stress-free. Their guidance was invaluable in securing my student visa for Australia.",
  },
];

const expertTeam = [
  {
    id: 1,
    name: "Dr. Sarah Mitchell",
    position: "Senior Education Consultant",
    avatar: "DR",
    avatarColor: "bg-blue-600",
    expertise: "University Selection Expert",
    duration: "3:45 min",
    description:
      "With 15 years of experience in international education, I'll guide you through the university selection process and help you find the perfect match for your academic goals.",
    gradientFrom: "from-blue-600",
    gradientTo: "to-purple-600",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    videoTitle: "University Selection Guide - Dr. Sarah Mitchell",
  },
  {
    id: 2,
    name: "Michael Johnson",
    position: "Visa & Immigration Specialist",
    avatar: "MJ",
    avatarColor: "bg-green-600",
    expertise: "Visa Success Expert",
    duration: "4:12 min",
    description:
      "Visa applications can be complex, but with the right guidance, success is achievable. I've helped thousands of students navigate the visa process successfully.",
    gradientFrom: "from-green-600",
    gradientTo: "to-teal-600",
    videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
    videoTitle: "Visa Success Tips - Michael Johnson",
  },
];

const studentSuccessStories = [
  {
    id: 1,
    name: "Ananya Patel",
    university: "Harvard University, USA",
    avatar: "AP",
    avatarColor: "bg-purple-600",
    field: "Computer Science",
    duration: "5:23 min",
    description:
      "From a small town in India to Harvard University - DTR Consultation made my impossible dream come true. Here's my complete journey and tips for future students.",
    gradientFrom: "from-purple-600",
    gradientTo: "to-pink-600",
    videoUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
    videoTitle: "Harvard Success Story - Ananya Patel",
  },
  {
    id: 2,
    name: "James Liu",
    university: "University of Toronto, Canada",
    avatar: "JL",
    avatarColor: "bg-orange-600",
    field: "Mechanical Engineering",
    duration: "4:56 min",
    description:
      "The visa process seemed overwhelming, but DTR's step-by-step guidance made it smooth. Now I'm studying engineering in Toronto and loving every moment!",
    gradientFrom: "from-orange-600",
    gradientTo: "to-red-600",
    videoUrl: "https://www.youtube.com/embed/ZXsQAXx_ao0",
    videoTitle: "Toronto Engineering Journey - James Liu",
  },
];

const institutionalPartners = [
  {
    id: 1,
    name: "Harvard University",
    abbreviation: "HARV",
    country: "USA",
    color: "bg-purple-600",
  },
  {
    id: 2,
    name: "Stanford University",
    abbreviation: "STAN",
    country: "USA",
    color: "bg-red-600",
  },
  {
    id: 3,
    name: "University of Toronto",
    abbreviation: "UofT",
    country: "Canada",
    color: "bg-blue-600",
  },
  {
    id: 4,
    name: "University of Melbourne",
    abbreviation: "MELB",
    country: "Australia",
    color: "bg-teal-600",
  },
  {
    id: 5,
    name: "Oxford University",
    abbreviation: "OXF",
    country: "UK",
    color: "bg-purple-700",
  },
  {
    id: 6,
    name: "MIT",
    abbreviation: "MIT",
    country: "USA",
    color: "bg-slate-600",
  },
];

const services = [
  {
    id: 1,
    title: "University Selection",
    description:
      "Expert guidance to choose the right university based on your profile, preferences, and career goals.",
    icon: GraduationCap,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
    features: [
      "Profile assessment",
      "University matching",
      "Program recommendations",
    ],
  },
  {
    id: 2,
    title: "Application Assistance",
    description:
      "Complete support for your university applications, from documents to submission.",
    icon: FileText,
    bgColor: "bg-green-50",
    iconColor: "text-green-600",
    features: [
      "Document preparation",
      "Essay writing support",
      "Application review",
    ],
  },
  {
    id: 3,
    title: "Visa Support",
    description:
      "End-to-end visa assistance to ensure smooth approval and travel preparation.",
    icon: CheckCircle,
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    features: [
      "Visa documentation",
      "Interview preparation",
      "Travel guidance",
    ],
  },
  {
    id: 4,
    title: "Scholarship Guidance",
    description:
      "Help you find and apply for scholarships to reduce your education costs.",
    icon: Award,
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600",
    features: [
      "Scholarship search",
      "Application support",
      "Financial planning",
    ],
  },
  {
    id: 5,
    title: "Test Preparation",
    description:
      "Comprehensive preparation for IELTS, TOEFL, GRE, GMAT, and other required tests.",
    icon: Building2,
    bgColor: "bg-pink-50",
    iconColor: "text-pink-600",
    features: ["Practice tests", "Study materials", "Expert coaching"],
  },
  {
    id: 6,
    title: "Pre-Departure Support",
    description:
      "Complete preparation for your journey including accommodation and cultural orientation.",
    icon: Home,
    bgColor: "bg-teal-50",
    iconColor: "text-teal-600",
    features: [
      "Accommodation assistance",
      "Cultural orientation",
      "Travel arrangements",
    ],
  },
];

export default function Countries() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("countries");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<{
    title: string;
    url: string;
  } | null>(null);
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);

  const filters = [
    "Engineering",
    "Business",
    "Medicine",
    "Computer Science",
    "MBA",
  ];

  const filteredCountries = countriesData.filter(
    (country) =>
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.popularPrograms.some((program) =>
        program.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
  );

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter],
    );
  };

  // Auto-slide testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000); // Change testimonial every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const goToTestimonial = (index: number) => {
    setCurrentTestimonialIndex(index);
  };

  // Get visible testimonials (3 at a time)
  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentTestimonialIndex + i) % testimonials.length;
      visible.push(testimonials[index]);
    }
    return visible;
  };

  // Video modal functions
  const openVideo = (title: string, url: string) => {
    setCurrentVideo({ title, url });
    setIsVideoModalOpen(true);
  };

  const closeVideo = () => {
    setIsVideoModalOpen(false);
    setCurrentVideo(null);
  };

  // Chatbot functions
  const toggleChatbot = () => {
    setIsChatbotOpen(!isChatbotOpen);
  };

  const openWhatsApp = () => {
    const phoneNumber = "61420959371"; // Replace with actual WhatsApp number
    const message =
      "Hi! I'm interested in studying abroad and would like to know more about your services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-white">
      <Header />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-teal-500 to-teal-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <MapPin className="w-8 h-8 text-white" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Find Your Dream University
          </h1>

          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed">
            Discover world-class education opportunities across the globe. From
            prestigious universities to affordable programs, we'll help you find
            the perfect match.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <div className="bg-yellow-400 text-black px-4 py-2 rounded-full text-lg font-semibold">
              Study at: 5+ Countries
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              className="bg-white text-teal-600 hover:bg-gray-100 font-semibold"
            >
              Explore Universities
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-teal-600"
            >
              Book Consultation
            </Button>
          </div>

          {/* Statistics */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">
              Trusted by Students Worldwide
            </h3>
            <p className="text-lg mb-8">
              Our proven track record speaks for itself
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-2">
                8,700
              </div>
              <div className="text-sm">Students Placed</div>
              <div className="text-xs opacity-75">Since 2015</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-2">500</div>
              <div className="text-sm">Universities</div>
              <div className="text-xs opacity-75">Global Partners</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-2">95%</div>
              <div className="text-sm">Visa Success</div>
              <div className="text-xs opacity-75">Average Rate</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-2">18</div>
              <div className="text-sm">Countries</div>
              <div className="text-xs opacity-75">Study Destinations</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Find Your Perfect Match
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Search universities, courses, and countries to discover your ideal
              study destination
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="flex bg-white rounded-lg p-1 shadow-md">
              <button
                onClick={() => setActiveTab("countries")}
                className={`px-6 py-3 rounded-md font-medium transition-all ${
                  activeTab === "countries"
                    ? "bg-blue-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                🌍 Countries
              </button>
              <button
                onClick={() => setActiveTab("universities")}
                className={`px-6 py-3 rounded-md font-medium transition-all ${
                  activeTab === "universities"
                    ? "bg-blue-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                🎓 Universities
              </button>
              <button
                onClick={() => setActiveTab("courses")}
                className={`px-6 py-3 rounded-md font-medium transition-all ${
                  activeTab === "courses"
                    ? "bg-blue-500 text-white shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                📚 Courses
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search countries, universities, or courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-16 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 shadow-lg"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Button
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-500 hover:bg-blue-600"
              >
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Filter Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => toggleFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedFilters.includes(filter)
                    ? "bg-blue-500 text-white shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-blue-300"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Search Results */}
          {searchTerm && (
            <div className="max-w-4xl mx-auto">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Results for "{searchTerm}"
                </h3>
                <p className="text-gray-600">
                  {filteredCountries.length} results found
                </p>
              </div>

              <div className="space-y-4">
                {activeTab === "countries" &&
                  filteredCountries.map((country) => (
                    <div
                      key={country.id}
                      className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center mb-4">
                          <span className="text-4xl mr-4">{country.flag}</span>
                          <div>
                            <h4 className="text-xl font-bold text-gray-900 mb-1">
                              {country.name}
                            </h4>
                            <p className="text-gray-600 mb-2">
                              {country.description}
                            </p>
                            <div className="flex items-center text-sm text-gray-500">
                              <MapPin className="w-4 h-4 mr-1" />
                              <span>{country.universities}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Badge variant="secondary">University</Badge>
                          <Button
                            size="sm"
                            className="bg-blue-500 hover:bg-blue-600"
                          >
                            Learn More
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-2">
                            Top Universities:
                          </h5>
                          <ul className="text-sm text-gray-600 space-y-1">
                            {country.topUniversities
                              .slice(0, 3)
                              .map((uni, index) => (
                                <li key={index}>• {uni}</li>
                              ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-2">
                            Popular Programs:
                          </h5>
                          <div className="flex flex-wrap gap-1">
                            {country.popularPrograms
                              .slice(0, 4)
                              .map((program, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {program}
                                </Badge>
                              ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                {activeTab === "universities" &&
                  filteredCountries.map((country) =>
                    country.topUniversities
                      .filter((uni) =>
                        uni.toLowerCase().includes(searchTerm.toLowerCase()),
                      )
                      .map((uni, index) => (
                        <div
                          key={`${country.id}-${index}`}
                          className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center">
                              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                                <GraduationCap className="w-6 h-6 text-purple-600" />
                              </div>
                              <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-1">
                                  {uni}
                                </h4>
                                <p className="text-gray-600 mb-2">
                                  {country.name}, {country.code}
                                </p>
                                <p className="text-sm text-gray-500">
                                  Top-ranked {country.name.toLowerCase()}{" "}
                                  university with excellent programs in
                                  engineering, business, and medicine.
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Badge variant="secondary">University</Badge>
                              <Button
                                size="sm"
                                className="bg-purple-500 hover:bg-purple-600"
                              >
                                Learn More
                              </Button>
                            </div>
                          </div>
                        </div>
                      )),
                  )}

                {activeTab === "courses" &&
                  filteredCountries.map((country) =>
                    country.popularPrograms
                      .filter(
                        (program) =>
                          selectedFilters.length === 0 ||
                          selectedFilters.some((filter) =>
                            program
                              .toLowerCase()
                              .includes(filter.toLowerCase()),
                          ),
                      )
                      .map((program, index) => (
                        <div
                          key={`${country.id}-course-${index}`}
                          className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center">
                              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                                <Building2 className="w-6 h-6 text-green-600" />
                              </div>
                              <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-1">
                                  {program}
                                </h4>
                                <p className="text-gray-600 mb-2">
                                  Available in {country.name}
                                </p>
                                <p className="text-sm text-gray-500">
                                  Comprehensive {program.toLowerCase()} programs
                                  with excellent career prospects and industry
                                  connections.
                                </p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Badge variant="secondary">Courses</Badge>
                              <Button
                                size="sm"
                                className="bg-green-500 hover:bg-green-600"
                              >
                                Learn More
                              </Button>
                            </div>
                          </div>
                        </div>
                      )),
                  )}

                {filteredCountries.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      No results found
                    </h3>
                    <p className="text-gray-600">
                      Try adjusting your search terms or filters
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Popular Countries */}
            <div className="bg-blue-50 rounded-xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Popular Countries
                </h3>
              </div>

              <div className="space-y-4">
                {filteredCountries.slice(0, 4).map((country) => (
                  <Link key={country.id} href={`/${country.id}`}>
                    <div className="flex items-center justify-between p-4 bg-white rounded-lg hover:shadow-md transition-all cursor-pointer group">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{country.flag}</span>
                        <div>
                          <div className="font-semibold text-gray-900 group-hover:text-blue-600">
                            {country.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {country.universities}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-400 group-hover:text-blue-500">
                        →
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Top Universities */}
            <div className="bg-purple-50 rounded-xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3">
                  <GraduationCap className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Top Universities
                </h3>
              </div>

              <div className="space-y-4">
                {topUniversities.map((university, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-semibold text-gray-900 leading-tight">
                        {university.name}
                      </div>
                      <Badge
                        variant="secondary"
                        className="bg-yellow-100 text-yellow-800 text-xs"
                      >
                        {university.ranking}
                      </Badge>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <span className="mr-2">{university.flag}</span>
                      {university.country}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Courses */}
            <div className="bg-green-50 rounded-xl p-8">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                  <Building2 className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Popular Courses
                </h3>
              </div>

              <div className="space-y-4">
                {popularCourses.map((course, index) => (
                  <div
                    key={index}
                    className="p-4 bg-white rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex items-center mb-2">
                      <span className="text-xl mr-3">{course.icon}</span>
                      <div className="font-semibold text-gray-900">
                        {course.name}
                      </div>
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        course.demand === "High Demand"
                          ? "border-red-200 text-red-700"
                          : course.demand === "Popular"
                            ? "border-blue-200 text-blue-700"
                            : course.demand === "High Salary"
                              ? "border-green-200 text-green-700"
                              : "border-purple-200 text-purple-700"
                      }`}
                    >
                      {course.demand}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Countries Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Explore Study Destinations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCountries.map((country) => (
              <Card
                key={country.id}
                className="hover:shadow-xl transition-all duration-300 group"
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <span className="text-3xl mr-3">{country.flag}</span>
                      <div>
                        <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                          {country.name}
                        </CardTitle>
                        <p className="text-sm text-gray-500">
                          {country.universities}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {country.description}
                  </p>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900 mb-2">
                      Top Universities
                    </h4>
                    <div className="space-y-1">
                      {country.topUniversities.slice(0, 2).map((uni, index) => (
                        <div
                          key={index}
                          className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded"
                        >
                          {uni}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm text-gray-900 mb-2">
                      Popular Programs
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {country.popularPrograms
                        .slice(0, 3)
                        .map((program, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="text-xs"
                          >
                            {program}
                          </Badge>
                        ))}
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Avg. Tuition:</span>
                      <span className="font-medium">
                        {country.averageTuition}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Living Cost:</span>
                      <span className="font-medium">{country.livingCost}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Link href={`/${country.id}`}>
                      <Button className="w-full bg-blue-500 hover:bg-blue-600 group-hover:shadow-md transition-all">
                        Explore {country.name}
                        <MapPin className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Get Started Today
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ready to begin your study abroad journey? Let's connect!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                General Inquiry Form
              </h3>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country of Interest <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent">
                    <option value="">Select a country</option>
                    <option value="australia">Australia</option>
                    <option value="canada">Canada</option>
                    <option value="uk">United Kingdom</option>
                    <option value="usa">United States</option>
                    <option value="germany">Germany</option>
                    <option value="singapore">Singapore</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your study goals, preferred programs, or any questions you have..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                  ></textarea>
                </div>

                <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 text-lg font-semibold">
                  Send Inquiry
                </Button>

                <div className="flex items-center text-sm text-gray-500 mt-4">
                  <div className="w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center mr-2">
                    <span className="text-xs">🔒</span>
                  </div>
                  Your information is secure and will only be used to contact
                  you about study opportunities.
                </div>
              </form>
            </div>

            {/* Right Side Info */}
            <div className="text-center">
              <div className="relative mb-8">
                <div className="w-48 h-48 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full mx-auto flex items-center justify-center">
                  <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center">
                    <Users className="w-16 h-16 text-white" />
                  </div>
                </div>

                {/* Floating Icons */}
                <div className="absolute top-8 left-1/4 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="absolute top-12 right-1/4 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center animate-bounce delay-100">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div className="absolute bottom-8 left-1/3 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center animate-bounce delay-200">
                  <Search className="w-4 h-4 text-white" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Join Thousands of Successful Students
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Take the first step towards your international education
                journey. Our expert consultants are here to guide you every step
                of the way.
              </p>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    5000+
                  </div>
                  <div className="text-sm text-gray-500">Students Placed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600 mb-1">
                    95%
                  </div>
                  <div className="text-sm text-gray-500">Visa Success</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600 mb-1">
                    18
                  </div>
                  <div className="text-sm text-gray-500">Countries</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We make studying abroad simple and accessible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gray-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Personalized Matching
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Find universities that match your academic profile, budget, and
                career goals perfectly.
              </p>
            </div>

            <div className="text-center p-8 bg-gray-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 bg-blue-500 rounded text-white flex items-center justify-center">
                  <div className="w-4 h-6 bg-white/80"></div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Application Support
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Get expert guidance through every step of your application
                process.
              </p>
            </div>

            <div className="text-center p-8 bg-gray-50 rounded-xl hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
                  <div className="w-4 h-4 text-white">✈</div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Visa Assistance
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Complete visa support to ensure a smooth transition to your new
                country.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Institutional Partners Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Institutional Partners
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Trusted partnerships with leading universities worldwide
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
            {institutionalPartners.map((partner) => (
              <div
                key={partner.id}
                className="flex flex-col items-center group cursor-pointer"
              >
                <div
                  className={`w-20 h-20 ${partner.color} rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <span className="text-white font-bold text-lg">
                    {partner.abbreviation}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-center text-sm mb-1">
                  {partner.name}
                </h3>
                <p className="text-gray-500 text-xs">{partner.country}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold">
              View All Partner Universities
            </Button>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive support for your study abroad journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.id}
                  className={`${service.bgColor} rounded-xl p-8 hover:shadow-lg transition-all duration-300 border border-gray-100`}
                >
                  <div className="flex items-center mb-6">
                    <div
                      className={`w-12 h-12 ${service.iconColor} bg-white rounded-lg flex items-center justify-center mr-4 shadow-sm`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-gray-700 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-3">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle
                          className={`w-4 h-4 ${service.iconColor} mr-3 flex-shrink-0`}
                        />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Students Say and Institutions Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Students Say and Institutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hear directly from our expert team and successful students
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Our Expert Team Column */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Our Expert Team
              </h3>
              <div className="space-y-6">
                {expertTeam.map((expert) => (
                  <div
                    key={expert.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
                  >
                    {/* Video Thumbnail */}
                    <div
                      className={`relative h-48 bg-gradient-to-br ${expert.gradientFrom} ${expert.gradientTo} flex items-center justify-center cursor-pointer group`}
                      onClick={() =>
                        openVideo(expert.videoTitle, expert.videoUrl)
                      }
                    >
                      <div className="text-center">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-3 mx-auto group-hover:bg-white/30 transition-colors">
                          <Play className="w-8 h-8 text-white ml-1" />
                        </div>
                        <p className="text-white font-medium">
                          Click to Play Video
                        </p>
                      </div>
                    </div>

                    {/* Expert Info */}
                    <div className="p-6">
                      <div className="flex items-center mb-4">
                        <div
                          className={`w-12 h-12 ${expert.avatarColor} rounded-full flex items-center justify-center text-white font-bold mr-4`}
                        >
                          {expert.avatar}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">
                            {expert.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {expert.position}
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-700 text-sm leading-relaxed mb-4">
                        "{expert.description}"
                      </p>

                      <div className="flex items-center justify-between text-sm">
                        <span className="inline-flex items-center text-teal-600">
                          <GraduationCap className="w-4 h-4 mr-1" />
                          {expert.expertise}
                        </span>
                        <span className="text-gray-500">
                          ⏱ {expert.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Student Success Stories Column */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">
                Student Success Stories
              </h3>
              <div className="space-y-6">
                {studentSuccessStories.map((story) => (
                  <div
                    key={story.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
                  >
                    {/* Video Thumbnail */}
                    <div
                      className={`relative h-48 bg-gradient-to-br ${story.gradientFrom} ${story.gradientTo} flex items-center justify-center cursor-pointer group`}
                      onClick={() =>
                        openVideo(story.videoTitle, story.videoUrl)
                      }
                    >
                      <div className="text-center">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-3 mx-auto group-hover:bg-white/30 transition-colors">
                          <Play className="w-8 h-8 text-white ml-1" />
                        </div>
                        <p className="text-white font-medium">
                          Student Success Story
                        </p>
                      </div>
                    </div>

                    {/* Student Info */}
                    <div className="p-6">
                      <div className="flex items-center mb-4">
                        <div
                          className={`w-12 h-12 ${story.avatarColor} rounded-full flex items-center justify-center text-white font-bold mr-4`}
                        >
                          {story.avatar}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">
                            {story.name}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {story.university}
                          </p>
                        </div>
                      </div>

                      <p className="text-gray-700 text-sm leading-relaxed mb-4">
                        "{story.description}"
                      </p>

                      <div className="flex items-center justify-between text-sm">
                        <span className="inline-flex items-center text-purple-600">
                          <Building2 className="w-4 h-4 mr-1" />
                          {story.field}
                        </span>
                        <span className="text-gray-500">
                          ⏱ {story.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Students Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real experiences from students who achieved their dreams
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>

            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>

            {/* Testimonials Container */}
            <div className="overflow-hidden mx-12">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentTestimonialIndex * (100 / 3)}%)`,
                }}
              >
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className="w-1/3 flex-shrink-0 px-3"
                  >
                    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all h-full">
                      <div className="flex items-center mb-4">
                        <div
                          className={`w-10 h-10 ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold mr-3`}
                        >
                          {testimonial.avatar}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">
                            {testimonial.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {testimonial.university}
                          </div>
                        </div>
                      </div>
                      <div className="flex mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <span key={i} className="text-yellow-400">
                            ⭐
                          </span>
                        ))}
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        "{testimonial.comment}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonialIndex
                      ? "bg-teal-500"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-teal-500 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Get personalized guidance from our expert counselors and take the
            first step towards your dream education.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
              >
                <Users className="w-5 h-5 mr-2" />
                Book Free Consultation
              </Button>
            </Link>
            <Link href="/universities">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600"
              >
                <GraduationCap className="w-5 h-5 mr-2" />
                Browse All Universities
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {isVideoModalOpen && currentVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">
                {currentVideo.title}
              </h3>
              <button
                onClick={closeVideo}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                src={currentVideo.url}
                title={currentVideo.title}
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        {/* WhatsApp Button */}
        <button
          onClick={openWhatsApp}
          className="w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group"
          title="Chat on WhatsApp"
        >
          <Phone className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>

        {/* Chatbot Button */}
        <button
          onClick={toggleChatbot}
          className="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group"
          title="Open Chatbot"
        >
          <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Chatbot Modal */}
      {isChatbotOpen && (
        <div className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 flex flex-col">
          {/* Chatbot Header */}
          <div className="bg-blue-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                <MessageCircle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-semibold">Study Abroad Assistant</h3>
                <p className="text-xs text-blue-100">Online now</p>
              </div>
            </div>
            <button
              onClick={toggleChatbot}
              className="text-blue-100 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chatbot Messages */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50">
            <div className="space-y-4">
              {/* Bot Welcome Message */}
              <div className="flex items-start">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white rounded-lg p-3 shadow-sm border max-w-xs">
                  <p className="text-sm text-gray-800">
                    Hello! I'm your Study Abroad Assistant. How can I help you
                    today?
                  </p>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="space-y-2">
                <button className="w-full text-left bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                  <p className="text-sm font-medium text-gray-800">
                    🎓 University Selection Help
                  </p>
                </button>
                <button className="w-full text-left bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                  <p className="text-sm font-medium text-gray-800">
                    📝 Application Process
                  </p>
                </button>
                <button className="w-full text-left bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                  <p className="text-sm font-medium text-gray-800">
                    🌍 Country Information
                  </p>
                </button>
                <button className="w-full text-left bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                  <p className="text-sm font-medium text-gray-800">
                    💰 Scholarship Opportunities
                  </p>
                </button>
              </div>
            </div>
          </div>

          {/* Chatbot Input */}
          <div className="p-4 border-t border-gray-200 bg-white rounded-b-lg">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <span className="text-sm font-medium">Send</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
