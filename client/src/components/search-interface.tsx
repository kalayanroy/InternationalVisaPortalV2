import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Globe, 
  GraduationCap, 
  BookOpen,
  Star,
  ArrowRight
} from "lucide-react";
import { Link } from "wouter";

export default function SearchInterface() {
  const [activeTab, setActiveTab] = useState("countries");
  const [searchQuery, setSearchQuery] = useState("");

  // Comprehensive Countries Data
  const countries = [
    { name: "Australia", flag: "🇦🇺", unis: "26 Universities", students: "700K+", workRights: "2-4 Years", code: "au", route: "/australia-universities", description: "World-class education with post-study work opportunities" },
    { name: "United Kingdom", flag: "🇬🇧", unis: "22 Universities", students: "500K+", workRights: "2 Years", code: "uk", route: "/uk-universities", description: "Historic institutions with global recognition" },
    { name: "Canada", flag: "🇨🇦", unis: "15+ Universities", students: "400K+", workRights: "3 Years", code: "ca", route: "/canada-universities", description: "Affordable education with pathway to PR" },
    { name: "United States", flag: "🇺🇸", unis: "100+ Universities", students: "1M+", workRights: "1 Year", code: "us", route: "/usa-universities", description: "Leading research universities and innovation hubs" },
    { name: "New Zealand", flag: "🇳🇿", unis: "8 Universities", students: "50K+", workRights: "3 Years", code: "nz", route: "/newzealand-universities", description: "High quality education in stunning natural environment" },
    { name: "Germany", flag: "🇩🇪", unis: "400+ Universities", students: "350K+", workRights: "18 Months", code: "de", route: "/germany-universities", description: "Tuition-free education at world-renowned institutions" },
    { name: "France", flag: "🇫🇷", unis: "80+ Universities", students: "300K+", workRights: "2 Years", code: "fr", route: "/france-universities", description: "Rich cultural heritage with excellent academic programs" },
    { name: "Singapore", flag: "🇸🇬", unis: "6 Universities", students: "80K+", workRights: "1 Year", code: "sg", route: "/singapore-universities", description: "Gateway to Asia with top-ranked universities" },
  ];

  // Comprehensive Universities Data
  const universities = [
    { name: "University of Melbourne", country: "Australia", flag: "🇦🇺", ranking: "#33", tuition: "$45,824/year", acceptance: "70%", ielts: "6.5", gpa: "3.0", specialties: ["Engineering", "Medicine", "Business"] },
    { name: "University of Cambridge", country: "United Kingdom", flag: "🇬🇧", ranking: "#2", tuition: "$58,038/year", acceptance: "21%", ielts: "7.5", gpa: "3.7", specialties: ["Law", "Medicine", "Engineering"] },
    { name: "University of Oxford", country: "United Kingdom", flag: "🇬🇧", ranking: "#3", tuition: "$56,067/year", acceptance: "17%", ielts: "7.0", gpa: "3.7", specialties: ["Philosophy", "Medicine", "Law"] },
    { name: "University of Toronto", country: "Canada", flag: "🇨🇦", ranking: "#34", tuition: "$58,160/year", acceptance: "43%", ielts: "6.5", gpa: "3.4", specialties: ["Computer Science", "Engineering", "Medicine"] },
    { name: "Harvard University", country: "United States", flag: "🇺🇸", ranking: "#4", tuition: "$79,450/year", acceptance: "3%", ielts: "7.0", gpa: "3.9", specialties: ["Business", "Law", "Medicine"] },
    { name: "University of Sydney", country: "Australia", flag: "🇦🇺", ranking: "#41", tuition: "$48,000/year", acceptance: "30%", ielts: "7.0", gpa: "3.2", specialties: ["Architecture", "Engineering", "Medicine"] },
    { name: "Imperial College London", country: "United Kingdom", flag: "🇬🇧", ranking: "#6", tuition: "$50,400/year", acceptance: "14%", ielts: "7.0", gpa: "3.5", specialties: ["Engineering", "Science", "Medicine"] },
    { name: "McGill University", country: "Canada", flag: "🇨🇦", ranking: "#54", tuition: "$42,655/year", acceptance: "46%", ielts: "6.5", gpa: "3.3", specialties: ["Medicine", "Engineering", "Business"] },
    { name: "Stanford University", country: "United States", flag: "🇺🇸", ranking: "#5", tuition: "$77,034/year", acceptance: "4%", ielts: "7.0", gpa: "3.9", specialties: ["Computer Science", "Engineering", "Business"] },
    { name: "University of Auckland", country: "New Zealand", flag: "🇳🇿", ranking: "#68", tuition: "$37,838/year", acceptance: "55%", ielts: "6.0", gpa: "3.0", specialties: ["Engineering", "Medicine", "Business"] },
  ];

  // Comprehensive Courses Data
  const courses = [
    { name: "Computer Science", category: "Technology", duration: "3-4 Years", demand: "Extremely High", salary: "$95K - $180K", universities: "500+", description: "Software development, AI, cybersecurity, data science", requirements: ["Mathematics", "Programming"], career: ["Software Developer", "Data Scientist", "AI Engineer"] },
    { name: "Business Administration (MBA)", category: "Business", duration: "1-2 Years", demand: "Very High", salary: "$120K - $200K", universities: "300+", description: "Leadership, strategy, finance, marketing management", requirements: ["Bachelor's Degree", "Work Experience"], career: ["CEO", "Consultant", "Manager"] },
    { name: "Engineering", category: "Engineering", duration: "4 Years", demand: "High", salary: "$75K - $150K", universities: "400+", description: "Civil, mechanical, electrical, chemical engineering", requirements: ["Mathematics", "Physics"], career: ["Civil Engineer", "Mechanical Engineer", "Project Manager"] },
    { name: "Medicine", category: "Healthcare", duration: "5-6 Years", demand: "Very High", salary: "$200K - $400K", universities: "200+", description: "General medicine, surgery, specialization paths", requirements: ["Biology", "Chemistry", "MCAT"], career: ["Doctor", "Surgeon", "Specialist"] },
    { name: "Data Science", category: "Technology", duration: "2-3 Years", demand: "Extremely High", salary: "$90K - $170K", universities: "250+", description: "Machine learning, statistics, big data analytics", requirements: ["Mathematics", "Programming"], career: ["Data Analyst", "ML Engineer", "Research Scientist"] },
    { name: "Nursing", category: "Healthcare", duration: "3-4 Years", demand: "Very High", salary: "$65K - $90K", universities: "350+", description: "Patient care, healthcare administration, specializations", requirements: ["Biology", "Chemistry"], career: ["Registered Nurse", "Nurse Practitioner", "Healthcare Administrator"] },
    { name: "Finance", category: "Business", duration: "3-4 Years", demand: "High", salary: "$70K - $150K", universities: "300+", description: "Investment banking, corporate finance, financial planning", requirements: ["Mathematics", "Economics"], career: ["Financial Analyst", "Investment Banker", "Financial Planner"] },
    { name: "Psychology", category: "Social Sciences", duration: "4 Years", demand: "Moderate", salary: "$50K - $90K", universities: "400+", description: "Clinical psychology, research, counseling therapy", requirements: ["Biology", "Statistics"], career: ["Psychologist", "Therapist", "Researcher"] },
  ];

  // Filter functions
  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredUniversities = universities.filter(university =>
    university.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    university.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
    university.specialties.some(specialty => specialty.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredCourses = courses.filter(course =>
    course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Floating Search Card */}
      <div className="bg-white rounded-3xl shadow-2xl transform -translate-y-16 relative overflow-hidden">
        {/* Dynamic Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 opacity-60 animate-pulse"></div>
        
        {/* Multiple Animated Background Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-teal-400/10 to-blue-400/10 rounded-full blur-2xl animate-drift"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-pink-400/5 to-yellow-400/5 rounded-full blur-xl animate-wave"></div>
        <div className="absolute top-16 left-1/3 w-20 h-20 bg-gradient-to-r from-green-400/8 to-teal-400/8 rounded-full blur-2xl animate-shimmer"></div>
        
        {/* Floating Particles */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-blue-300/40 rounded-full animate-float"></div>
        <div className="absolute top-40 right-32 w-3 h-3 bg-purple-300/50 rounded-full animate-drift delay-500"></div>
        <div className="absolute bottom-32 left-40 w-2 h-2 bg-teal-300/60 rounded-full animate-shimmer delay-1000"></div>
        <div className="absolute bottom-40 right-20 w-5 h-5 bg-pink-300/40 rounded-full animate-float delay-1500"></div>
        <div className="absolute top-24 right-16 w-3 h-3 bg-yellow-300/50 rounded-full animate-drift delay-2000"></div>
        <div className="absolute bottom-24 left-16 w-4 h-4 bg-indigo-300/40 rounded-full animate-shimmer delay-2500"></div>
        
        {/* Geometric Shapes */}
        <div className="absolute top-32 right-40 w-8 h-8 border-2 border-blue-200/30 rotate-45 animate-spin animate-glow" style={{ animationDuration: '12s' }}></div>
        <div className="absolute bottom-48 left-32 w-6 h-6 border-2 border-purple-200/40 rotate-12 animate-spin animate-shimmer" style={{ animationDuration: '18s' }}></div>
        <div className="absolute top-48 left-20 w-10 h-10 border border-green-200/30 rounded-full animate-pulse animate-float" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-32 right-32 w-7 h-7 border border-pink-200/35 rounded-full animate-ping animate-drift" style={{ animationDuration: '10s' }}></div>
        
        <div className="relative p-12">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full mb-6">
              <Star className="h-4 w-4 text-blue-600" />
              <span className="text-blue-700 font-medium text-sm">Premium Education Search</span>
            </div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
              Find Your Perfect Match
            </h2>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              Search universities, courses, and countries to discover your ideal study destination
            </p>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8 bg-gray-100/80 backdrop-blur-sm p-2 rounded-2xl">
              <TabsTrigger 
                value="countries" 
                className="flex items-center gap-3 py-4 px-6 data-[state=active]:bg-white data-[state=active]:shadow-lg transition-all duration-300 rounded-xl font-semibold"
              >
                <Globe className="h-5 w-5" />
                Countries
              </TabsTrigger>
              <TabsTrigger 
                value="universities" 
                className="flex items-center gap-3 py-4 px-6 data-[state=active]:bg-white data-[state=active]:shadow-lg transition-all duration-300 rounded-xl font-semibold"
              >
                <GraduationCap className="h-5 w-5" />
                Universities
              </TabsTrigger>
              <TabsTrigger 
                value="courses" 
                className="flex items-center gap-3 py-4 px-6 data-[state=active]:bg-white data-[state=active]:shadow-lg transition-all duration-300 rounded-xl font-semibold"
              >
                <BookOpen className="h-5 w-5" />
                Courses
              </TabsTrigger>
            </TabsList>

            {/* Search Bar */}
            <div className="relative mb-10">
              <div className="relative group">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6 transition-colors group-focus-within:text-blue-500" />
                <Input
                  placeholder="Search countries, universities, or courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-16 pr-20 py-6 text-lg border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 bg-white/80 backdrop-blur-sm shadow-lg"
                />
                <Button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                  <Search className="h-5 w-5 mr-2" />
                  Search
                </Button>
              </div>
            </div>

            {/* Countries Tab Content */}
            <TabsContent value="countries" className="space-y-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Study Destinations</h3>
                <p className="text-gray-600">Choose from our top international education destinations</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCountries.map((country, index) => (
                  <Link key={country.code} href={country.route} className="block">
                    <div className="group relative overflow-hidden bg-white hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 p-6 rounded-2xl border border-gray-200 hover:border-blue-300 cursor-pointer transition-all duration-500 hover:shadow-xl hover:scale-105 transform">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-4xl">{country.flag}</div>
                        <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                          {country.unis}
                        </Badge>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700">
                        {country.name}
                      </h4>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {country.description}
                      </p>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Students:</span>
                          <span className="font-medium text-gray-700">{country.students}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Work Rights:</span>
                          <span className="font-medium text-gray-700">{country.workRights}</span>
                        </div>
                      </div>
                      <Button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
                        More Details
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </Link>
                ))}
              </div>
            </TabsContent>

            {/* Universities Tab Content */}
            <TabsContent value="universities" className="space-y-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Top Universities</h3>
                <p className="text-gray-600">Discover world-class educational institutions</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredUniversities.map((university, index) => (
                  <div key={index} className="group relative overflow-hidden bg-white hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50 p-6 rounded-2xl border border-gray-200 hover:border-purple-300 cursor-pointer transition-all duration-500 hover:shadow-xl hover:scale-105 transform">
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-2xl">{university.flag}</div>
                      <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200">
                        {university.ranking}
                      </Badge>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-700 line-clamp-2">
                      {university.name}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4">
                      {university.country}
                    </p>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Tuition:</span>
                        <span className="font-medium text-gray-700">{university.tuition}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Acceptance:</span>
                        <span className="font-medium text-gray-700">{university.acceptance}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">IELTS:</span>
                        <span className="font-medium text-gray-700">{university.ielts}</span>
                      </div>
                    </div>
                    <div className="mb-4">
                      <p className="text-xs text-gray-500 mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-1">
                        {university.specialties.map((specialty, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white">
                      More Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Courses Tab Content */}
            <TabsContent value="courses" className="space-y-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Popular Courses</h3>
                <p className="text-gray-600">Explore high-demand academic programs</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course, index) => (
                  <div key={index} className="group relative overflow-hidden bg-white hover:bg-gradient-to-br hover:from-green-50 hover:to-teal-50 p-6 rounded-2xl border border-gray-200 hover:border-green-300 cursor-pointer transition-all duration-500 hover:shadow-xl hover:scale-105 transform">
                    <div className="flex items-start justify-between mb-4">
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-200">
                        {course.category}
                      </Badge>
                      <div className={`text-xs px-2 py-1 rounded-full font-medium ${
                        course.demand === 'Extremely High' ? 'bg-red-100 text-red-700' :
                        course.demand === 'Very High' ? 'bg-orange-100 text-orange-700' :
                        course.demand === 'High' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {course.demand}
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-700">
                      {course.name}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {course.description}
                    </p>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Duration:</span>
                        <span className="font-medium text-gray-700">{course.duration}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Salary Range:</span>
                        <span className="font-medium text-gray-700">{course.salary}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Universities:</span>
                        <span className="font-medium text-gray-700">{course.universities}</span>
                      </div>
                    </div>
                    <div className="mb-4">
                      <p className="text-xs text-gray-500 mb-2">Career Paths:</p>
                      <div className="flex flex-wrap gap-1">
                        {course.career.slice(0, 2).map((career, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {career}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white">
                      More Details
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}