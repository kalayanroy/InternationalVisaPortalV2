import { useState } from "react";
import { Search, MapPin, Star, GraduationCap, Users, BookOpen, Calendar, Clock, Phone, Mail, Globe, ChevronRight, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// UK Universities Data
const ukUniversities = [
  {
    id: 1,
    name: "Cambridge University",
    location: "Cambridge, England",
    ranking: 2,
    tuition: "£9,250 - £58,038",
    duration: "3-4 years",
    programs: ["Medicine", "Engineering", "Computer Science", "Natural Sciences", "Law"],
    description: "World-renowned university with exceptional academic standards and research excellence.",
    acceptanceRate: "21%",
    studentCount: "24,450",
    founded: "1209",
    type: "Collegiate University",
    color: "border-blue-500"
  },
  {
    id: 2,
    name: "Oxford University",
    location: "Oxford, England",
    ranking: 4,
    tuition: "£9,250 - £58,038",
    duration: "3-4 years",
    programs: ["Medicine", "Philosophy", "Politics", "Economics", "Literature"],
    description: "Historic institution known for academic excellence and influential alumni.",
    acceptanceRate: "18%",
    studentCount: "24,299",
    founded: "1096",
    type: "Collegiate University",
    color: "border-indigo-500"
  },
  {
    id: 3,
    name: "Imperial College London",
    location: "London, England",
    ranking: 6,
    tuition: "£9,250 - £50,400",
    duration: "3-4 years",
    programs: ["Engineering", "Medicine", "Natural Sciences", "Computing", "Business"],
    description: "Leading institution for science, technology, engineering, medicine and business.",
    acceptanceRate: "14%",
    studentCount: "19,945",
    founded: "1907",
    type: "Public Research University",
    color: "border-purple-500"
  },
  {
    id: 4,
    name: "University College London (UCL)",
    location: "London, England",
    ranking: 8,
    tuition: "£9,250 - £49,200",
    duration: "3-4 years",
    programs: ["Medicine", "Engineering", "Architecture", "Psychology", "Economics"],
    description: "London's leading multidisciplinary university with global reputation.",
    acceptanceRate: "63%",
    studentCount: "47,986",
    founded: "1826",
    type: "Public Research University",
    color: "border-green-500"
  },
  {
    id: 5,
    name: "King's College London (KCL)",
    location: "London, England",
    ranking: 35,
    tuition: "£9,250 - £49,900",
    duration: "3-4 years",
    programs: ["Medicine", "Dentistry", "Law", "International Relations", "War Studies"],
    description: "Historic university with strong focus on research and professional programs.",
    acceptanceRate: "13%",
    studentCount: "34,444",
    founded: "1829",
    type: "Public Research University",
    color: "border-teal-500"
  },
  {
    id: 6,
    name: "London School of Economics (LSE)",
    location: "London, England",
    ranking: 45,
    tuition: "£9,250 - £25,656",
    duration: "3 years",
    programs: ["Economics", "Political Science", "International Relations", "Law", "Management"],
    description: "World's leading social science institution with exceptional graduate prospects.",
    acceptanceRate: "8.9%",
    studentCount: "12,330",
    founded: "1895",
    type: "Public Research University",
    color: "border-orange-500"
  },
  {
    id: 7,
    name: "University of Edinburgh",
    location: "Edinburgh, Scotland",
    ranking: 22,
    tuition: "£9,250 - £34,800",
    duration: "4 years",
    programs: ["Medicine", "Engineering", "Business", "Law", "Arts & Humanities"],
    description: "Scotland's premier university with rich heritage and research excellence.",
    acceptanceRate: "40%",
    studentCount: "47,000",
    founded: "1583",
    type: "Public Research University",
    color: "border-red-500"
  },
  {
    id: 8,
    name: "University of Manchester",
    location: "Manchester, England",
    ranking: 28,
    tuition: "£9,250 - £47,000",
    duration: "3-4 years",
    programs: ["Engineering", "Computer Science", "Business", "Medicine", "Social Sciences"],
    description: "Major research university with strong industry connections and innovation.",
    acceptanceRate: "59%",
    studentCount: "46,000",
    founded: "2004",
    type: "Public Research University",
    color: "border-pink-500"
  },
  {
    id: 9,
    name: "University of Bristol",
    location: "Bristol, England",
    ranking: 62,
    tuition: "£9,250 - £29,300",
    duration: "3-4 years",
    programs: ["Engineering", "Medicine", "Law", "Economics", "Computer Science"],
    description: "Russell Group university known for academic excellence and research quality.",
    acceptanceRate: "59%",
    studentCount: "27,513",
    founded: "1909",
    type: "Public Research University",
    color: "border-cyan-500"
  },
  {
    id: 10,
    name: "University of Warwick",
    location: "Coventry, England",
    ranking: 64,
    tuition: "£9,250 - £29,055",
    duration: "3-4 years",
    programs: ["Business", "Engineering", "Economics", "Computer Science", "Mathematics"],
    description: "Modern university with strong business connections and innovative programs.",
    acceptanceRate: "14%",
    studentCount: "28,200",
    founded: "1965",
    type: "Public Research University",
    color: "border-yellow-500"
  },
  {
    id: 11,
    name: "University of Leeds",
    location: "Leeds, England",
    ranking: 86,
    tuition: "£9,250 - £29,750",
    duration: "3-4 years",
    programs: ["Engineering", "Business", "Medicine", "Law", "Arts"],
    description: "Large research university with diverse academic offerings and vibrant campus.",
    acceptanceRate: "77%",
    studentCount: "38,000",
    founded: "1904",
    type: "Public Research University",
    color: "border-blue-400"
  },
  {
    id: 12,
    name: "University of Glasgow",
    location: "Glasgow, Scotland",
    ranking: 95,
    tuition: "£9,250 - £25,650",
    duration: "4 years",
    programs: ["Medicine", "Engineering", "Law", "Business", "Arts"],
    description: "Ancient Scottish university with strong research heritage and modern facilities.",
    acceptanceRate: "78%",
    studentCount: "33,000",
    founded: "1451",
    type: "Public Research University",
    color: "border-indigo-400"
  },
  {
    id: 13,
    name: "Durham University",
    location: "Durham, England",
    ranking: 78,
    tuition: "£9,250 - £29,847",
    duration: "3-4 years",
    programs: ["Business", "Law", "Engineering", "Natural Sciences", "Humanities"],
    description: "Collegiate university with beautiful campus and strong academic tradition.",
    acceptanceRate: "41%",
    studentCount: "20,000",
    founded: "1832",
    type: "Collegiate University",
    color: "border-purple-400"
  },
  {
    id: 14,
    name: "University of Bath",
    location: "Bath, England",
    ranking: 148,
    tuition: "£9,250 - £29,600",
    duration: "3-4 years",
    programs: ["Engineering", "Management", "Natural Sciences", "Social Sciences", "Humanities"],
    description: "Campus university known for high graduate employment and research quality.",
    acceptanceRate: "67%",
    studentCount: "18,857",
    founded: "1966",
    type: "Public Research University",
    color: "border-green-400"
  },
  {
    id: 15,
    name: "University of St Andrews",
    location: "St Andrews, Scotland",
    ranking: 96,
    tuition: "£9,250 - £28,190",
    duration: "4 years",
    programs: ["International Relations", "Philosophy", "Psychology", "Computer Science", "Management"],
    description: "Scotland's oldest university with prestigious reputation and beautiful coastal location.",
    acceptanceRate: "8.35%",
    studentCount: "12,000",
    founded: "1413",
    type: "Public Research University",
    color: "border-teal-400"
  },
  {
    id: 16,
    name: "University of Southampton",
    location: "Southampton, England",
    ranking: 108,
    tuition: "£9,250 - £29,512",
    duration: "3-4 years",
    programs: ["Engineering", "Computer Science", "Medicine", "Ocean Sciences", "Electronics"],
    description: "Research-intensive university with strong engineering and maritime programs.",
    acceptanceRate: "84%",
    studentCount: "23,700",
    founded: "1952",
    type: "Public Research University",
    color: "border-orange-400"
  },
  {
    id: 17,
    name: "University of Sheffield",
    location: "Sheffield, England",
    ranking: 114,
    tuition: "£9,250 - £29,110",
    duration: "3-4 years",
    programs: ["Engineering", "Medicine", "Architecture", "Journalism", "Social Sciences"],
    description: "Russell Group university known for engineering excellence and student satisfaction.",
    acceptanceRate: "69%",
    studentCount: "31,000",
    founded: "1905",
    type: "Public Research University",
    color: "border-red-400"
  },
  {
    id: 18,
    name: "University of Liverpool",
    location: "Liverpool, England",
    ranking: 190,
    tuition: "£9,250 - £25,050",
    duration: "3-4 years",
    programs: ["Medicine", "Veterinary Science", "Engineering", "Management", "Law"],
    description: "Red brick university with strong research profile and diverse academic programs.",
    acceptanceRate: "79%",
    studentCount: "33,000",
    founded: "1881",
    type: "Public Research University",
    color: "border-pink-400"
  },
  {
    id: 19,
    name: "University of Aberdeen",
    location: "Aberdeen, Scotland",
    ranking: 220,
    tuition: "£9,250 - £24,800",
    duration: "4 years",
    programs: ["Medicine", "Engineering", "Law", "Business", "Natural Sciences"],
    description: "Historic Scottish university with strong research in energy and life sciences.",
    acceptanceRate: "57%",
    studentCount: "16,500",
    founded: "1495",
    type: "Public Research University",
    color: "border-cyan-400"
  },
  {
    id: 20,
    name: "University of Sussex",
    location: "Brighton, England",
    ranking: 246,
    tuition: "£9,250 - £22,500",
    duration: "3 years",
    programs: ["International Development", "Psychology", "Business", "Media Studies", "Computer Science"],
    description: "Innovative university known for interdisciplinary approach and social impact research.",
    acceptanceRate: "67%",
    studentCount: "20,137",
    founded: "1961",
    type: "Public Research University",
    color: "border-yellow-400"
  },
  {
    id: 21,
    name: "Coventry University",
    location: "Coventry, England",
    ranking: 601,
    tuition: "£9,250 - £16,800",
    duration: "3 years",
    programs: ["Engineering", "Business", "Design", "Health Sciences", "Computing"],
    description: "Modern university focused on employability and industry partnerships.",
    acceptanceRate: "71%",
    studentCount: "38,430",
    founded: "1992",
    type: "Public University",
    color: "border-gray-400"
  },
  {
    id: 22,
    name: "Royal Holloway, University of London",
    location: "Egham, England",
    ranking: 334,
    tuition: "£9,250 - £23,200",
    duration: "3 years",
    programs: ["Computer Science", "Management", "Psychology", "Creative Writing", "International Relations"],
    description: "Beautiful campus university with strong arts, humanities and management programs.",
    acceptanceRate: "74%",
    studentCount: "11,000",
    founded: "1849",
    type: "Public Research University",
    color: "border-blue-300"
  }
];

export default function UKUniversities() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRanking, setSelectedRanking] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [showResults, setShowResults] = useState(false);

  const filteredUniversities = ukUniversities.filter(uni => {
    const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         uni.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         uni.programs.some(program => program.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesRanking = !selectedRanking || 
                          (selectedRanking === "top50" && uni.ranking <= 50) ||
                          (selectedRanking === "51-100" && uni.ranking > 50 && uni.ranking <= 100) ||
                          (selectedRanking === "101-200" && uni.ranking > 100 && uni.ranking <= 200) ||
                          (selectedRanking === "200+" && uni.ranking > 200);
    
    const matchesLocation = !selectedLocation ||
                           uni.location.toLowerCase().includes(selectedLocation.toLowerCase());
    
    return matchesSearch && matchesRanking && matchesLocation;
  });

  const handleSearch = () => {
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Study in the <span className="text-yellow-300">United Kingdom</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Discover world-class education at prestigious UK universities
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">22+</div>
                <div className="text-blue-100">Top Universities</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">3-4</div>
                <div className="text-blue-100">Years Duration</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">£9K+</div>
                <div className="text-blue-100">Annual Tuition</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">100+</div>
                <div className="text-blue-100">Study Programs</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="bg-white shadow-md border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-gray-50 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Find Your Perfect UK University</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search universities, programs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              
              <Select value={selectedRanking} onValueChange={setSelectedRanking}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="World Ranking" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="top50">Top 50</SelectItem>
                  <SelectItem value="51-100">51-100</SelectItem>
                  <SelectItem value="101-200">101-200</SelectItem>
                  <SelectItem value="200+">200+</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="london">London</SelectItem>
                  <SelectItem value="england">England</SelectItem>
                  <SelectItem value="scotland">Scotland</SelectItem>
                  <SelectItem value="cambridge">Cambridge</SelectItem>
                  <SelectItem value="oxford">Oxford</SelectItem>
                </SelectContent>
              </Select>
              
              <Button onClick={handleSearch} className="h-12 bg-blue-600 hover:bg-blue-700">
                <Search className="w-5 h-5 mr-2" />
                Search Universities
              </Button>
            </div>

            {showResults && (
              <div className="flex items-center justify-between bg-blue-50 rounded-lg p-4">
                <div className="flex items-center space-x-4">
                  <div className="text-lg font-semibold text-blue-900">
                    Results for "{searchTerm || 'All Universities'}"
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    {filteredUniversities.length} universities found
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedRanking("");
                    setSelectedLocation("");
                    setShowResults(false);
                  }}
                  className="text-blue-600 hover:text-blue-800"
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Universities Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            {showResults ? `Search Results (${filteredUniversities.length})` : `UK Universities (${ukUniversities.length})`}
          </h2>
          <div className="flex items-center space-x-4">
            <Filter className="w-5 h-5 text-gray-400" />
            <span className="text-gray-600">Showing all universities</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredUniversities.map((university) => (
            <Card key={university.id} className={`hover:shadow-xl transition-all duration-300 border-l-4 ${university.color} group`}>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {university.name}
                    </CardTitle>
                    <div className="flex items-center mt-2 text-gray-600">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">{university.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="font-semibold text-gray-900">#{university.ranking}</span>
                    </div>
                    <span className="text-xs text-gray-500">World Ranking</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-4">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {university.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="flex items-center text-gray-500 mb-1">
                        <Users className="w-4 h-4 mr-1" />
                        <span>Students</span>
                      </div>
                      <div className="font-semibold text-gray-900">{university.studentCount}</div>
                    </div>
                    <div>
                      <div className="flex items-center text-gray-500 mb-1">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>Founded</span>
                      </div>
                      <div className="font-semibold text-gray-900">{university.founded}</div>
                    </div>
                    <div>
                      <div className="flex items-center text-gray-500 mb-1">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>Duration</span>
                      </div>
                      <div className="font-semibold text-gray-900">{university.duration}</div>
                    </div>
                    <div>
                      <div className="flex items-center text-gray-500 mb-1">
                        <BookOpen className="w-4 h-4 mr-1" />
                        <span>Acceptance</span>
                      </div>
                      <div className="font-semibold text-gray-900">{university.acceptanceRate}</div>
                    </div>
                  </div>

                  <div>
                    <div className="text-gray-500 text-sm mb-2">Popular Programs:</div>
                    <div className="flex flex-wrap gap-1">
                      {university.programs.slice(0, 3).map((program, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {program}
                        </Badge>
                      ))}
                      {university.programs.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{university.programs.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-blue-600">{university.tuition}</div>
                        <div className="text-xs text-gray-500">Annual Tuition</div>
                      </div>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white group-hover:scale-105 transition-transform">
                        Learn More
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredUniversities.length === 0 && showResults && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No universities found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria or browse all universities.</p>
            <Button 
              onClick={() => {
                setSearchTerm("");
                setSelectedRanking("");
                setSelectedLocation("");
                setShowResults(false);
              }}
              variant="outline"
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>

      {/* Contact Section */}
      <div className="bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your UK Education Journey?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Get expert guidance on university applications and visa processes
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg">
                <Phone className="w-5 h-5 mr-2" />
                Book Consultation
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg">
                <Mail className="w-5 h-5 mr-2" />
                Get Information
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}