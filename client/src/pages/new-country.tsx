import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  Filter,
  Search,
  TrendingUp,
  GraduationCap,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

// Country data with expanded universities for 3x3 grid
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
    backgroundImage: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2130&auto=format&fit=crop",
    detailedInfo: {
      description: "Australia offers world-class education in a vibrant multicultural environment with excellent weather and lifestyle opportunities. The country is known for its innovative research, high academic standards, and welcoming international student community.",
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
        rankingNumber: 33,
        tuition: "$45,000 AUD/year",
        programs: ["Engineering", "Business", "Medicine", "Law", "Arts"],
        established: "1853",
        students: "50,000+",
        image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "Australian National University",
        ranking: "#27 World",
        rankingNumber: 27,
        tuition: "$42,000 AUD/year",
        programs: ["Law", "Computer Science", "Arts", "Science", "Engineering"],
        established: "1946",
        students: "25,000+",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of Sydney",
        ranking: "#41 World",
        rankingNumber: 41,
        tuition: "$48,000 AUD/year",
        programs: ["Medicine", "Engineering", "Business", "Law", "Arts"],
        established: "1850",
        students: "73,000+",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of Queensland",
        ranking: "#43 World",
        rankingNumber: 43,
        tuition: "$44,000 AUD/year",
        programs: ["Medicine", "Engineering", "Business", "Science", "Health"],
        established: "1909",
        students: "55,000+",
        image: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of New South Wales",
        ranking: "#45 World",
        rankingNumber: 45,
        tuition: "$46,000 AUD/year",
        programs: ["Engineering", "Business", "Medicine", "Arts", "Law"],
        established: "1949",
        students: "60,000+",
        image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "Monash University",
        ranking: "#57 World",
        rankingNumber: 57,
        tuition: "$43,000 AUD/year",
        programs: ["Medicine", "Engineering", "Business", "IT", "Arts"],
        established: "1958",
        students: "80,000+",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of Western Australia",
        ranking: "#72 World",
        rankingNumber: 72,
        tuition: "$40,000 AUD/year",
        programs: ["Mining", "Engineering", "Medicine", "Business", "Science"],
        established: "1911",
        students: "25,000+",
        image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of Adelaide",
        ranking: "#89 World",
        rankingNumber: 89,
        tuition: "$39,000 AUD/year",
        programs: ["Medicine", "Engineering", "Arts", "Science", "Business"],
        established: "1874",
        students: "27,000+",
        image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of Technology Sydney",
        ranking: "#137 World",
        rankingNumber: 137,
        tuition: "$41,000 AUD/year",
        programs: ["IT", "Engineering", "Business", "Design", "Health"],
        established: "1988",
        students: "46,000+",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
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
    backgroundImage: "https://images.unsplash.com/photo-1519832979-6fa011b87667?q=80&w=2070&auto=format&fit=crop",
    detailedInfo: {
      description: "Canada offers excellent education with post-graduation work opportunities in a safe, multicultural environment. Known for its research excellence, diverse academic programs, and pathway to permanent residency.",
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
        rankingNumber: 18,
        tuition: "$35,000 CAD/year",
        programs: ["Medicine", "Engineering", "Business", "Law", "Arts"],
        established: "1827",
        students: "97,000+",
        image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "McGill University",
        ranking: "#31 World",
        rankingNumber: 31,
        tuition: "$28,000 CAD/year",
        programs: ["Law", "Medicine", "Arts", "Science", "Engineering"],
        established: "1821",
        students: "40,000+",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of British Columbia",
        ranking: "#46 World",
        rankingNumber: 46,
        tuition: "$32,000 CAD/year",
        programs: ["Engineering", "Computer Science", "Business", "Medicine", "Arts"],
        established: "1908",
        students: "65,000+",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of Alberta",
        ranking: "#110 World",
        rankingNumber: 110,
        tuition: "$26,000 CAD/year",
        programs: ["Medicine", "Engineering", "Business", "Science", "Arts"],
        established: "1908",
        students: "40,000+",
        image: "https://images.unsplash.com/photo-1567168544813-cc03465b4fa8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of Waterloo",
        ranking: "#112 World",
        rankingNumber: 112,
        tuition: "$30,000 CAD/year",
        programs: ["Engineering", "Computer Science", "Mathematics", "Business", "Arts"],
        established: "1957",
        students: "42,000+",
        image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "McMaster University",
        ranking: "#152 World",
        rankingNumber: 152,
        tuition: "$27,000 CAD/year",
        programs: ["Medicine", "Engineering", "Business", "Science", "Social Sciences"],
        established: "1887",
        students: "33,000+",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "Queen's University",
        ranking: "#209 World",
        rankingNumber: 209,
        tuition: "$29,000 CAD/year",
        programs: ["Business", "Medicine", "Law", "Engineering", "Arts"],
        established: "1841",
        students: "30,000+",
        image: "https://images.unsplash.com/photo-1580537659466-0a9bfa916a54?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "University of Calgary",
        ranking: "#242 World",
        rankingNumber: 242,
        tuition: "$25,000 CAD/year",
        programs: ["Engineering", "Medicine", "Business", "Veterinary", "Education"],
        established: "1966",
        students: "35,000+",
        image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
      {
        name: "Simon Fraser University",
        ranking: "#323 World",
        rankingNumber: 323,
        tuition: "$24,000 CAD/year",
        programs: ["Computer Science", "Business", "Arts", "Science", "Health Sciences"],
        established: "1965",
        students: "35,000+",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
      },
    ],
  },
  // Add more countries...
];

