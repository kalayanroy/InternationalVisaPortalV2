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
  MapPin,
  Users,
  TrendingUp,
  Award,
  Briefcase,
  Stethoscope,
  Code,
  Calculator,
  Star,
  ArrowRight,
  ChevronRight
} from "lucide-react";
import { Link } from "wouter";

export default function SearchInterface() {
  const [activeTab, setActiveTab] = useState("countries");
  const [searchQuery, setSearchQuery] = useState("");

  const popularCountries = [
    { name: "Australia", flag: "🇦🇺", unis: "26 Universities", code: "au", route: "/australia-universities" },
    { name: "United Kingdom", flag: "🇬🇧", unis: "22 Universities", code: "uk", route: "/uk-universities" },
    { name: "Canada", flag: "🇨🇦", unis: "15+ Universities", code: "ca", route: "/canada-universities" },
    { name: "United States", flag: "🇺🇸", unis: "100+ Universities", code: "us", route: "/usa-universities" },
  ];

  const topUniversities = [
    { name: "University of Melbourne", country: "Australia", ranking: "#1", badge: "gold" },
    { name: "University of Cambridge", country: "United Kingdom", ranking: "#2", badge: "gold" },
    { name: "University of Oxford", country: "United Kingdom", ranking: "#3", badge: "silver" },
    { name: "University of Toronto", country: "Canada", ranking: "#4", badge: "silver" },
    { name: "Harvard University", country: "United States", ranking: "#5", badge: "bronze" },
  ];

  const popularCourses = [
    { name: "Engineering", demand: "High Demand", icon: Calculator, color: "bg-blue-500 text-white" },
    { name: "Business Administration", demand: "Very High", icon: Briefcase, color: "bg-green-500 text-white" },
    { name: "Computer Science", demand: "Extremely High", icon: Code, color: "bg-purple-500 text-white" },
    { name: "Medicine", demand: "High Demand", icon: Stethoscope, color: "bg-red-500 text-white" },
  ];

  const categories = [
    "Engineering", "Business", "Medicine", "Computer Science", "MBA"
  ];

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

            {/* Category Tags */}
            <div className="flex flex-wrap gap-3 mb-12 justify-center">
              {categories.map((category, index) => (
                <Badge
                  key={category}
                  variant="outline"
                  className="px-6 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:border-blue-300 cursor-pointer transition-all duration-300 rounded-full font-medium text-gray-700 hover:text-blue-700 hover:scale-105 hover:shadow-md"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {category}
                </Badge>
              ))}
            </div>

            {/* Countries Tab Content */}
            <TabsContent value="countries" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Popular Countries Section */}
                <div className="group">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Popular Countries</h3>
                  </div>
                  <div className="space-y-4">
                    {popularCountries.map((country, index) => (
                      <Link key={country.code} href={country.route} className="block">
                        <div 
                          className="group/item relative overflow-hidden bg-gradient-to-r from-white to-gray-50 hover:from-blue-50 hover:to-purple-50 p-5 rounded-2xl border border-gray-200 hover:border-blue-300 cursor-pointer transition-all duration-500 hover:shadow-xl hover:scale-105 transform"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-purple-600/0 group-hover/item:from-blue-600/5 group-hover/item:to-purple-600/5 transition-all duration-500"></div>
                          <div className="relative flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="text-3xl transform group-hover/item:scale-110 transition-transform duration-300">
                                {country.flag}
                              </div>
                              <div>
                                <div className="font-bold text-gray-900 text-lg group-hover/item:text-blue-700 transition-colors">
                                  {country.name}
                                </div>
                                <div className="text-gray-500 font-medium">{country.unis}</div>
                              </div>
                            </div>
                            <ChevronRight className="h-5 w-5 text-gray-400 group-hover/item:text-blue-600 group-hover/item:translate-x-1 transition-all duration-300" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Top Universities Section */}
                <div className="group">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl shadow-lg">
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Top Universities</h3>
                  </div>
                  <div className="space-y-4">
                    {topUniversities.map((uni, index) => (
                      <div 
                        key={index} 
                        className="group/item relative overflow-hidden bg-gradient-to-r from-white to-gray-50 hover:from-purple-50 hover:to-pink-50 p-5 rounded-2xl border border-gray-200 hover:border-purple-300 transition-all duration-500 hover:shadow-xl hover:scale-105 transform cursor-pointer"
                        style={{ animationDelay: `${index * 150}ms` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 to-pink-600/0 group-hover/item:from-purple-600/5 group-hover/item:to-pink-600/5 transition-all duration-500"></div>
                        <div className="relative">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="font-bold text-gray-900 text-lg leading-tight mb-2 group-hover/item:text-purple-700 transition-colors">
                                {uni.name}
                              </div>
                              <div className="flex items-center gap-2 text-gray-500">
                                <MapPin className="h-4 w-4" />
                                <span className="font-medium">{uni.country}</span>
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
                </div>

                {/* Popular Courses Section */}
                <div className="group">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg">
                      <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Popular Courses</h3>
                  </div>
                  <div className="space-y-4">
                    {popularCourses.map((course, index) => (
                      <div 
                        key={index} 
                        className="group/item relative overflow-hidden bg-gradient-to-r from-white to-gray-50 hover:from-green-50 hover:to-teal-50 p-5 rounded-2xl border border-gray-200 hover:border-green-300 transition-all duration-500 hover:shadow-xl hover:scale-105 transform cursor-pointer"
                        style={{ animationDelay: `${index * 200}ms` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-green-600/0 to-teal-600/0 group-hover/item:from-green-600/5 group-hover/item:to-teal-600/5 transition-all duration-500"></div>
                        <div className="relative flex items-center gap-4">
                          <div className={`p-3 rounded-2xl shadow-lg group-hover/item:scale-110 transition-transform duration-300 ${course.color}`}>
                            <course.icon className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <div className="font-bold text-gray-900 text-lg group-hover/item:text-green-700 transition-colors">
                              {course.name}
                            </div>
                            <div className="text-gray-500 font-medium">
                              {course.demand}
                            </div>
                          </div>
                          <ArrowRight className="h-5 w-5 text-gray-400 group-hover/item:text-green-600 group-hover/item:translate-x-1 transition-all duration-300" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Universities Tab */}
            <TabsContent value="universities" className="space-y-8">
              <div className="text-center py-16">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl transform scale-150"></div>
                  <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-3xl shadow-2xl inline-block transform hover:scale-110 transition-all duration-500">
                    <GraduationCap className="h-16 w-16 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-8 mb-4">
                  University Search
                </h3>
                <p className="text-gray-600 text-xl mb-8 max-w-2xl mx-auto">
                  Search from over 500 universities worldwide with advanced filtering and ranking systems
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                    <GraduationCap className="h-5 w-5 mr-2" />
                    Browse All Universities
                  </Button>
                  <Button variant="outline" className="border-2 border-blue-300 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300">
                    Advanced Search
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Courses Tab */}
            <TabsContent value="courses" className="space-y-8">
              <div className="text-center py-16">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-teal-400/20 rounded-full blur-3xl transform scale-150"></div>
                  <div className="relative bg-gradient-to-r from-green-500 to-teal-600 p-6 rounded-3xl shadow-2xl inline-block transform hover:scale-110 transition-all duration-500">
                    <BookOpen className="h-16 w-16 text-white" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent mt-8 mb-4">
                  Course Search
                </h3>
                <p className="text-gray-600 text-xl mb-8 max-w-2xl mx-auto">
                  Explore courses across various disciplines with detailed curriculum and career guidance
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 px-8 py-4 text-lg font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                    <BookOpen className="h-5 w-5 mr-2" />
                    Browse All Courses
                  </Button>
                  <Button variant="outline" className="border-2 border-green-300 text-green-600 hover:bg-green-50 px-8 py-4 text-lg font-semibold rounded-2xl transition-all duration-300">
                    Course Finder Tool
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}