import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Laptop,
  Heart,
  Plane,
  FileText,
  CreditCard,
  Languages,
  DollarSign,
  GraduationCap,
  CheckCircle,
  Trophy,
  Briefcase,
  Clock,
  Users,
  Globe,
  MapPin,
  Star,
  Award,
  Camera,
  TrendingUp,
} from "lucide-react";
import { Switch, Route, useLocation } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
export default function CanadaUniversity() {
  const popularCourses = [
    {
      title: "Business Management",
      duration: "3 Years",
      tuition: "$28,000 AUD/year",
      ielts: "6.0 Overall (5.5 minimum)",
      icon: <BookOpen className="h-8 w-8" />,
    },
    {
      title: "Computer Science & IT",
      duration: "2 Years",
      tuition: "$32,000 AUD/year",
      ielts: "6.5 Overall",
      icon: <Laptop className="h-8 w-8" />,
    },
    {
      title: "Engineering",
      duration: "3 Years",
      tuition: "$33,000 AUD/year",
      ielts: "7.0 Overall (7.0 minimum)",
      icon: <Heart className="h-8 w-8" />,
    },
    {
      title: "Healthcare & Nursing",
      duration: "1-2 Years",
      tuition: "$18,000 AUD/year",
      ielts: "5.5 Overall",
      icon: <Plane className="h-8 w-8" />,
    },
    {
      title: "Law",
      duration: "1-2 Years",
      tuition: "$18,000 AUD/year",
      ielts: "5.5 Overall",
      icon: <Plane className="h-8 w-8" />,
    },
    {
      title: "Data Science",
      duration: "1-2 Years",
      tuition: "$18,000 AUD/year",
      ielts: "5.5 Overall",
      icon: <Plane className="h-8 w-8" />,
    },
    {
      title: "Media & Communication",
      duration: "1-2 Years",
      tuition: "$18,000 AUD/year",
      ielts: "5.5 Overall",
      icon: <Plane className="h-8 w-8" />,
    },
    {
      title: "Accounting & Finance",
      duration: "1-2 Years",
      tuition: "$18,000 AUD/year",
      ielts: "5.5 Overall",
      icon: <Plane className="h-8 w-8" />,
    },
  ];

  const admissionRequirements = [
    {
      title: "Academic Qualification",
      description:
        "Minimum academic qualification (Diploma / Bachelor's / Master's)",
      icon: <FileText className="h-8 w-8" />,
    },
    {
      title: "English Proficiency",
      description: "English proficiency test (IELTS/TOEFL/PTE)",
      icon: <CreditCard className="h-8 w-8" />,
    },
    {
      title: "Documentation",
      description: "Valid passport and financial documents",
      icon: <Languages className="h-8 w-8" />,
    },
    {
      title: "Statement of Purpose",
      description: "Statement of Purpose (SOP)",
      icon: <DollarSign className="h-8 w-8" />,
    },
    {
      title: "Recommendations",
      description: "Letters of recommendation (if required)",
      icon: <FileText className="h-8 w-8" />,
    },
    {
      title: "Professional Experience",
      description: "CV/Resume for postgraduate courses",
      icon: <GraduationCap className="h-8 w-8" />,
    },
  ];

  const topUniversities = [
    {
      name: "York University",
      location: "Toronto, Ontario",
      code: "W20",
      ranking: "#500",
      fees: "$30,000 - $35,000 CAD/year",
      color: "bg-blue-50 border-blue-200",
      codeColor: "bg-blue-500 text-white",
      universityLogo: "",
    },
    {
      name: "University of Waterloo",
      location: "Waterloo, Ontario",
      code: "S90",
      ranking: "#200",
      fees: "$30,000 - $65,000 CAD/year",
      color: "bg-purple-50 border-purple-200",
      codeColor: "bg-purple-500 text-white",
      universityLogo: "",
    },
    {
      name: "University of Toronto",
      location: "Toronto, Ontario",
      code: "S36",
      ranking: "#20",
      fees: "$40,000 - $70,000 CAD/year",
      color: "bg-red-50 border-red-200",
      codeColor: "bg-red-500 text-white",
      universityLogo: "",
    },
    {
      name: "University of Manitoba",
      location: "Winnipeg, Manitoba",
      code: "S27",
      ranking: "#700",
      fees: "$20,000 - $25,000 CAD/year",
      color: "bg-green-50 border-green-200",
      codeColor: "bg-green-500 text-white",
      universityLogo: "",
    },
    {
      name: "University of British Columbia (UBC)",
      location: "Vancouver, British Columbia",
      code: "S18",
      ranking: "#50",
      fees: "$45,000 - $55,000 CAD/year",
      color: "bg-orange-50 border-orange-200",
      codeColor: "bg-orange-500 text-white",
      universityLogo: "",
    },
    {
      name: "University of Alberta",
      location: "Edmonton, Alberta",
      code: "M60",
      ranking: "#50",
      fees: "$25,000 - $35,000 CAD/year",
      color: "bg-cyan-50 border-cyan-200",
      codeColor: "bg-cyan-500 text-white",
      universityLogo: "",
    },
    {
      name: "Simon Fraser University",
      location: "Burnaby, Surrey, and Vancouver, British Columbia",
      code: "L41",
      ranking: "#300",
      fees: "$27,000 - $31,000 CAD/year",
      color: "bg-cyan-50 border-cyan-200",
      codeColor: "bg-cyan-500 text-white",
      universityLogo: "",
    },
    {
      name: "Memorial University of Newfoundland",
      location:
        "St. John's, Newfoundland and Labrador, with campuses in Corner Brook and Harlow, England",
      code: "L23",
      ranking: "#700",
      fees: "$20,000 - $22,000 CAD/year",
      color: "bg-cyan-50 border-cyan-200",
      codeColor: "bg-cyan-500 text-white",
      universityLogo: "",
    },
    {
      name: "McMaster University",
      location: "Hamilton, Ontario",
      code: "G28",
      ranking: "#150",
      fees: "$35,000 - $50,000 CAD/year",
      color: "bg-cyan-50 border-cyan-200",
      codeColor: "bg-cyan-500 text-white",
      universityLogo: "",
    },
    {
      name: "McGill University",
      location: "Montreal, Quebec",
      code: "E56",
      ranking: "#50",
      fees: "$25,000 - $60,000 CAD /year",
      color: "bg-cyan-50 border-cyan-200",
      codeColor: "bg-cyan-500 text-white",
      universityLogo: "",
    },
    {
      name: "Lakehead University",
      location: "Thunder Bay and Orillia, Ontario",
      code: "B78",
      ranking: "#1000",
      fees: "$25,000 - $30,000 CAD/year",
      color: "bg-cyan-50 border-cyan-200",
      codeColor: "bg-cyan-500 text-white",
      universityLogo: "",
    },
    {
      name: "Brandon University",
      location: "Brandon, Manitoba",
      code: "B16",
      ranking: "#1000",
      fees: "$10,000 - $15,000 CAD/year",
      color: "bg-cyan-50 border-cyan-200",
      codeColor: "bg-cyan-500 text-white",
      universityLogo: "",
    },
  ];

  const whyChoosePoints = [
    "Innovative teaching methods and cutting-edge research facilities",
    "Strong industry connections and practical learning opportunities",
    "Globally recognized degrees and qualifications",
    "English-speaking environment for international students",
  ];

  const workRightsPoints = [
    "Work up to 20 hours per week during studies",
    "Full-time work during semester breaks",
    "Post-study work visa for 2-4 years after graduation",
    "Pathway to permanent residency for skilled graduates",
  ];

  const lifestylePoints = [
    "Safe and welcoming environment for international students",
    "Multicultural society with students from 200+ countries",
    "Beautiful beaches, national parks, and outdoor activities",
    "Modern cities with excellent public transport and healthcare",
  ];

  const [, setLocation] = useLocation();

  const handleClick = () => {
    setLocation("/consultation");
  };
  const handleApplicationClick = () => {
    setLocation("/student-application");
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-cyan-400 to-cyan-600 text-white py-20 mt-05">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Study in Canada with
                  <br />
                  DTR Consultancy
                </h1>
                <p className="text-xl mb-8 opacity-90">
                  Your trusted partner for international education and migration
                  services in Canada. Turn your dreams into reality with
                  world-class education.
                </p>
                <Button
                  size="lg"
                  className="bg-black hover:bg-gray-800 text-white px-8 py-3 text-lg font-semibold rounded-full"
                >
                  🌟 Get Free Consultation
                </Button>
              </div>
              <div className="flex justify-center">
                <Card className="bg-white text-black p-8 text-center max-w-sm">
                  <div className="text-4xl font-bold text-cyan-600 mb-2">
                    Canada
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Canada Awaits</h3>
                  <p className="text-gray-600">
                    Join 700,000+ international students
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Courses Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Popular Courses in Canada
              </h2>
              <p className="text-lg text-gray-600">
                Discover the most sought-after programs for international
                students
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularCourses.map((course, index) => (
                <Card
                  key={index}
                  className="border-gray-200 hover:shadow-lg transition-shadow"
                >
                  <CardHeader className="pb-4">
                    <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center mx-auto mb-4 overflow-hidden border border-gray-200">
                      {course.icon}
                    </div>
                    <CardTitle className="text-lg text-gray-900">
                      {course.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="h-4 w-4 mr-2" />
                      Duration: {course.duration}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <DollarSign className="h-4 w-4 mr-2" />
                      Tuition: {course.tuition}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <BookOpen className="h-4 w-4 mr-2" />
                      IELTS: {course.ielts}
                    </div>
                    <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white mt-4">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Admission Requirements Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Admission Requirements
              </h2>
              <p className="text-lg text-gray-600">
                Everything you need to know for your application
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {admissionRequirements.map((requirement, index) => (
                <Card
                  key={index}
                  className="border-gray-200 hover:shadow-lg transition-shadow text-center"
                >
                  <CardHeader className="pb-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4 text-gray-600">
                      {requirement.icon}
                    </div>
                    <CardTitle className="text-lg text-gray-900">
                      {requirement.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">
                      {requirement.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Top Universities Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Top Canada Universities
              </h2>
              <p className="text-lg text-gray-600">
                Partner with world-renowned institutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {topUniversities.map((university, index) => (
                <Card
                  key={index}
                  className={`${university.color} hover:shadow-lg transition-shadow`}
                >
                  <CardHeader className="text-center">
                    <div
                      className={`w-16 h-16 ${university.codeColor} rounded-lg flex items-center justify-center mx-auto mb-4 text-2xl font-bold`}
                    >
                      {university.code}
                    </div>
                    <CardTitle className="text-lg text-gray-900">
                      {university.name}
                    </CardTitle>
                    <p className="text-sm text-gray-600">
                      {university.location}
                    </p>
                  </CardHeader>
                  <CardContent className="text-center space-y-2">
                    <div className="flex items-center justify-center text-sm text-cyan-600">
                      <Award className="h-4 w-4 mr-1" />
                      QS Ranking: {university.ranking}
                    </div>
                    <div className="flex items-center justify-center text-sm text-gray-600">
                      <DollarSign className="h-4 w-4 mr-1" />
                      Fees: {university.fees}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Canada Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* World-Class Education System - Left Side */}
              <div className="bg-teal-50 rounded-2xl p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      World-Class Education System
                    </h3>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Canada is home to 8 of the world's top 100 universities and
                  offers internationally recognized qualifications that are
                  valued by employers worldwide.
                </p>

                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Innovative teaching methods and cutting-edge research
                      facilities
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Strong industry connections and practical learning
                      opportunities
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Globally recognized degrees and qualifications
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      English-speaking environment for international students
                    </span>
                  </div>
                </div>
              </div>

              {/* Education Excellence Card - Right Side */}
              <div className="flex flex-col justify-center">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
                  <div className="flex items-center justify-between mb-6">
                    <Trophy className="h-16 w-16 text-yellow-500" />
                    <div className="text-right">
                      <h3 className="text-2xl font-bold text-gray-900">
                        Education Excellence
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-teal-600 mb-2">
                        #3
                      </div>
                      <div className="text-sm text-gray-600 leading-tight">
                        Most Popular Study Destination
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-teal-600 mb-2">
                        8/100
                      </div>
                      <div className="text-sm text-gray-600 leading-tight">
                        Top Universities Globally
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Work & Career Opportunities Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Work & Career Opportunities - Left Side */}
              <div className="bg-gray-100 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-amber-600 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-8">
                  Work & Career Opportunities
                </h3>

                <div className="space-y-6">
                  <div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      20 hours/week
                    </div>
                    <div className="text-gray-600">
                      Part-time work while studying
                    </div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      2-4 years
                    </div>
                    <div className="text-gray-600">Post-study work visa</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      $25.41/hour
                    </div>
                    <div className="text-gray-600">Minimum wage rate</div>
                  </div>
                </div>
              </div>

              {/* Work Rights & Financial Benefits - Right Side */}
              <div className="bg-white rounded-2xl p-8 border border-gray-200">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <DollarSign className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Work Rights & Financial Benefits
                    </h3>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Canada offers excellent work opportunities for international
                  students, helping you gain experience and support your studies
                  financially.
                </p>

                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Work up to 20 hours per week during studies
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Full-time work during semester breaks
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Post-study work visa for 2-4 years after graduation
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Pathway to permanent residency for skilled graduates
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lifestyle & Quality of Life Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              {/* Lifestyle & Cultural Experience - Left Side */}
              <div className="bg-teal-50 rounded-2xl p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Globe className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      Lifestyle & Cultural Experience
                    </h3>
                  </div>
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  Experience Canada's unique blend of stunning natural beauty,
                  vibrant cities, and multicultural society that welcomes
                  students from around the world.
                </p>

                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Safe and welcoming environment for international students
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Multicultural society with students from 200+ countries
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Beautiful beaches, national parks, and outdoor activities
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">
                      Modern cities with excellent public transport and
                      healthcare
                    </span>
                  </div>
                </div>
              </div>

              {/* Quality of Life Card - Right Side */}
              <div className="flex flex-col justify-center">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                      <MapPin className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-right">
                      <h3 className="text-2xl font-bold text-gray-900">
                        Quality of Life
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-600 mb-2">
                        #4
                      </div>
                      <div className="text-sm text-gray-600 leading-tight">
                        Safest Country in the World
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-600 mb-2">
                        300+
                      </div>
                      <div className="text-sm text-gray-600 leading-tight">
                        Days of Sunshine
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-blue-600 mb-2">
                        7/10
                      </div>
                      <div className="text-sm text-gray-600 leading-tight">
                        Most Liveable Cities
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Your Future Starts Here Section */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-8 w-8" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">
              🚀 Your Future Starts Here
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-4xl mx-auto">
              Join the thousands of successful graduates who started their
              journey in Canada. With world-class education, work opportunities,
              and an incredible lifestyle, Canada is your gateway to a bright
              future.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">700K+</div>
                <div className="text-lg opacity-90">International Students</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">95%</div>
                <div className="text-lg opacity-90">
                  Graduate Employment Rate
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">200+</div>
                <div className="text-lg opacity-90">Countries Represented</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">$65K</div>
                <div className="text-lg opacity-90">
                  Average Graduate Salary
                </div>
              </div>
            </div>

            <div className="space-x-4">
              <Button
                onClick={handleApplicationClick}
                size="lg"
                className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              >
                Start Your Application
              </Button>
              <Button
                onClick={handleClick}
                size="lg"
                variant="outline"
                className="border-white text-cyan-600 hover:bg-white hover:text-cyan-600 px-8 py-3 text-lg font-semibold"
              >
                Book Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
