import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  Search,
  MapPin,
  Users,
  GraduationCap,
  Building2,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  Award,
  FileText,
  CheckCircle,
  MessageCircle,
  Phone,
  Star,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/header";
import Hero from "@/components/hero";
import FAQ from "@/components/faq-fixed";
import Contact from "@/components/contact-fixed";
import Footer from "@/components/footer";

const countriesData = [
  {
    id: "canada",
    name: "Canada",
    code: "CA",
    flag: "🇨🇦",
    universities: "500+ Unis",
    description:
      "World-class education with post-graduation work opportunities",
    topUniversities: [
      "University of Toronto",
      "McGill University",
      "University of British Columbia",
    ],
    popularPrograms: [
      "Computer Science",
      "Business",
      "Engineering",
      "Medicine",
    ],
    averageTuition: "$30,000 - $60,000 CAD",
    livingCost: "$15,000 - $25,000 CAD",
    workRights: "20 hours/week during studies, full-time during breaks",
  },
  {
    id: "australia",
    name: "Australia",
    code: "AU",
    flag: "🇦🇺",
    universities: "300+ Unis",
    description:
      "High-quality education in a vibrant multicultural environment",
    topUniversities: [
      "University of Melbourne",
      "Australian National University",
      "University of Sydney",
    ],
    popularPrograms: [
      "Engineering",
      "Business Administration",
      "Medicine",
      "IT",
    ],
    averageTuition: "$35,000 - $70,000 AUD",
    livingCost: "$20,000 - $30,000 AUD",
    workRights: "20 hours/week during studies, unlimited during breaks",
  },
  {
    id: "uk",
    name: "United Kingdom",
    code: "GB",
    flag: "🇬🇧",
    universities: "400+ Unis",
    description: "Historic institutions with globally recognized degrees",
    topUniversities: [
      "Oxford University",
      "Cambridge University",
      "Imperial College London",
    ],
    popularPrograms: ["Business", "Law", "Medicine", "Engineering"],
    averageTuition: "£15,000 - £45,000 GBP",
    livingCost: "£12,000 - £20,000 GBP",
    workRights: "20 hours/week during studies, full-time during holidays",
  },
  {
    id: "usa",
    name: "United States",
    code: "US",
    flag: "🇺🇸",
    universities: "1000+ Unis",
    description: "Leading research universities with extensive program options",
    topUniversities: ["Harvard University", "Stanford University", "MIT"],
    popularPrograms: [
      "Computer Science",
      "Business",
      "Engineering",
      "Medicine",
    ],
    averageTuition: "$40,000 - $80,000 USD",
    livingCost: "$15,000 - $35,000 USD",
    workRights: "On-campus work allowed, limited off-campus opportunities",
  },
  {
    id: "germany",
    name: "Germany",
    code: "DE",
    flag: "🇩🇪",
    universities: "250+ Unis",
    description:
      "Affordable quality education with strong industry connections",
    topUniversities: [
      "Technical University of Munich",
      "University of Heidelberg",
      "Humboldt University",
    ],
    popularPrograms: [
      "Engineering",
      "Computer Science",
      "Business",
      "Medicine",
    ],
    averageTuition: "€500 - €25,000 EUR",
    livingCost: "€8,000 - €15,000 EUR",
    workRights: "120 full days or 240 half days per year",
  },
  {
    id: "singapore",
    name: "Singapore",
    code: "SG",
    flag: "🇸🇬",
    universities: "50+ Unis",
    description: "Asia's education hub with excellent career prospects",
    topUniversities: [
      "National University of Singapore",
      "Nanyang Technological University",
    ],
    popularPrograms: [
      "Business",
      "Engineering",
      "Computer Science",
      "Medicine",
    ],
    averageTuition: "$30,000 - $50,000 SGD",
    livingCost: "$15,000 - $25,000 SGD",
    workRights: "16 hours/week during studies with permit",
  },
];

const topUniversities = [
  {
    name: "Harvard University",
    country: "United States",
    ranking: "#3 World",
    flag: "🇺🇸",
  },
  {
    name: "University of Toronto",
    country: "Canada",
    ranking: "#21 World",
    flag: "🇨🇦",
  },
  {
    name: "University of Melbourne",
    country: "Australia",
    ranking: "#33 World",
    flag: "🇦🇺",
  },
  {
    name: "Oxford University",
    country: "United Kingdom",
    ranking: "#4 World",
    flag: "🇬🇧",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Aisha Patel",
    university: "Oxford University, UK",
    avatar: "A",
    color: "bg-purple-500",
    rating: 5,
    comment:
      "I never thought I could get into Oxford! DTR's personalized approach helped me craft the perfect application. Their support was invaluable throughout the entire journey.",
  },
  {
    id: 2,
    name: "David Kim",
    university: "MIT, United States",
    avatar: "D",
    color: "bg-red-500",
    rating: 5,
    comment:
      "Getting into MIT seemed impossible, but DTR's expert guidance made it happen. They helped me showcase my strengths and navigate the competitive application process.",
  },
  {
    id: 3,
    name: "Lisa Rodriguez",
    university: "TU Munich, Germany",
    avatar: "L",
    color: "bg-orange-500",
    rating: 5,
    comment:
      "Studying engineering in Germany was my dream. DTR not only helped with applications but also prepared me for the cultural transition. Excellent service!",
  },
  {
    id: 4,
    name: "Raj Sharma",
    university: "University of Toronto, Canada",
    avatar: "R",
    color: "bg-teal-500",
    rating: 5,
    comment:
      "The visa process was smooth with DTR's guidance. They prepared me for every step, and I successfully got my study permit. Now pursuing my MBA in Toronto!",
  },
];

