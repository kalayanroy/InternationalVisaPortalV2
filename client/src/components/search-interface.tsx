import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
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
  Calculator
} from "lucide-react";
import { Link } from "wouter";

export default function SearchInterface() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("countries");

  const popularCountries = [
    { name: "Canada", code: "CA", unis: "300+ Unis", flag: "🇨🇦", route: "/canada-universities" },
    { name: "Australia", code: "AU", unis: "300+ Unis", flag: "🇦🇺", route: "/australia-universities" },
    { name: "United Kingdom", code: "GB", unis: "400+ Unis", flag: "🇬🇧", route: "/uk-universities" },
    { name: "United States", code: "US", unis: "400+ Unis", flag: "🇺🇸", route: "/usa-universities" }
  ];

  const topUniversities = [
    { name: "Harvard University", country: "United States", ranking: "#1 World", badge: "gold" },
    { name: "University of Toronto", country: "Canada", ranking: "#21 World", badge: "silver" },
    { name: "University of Melbourne", country: "Australia", ranking: "#33 World", badge: "bronze" },
    { name: "Oxford University", country: "United Kingdom", ranking: "#4 World", badge: "gold" }
  ];

  const popularCourses = [
    { name: "Computer Science", demand: "High Demand", icon: Code, color: "bg-blue-50 text-blue-600" },
    { name: "Business Administration", demand: "Popular", icon: Briefcase, color: "bg-green-50 text-green-600" },
    { name: "Engineering", demand: "High Salary", icon: Calculator, color: "bg-purple-50 text-purple-600" },
    { name: "Medicine", demand: "Prestigious", icon: Stethoscope, color: "bg-red-50 text-red-600" }
  ];

  const categories = [
    "Engineering", "Business", "Medicine", "Computer Science", "MBA"
  ];

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 transform -translate-y-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">
          Find Your Perfect Match
        </h2>
        <p className="text-gray-600 text-lg">
          Search universities, courses, and countries to discover your ideal study destination
        </p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger 
            value="countries" 
            className="flex items-center gap-2 py-3 px-6 data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            <Globe className="h-4 w-4" />
            Countries
          </TabsTrigger>
          <TabsTrigger 
            value="universities" 
            className="flex items-center gap-2 py-3 px-6 data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            <GraduationCap className="h-4 w-4" />
            Universities
          </TabsTrigger>
          <TabsTrigger 
            value="courses" 
            className="flex items-center gap-2 py-3 px-6 data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            <BookOpen className="h-4 w-4" />
            Courses
          </TabsTrigger>
        </TabsList>

        {/* Search Bar */}
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search countries, universities, or courses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-16 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
          <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg">
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {/* Category Tags */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors"
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid grid-cols-3 gap-8">
          {/* Popular Countries */}
          <TabsContent value="countries" className="col-span-3">
            <div className="grid grid-cols-3 gap-8">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="h-6 w-6 text-blue-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Popular Countries</h3>
                </div>
                <div className="space-y-3">
                  {popularCountries.map((country) => (
                    <Link key={country.code} href={country.route} className="block">
                      <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-gray-100">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{country.flag}</span>
                          <div>
                            <div className="font-medium text-gray-900">{country.name}</div>
                            <div className="text-sm text-gray-500">{country.unis}</div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="h-6 w-6 text-purple-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Top Universities</h3>
                </div>
                <div className="space-y-3">
                  {topUniversities.map((uni, index) => (
                    <div key={index} className="p-3 border border-gray-100 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-sm leading-tight mb-1">
                            {uni.name}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <MapPin className="h-3 w-3" />
                            {uni.country}
                          </div>
                        </div>
                        <Badge 
                          className={`text-xs px-2 py-1 ${
                            uni.badge === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                            uni.badge === 'silver' ? 'bg-gray-100 text-gray-800' :
                            'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {uni.ranking}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-6 w-6 text-green-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Popular Courses</h3>
                </div>
                <div className="space-y-3">
                  {popularCourses.map((course, index) => (
                    <div key={index} className="p-3 border border-gray-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${course.color}`}>
                          <course.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-sm">
                            {course.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {course.demand}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="universities" className="col-span-3">
            <div className="grid grid-cols-3 gap-8">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="h-6 w-6 text-blue-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Popular Countries</h3>
                </div>
                <div className="space-y-3">
                  {popularCountries.map((country) => (
                    <Link key={country.code} href={country.route} className="block">
                      <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-gray-100">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{country.flag}</span>
                          <div>
                            <div className="font-medium text-gray-900">{country.name}</div>
                            <div className="text-sm text-gray-500">{country.unis}</div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="h-6 w-6 text-purple-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Top Universities</h3>
                </div>
                <div className="space-y-3">
                  {topUniversities.map((uni, index) => (
                    <div key={index} className="p-3 border border-gray-100 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-sm leading-tight mb-1">
                            {uni.name}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <MapPin className="h-3 w-3" />
                            {uni.country}
                          </div>
                        </div>
                        <Badge 
                          className={`text-xs px-2 py-1 ${
                            uni.badge === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                            uni.badge === 'silver' ? 'bg-gray-100 text-gray-800' :
                            'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {uni.ranking}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-6 w-6 text-green-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Popular Courses</h3>
                </div>
                <div className="space-y-3">
                  {popularCourses.map((course, index) => (
                    <div key={index} className="p-3 border border-gray-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${course.color}`}>
                          <course.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-sm">
                            {course.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {course.demand}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="courses" className="col-span-3">
            <div className="grid grid-cols-3 gap-8">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="h-6 w-6 text-blue-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Popular Countries</h3>
                </div>
                <div className="space-y-3">
                  {popularCountries.map((country) => (
                    <Link key={country.code} href={country.route} className="block">
                      <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-gray-100">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{country.flag}</span>
                          <div>
                            <div className="font-medium text-gray-900">{country.name}</div>
                            <div className="text-sm text-gray-500">{country.unis}</div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="h-6 w-6 text-purple-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Top Universities</h3>
                </div>
                <div className="space-y-3">
                  {topUniversities.map((uni, index) => (
                    <div key={index} className="p-3 border border-gray-100 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-sm leading-tight mb-1">
                            {uni.name}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <MapPin className="h-3 w-3" />
                            {uni.country}
                          </div>
                        </div>
                        <Badge 
                          className={`text-xs px-2 py-1 ${
                            uni.badge === 'gold' ? 'bg-yellow-100 text-yellow-800' :
                            uni.badge === 'silver' ? 'bg-gray-100 text-gray-800' :
                            'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {uni.ranking}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <BookOpen className="h-6 w-6 text-green-600" />
                  <h3 className="text-xl font-semibold text-gray-900">Popular Courses</h3>
                </div>
                <div className="space-y-3">
                  {popularCourses.map((course, index) => (
                    <div key={index} className="p-3 border border-gray-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${course.color}`}>
                          <course.icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 text-sm">
                            {course.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {course.demand}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}