import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/footer";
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
import Header from "@/components/header";

import heroImage from "@assets/Australia.jpg";

export default function AustraliaUniversities() {
  const popularCourses = [
    {
      title: "Bachelor of Business Administration",
      duration: "3 Years",
      tuition: "$28,000 AUD/year",
      ielts: "6.0 Overall (5.5 minimum)",
      icon: <BookOpen className="h-8 w-8" />,
    },
    {
      title: "Master of Information Technology",
      duration: "2 Years",
      tuition: "$32,000 AUD/year",
      ielts: "6.5 Overall",
      icon: <Laptop className="h-8 w-8" />,
    },
    {
      title: "Bachelor of Nursing",
      duration: "3 Years",
      tuition: "$33,000 AUD/year",
      ielts: "7.0 Overall (7.0 minimum)",
      icon: <Heart className="h-8 w-8" />,
    },
    {
      title: "Diploma of Hospitality Management",
      duration: "1-2 Years",
      tuition: "$18,000 AUD/year",
      ielts: "5.5 Overall",
      icon: <Plane className="h-8 w-8" />,
    },
  ];

  const admissionRequirements = [
    {
      title: "Academic Transcripts",
      description: "Completed academic records",
      icon: <FileText className="h-8 w-8" />,
    },
    {
      title: "Valid Passport",
      description: "Current passport copy",
      icon: <CreditCard className="h-8 w-8" />,
    },
    {
      title: "English Proficiency",
      description: "IELTS, PTE, or TOEFL",
      icon: <Languages className="h-8 w-8" />,
    },
    {
      title: "Financial Proof",
      description: "Sufficient funds evidence",
      icon: <DollarSign className="h-8 w-8" />,
    },
    {
      title: "Statement of Purpose",
      description: "Personal statement (SOP)",
      icon: <FileText className="h-8 w-8" />,
    },
    {
      title: "GTE Statement",
      description: "Genuine Temporary Entrant",
      icon: <GraduationCap className="h-8 w-8" />,
    },
    {
      title: "Health Cover",
      description: "OSHC Insurance",
      icon: <Heart className="h-8 w-8" />,
    },
    {
      title: "Passport Photos",
      description: "Recent passport-size photos",
      icon: <Camera className="h-8 w-8" />,
    },
  ];

  const topUniversities = [
    {
      name: "Australian National University",
      location: "Canberra, ACT",
      code: "ANU",
      ranking: "#27",
      fees: "$47,000+ AUD/year",
      color: "bg-blue-50 border-blue-200",
      codeColor: "bg-blue-500 text-white",
    },
    {
      name: "Bond University",
      location: "Gold Coast, QLD",
      code: "BU",
      ranking: "#451-500",
      fees: "$52,000+ AUD/year",
      color: "bg-purple-50 border-purple-200",
      codeColor: "bg-purple-500 text-white",
    },
    {
      name: "Central Queensland University (CQU)",
      location: "Rockhampton, QLD",
      code: "CQU",
      ranking: "#651-700",
      fees: "$30,000+ AUD/year",
      color: "bg-red-50 border-red-200",
      codeColor: "bg-red-500 text-white",
    },
    {
      name: "Charles Darwin University",
      location: "Darwin, NT",
      code: "CDU",
      ranking: "#651-700",
      fees: "$28,000+ AUD/year",
      color: "bg-green-50 border-green-200",
      codeColor: "bg-green-500 text-white",
    },
    {
      name: "Charles Sturt University",
      location: "Bathurst, NSW",
      code: "CSU",
      ranking: "#701-750",
      fees: "$29,000+ AUD/year",
      color: "bg-orange-50 border-orange-200",
      codeColor: "bg-orange-500 text-white",
    },
    {
      name: "Curtin University",
      location: "Perth, WA",
      code: "CU",
      ranking: "#174",
      fees: "$35,000+ AUD/year",
      color: "bg-cyan-50 border-cyan-200",
      codeColor: "bg-cyan-500 text-white",
    },
    {
      name: "Deakin University",
      location: "Melbourne, VIC",
      code: "DU",
      ranking: "#283",
      fees: "$37,000+ AUD/year",
      color: "bg-yellow-50 border-yellow-200",
      codeColor: "bg-yellow-600 text-white",
    },
    {
      name: "Griffith University",
      location: "Brisbane, QLD",
      code: "GU",
      ranking: "#300",
      fees: "$33,000+ AUD/year",
      color: "bg-pink-50 border-pink-200",
      codeColor: "bg-pink-500 text-white",
    },
    {
      name: "Macquarie University",
      location: "Sydney, NSW",
      code: "MQ",
      ranking: "#195",
      fees: "$41,000+ AUD/year",
      color: "bg-indigo-50 border-indigo-200",
      codeColor: "bg-indigo-500 text-white",
    },
    {
      name: "Monash University",
      location: "Melbourne, VIC",
      code: "MU",
      ranking: "#42",
      fees: "$44,000+ AUD/year",
      color: "bg-teal-50 border-teal-200",
      codeColor: "bg-teal-500 text-white",
    },
    {
      name: "RMIT University",
      location: "Melbourne, VIC",
      code: "RMIT",
      ranking: "#190",
      fees: "$38,000+ AUD/year",
      color: "bg-gray-50 border-gray-200",
      codeColor: "bg-gray-500 text-white",
    },
    {
      name: "Southern Cross University",
      location: "Lismore, NSW",
      code: "SCU",
      ranking: "#1001+",
      fees: "$26,000+ AUD/year",
      color: "bg-emerald-50 border-emerald-200",
      codeColor: "bg-emerald-500 text-white",
    },
    {
      name: "TAFE Queensland",
      location: "Brisbane, QLD",
      code: "TAFE",
      ranking: "VET Provider",
      fees: "$18,000+ AUD/year",
      color: "bg-lime-50 border-lime-200",
      codeColor: "bg-lime-600 text-white",
    },
    {
      name: "Torrens University",
      location: "Adelaide, SA",
      code: "TU",
      ranking: "Private",
      fees: "$35,000+ AUD/year",
      color: "bg-amber-50 border-amber-200",
      codeColor: "bg-amber-600 text-white",
    },
    {
      name: "University of Adelaide",
      location: "Adelaide, SA",
      code: "UA",
      ranking: "#89",
      fees: "$43,000+ AUD/year",
      color: "bg-rose-50 border-rose-200",
      codeColor: "bg-rose-500 text-white",
    },
    {
      name: "University of Melbourne",
      location: "Melbourne, VIC",
      code: "UM",
      ranking: "#33",
      fees: "$47,000+ AUD/year",
      color: "bg-violet-50 border-violet-200",
      codeColor: "bg-violet-500 text-white",
    },
    {
      name: "University of New England",
      location: "Armidale, NSW",
      code: "UNE",
      ranking: "#601-650",
      fees: "$31,000+ AUD/year",
      color: "bg-sky-50 border-sky-200",
      codeColor: "bg-sky-500 text-white",
    },
    {
      name: "University of Queensland",
      location: "Brisbane, QLD",
      code: "UQ",
      ranking: "#43",
      fees: "$45,000+ AUD/year",
      color: "bg-red-50 border-red-200",
      codeColor: "bg-red-500 text-white",
    },
    {
      name: "University of Southern Queensland",
      location: "Toowoomba, QLD",
      code: "USQ",
      ranking: "#601-650",
      fees: "$30,000+ AUD/year",
      color: "bg-green-50 border-green-200",
      codeColor: "bg-green-500 text-white",
    },
    {
      name: "University of Sunshine Coast",
      location: "Sunshine Coast, QLD",
      code: "USC",
      ranking: "#1001+",
      fees: "$28,000+ AUD/year",
      color: "bg-orange-50 border-orange-200",
      codeColor: "bg-orange-500 text-white",
    },
    {
      name: "University of Sydney",
      location: "Sydney, NSW",
      code: "USYD",
      ranking: "#19",
      fees: "$48,000+ AUD/year",
      color: "bg-blue-50 border-blue-200",
      codeColor: "bg-blue-500 text-white",
    },
    {
      name: "University of Technology Sydney",
      location: "Sydney, NSW",
      code: "UTS",
      ranking: "#90",
      fees: "$40,000+ AUD/year",
      color: "bg-cyan-50 border-cyan-200",
      codeColor: "bg-cyan-500 text-white",
    },
    {
      name: "University of Western Australia",
      location: "Perth, WA",
      code: "UWA",
      ranking: "#72",
      fees: "$42,000+ AUD/year",
      color: "bg-purple-50 border-purple-200",
      codeColor: "bg-purple-500 text-white",
    },
    {
      name: "University of Wollongong",
      location: "Wollongong, NSW",
      code: "UOW",
      ranking: "#162",
      fees: "$35,000+ AUD/year",
      color: "bg-teal-50 border-teal-200",
      codeColor: "bg-teal-500 text-white",
    },
    {
      name: "UNSW Sydney",
      location: "Sydney, NSW",
      code: "UNSW",
      ranking: "#19",
      fees: "$47,000+ AUD/year",
      color: "bg-yellow-50 border-yellow-200",
      codeColor: "bg-yellow-600 text-white",
    },
    {
      name: "Victoria University",
      location: "Melbourne, VIC",
      code: "VU",
      ranking: "#601-650",
      fees: "$31,000+ AUD/year",
      color: "bg-indigo-50 border-indigo-200",
      codeColor: "bg-indigo-500 text-white",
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

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div
          className="relative text-white py-20 mt-20 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(14, 165, 233, 0.1) 100%), url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center center",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Study in Australia with
                  <br />
                  DTR Consultancy
                </h1>
                <p className="text-xl mb-8 opacity-90">
                  Your trusted partner for international education and migration
                  services in Australia. Turn your dreams into reality with
                  world-class education.
                </p>
                <Button
                  size="lg"
                  className="bg-black hover:bg-gray-800 text-white px-8 py-3 text-lg font-semibold rounded-full"
                >
                  🌟 Get Free Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Courses Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Popular Courses in Australia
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
                  className="border-gray-200 hover:shadow-lg transition-shadow h-full flex flex-col"
                >
                  <CardHeader className="pb-4">
                    <div className="w-16 h-16 bg-cyan-100 rounded-lg flex items-center justify-center mb-4 text-cyan-600">
                      {course.icon}
                    </div>
                    <CardTitle className="text-lg text-gray-900">
                      {course.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 flex-grow flex flex-col">
                    <div className="space-y-2 flex-grow">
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
                Top Australian Universities
              </h2>
              <p className="text-lg text-gray-600">
                Partner with world-renowned institutions
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {/* University of Melbourne */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/University_of_Melbourne_Logo.svg/200px-University_of_Melbourne_Logo.svg.png" 
                  alt="University of Melbourne"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">University of Melbourne</p>
                <p className="text-xs text-gray-600 text-center">#33 QS World</p>
              </div>

              {/* Australian National University */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Australian_National_University_Logo.svg/200px-Australian_National_University_Logo.svg.png" 
                  alt="Australian National University"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">Australian National University</p>
                <p className="text-xs text-gray-600 text-center">#34 QS World</p>
              </div>

              {/* University of Sydney */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/University_of_Sydney_Logo.svg/200px-University_of_Sydney_Logo.svg.png" 
                  alt="University of Sydney"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">University of Sydney</p>
                <p className="text-xs text-gray-600 text-center">#19 QS World</p>
              </div>

              {/* UNSW Sydney */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/UNSW_Sydney_Logo.svg/200px-UNSW_Sydney_Logo.svg.png" 
                  alt="UNSW Sydney"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">UNSW Sydney</p>
                <p className="text-xs text-gray-600 text-center">#19 QS World</p>
              </div>

              {/* University of Queensland */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/The_University_of_Queensland_Logo.svg/200px-The_University_of_Queensland_Logo.svg.png" 
                  alt="University of Queensland"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">University of Queensland</p>
                <p className="text-xs text-gray-600 text-center">#43 QS World</p>
              </div>

              {/* Monash University */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Monash_University_Logo.svg/200px-Monash_University_Logo.svg.png" 
                  alt="Monash University"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">Monash University</p>
                <p className="text-xs text-gray-600 text-center">#42 QS World</p>
              </div>

              {/* University of Western Australia */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/University_of_Western_Australia_Logo.svg/200px-University_of_Western_Australia_Logo.svg.png" 
                  alt="University of Western Australia"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">University of Western Australia</p>
                <p className="text-xs text-gray-600 text-center">#72 QS World</p>
              </div>

              {/* University of Adelaide */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/University_of_Adelaide_Logo.svg/200px-University_of_Adelaide_Logo.svg.png" 
                  alt="University of Adelaide"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">University of Adelaide</p>
                <p className="text-xs text-gray-600 text-center">#89 QS World</p>
              </div>

              {/* University of Technology Sydney */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/University_of_Technology_Sydney_logo.svg/200px-University_of_Technology_Sydney_logo.svg.png" 
                  alt="University of Technology Sydney"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">University of Technology Sydney</p>
                <p className="text-xs text-gray-600 text-center">#90 QS World</p>
              </div>

              {/* Macquarie University */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Macquarie_University_Logo.svg/200px-Macquarie_University_Logo.svg.png" 
                  alt="Macquarie University"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">Macquarie University</p>
                <p className="text-xs text-gray-600 text-center">#195 QS World</p>
              </div>

              {/* Griffith University */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Griffith_University_Logo.svg/200px-Griffith_University_Logo.svg.png" 
                  alt="Griffith University"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">Griffith University</p>
                <p className="text-xs text-gray-600 text-center">#300+ QS World</p>
              </div>

              {/* RMIT University */}
              <div className="flex flex-col items-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/RMIT_University_Logo.svg/200px-RMIT_University_Logo.svg.png" 
                  alt="RMIT University"
                  className="w-16 h-16 object-contain mb-3"
                  loading="lazy"
                />
                <p className="text-sm font-medium text-gray-900 text-center">RMIT University</p>
                <p className="text-xs text-gray-600 text-center">#190 QS World</p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-3 text-lg">
                View All Universities
              </Button>
            </div>
          </div>
        </div>

        {/* Why Choose Australia Section */}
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
                  Australia is home to 8 of the world's top 100 universities and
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
                  Australia offers excellent work opportunities for
                  international students, helping you gain experience and
                  support your studies financially.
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
                  Experience Australia's unique blend of stunning natural
                  beauty, vibrant cities, and multicultural society that
                  welcomes students from around the world.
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
              journey in Australia. With world-class education, work
              opportunities, and an incredible lifestyle, Australia is your
              gateway to a bright future.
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
                size="lg"
                className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              >
                Start Your Application
              </Button>
              <Button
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