const services = [
  {
    id: 1,
    title: "University Selection",
    description:
      "Expert guidance to choose the right university based on your profile, preferences, and career goals.",
    icon: GraduationCap,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
    features: [
      "Profile assessment",
      "University matching",
      "Program recommendations",
    ],
  },
  {
    id: 2,
    title: "Application Assistance",
    description:
      "Complete support for your university applications, from documents to submission.",
    icon: FileText,
    bgColor: "bg-green-50",
    iconColor: "text-green-600",
    features: [
      "Document preparation",
      "Essay writing support",
      "Application review",
    ],
  },
  {
    id: 3,
    title: "Visa Support",
    description:
      "End-to-end visa assistance to ensure smooth approval and travel preparation.",
    icon: CheckCircle,
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    features: [
      "Visa documentation",
      "Interview preparation",
      "Travel guidance",
    ],
  },
  {
    id: 4,
    title: "Scholarship Guidance",
    description:
      "Help you find and apply for scholarships to reduce your education costs.",
    icon: Award,
    bgColor: "bg-yellow-50",
    iconColor: "text-yellow-600",
    features: [
      "Scholarship search",
      "Application support",
      "Financial planning",
    ],
  },
];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const filteredCountries = countriesData.filter(
    (country) =>
      country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      country.popularPrograms.some((program) =>
        program.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
  );

  // Auto-slide testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  // Get visible testimonials (3 at a time)
  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentTestimonialIndex + i) % testimonials.length;
      visible.push(testimonials[index]);
    }
    return visible;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-white">
      <Header />
      <Hero />

      {/* Countries Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Study Destinations
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover world-class education opportunities across the globe
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search countries or programs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 text-lg"
              />
            </div>
          </div>

          {/* Countries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCountries.map((country) => (
              <Card key={country.id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-4xl">{country.flag}</div>
                    <Badge variant="secondary" className="bg-teal-100 text-teal-700">
                      {country.universities}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {country.name}
                  </CardTitle>
                  <p className="text-gray-600">{country.description}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Top Universities:</h4>
                    <div className="space-y-1">
                      {country.topUniversities.map((uni, index) => (
                        <p key={index} className="text-sm text-gray-600">• {uni}</p>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Popular Programs:</h4>
                    <div className="flex flex-wrap gap-1">
                      {country.popularPrograms.slice(0, 3).map((program, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {program}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Tuition:</span>
                      <span className="font-medium">{country.averageTuition}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Living Cost:</span>
                      <span className="font-medium">{country.livingCost}</span>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Link href={`/${country.id}-universities`}>
                      <Button className="w-full bg-teal-600 hover:bg-teal-700">
                        Explore {country.name}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600">
              Complete support for your study abroad journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <Card key={service.id} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className={`${service.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <service.icon className={`h-8 w-8 ${service.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="text-sm text-gray-500 space-y-1">
                    {service.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Top Universities Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Top Global Universities
            </h2>
            <p className="text-xl text-gray-600">
              Partner with world-renowned institutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topUniversities.map((uni, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-3xl mb-3">{uni.flag}</div>
                  <h3 className="font-semibold text-lg mb-2">{uni.name}</h3>
                  <p className="text-gray-600 mb-2">{uni.country}</p>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    {uni.ranking}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gradient-to-r from-teal-500 to-teal-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Student Success Stories
            </h2>
            <p className="text-xl text-teal-100">
              Real experiences from students who achieved their dreams
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {getVisibleTestimonials().map((testimonial) => (
                <Card key={testimonial.id} className="bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className={`${testimonial.color} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold mr-4`}>
                        {testimonial.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-sm text-gray-600">{testimonial.university}</p>
                      </div>
                    </div>
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-700 italic">"{testimonial.comment}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-center mt-8 space-x-4">
              <Button 
                onClick={prevTestimonial}
                variant="outline" 
                size="sm"
                className="bg-white/20 border-white text-white hover:bg-white hover:text-teal-600"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button 
                onClick={nextTestimonial}
                variant="outline" 
                size="sm"
                className="bg-white/20 border-white text-white hover:bg-white hover:text-teal-600"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FAQ />
      <div id="consultation">
        <Contact />
      </div>
      <Footer />
    </div>
  );
}
