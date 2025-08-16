import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useEffect } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Star,
  Filter,
  ChevronDown,
} from "lucide-react";
import { Link } from "wouter";

interface University {
  id: string;
  name: string;
  location: string;
  logo: string;
  founded: string;
  guardianRank?: string;
  ranking?: string;
  studentsRank?: string;
  researchRank?: string;
  description: string;
  tags: string[];
  faculties: string[];
  studyLevels: string[];
  intakeMonths: string[];
}

const universities: University[] = [
  {
    id: "1",
    name: "Amity University London",
    location: "London, UK",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/amity-london-logo.original.jpg",
    founded: "2010",
    guardianRank: "983",
    ranking: "THE: 1862",
    studentsRank: "QS: #1001",
    description:
      "Amity University London offers a unique educational experience with modern facilities and expert faculty.",
    tags: ["Business", "Management", "Engineering"],
    faculties: ["Business and Management", "Engineering", "Computing"],
    studyLevels: ["Undergraduate", "Masters", "PhD Doctorate"],
    intakeMonths: ["January", "September", "May"],
  },
  {
    id: "2",
    name: "Arts University Bournemouth",
    location: "Bournemouth, UK",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Arts_University_Bournemouth-logo.original.jpg",
    founded: "1885",
    guardianRank: "65",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: Not Ranked",
    description:
      "The Arts University Bournemouth is a specialist university offering creative and performance courses.",
    tags: ["Arts", "Design", "Media"],
    faculties: ["Business and Management", "Computing"],
    studyLevels: ["Undergraduate", "Masters", "Foundation"],
    intakeMonths: ["September", "January", "May"],
  },
  {
    id: "3",
    name: "Aston University Birmingham",
    location: "Birmingham, UK",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/aston-university-logo.original.jpg",
    founded: "1895",
    guardianRank: "54",
    ranking: "THE: #601",
    studentsRank: "QS: #441",
    description:
      "Aston University is known for its excellence in business, engineering and applied sciences.",
    tags: ["Business", "Engineering", "Health Sciences"],
    faculties: [
      "Business and Management",
      "Engineering",
      "Medicine and Dentistry",
    ],
    studyLevels: ["Undergraduate", "Masters", "PhD Doctorate"],
    intakeMonths: ["September", "January"],
  },
  {
    id: "4",
    name: "Bangor University",
    location: "Bangor, UK",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/bangor-logo.original.jpg",
    founded: "1884",
    guardianRank: "77",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #761",
    description:
      "Bangor University is located in the heart of North Wales, offering a wide range of academic opportunities.",
    tags: ["Sciences", "Psychology", "Languages"],
    faculties: ["Allied Health", "Law", "Medicine and Dentistry"],
    studyLevels: ["Undergraduate", "Masters", "PhD Doctorate", "Foundation"],
    intakeMonths: ["September", "January", "June"],
  },
  {
    id: "5",
    name: "Birkbeck University London",
    location: "London, UK",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Birkbeck-logo.original.original.webp",
    founded: "1823",
    guardianRank: "Not Ranked",
    ranking: "THE: #401",
    studentsRank: "QS: #401",
    description:
      "Birkbeck, University of London specializes in evening higher education, making it unique among UK universities.",
    tags: ["Evening Studies", "Research", "Social Sciences"],
    faculties: ["Law", "Business and Management", "Computing"],
    studyLevels: ["Masters", "PhD Doctorate", "Top-up Degree"],
    intakeMonths: ["September", "January", "June"],
  },
  {
    id: "6",
    name: "Bishop Grosseteste University",
    location: "Lincoln, UK",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Bishop_Groseteste_University-logo.original.original.webp",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Bishop Grosseteste University (BGU) is a small public university offering specialized programs.",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "7",
    name: "Birmingham City University",
    location: "Lincoln, UK",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/birmingham-city-logo.original.original.webp",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Birmingham City University (BCU) is a small public university offering specialized programs.",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "8",
    name: "BPP University",
    location: "London W12 8AA, United Kingdom",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/BPP_University_-logo.original.jpg",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Birmingham City University (BCU) is a small public university offering specialized programs.",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "9",
    name: "Brunel University London",
    location: "Uxbridge area of London, England",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/brunel-logo.original.original.webp",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Birmingham City University (BCU) is a small public university offering specialized programs.",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
  {
    id: "10",
    name: "Buckinghamshire New University",
    location: " Buckinghamshire, England",
    logo: "https://mie-global-te43fd.s3.amazonaws.com/static/images/Buckinghamshire_New_University-logo.original.jpg",
    founded: "1862",
    guardianRank: "Not Ranked",
    ranking: "THE: Not Ranked",
    studentsRank: "QS: #701",
    description:
      "Birmingham City University (BCU) is a small public university offering specialized programs.",
    tags: ["Education", "Teacher Training", "Theology"],
    faculties: ["Nursing and Midwifery", "Allied Health"],
    studyLevels: ["Undergraduate", "Foundation", "Top-up Degree"],
    intakeMonths: ["September", "February"],
  },
];

const faculties = [
  "Business and Management",
  "Computing",
  "Engineering",
  "Law",
  "Nursing and Midwifery",
  "Allied Health",
  "Medicine and Dentistry",
];

const studyLevels = [
  "Undergraduate",
  "Masters",
  "Foundation",
  "Top-up Degree",
  "PhD Doctorate",
];

const intakeMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function FindCourses() {
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFaculties, setSelectedFaculties] = useState<string[]>([]);
  const [selectedStudyLevel, setSelectedStudyLevel] = useState("");
  const [selectedIntakeMonth, setSelectedIntakeMonth] = useState("");
  const [selectedIntakeYear, setSelectedIntakeYear] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const handleFacultyChange = (faculty: string, checked: boolean) => {
    if (checked) {
      setSelectedFaculties([...selectedFaculties, faculty]);
    } else {
      setSelectedFaculties(selectedFaculties.filter((f) => f !== faculty));
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedFaculties([]);
    setSelectedStudyLevel("");
    setSelectedIntakeMonth("");
    setSelectedIntakeYear("");
  };

  const filteredUniversities = universities.filter((uni) => {
    // Search query filter
    const matchesSearch =
      !searchQuery ||
      uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      uni.description.toLowerCase().includes(searchQuery.toLowerCase());

    // Faculty filter
    const matchesFaculty =
      selectedFaculties.length === 0 ||
      selectedFaculties.some((faculty) => uni.faculties.includes(faculty));

    // Study level filter
    const matchesStudyLevel =
      !selectedStudyLevel || uni.studyLevels.includes(selectedStudyLevel);

    // Intake month filter
    const matchesIntakeMonth =
      !selectedIntakeMonth || uni.intakeMonths.includes(selectedIntakeMonth);

    return (
      matchesSearch && matchesFaculty && matchesStudyLevel && matchesIntakeMonth
    );
  });

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div
          className="relative bg-gradient-to-r from-teal-600 via-teal-700 to-green-600 py-16 px-4"
          style={{
            backgroundImage: `linear-gradient(rgba(20, 184, 166, 0.8), rgba(5, 150, 105, 0.8)), url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"><rect width="1200" height="400" fill="%2314b8a6"/><circle cx="200" cy="100" r="50" fill="rgba(255,255,255,0.1)"/><circle cx="800" cy="300" r="80" fill="rgba(255,255,255,0.05)"/><circle cx="1000" cy="150" r="60" fill="rgba(255,255,255,0.1)"/></svg>')`,
          }}
        >
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Explore Universities
            </h1>
            <p className="text-lg md:text-xl text-teal-50 mb-8 max-w-4xl mx-auto leading-relaxed">
              Discover top UK universities and explore everything they offer
              including their academic programs, rankings, student services,
              campus life, and accommodation options. Get detailed insights into
              each institution to find the best match for your education and
              career aspirations.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Filters Sidebar */}
            <div className="lg:w-80">
              <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-24">
                {/* Mobile Filter Toggle */}
                <div className="lg:hidden mb-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="w-full justify-between"
                  >
                    <span className="flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      Filters
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${showFilters ? "rotate-180" : ""}`}
                    />
                  </Button>
                </div>

                <div
                  className={`${showFilters ? "block" : "hidden"} lg:block space-y-6`}
                >
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Filters
                    <Button
                      variant="link"
                      className="text-sm text-teal-600 float-right p-0 h-auto hover:text-teal-700"
                      onClick={resetFilters}
                    >
                      Reset
                    </Button>
                  </h2>

                  {/* University Search */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      University
                    </label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Search University"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  {/* Faculty Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Faculty
                    </label>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {faculties.map((faculty) => (
                        <div
                          key={faculty}
                          className="flex items-center space-x-2"
                        >
                          <Checkbox
                            id={faculty}
                            checked={selectedFaculties.includes(faculty)}
                            onCheckedChange={(checked) =>
                              handleFacultyChange(faculty, checked as boolean)
                            }
                          />
                          <label
                            htmlFor={faculty}
                            className="text-sm text-gray-600 cursor-pointer"
                          >
                            {faculty}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Study Level */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Study Level
                    </label>
                    <Select
                      value={selectedStudyLevel}
                      onValueChange={setSelectedStudyLevel}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Study Level" />
                      </SelectTrigger>
                      <SelectContent>
                        {studyLevels.map((level) => (
                          <SelectItem key={level} value={level}>
                            {level}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Intake Month */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Intake Month
                    </label>
                    <Select
                      value={selectedIntakeMonth}
                      onValueChange={setSelectedIntakeMonth}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Intake Month" />
                      </SelectTrigger>
                      <SelectContent>
                        {intakeMonths.map((month) => (
                          <SelectItem key={month} value={month}>
                            {month}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Intake Year */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Intake Year
                    </label>
                    <Select
                      value={selectedIntakeYear}
                      onValueChange={setSelectedIntakeYear}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Intake Year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                        <SelectItem value="2026">2026</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="flex-1">
              <div className="flex flex-col space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Available Universities
                    <span className="text-sm font-normal text-gray-500 ml-2">
                      ({filteredUniversities.length} Results)
                    </span>
                  </h2>
                </div>

                {/* Active Filters Display */}
                {(searchQuery ||
                  selectedFaculties.length > 0 ||
                  selectedStudyLevel ||
                  selectedIntakeMonth) && (
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-gray-600">
                      Active filters:
                    </span>
                    {searchQuery && (
                      <Badge
                        variant="secondary"
                        className="bg-blue-50 text-blue-700 border-blue-200"
                      >
                        Search: "{searchQuery}"
                      </Badge>
                    )}
                    {selectedFaculties.map((faculty) => (
                      <Badge
                        key={faculty}
                        variant="secondary"
                        className="bg-green-50 text-green-700 border-green-200"
                      >
                        Faculty: {faculty}
                      </Badge>
                    ))}
                    {selectedStudyLevel && (
                      <Badge
                        variant="secondary"
                        className="bg-purple-50 text-purple-700 border-purple-200"
                      >
                        Level: {selectedStudyLevel}
                      </Badge>
                    )}
                    {selectedIntakeMonth && (
                      <Badge
                        variant="secondary"
                        className="bg-orange-50 text-orange-700 border-orange-200"
                      >
                        Intake: {selectedIntakeMonth}
                      </Badge>
                    )}
                    <Button
                      variant="link"
                      size="sm"
                      onClick={resetFilters}
                      className="text-xs text-teal-600 hover:text-teal-700 p-0 h-auto"
                    >
                      Clear all
                    </Button>
                  </div>
                )}

                {/* No Results Message */}
                {filteredUniversities.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-lg mb-2">No universities found</div>
                    <div className="text-sm">
                      Try adjusting your search criteria or clearing some
                      filters
                    </div>
                  </div>
                )}
              </div>

              {/* University Cards Grid */}
              {filteredUniversities.length > 0 && (
                <div className="grid gap-6 md:grid-cols-2">
                  {filteredUniversities.map((university) => (
                    <Card
                      key={university.id}
                      className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-teal-500"
                    >
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <img
                                src={university.logo}
                                alt={`${university.name} logo`}
                                width={200}
                                height={100}
                                className="object-contain rounded-md"
                              />
                              <div>
                                <CardTitle className="text-lg font-semibold text-gray-900 leading-tight">
                                  {university.name}
                                </CardTitle>
                                <div className="flex items-center text-sm text-gray-500 mt-1">
                                  <MapPin className="h-3 w-3 mr-1" />
                                  {university.location}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="pt-0">
                        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                          {university.description}
                        </p>

                        {/* University Stats */}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="flex items-center text-xs text-gray-500">
                            <Calendar className="h-3 w-3 mr-1 text-teal-600" />
                            <span>Founded in {university.founded}</span>
                          </div>
                          {university.guardianRank && (
                            <div className="flex items-center text-xs text-gray-500">
                              <Star className="h-3 w-3 mr-1 text-yellow-500" />
                              <span>Guardian: {university.guardianRank}</span>
                            </div>
                          )}
                        </div>

                        {/* Rankings */}
                        <div className="space-y-1 mb-4">
                          {university.ranking && (
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-gray-600">
                                {university.ranking}
                              </span>
                            </div>
                          )}
                          {university.studentsRank && (
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-gray-600">
                                {university.studentsRank}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {university.tags.slice(0, 3).map((tag) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="text-xs px-2 py-1 border-teal-200 text-teal-700 bg-teal-50"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <Link href={`/university/${university.id}`}>
                          <Button
                            className="w-full bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-700 hover:to-green-700 text-white"
                            size="sm"
                          >
                            View Details
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}

              {/* Load More Button */}
              {filteredUniversities.length > 6 && (
                <div className="text-center mt-8">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-teal-200 text-teal-700 hover:bg-teal-50"
                  >
                    Load More Universities
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
