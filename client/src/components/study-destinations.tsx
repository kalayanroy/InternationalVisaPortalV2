import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const studyDestinations = [
  {
    code: "AU",
    name: "Australia",
    fullName: "Australia",
    subtitle: "The Land Down Under",
    englishReq: "IELTS 6.5+",
    topUnis: ["University of Melbourne", "Australian National University"],
    tuition: "AUD 20k-45k/year",
    bgColor: "bg-gradient-to-br from-blue-500 to-blue-600",
    route: "/australia-universities"
  },
  {
    code: "CA",
    name: "Canada",
    fullName: "Canada", 
    subtitle: "The Great White North",
    englishReq: "IELTS 6.5+",
    topUnis: ["University of Toronto", "McGill University"],
    tuition: "CAD 15k-35k/year",
    bgColor: "bg-gradient-to-br from-red-500 to-red-600",
    route: "/canada-universities"
  },
  {
    code: "GB",
    name: "United Kingdom",
    fullName: "United Kingdom",
    subtitle: "Historic Excellence",
    englishReq: "IELTS 6.0+",
    topUnis: ["Oxford University", "Cambridge University"],
    tuition: "£15k-35k/year",
    bgColor: "bg-gradient-to-br from-indigo-500 to-purple-600",
    route: "/uk-universities"
  },
  {
    code: "US",
    name: "United States",
    fullName: "United States",
    subtitle: "World Leader",
    englishReq: "TOEFL 80+",
    topUnis: ["Harvard University", "Stanford University"],
    tuition: "$30k-60k/year",
    bgColor: "bg-gradient-to-br from-purple-600 to-purple-700",
    route: "/usa-universities"
  },
  {
    code: "DE",
    name: "Germany",
    fullName: "Germany",
    subtitle: "Engineering Excellence",
    englishReq: "IELTS 6.0+",
    topUnis: ["TU Munich", "Heidelberg University"],
    tuition: "€0-20k/year",
    bgColor: "bg-gradient-to-br from-gray-700 to-gray-800",
    route: "/germany-universities"
  },
  {
    code: "FR",
    name: "France", 
    fullName: "France",
    subtitle: "Art & Culture",
    englishReq: "IELTS 6.0+",
    topUnis: ["Sorbonne University", "École Polytechnique"],
    tuition: "€2k-15k/year",
    bgColor: "bg-gradient-to-br from-blue-600 to-indigo-700",
    route: "/universities"
  },
  {
    code: "NZ",
    name: "New Zealand",
    fullName: "New Zealand", 
    subtitle: "Natural Beauty",
    englishReq: "IELTS 6.0+",
    topUnis: ["University of Auckland", "University of Otago"],
    tuition: "NZD 22k-35k/year",
    bgColor: "bg-gradient-to-br from-green-500 to-green-600",
    route: "/universities"
  },
  {
    code: "JP",
    name: "Japan",
    fullName: "Japan",
    subtitle: "Technology Leader",
    englishReq: "TOEFL 80+",
    topUnis: ["University of Tokyo", "Kyoto University"],
    tuition: "¥500k-1.5M/year",
    bgColor: "bg-gradient-to-br from-red-500 to-pink-600",
    route: "/universities"
  },
  {
    code: "KR",
    name: "South Korea",
    fullName: "South Korea",
    subtitle: "K-Innovation",
    englishReq: "TOEFL 80+",
    topUnis: ["Seoul National University", "KAIST"],
    tuition: "₩4M-12M/year",
    bgColor: "bg-gradient-to-br from-blue-600 to-purple-700",
    route: "/universities"
  }
];

export default function StudyDestinations() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Study Destinations
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from top study destinations worldwide. Each country offers unique 
            opportunities, world-class education, and unforgettable experiences.
          </p>
        </div>

        {/* Country Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {studyDestinations.map((country) => (
            <Card key={country.code} className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              <div className={`${country.bgColor} text-white p-6 relative`}>
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                    {country.code}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">{country.name}</h3>
                  <p className="text-white/90 font-medium">{country.subtitle}</p>
                </div>
              </div>
              
              <CardContent className="p-6 space-y-4">
                {/* English Requirements */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium">English: {country.englishReq}</span>
                </div>

                {/* Top Universities */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">Top Unis:</span>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1 ml-4">
                    {country.topUnis.map((uni, index) => (
                      <li key={index}>• {uni}</li>
                    ))}
                  </ul>
                </div>

                {/* Tuition Range */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">
                    <span className="font-medium text-gray-700">Tuition: </span>
                    <span className="text-gray-600">{country.tuition}</span>
                  </span>
                </div>

                {/* Learn More Button */}
                <div className="pt-4">
                  <Link href={country.route}>
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200 group-hover:bg-blue-700"
                      size="lg"
                    >
                      Learn More
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Can't Decide Which Country is Right for You?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Our expert counselors can help you choose the perfect study destination 
              based on your goals, budget, and preferences.
            </p>
            <Link href="/consultation">
              <Button variant="secondary" size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Get Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}