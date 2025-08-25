import { useState, useEffect } from "react";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

// Country data with index-based access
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
        tuition: "$45,000 AUD/year",
        programs: ["Engineering", "Business", "Medicine", "Law", "Arts"],
      },
      {
        name: "Australian National University",
        ranking: "#27 World",
        tuition: "$42,000 AUD/year",
        programs: ["Law", "Computer Science", "Arts", "Science", "Engineering"],
      },
      {
        name: "University of Sydney",
        ranking: "#41 World",
        tuition: "$48,000 AUD/year",
        programs: ["Medicine", "Engineering", "Business", "Law", "Arts"],
      },
      {
        name: "University of Queensland",
        ranking: "#43 World",
        tuition: "$44,000 AUD/year",
        programs: ["Medicine", "Engineering", "Business", "Science", "Health"],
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
        tuition: "$35,000 CAD/year",
        programs: ["Medicine", "Engineering", "Business", "Law", "Arts"],
      },
      {
        name: "McGill University",
        ranking: "#31 World",
        tuition: "$28,000 CAD/year",
        programs: ["Law", "Medicine", "Arts", "Science", "Engineering"],
      },
      {
        name: "University of British Columbia",
        ranking: "#46 World",
        tuition: "$32,000 CAD/year",
        programs: ["Engineering", "Computer Science", "Business", "Medicine", "Arts"],
      },
    ],
  },
  {
    id: 3,
    code: "CN",
    name: "China",
    fullName: "Study in China",
    tuitionFee: "$3,000 - $10,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 80+ (for English programs)",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_the_People%27s_Republic_of_China.svg",
    keyBenefits: [
      "Very affordable tuition and living costs",
      "World's second largest economy opportunities",
      "Rich cultural experience",
      "Growing international recognition",
      "Gateway to Asian markets",
    ],
    backgroundImage: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=2070&auto=format&fit=crop",
    detailedInfo: {
      description: "China offers affordable world-class education with rapidly growing international recognition. Experience one of the world's oldest civilizations while studying in modern, well-equipped universities.",
      livingCost: "$2,000 - $5,000 USD/year",
      workRights: "Part-time work opportunities available",
      visaProcessingTime: "2-4 weeks",
      intakeSeasons: ["September", "February"],
      popularPrograms: ["Engineering", "Business", "Medicine", "Chinese Studies", "Economics"],
    },
    universities: [
      {
        name: "Tsinghua University",
        ranking: "#17 World",
        tuition: "$8,000 USD/year",
        programs: ["Engineering", "Computer Science", "Business"],
      },
      {
        name: "Peking University",
        ranking: "#18 World",
        tuition: "$7,500 USD/year",
        programs: ["Liberal Arts", "Medicine", "Law"],
      },
      {
        name: "Fudan University",
        ranking: "#40 World",
        tuition: "$6,000 USD/year",
        programs: ["Economics", "Medicine", "International Relations"],
      },
    ],
  },
  {
    id: 4,
    code: "DK",
    name: "Denmark",
    fullName: "Study in Denmark",
    tuitionFee: "Free for EU students, $15,000-20,000 EUR/year for others",
    englishRequirement: "IELTS 6.5+ or TOEFL 83+",
    logo: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Flag_of_Denmark.svg",
    keyBenefits: [
      "High quality of life and happiness index",
      "Strong focus on sustainability and innovation",
      "Work-life balance culture",
      "English-taught programs available",
      "EU member benefits",
    ],
    backgroundImage: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=2070&auto=format&fit=crop",
    detailedInfo: {
      description: "Denmark offers innovative education in a country known for its high quality of life, sustainability focus, and progressive social values. Experience Scandinavian culture while studying in a highly developed nation.",
      livingCost: "$12,000 - $18,000 EUR/year",
      workRights: "20 hours/week during studies for non-EU students",
      visaProcessingTime: "2-3 months",
      intakeSeasons: ["September", "February"],
      popularPrograms: ["Engineering", "Business", "Design", "Renewable Energy", "Social Sciences"],
    },
    universities: [
      {
        name: "University of Copenhagen",
        ranking: "#79 World",
        tuition: "€15,000 EUR/year",
        programs: ["Medicine", "Science", "Humanities"],
      },
      {
        name: "Technical University of Denmark",
        ranking: "#103 World",
        tuition: "€18,000 EUR/year",
        programs: ["Engineering", "Technology", "Science"],
      },
      {
        name: "Aarhus University",
        ranking: "#119 World",
        tuition: "€16,000 EUR/year",
        programs: ["Business", "Arts", "Science"],
      },
    ],
  },
];

