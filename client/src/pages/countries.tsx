import { useState } from "react";
import { Link } from "wouter";
import { Search, MapPin, Users, GraduationCap, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const countriesData = [
  {
    id: "canada",
    name: "Canada",
    code: "CA",
    flag: "🇨🇦",
    universities: "500+ Unis",
    description: "World-class education with post-graduation work opportunities",
    topUniversities: ["University of Toronto", "McGill University", "University of British Columbia"],
    popularPrograms: ["Computer Science", "Business", "Engineering", "Medicine"],
    averageTuition: "$30,000 - $60,000 CAD",
    livingCost: "$15,000 - $25,000 CAD",
    workRights: "20 hours/week during studies, full-time during breaks"
  },
  {
    id: "australia",
    name: "Australia",
    code: "AU",
    flag: "🇦🇺",
    universities: "300+ Unis",
    description: "High-quality education in a vibrant multicultural environment",
    topUniversities: ["University of Melbourne", "Australian National University", "University of Sydney"],
    popularPrograms: ["Engineering", "Business Administration", "Medicine", "IT"],
    averageTuition: "$35,000 - $70,000 AUD",
    livingCost: "$20,000 - $30,000 AUD",
    workRights: "20 hours/week during studies, unlimited during breaks"
  },
  {
    id: "uk",
    name: "United Kingdom",
    code: "GB",
    flag: "🇬🇧",
    universities: "400+ Unis",
    description: "Historic institutions with globally recognized degrees",
    topUniversities: ["Oxford University", "Cambridge University", "Imperial College London"],
    popularPrograms: ["Business", "Law", "Medicine", "Engineering"],
    averageTuition: "£15,000 - £45,000 GBP",
    livingCost: "£12,000 - £20,000 GBP",
    workRights: "20 hours/week during studies, full-time during holidays"
  },
  {
    id: "usa",
    name: "United States",
    code: "US",
    flag: "🇺🇸",
    universities: "1000+ Unis",
    description: "Leading research universities with extensive program options",
    topUniversities: ["Harvard University", "Stanford University", "MIT"],
    popularPrograms: ["Computer Science", "Business", "Engineering", "Medicine"],
    averageTuition: "$40,000 - $80,000 USD",
    livingCost: "$15,000 - $35,000 USD",
    workRights: "On-campus work allowed, limited off-campus opportunities"
  },
  {
    id: "germany",
    name: "Germany",
    code: "DE",
    flag: "🇩🇪",
    universities: "250+ Unis",
    description: "Affordable quality education with strong industry connections",
    topUniversities: ["Technical University of Munich", "University of Heidelberg", "Humboldt University"],
    popularPrograms: ["Engineering", "Computer Science", "Business", "Medicine"],
    averageTuition: "€500 - €25,000 EUR",
    livingCost: "€8,000 - €15,000 EUR",
    workRights: "120 full days or 240 half days per year"
  },
  {
    id: "singapore",
    name: "Singapore",
    code: "SG",
    flag: "🇸🇬",
    universities: "50+ Unis",
    description: "Asia's education hub with excellent career prospects",
    topUniversities: ["National University of Singapore", "Nanyang Technological University"],
    popularPrograms: ["Business", "Engineering", "Computer Science", "Medicine"],
    averageTuition: "$30,000 - $50,000 SGD",
    livingCost: "$15,000 - $25,000 SGD",
    workRights: "16 hours/week during studies with permit"
  }
];

const topUniversities = [
  { name: "Harvard University", country: "United States", ranking: "#3 World", flag: "🇺🇸" },
  { name: "University of Toronto", country: "Canada", ranking: "#21 World", flag: "🇨🇦" },
  { name: "University of Melbourne", country: "Australia", ranking: "#33 World", flag: "🇦🇺" },
  { name: "Oxford University", country: "United Kingdom", ranking: "#4 World", flag: "🇬🇧" }
];

const popularCourses = [
  { name: "Computer Science", demand: "High Demand", icon: "💻" },
  { name: "Business Administration", demand: "Popular", icon: "📊" },
  { name: "Engineering", demand: "High Salary", icon: "⚙️" },
  { name: "Medicine", demand: "Prestigious", icon: "🏥" }
];

export default function Countries() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("countries");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const filters = ["Engineering", "Business", "Medicine", "Computer Science", "MBA"];

  const filteredCountries = countriesData.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.popularPrograms.some(program => program.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-white">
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
            Discover world-class education opportunities across the globe. From prestigious universities to affordable programs, we'll help you find the perfect match.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <div className="bg-yellow-400 text-black px-4 py-2 rounded-full text-lg font-semibold">
              Study at: 5+ Countries
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="bg-white text-teal-600 hover:bg-gray-100 font-semibold">
              Explore Universities
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-teal-600">
              Book Consultation
            </Button>
          </div>
          
          {/* Statistics */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">Trusted by Students Worldwide</h3>
            <p className="text-lg mb-8">Our proven track record speaks for itself</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-2">8,700</div>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Find Your Perfect Match</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Search universities, courses, and countries to discover your ideal study destination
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
                <h3 className="text-xl font-bold text-gray-900">Popular Countries</h3>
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
                          <div className="text-sm text-gray-500">{country.universities}</div>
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
                <h3 className="text-xl font-bold text-gray-900">Top Universities</h3>
              </div>
              
              <div className="space-y-4">
                {topUniversities.map((university, index) => (
                  <div key={index} className="p-4 bg-white rounded-lg hover:shadow-md transition-all">
                    <div className="flex items-start justify-between mb-2">
                      <div className="font-semibold text-gray-900 leading-tight">
                        {university.name}
                      </div>
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 text-xs">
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
                <h3 className="text-xl font-bold text-gray-900">Popular Courses</h3>
              </div>
              
              <div className="space-y-4">
                {popularCourses.map((course, index) => (
                  <div key={index} className="p-4 bg-white rounded-lg hover:shadow-md transition-all">
                    <div className="flex items-center mb-2">
                      <span className="text-xl mr-3">{course.icon}</span>
                      <div className="font-semibold text-gray-900">{course.name}</div>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${
                        course.demand === 'High Demand' ? 'border-red-200 text-red-700' :
                        course.demand === 'Popular' ? 'border-blue-200 text-blue-700' :
                        course.demand === 'High Salary' ? 'border-green-200 text-green-700' :
                        'border-purple-200 text-purple-700'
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
              <Card key={country.id} className="hover:shadow-xl transition-all duration-300 group">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <span className="text-3xl mr-3">{country.flag}</span>
                      <div>
                        <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                          {country.name}
                        </CardTitle>
                        <p className="text-sm text-gray-500">{country.universities}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {country.description}
                  </p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900 mb-2">Top Universities</h4>
                    <div className="space-y-1">
                      {country.topUniversities.slice(0, 2).map((uni, index) => (
                        <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
                          {uni}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-sm text-gray-900 mb-2">Popular Programs</h4>
                    <div className="flex flex-wrap gap-1">
                      {country.popularPrograms.slice(0, 3).map((program, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {program}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">Avg. Tuition:</span>
                      <span className="font-medium">{country.averageTuition}</span>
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

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-teal-500 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Get personalized guidance from our expert counselors and take the first step towards your dream education.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold">
                <Users className="w-5 h-5 mr-2" />
                Book Free Consultation
              </Button>
            </Link>
            <Link href="/universities">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <GraduationCap className="w-5 h-5 mr-2" />
                Browse All Universities
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}