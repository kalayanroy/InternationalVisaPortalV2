import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Globe,
  GraduationCap,
  BookOpen,
  MapPin,
  ArrowRight,
  Calculator,
  Briefcase,
  Code,
  Stethoscope,
  TrendingUp,
  Users,
  ChevronRight
} from "lucide-react";
import { Link } from "wouter";

export default function SearchInterface() {
  const [activeTab, setActiveTab] = useState("countries");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredResults, setFilteredResults] = useState<any[]>([]);

  // Complete search data
  const allCountries = [
    { name: "Australia", flag: "🇦🇺", unis: "26 Universities", code: "au", route: "/australia-universities", description: "Top education destination with excellent work opportunities" },
    { name: "United Kingdom", flag: "🇬🇧", unis: "22 Universities", code: "uk", route: "/uk-universities", description: "Historic universities with world-class research" },
    { name: "Canada", flag: "🇨🇦", unis: "15+ Universities", code: "ca", route: "/canada-universities", description: "Affordable education with immigration pathways" },
    { name: "United States", flag: "🇺🇸", unis: "100+ Universities", code: "us", route: "/usa-universities", description: "Leading innovation and research opportunities" },
    { name: "Germany", flag: "🇩🇪", unis: "50+ Universities", code: "de", route: "/germany-universities", description: "No tuition fees at public universities" },
    { name: "France", flag: "🇫🇷", unis: "30+ Universities", code: "fr", route: "/france-universities", description: "Rich culture and excellent programs" },
    { name: "New Zealand", flag: "🇳🇿", unis: "8 Universities", code: "nz", route: "/newzealand-universities", description: "Safe environment with quality education" },
    { name: "Netherlands", flag: "🇳🇱", unis: "20+ Universities", code: "nl", route: "/netherlands-universities", description: "English-taught programs and innovation focus" },
  ];

  const allUniversities = [
    { name: "University of Melbourne", country: "Australia", ranking: "#1", badge: "gold", location: "Melbourne", type: "Public", students: "47,000" },
    { name: "University of Cambridge", country: "United Kingdom", ranking: "#2", badge: "gold", location: "Cambridge", type: "Public", students: "24,000" },
    { name: "University of Oxford", country: "United Kingdom", ranking: "#3", badge: "gold", location: "Oxford", type: "Public", students: "26,000" },
    { name: "University of Toronto", country: "Canada", ranking: "#4", badge: "silver", location: "Toronto", type: "Public", students: "97,000" },
    { name: "Harvard University", country: "United States", ranking: "#5", badge: "silver", location: "Cambridge, MA", type: "Private", students: "23,000" },
    { name: "Australian National University", country: "Australia", ranking: "#6", badge: "silver", location: "Canberra", type: "Public", students: "25,000" },
    { name: "University of Sydney", country: "Australia", ranking: "#7", badge: "bronze", location: "Sydney", type: "Public", students: "70,000" },
    { name: "Imperial College London", country: "United Kingdom", ranking: "#8", badge: "bronze", location: "London", type: "Public", students: "19,000" },
    { name: "MIT", country: "United States", ranking: "#9", badge: "bronze", location: "Cambridge, MA", type: "Private", students: "11,000" },
    { name: "Stanford University", country: "United States", ranking: "#10", badge: "bronze", location: "Stanford, CA", type: "Private", students: "17,000" },
  ];

  const allCourses = [
    { name: "Engineering", demand: "High Demand", iconName: "Calculator", color: "bg-blue-500 text-white", category: "STEM", duration: "3-4 years", level: "Bachelor/Master" },
    { name: "Business Administration", demand: "Very High", iconName: "Briefcase", color: "bg-green-500 text-white", category: "Business", duration: "2-4 years", level: "Bachelor/Master/MBA" },
    { name: "Computer Science", demand: "Extremely High", iconName: "Code", color: "bg-purple-500 text-white", category: "STEM", duration: "3-4 years", level: "Bachelor/Master" },
    { name: "Medicine", demand: "High Demand", iconName: "Stethoscope", color: "bg-red-500 text-white", category: "Healthcare", duration: "5-6 years", level: "Bachelor/Doctor" },
    { name: "Data Science", demand: "Extremely High", iconName: "TrendingUp", color: "bg-indigo-500 text-white", category: "STEM", duration: "2-4 years", level: "Bachelor/Master" },
    { name: "International Business", demand: "High", iconName: "Globe", color: "bg-teal-500 text-white", category: "Business", duration: "3-4 years", level: "Bachelor/Master" },
    { name: "Artificial Intelligence", demand: "Very High", iconName: "Code", color: "bg-orange-500 text-white", category: "STEM", duration: "2-4 years", level: "Master/PhD" },
    { name: "Psychology", demand: "Moderate", iconName: "Users", color: "bg-pink-500 text-white", category: "Social Sciences", duration: "3-4 years", level: "Bachelor/Master" },
  ];

  // Icon renderer function
  const renderIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case "Calculator":
        return <Calculator className={className} />;
      case "Briefcase":
        return <Briefcase className={className} />;
      case "Code":
        return <Code className={className} />;
      case "Stethoscope":
        return <Stethoscope className={className} />;
      case "TrendingUp":
        return <TrendingUp className={className} />;
      case "Globe":
        return <Globe className={className} />;
      case "Users":
        return <Users className={className} />;
      default:
        return <BookOpen className={className} />;
    }
  };

  const popularCountries = allCountries.slice(0, 4);
  const topUniversities = allUniversities.slice(0, 5);
  const popularCourses = allCourses.slice(0, 4);

  const categories = [
    "Engineering", "Business", "Medicine", "Computer Science", "MBA"
  ];

  // Search functionality
  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredResults([]);
      return;
    }

    let results: any[] = [];
    const query = searchQuery.toLowerCase();

    switch (activeTab) {
      case "countries":
        results = allCountries.filter(country => 
          country.name.toLowerCase().includes(query) ||
          country.description.toLowerCase().includes(query)
        );
        break;
      case "universities":
        results = allUniversities.filter(uni => 
          uni.name.toLowerCase().includes(query) ||
          uni.country.toLowerCase().includes(query) ||
          uni.location.toLowerCase().includes(query) ||
          uni.type.toLowerCase().includes(query)
        );
        break;
      case "courses":
        results = allCourses.filter(course => 
          course.name.toLowerCase().includes(query) ||
          course.category.toLowerCase().includes(query) ||
          course.level.toLowerCase().includes(query)
        );
        break;
    }

    setFilteredResults(results);
  };

  // Filter data based on search query
  const getDisplayData = () => {
    if (searchQuery.trim() && filteredResults.length > 0) {
      return filteredResults;
    } else if (searchQuery.trim() && filteredResults.length === 0) {
      return [];
    } else {
      switch (activeTab) {
        case "countries":
          return popularCountries;
        case "universities":
          return topUniversities;
        case "courses":
          return popularCourses;
        default:
          return [];
      }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 opacity-80"></div>
      
      {/* Container */}
      <div className="container mx-auto px-4 pb-20 relative">
        
      {/* Search Interface Card */}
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

        {/* Content */}
        <div className="relative p-12">
          {/* Enhanced Search Title Section */}
          <div className="text-center mb-12">
            <div className="relative inline-block">
              {/* Animated Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-2xl transform scale-150 animate-pulse"></div>
              
              {/* Main Title */}
              <h1 className="relative text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 animate-fade-in">
                Find Your Perfect Match
              </h1>
            </div>
            
            {/* Subtitle with Typewriter Effect */}
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-slide-up">
              Search universities, courses, and countries to discover your ideal study destination
            </p>
            
            {/* Decorative Elements */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-expand"></div>
              <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-bounce"></div>
              <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-expand"></div>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            {/* Tab Navigation */}
            <TabsList className="grid w-full grid-cols-3 mb-10 bg-gray-100/80 backdrop-blur-sm p-2 rounded-2xl border-2 border-gray-200/50 shadow-lg">
              <TabsTrigger 
                value="countries" 
                className="text-lg font-semibold py-4 px-8 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white transition-all duration-300 data-[state=active]:shadow-lg hover:scale-105"
              >
                <Globe className="h-5 w-5 mr-2" />
                Countries
              </TabsTrigger>
              <TabsTrigger 
                value="universities" 
                className="text-lg font-semibold py-4 px-8 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white transition-all duration-300 data-[state=active]:shadow-lg hover:scale-105"
              >
                <GraduationCap className="h-5 w-5 mr-2" />
                Universities
              </TabsTrigger>
              <TabsTrigger 
                value="courses" 
                className="text-lg font-semibold py-4 px-8 rounded-xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-600 data-[state=active]:to-teal-600 data-[state=active]:text-white transition-all duration-300 data-[state=active]:shadow-lg hover:scale-105"
              >
                <BookOpen className="h-5 w-5 mr-2" />
                Courses
              </TabsTrigger>
            </TabsList>

            {/* Enhanced Search Bar */}
            <div className="relative mb-10">
              <div className="relative group">
                {/* Animated Search Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                
                {/* Search Icon with Animation */}
                <div className="absolute left-6 top-1/2 transform -translate-y-1/2 z-10">
                  <Search className="text-gray-400 h-6 w-6 transition-all duration-300 group-focus-within:text-blue-500 group-focus-within:scale-110" />
                </div>
                
                <Input
                  placeholder={`Search ${activeTab}...`}
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    // Real-time search as user types
                    setTimeout(() => {
                      const query = e.target.value;
                      if (query.trim()) {
                        let results: any[] = [];
                        const searchTerm = query.toLowerCase();

                        switch (activeTab) {
                          case "countries":
                            results = allCountries.filter(country => 
                              country.name.toLowerCase().includes(searchTerm) ||
                              country.description.toLowerCase().includes(searchTerm)
                            );
                            break;
                          case "universities":
                            results = allUniversities.filter(uni => 
                              uni.name.toLowerCase().includes(searchTerm) ||
                              uni.country.toLowerCase().includes(searchTerm) ||
                              uni.location.toLowerCase().includes(searchTerm) ||
                              uni.type.toLowerCase().includes(searchTerm)
                            );
                            break;
                          case "courses":
                            results = allCourses.filter(course => 
                              course.name.toLowerCase().includes(searchTerm) ||
                              course.category.toLowerCase().includes(searchTerm) ||
                              course.level.toLowerCase().includes(searchTerm)
                            );
                            break;
                        }
                        setFilteredResults(results);
                      } else {
                        setFilteredResults([]);
                      }
                    }, 300);
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }
                  }}
                  className="relative pl-16 pr-20 py-6 text-lg border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-500 bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl focus:shadow-2xl transform hover:scale-[1.02] focus:scale-[1.02]"
                />
                <Button 
                  onClick={handleSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group/btn overflow-hidden"
                >
                  {/* Button Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"></div>
                  
                  <Search className="h-5 w-5 mr-2 relative z-10 group-hover/btn:rotate-12 transition-transform duration-300" />
                  <span className="relative z-10">Search</span>
                </Button>
              </div>
            </div>

            {/* Enhanced Popular Categories */}
            <div className="flex flex-wrap gap-3 mb-10 justify-center">
              {categories.map((category, index) => (
                <Badge 
                  key={category} 
                  variant="secondary" 
                  className="group/badge relative overflow-hidden px-6 py-3 text-sm font-medium bg-gradient-to-r from-gray-100 to-gray-200 hover:from-blue-100 hover:to-purple-100 text-gray-700 hover:text-blue-700 border border-gray-300 hover:border-blue-300 rounded-full transition-all duration-300 cursor-pointer hover:scale-105 shadow-sm hover:shadow-md animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Badge Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover/badge:translate-x-[100%] transition-transform duration-500"></div>
                  <span className="relative z-10">{category}</span>
                </Badge>
              ))}
            </div>

            {/* Countries Tab Content */}
            <TabsContent value="countries" className="space-y-8">
              {searchQuery.trim() && filteredResults.length === 0 ? (
                <div className="text-center py-12">
                  <Globe className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No countries found</h3>
                  <p className="text-gray-500">Try adjusting your search terms</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Countries Results */}
                  <div className="lg:col-span-3">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg">
                        <Globe className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {searchQuery.trim() ? `Search Results (${getDisplayData().length})` : 'Popular Countries'}
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {getDisplayData().map((country: any, index: number) => (
                        <Link key={country.code} href={country.route} className="block">
                          <div 
                            className="group/item relative overflow-hidden bg-gradient-to-r from-white to-gray-50 hover:from-blue-50 hover:to-purple-50 p-5 rounded-2xl border border-gray-200 hover:border-blue-300 cursor-pointer transition-all duration-500 hover:shadow-xl hover:scale-105 transform"
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-purple-600/0 group-hover/item:from-blue-600/5 group-hover/item:to-purple-600/5 transition-all duration-500"></div>
                            <div className="relative">
                              <div className="flex items-center gap-4 mb-3">
                                <div className="text-3xl transform group-hover/item:scale-110 transition-transform duration-300">
                                  {country.flag}
                                </div>
                                <div className="flex-1">
                                  <div className="font-bold text-gray-900 text-lg group-hover/item:text-blue-700 transition-colors">
                                    {country.name}
                                  </div>
                                  <div className="text-gray-500 font-medium">{country.unis}</div>
                                </div>
                                <ChevronRight className="h-5 w-5 text-gray-400 group-hover/item:text-blue-600 group-hover/item:translate-x-1 transition-all duration-300" />
                              </div>
                              {country.description && (
                                <p className="text-gray-600 text-sm">{country.description}</p>
                              )}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            {/* Universities Tab */}
            <TabsContent value="universities" className="space-y-8">
              {searchQuery.trim() && filteredResults.length === 0 ? (
                <div className="text-center py-12">
                  <GraduationCap className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No universities found</h3>
                  <p className="text-gray-500">Try adjusting your search terms</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {getDisplayData().map((uni: any, index: number) => (
                    <div 
                      key={index}
                      className="group/item relative overflow-hidden bg-gradient-to-r from-white to-gray-50 hover:from-purple-50 hover:to-pink-50 p-6 rounded-2xl border border-gray-200 hover:border-purple-300 transition-all duration-500 hover:shadow-xl hover:scale-105 transform cursor-pointer"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover/item:from-purple-600/5 group-hover/item:to-pink-600/5 transition-all duration-500"></div>
                      <div className="relative">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <div className="font-bold text-gray-900 text-xl leading-tight mb-2 group-hover/item:text-purple-700 transition-colors">
                              {uni.name}
                            </div>
                            <div className="flex items-center gap-2 text-gray-500 mb-2">
                              <MapPin className="h-4 w-4" />
                              <span className="font-medium">{uni.location}</span>
                            </div>
                            <div className="text-gray-600">
                              <span className="font-medium">{uni.country}</span> • <span>{uni.type}</span> • <span>{uni.students} students</span>
                            </div>
                          </div>
                          <Badge 
                            className={`text-sm px-3 py-1 font-semibold shadow-md ${
                              uni.badge === 'gold' ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900' :
                              uni.badge === 'silver' ? 'bg-gradient-to-r from-gray-400 to-gray-500 text-gray-900' :
                              'bg-gradient-to-r from-amber-400 to-amber-500 text-amber-900'
                            }`}
                          >
                            {uni.ranking}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Courses Tab */}
            <TabsContent value="courses" className="space-y-8">
              {searchQuery.trim() && filteredResults.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No courses found</h3>
                  <p className="text-gray-500">Try adjusting your search terms</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {getDisplayData().map((course: any, index: number) => (
                    <div 
                      key={index}
                      className="group/item relative overflow-hidden bg-gradient-to-r from-white to-gray-50 hover:from-green-50 hover:to-teal-50 p-6 rounded-2xl border border-gray-200 hover:border-green-300 transition-all duration-500 hover:shadow-xl hover:scale-105 transform cursor-pointer"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-green-600/0 to-teal-600/0 group-hover/item:from-green-600/5 group-hover/item:to-teal-600/5 transition-all duration-500"></div>
                      <div className="relative flex items-center gap-4">
                        <div className={`p-3 rounded-2xl shadow-lg group-hover/item:scale-110 transition-transform duration-300 ${course.color}`}>
                          {renderIcon(course.iconName, "h-6 w-6")}
                        </div>
                        <div className="flex-1">
                          <div className="font-bold text-gray-900 text-xl group-hover/item:text-green-700 transition-colors mb-2">
                            {course.name}
                          </div>
                          <div className="text-gray-600 mb-1">
                            <span className="font-medium">{course.category}</span> • <span>{course.duration}</span>
                          </div>
                          <div className="text-gray-500 text-sm">
                            {course.level} • {course.demand}
                          </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-gray-400 group-hover/item:text-green-600 group-hover/item:translate-x-1 transition-all duration-300" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
      </div>
    </div>
  );
}