export default function NewCountry() {
  const { id } = useParams();
  const [country, setCountry] = useState<any>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    // Find country by ID
    const countryId = parseInt(id || "1");
    const foundCountry = countries.find(c => c.id === countryId);
    setCountry(foundCountry || countries[0]); // Default to first country if not found
  }, [id]);

  if (!country) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Loading Country Information...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <div 
        className="relative h-96 bg-cover bg-center mt-20"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(20, 184, 166, 0.8)), url('${country.backgroundImage}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="text-white">
            <div className="flex items-center mb-6">
              <Link href="/all-countries">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 mr-4">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to All Countries
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center p-3 shadow-lg">
                <img
                  src={country.logo}
                  alt={`${country.name} flag`}
                  className="w-16 h-10 object-cover rounded-md"
                  style={{ aspectRatio: "3/2" }}
                />
              </div>
              <div>
                <h1 className="text-5xl md:text-6xl font-bold mb-2">
                  {country.fullName}
                </h1>
                <p className="text-xl opacity-90 max-w-2xl">
                  {country.detailedInfo.description.slice(0, 120)}...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-12">
          
          {/* Country Overview */}
          <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Globe className="w-6 h-6 text-blue-600" />
              Study Overview
            </h3>
            <p className="text-gray-700 mb-6 leading-relaxed text-lg">
              {country.detailedInfo.description}
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <DollarSign className="w-6 h-6 text-green-600" />
                  <span className="font-semibold text-lg">Tuition Fee</span>
                </div>
                <p className="text-gray-600">{country.tuitionFee}</p>
              </div>
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                  <span className="font-semibold text-lg">English Requirement</span>
                </div>
                <p className="text-gray-600">{country.englishRequirement}</p>
              </div>
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <DollarSign className="w-6 h-6 text-orange-600" />
                  <span className="font-semibold text-lg">Living Cost</span>
                </div>
                <p className="text-gray-600">{country.detailedInfo.livingCost}</p>
              </div>
              <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <Clock className="w-6 h-6 text-purple-600" />
                  <span className="font-semibold text-lg">Visa Processing</span>
                </div>
                <p className="text-gray-600">{country.detailedInfo.visaProcessingTime}</p>
              </div>
            </div>
          </div>

          {/* Key Benefits & Additional Info */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-white border-2 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Star className="w-6 h-6 text-yellow-500" />
                Key Benefits
              </h3>
              <ul className="space-y-4">
                {country.keyBenefits.map((benefit: string, index: number) => (
                  <li key={index} className="text-gray-700 flex items-start gap-3 text-lg">
                    <span className="text-green-500 mt-1 text-xl">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white border-2 rounded-2xl p-8">
                <h4 className="font-bold mb-4 flex items-center gap-3 text-xl">
                  <Users className="w-5 h-5 text-teal-500" />
                  Work Rights
                </h4>
                <p className="text-gray-600 text-lg">{country.detailedInfo.workRights}</p>
              </div>
              
              <div className="bg-white border-2 rounded-2xl p-8">
                <h4 className="font-bold mb-4 flex items-center gap-3 text-xl">
                  <MapPin className="w-5 h-5 text-red-500" />
                  Intake Seasons
                </h4>
                <p className="text-gray-600 text-lg">{country.detailedInfo.intakeSeasons.join(", ")}</p>
              </div>
            </div>
          </div>

          {/* Popular Programs */}
          <div className="bg-white border-2 rounded-2xl p-8">
            <h4 className="font-bold mb-6 text-2xl">Popular Study Programs</h4>
            <div className="flex flex-wrap gap-3">
              {country.detailedInfo.popularPrograms.map((program: string, index: number) => (
                <Badge key={index} variant="secondary" className="bg-teal-100 text-teal-700 px-4 py-2 text-base">
                  {program}
                </Badge>
              ))}
            </div>
          </div>

          {/* Universities List */}
          <div>
            <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Award className="w-8 h-8 text-blue-500" />
              Top Universities & Programs
            </h3>
            <div className="grid gap-8">
              {country.universities.map((university: any, index: number) => (
                <Card key={index} className="border-2 hover:border-teal-300 hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-6">
                      <div className="flex-1">
                        <h4 className="text-2xl font-bold text-gray-900 mb-3">{university.name}</h4>
                        <div className="flex flex-wrap items-center gap-4">
                          <Badge variant="outline" className="text-blue-600 border-blue-200 font-semibold text-base px-3 py-1">
                            {university.ranking}
                          </Badge>
                          <span className="text-xl font-semibold text-green-600 flex items-center gap-2">
                            <DollarSign className="w-5 h-5" />
                            {university.tuition}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <Link href="/student-application">
                          <Button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3">
                            Apply Now
                          </Button>
                        </Link>
                        <Button variant="outline" className="border-teal-500 text-teal-600 hover:bg-teal-50 px-6 py-3">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          More Details
                        </Button>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-semibold mb-4 text-gray-700 text-lg">Available Programs & Courses:</h5>
                      <div className="flex flex-wrap gap-3">
                        {university.programs.map((program: string, idx: number) => (
                          <Badge key={idx} variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 cursor-default px-3 py-1 text-base">
                            {program}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-teal-600 to-blue-600 text-white p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Journey?</h3>
            <p className="text-lg mb-6 opacity-90">
              Take the next step towards your international education in {country.name}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/student-application">
                <Button className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 text-lg">
                  Apply Now
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-teal-600 px-8 py-3 text-lg">
                  Get Expert Guidance
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}