export default function NewCountry() {
  const { id } = useParams();
  const [country, setCountry] = useState<any>(null);
  const [filteredUniversities, setFilteredUniversities] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [rankingFilter, setRankingFilter] = useState("all");
  const [sortBy, setSortBy] = useState("ranking");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    // Find country by ID
    const countryId = parseInt(id || "1");
    const foundCountry = countries.find(c => c.id === countryId);
    setCountry(foundCountry || countries[0]); // Default to first country if not found
  }, [id]);

  useEffect(() => {
    if (!country?.universities) return;
    
    let filtered = [...country.universities];
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(uni =>
        uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        uni.programs.some((program: string) => program.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    // Apply ranking filter
    if (rankingFilter !== "all") {
      if (rankingFilter === "top50") {
        filtered = filtered.filter(uni => uni.rankingNumber <= 50);
      } else if (rankingFilter === "top100") {
        filtered = filtered.filter(uni => uni.rankingNumber <= 100);
      } else if (rankingFilter === "top200") {
        filtered = filtered.filter(uni => uni.rankingNumber <= 200);
      }
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      if (sortBy === "ranking") {
        return a.rankingNumber - b.rankingNumber;
      } else if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "tuition") {
        const aPrice = parseInt(a.tuition.replace(/[^0-9]/g, ""));
        const bPrice = parseInt(b.tuition.replace(/[^0-9]/g, ""));
        return aPrice - bPrice;
      }
      return 0;
    });
    
    setFilteredUniversities(filtered);
  }, [country, searchTerm, rankingFilter, sortBy]);

  if (!country) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <Globe className="w-16 h-16 text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Loading Country Information...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <Header />
      
      {/* Hero Section - Professional Design */}
      <div 
        className="relative h-[500px] bg-cover bg-center mt-20"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(37, 99, 235, 0.9), rgba(20, 184, 166, 0.9)), url('${country.backgroundImage}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white w-full">
            <div className="flex items-center mb-8">
              <Link href="/all-countries">
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/20 backdrop-blur-sm mr-4 px-6 py-3">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Countries
                </Button>
              </Link>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 bg-white/95 backdrop-blur-sm rounded-2xl flex items-center justify-center p-4 shadow-2xl">
                    <img
                      src={country.logo}
                      alt={`${country.name} flag`}
                      className="w-16 h-12 object-cover rounded-lg"
                    />
                  </div>
                  <div>
                    <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text">
                      {country.name}
                    </h1>
                    <p className="text-xl opacity-90">
                      {country.detailedInfo.description.slice(0, 150)}...
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6 text-center">Quick Facts</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <DollarSign className="w-8 h-8 mx-auto mb-3 text-yellow-300" />
                    <p className="text-sm opacity-90">Tuition Range</p>
                    <p className="font-semibold">{country.tuitionFee.split('/')[0]}</p>
                  </div>
                  <div className="text-center">
                    <Clock className="w-8 h-8 mx-auto mb-3 text-green-300" />
                    <p className="text-sm opacity-90">Visa Processing</p>
                    <p className="font-semibold">{country.detailedInfo.visaProcessingTime}</p>
                  </div>
                  <div className="text-center">
                    <BookOpen className="w-8 h-8 mx-auto mb-3 text-blue-300" />
                    <p className="text-sm opacity-90">English Requirement</p>
                    <p className="font-semibold text-xs">{country.englishRequirement}</p>
                  </div>
                  <div className="text-center">
                    <Users className="w-8 h-8 mx-auto mb-3 text-purple-300" />
                    <p className="text-sm opacity-90">Work Rights</p>
                    <p className="font-semibold text-xs">{country.detailedInfo.workRights.split(',')[0]}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Section - Professional Design */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 mb-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-8">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-2">
                Top Universities in {country.name}
              </h2>
              <p className="text-gray-600">Discover {filteredUniversities.length} world-class institutions</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-blue-500 to-teal-500 text-white px-6 py-3 rounded-2xl">
                <span className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  {filteredUniversities.length} Universities
                </span>
              </div>
            </div>
          </div>
          
          {/* Professional Filter Controls */}
          <div className="grid md:grid-cols-4 gap-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search universities or programs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-14 border-2 border-gray-200 focus:border-blue-500 rounded-2xl text-base"
              />
            </div>
            
            <Select value={rankingFilter} onValueChange={setRankingFilter}>
              <SelectTrigger className="h-14 border-2 border-gray-200 focus:border-blue-500 rounded-2xl text-base">
                <Filter className="w-5 h-5 mr-2 text-gray-400" />
                <SelectValue placeholder="Filter by Ranking" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Universities</SelectItem>
                <SelectItem value="top50">Top 50 Global</SelectItem>
                <SelectItem value="top100">Top 100 Global</SelectItem>
                <SelectItem value="top200">Top 200 Global</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="h-14 border-2 border-gray-200 focus:border-blue-500 rounded-2xl text-base">
                <Award className="w-5 h-5 mr-2 text-gray-400" />
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ranking">Best Ranking</SelectItem>
                <SelectItem value="name">University Name</SelectItem>
                <SelectItem value="tuition">Tuition Fee</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              onClick={() => {
                setSearchTerm("");
                setRankingFilter("all");
                setSortBy("ranking");
              }}
              className="h-14 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white rounded-2xl"
            >
              Reset Filters
            </Button>
          </div>
        </div>

        {/* University Grid - Professional 3x3 Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredUniversities.map((university: any, index: number) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-gray-50 hover:from-blue-50 hover:to-teal-50 rounded-3xl overflow-hidden">
              <div className="relative">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ 
                    backgroundImage: `linear-gradient(135deg, rgba(37, 99, 235, 0.8), rgba(20, 184, 166, 0.8)), url('${university.image}')` 
                  }}
                >
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white text-blue-600 font-bold text-base px-4 py-2 shadow-lg">
                      {university.ranking}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-white/90 backdrop-blur-sm px-3 py-2 rounded-xl">
                      <span className="text-green-600 font-bold text-lg">{university.tuition.split(' ')[0]}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {university.name}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <GraduationCap className="w-4 h-4" />
                      Est. {university.established}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {university.students}
                    </span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-700 mb-3">Popular Programs:</h4>
                  <div className="flex flex-wrap gap-2">
                    {university.programs.slice(0, 3).map((program: string, idx: number) => (
                      <Badge key={idx} variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1">
                        {program}
                      </Badge>
                    ))}
                    {university.programs.length > 3 && (
                      <Badge variant="outline" className="text-gray-500">
                        +{university.programs.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Link href="/student-application" className="flex-1">
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white font-semibold py-3 rounded-2xl">
                      Apply Now
                    </Button>
                  </Link>
                  <Button variant="outline" className="border-2 border-blue-200 text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-2xl">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results Message */}
        {filteredUniversities.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-600 mb-2">No universities found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search or filter criteria</p>
            <Button 
              onClick={() => {
                setSearchTerm("");
                setRankingFilter("all");
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Call to Action Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 text-white p-12 rounded-3xl text-center shadow-2xl">
          <h3 className="text-4xl font-bold mb-6">Ready to Begin Your Journey?</h3>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of students who have successfully started their international education in {country.name}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/student-application">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 text-lg font-semibold rounded-2xl shadow-lg">
                Start Application
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white/20 px-10 py-4 text-lg font-semibold rounded-2xl">
                Get Expert Guidance
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}