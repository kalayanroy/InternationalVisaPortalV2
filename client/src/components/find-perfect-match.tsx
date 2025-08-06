import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Globe, GraduationCap, BookOpen, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

const categories = [
  { id: "countries", name: "Countries", icon: Globe, active: true },
  { id: "universities", name: "Universities", icon: GraduationCap, active: false },
  { id: "courses", name: "Courses", icon: BookOpen, active: false }
];

const popularFields = [
  "Engineering", "Business", "Medicine", "Computer Science", "MBA"
];

const popularCountries = [
  {
    code: "AU",
    name: "Australia",
    universities: "26 Universities",
    description: "Top education destination with excellent work opportunities"
  },
  {
    code: "GB", 
    name: "United Kingdom",
    universities: "22 Universities",
    description: "Historic universities with world-class research"
  },
  {
    code: "CA",
    name: "Canada", 
    universities: "15+ Universities",
    description: "Affordable education with immigration pathways"
  },
  {
    code: "US",
    name: "United States",
    universities: "100+ Universities", 
    description: "Leading innovation and research opportunities"
  }
];

export default function FindPerfectMatch() {
  const [activeCategory, setActiveCategory] = useState("countries");
  const [searchQuery, setSearchQuery] = useState("");
  const [, setLocation] = useLocation();

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    // Route to appropriate page based on active category and search query
    switch (activeCategory) {
      case "countries":
        if (searchQuery.toLowerCase().includes("australia")) {
          setLocation("/australia-universities");
        } else if (searchQuery.toLowerCase().includes("canada")) {
          setLocation("/canada-universities");
        } else if (searchQuery.toLowerCase().includes("uk") || searchQuery.toLowerCase().includes("united kingdom")) {
          setLocation("/uk-universities");
        } else if (searchQuery.toLowerCase().includes("usa") || searchQuery.toLowerCase().includes("united states")) {
          setLocation("/usa-universities");
        } else if (searchQuery.toLowerCase().includes("germany")) {
          setLocation("/germany-universities");
        } else if (searchQuery.toLowerCase().includes("france")) {
          setLocation("/france-universities");
        } else if (searchQuery.toLowerCase().includes("new zealand")) {
          setLocation("/newzealand-universities");
        } else if (searchQuery.toLowerCase().includes("japan")) {
          setLocation("/japan-universities");
        } else if (searchQuery.toLowerCase().includes("south korea")) {
          setLocation("/southkorea-universities");
        } else {
          // Default to all countries page
          setLocation("/all-countries");
        }
        break;
      case "universities":
        // Route to universities pages based on search
        setLocation("/all-countries");
        break;
      case "courses":
        // Route to courses/programs page
        setLocation("/all-countries");
        break;
      default:
        setLocation("/all-countries");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleFieldClick = (field: string) => {
    setSearchQuery(field);
    setActiveCategory("courses");
  };

  const handleCountryClick = (countryName: string) => {
    switch (countryName.toLowerCase()) {
      case "australia":
        setLocation("/australia-universities");
        break;
      case "united kingdom":
        setLocation("/uk-universities");
        break;
      case "canada":
        setLocation("/canada-universities");
        break;
      case "united states":
        setLocation("/usa-universities");
        break;
      default:
        setLocation("/all-countries");
    }
  };

  return (
    <section className="py-8 bg-gradient-to-br from-purple-50 via-blue-50 to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Find Your Perfect Match
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Search universities, courses, and countries to discover your ideal study destination
          </p>
        </div>

        {/* Search Tabs */}
        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-full p-1 shadow-lg border">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "ghost"}
                  className={`
                    rounded-full px-6 py-3 transition-all duration-300
                    ${activeCategory === category.id 
                      ? "bg-blue-600 text-white shadow-md" 
                      : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                    }
                  `}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <IconComponent className="w-4 h-4 mr-2" />
                  {category.name}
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
              className="pl-12 pr-20 py-4 text-lg rounded-full border-gray-200 focus:border-blue-500 focus:ring-blue-500 shadow-lg"
            />
            <Button 
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 rounded-full px-6 bg-blue-600 hover:bg-blue-700"
            >
              Search
            </Button>
          </div>
        </div>

        {/* Popular Fields */}
        <div className="text-center mb-6">
          <div className="flex flex-wrap justify-center gap-3">
            {popularFields.map((field) => (
              <Badge
                key={field}
                variant="outline"
                className="px-4 py-2 text-sm bg-white hover:bg-blue-50 hover:border-blue-300 cursor-pointer transition-colors"
                onClick={() => handleFieldClick(field)}
              >
                {field}
              </Badge>
            ))}
          </div>
        </div>

        {/* Popular Countries */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-blue-600" />
            <h3 className="text-xl font-semibold text-gray-900">Popular Countries</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {popularCountries.map((country) => (
              <Card 
                key={country.code}
                className="hover:shadow-lg transition-all duration-300 cursor-pointer group border-gray-200 hover:border-blue-300"
                onClick={() => handleCountryClick(country.name)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                        {country.code}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {country.name}
                        </h4>
                        <p className="text-sm text-blue-600 font-medium">{country.universities}</p>
                        <p className="text-sm text-gray-600 mt-1">{country.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}