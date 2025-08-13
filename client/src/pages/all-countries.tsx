import { useState } from "react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  ArrowLeft,
  Globe,
  DollarSign,
  BookOpen,
  Star,
  Users,
  MapPin,
} from "lucide-react";

const countries = [
  {
    code: "AU",
    name: "Study in Australia",
    tuitionFee: "$25,000 - $45,000 AUD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 79+",
    keyBenefits: [
      "Post study work visa up to 4 years",
      "High quality of life and safety",
    ],
    universities: [
      {
        name: "University of Melbourne",
        ranking: "#33 World",
        tuition: "$45,000 AUD/year",
        programs: ["Engineering", "Business", "Medicine"],
      },
      {
        name: "Australian National University",
        ranking: "#27 World",
        tuition: "$42,000 AUD/year",
        programs: ["Law", "Computer Science", "Arts"],
      },
      {
        name: "University of Sydney",
        ranking: "#41 World",
        tuition: "$48,000 AUD/year",
        programs: ["Medicine", "Engineering", "Business"],
      },
    ],
  },
  {
    code: "CA",
    name: "Study in Canada",
    tuitionFee: "$15,000 - $35,000 CAD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 80+",
    keyBenefits: [
      "Post graduation work efficiency",
      "Affordable tuition compared to US/UK",
    ],
    universities: [
      {
        name: "University of Toronto",
        ranking: "#18 World",
        tuition: "$35,000 CAD/year",
        programs: ["Medicine", "Engineering", "Business"],
      },
      {
        name: "McGill University",
        ranking: "#31 World",
        tuition: "$28,000 CAD/year",
        programs: ["Law", "Medicine", "Arts"],
      },
      {
        name: "University of British Columbia",
        ranking: "#46 World",
        tuition: "$32,000 CAD/year",
        programs: ["Engineering", "Computer Science", "Business"],
      },
    ],
  },
  {
    code: "CN",
    name: "Study in China",
    tuitionFee: "$3,000 - $10,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 80+ (for English programs)",
    keyBenefits: [
      "Very affordable and low living costs",
      "World's second largest economy",
    ],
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
    code: "DK",
    name: "Study in Denmark",
    tuitionFee: "Free for EU students, $15,000-20,000 EUR/year for others",
    englishRequirement: "IELTS 6.5+ or TOEFL 83+",
    keyBenefits: [
      "High quality of life and happiness index",
      "Strong focus on sustainability and innovation",
    ],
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
  {
    code: "AE",
    name: "Study in Dubai",
    tuitionFee: "$15,000 - $25,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Tax-free income and lifestyle",
      "Gateway between East and West",
    ],
    universities: [
      {
        name: "American University of Dubai",
        ranking: "Regional Leader",
        tuition: "$22,000 USD/year",
        programs: ["Business", "Engineering", "Architecture"],
      },
      {
        name: "Heriot-Watt University Dubai",
        ranking: "UK Branch",
        tuition: "$18,000 USD/year",
        programs: ["Engineering", "Business", "Psychology"],
      },
      {
        name: "Murdoch University Dubai",
        ranking: "Australian Branch",
        tuition: "$20,000 USD/year",
        programs: ["Business", "IT", "Media"],
      },
    ],
  },
  {
    code: "FR",
    name: "Study in France",
    tuitionFee: "$3,000 - $15,000 EUR/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+ (for English programs)",
    keyBenefits: [
      "Rich cultural heritage and arts",
      "Affordable education with excellent quality",
    ],
    universities: [
      {
        name: "Sorbonne University",
        ranking: "#72 World",
        tuition: "€10,000 EUR/year",
        programs: ["Arts", "Medicine", "Science"],
      },
      {
        name: "École Normale Supérieure",
        ranking: "#45 World",
        tuition: "€12,000 EUR/year",
        programs: ["Philosophy", "Literature", "Sciences"],
      },
      {
        name: "Sciences Po",
        ranking: "Top Political Science",
        tuition: "€15,000 EUR/year",
        programs: ["Political Science", "International Relations", "Economics"],
      },
    ],
  },
  {
    code: "DE",
    name: "Study in Germany",
    tuitionFee: "Free for public universities, €20,000+ EUR/year for private",
    englishRequirement: "IELTS 6.5+ or TOEFL 87+",
    keyBenefits: [
      "Free education at public universities",
      "Europe's strongest economy",
    ],
    universities: [
      {
        name: "Technical University of Munich",
        ranking: "#50 World",
        tuition: "Free (Public)",
        programs: ["Engineering", "Computer Science", "Natural Sciences"],
      },
      {
        name: "Ludwig Maximilian University",
        ranking: "#59 World",
        tuition: "Free (Public)",
        programs: ["Medicine", "Law", "Economics"],
      },
      {
        name: "Heidelberg University",
        ranking: "#64 World",
        tuition: "Free (Public)",
        programs: ["Medicine", "Life Sciences", "Humanities"],
      },
    ],
  },
  {
    code: "HU",
    name: "Study in Hungary",
    tuitionFee: "$4,000 - $12,000 USD/year",
    englishRequirement: "IELTS 5.5+ or TOEFL 72+",
    keyBenefits: [
      "Affordable tuition and living costs",
      "Gateway to European Union",
    ],
    universities: [
      {
        name: "Eötvös Loránd University",
        ranking: "#551-600 World",
        tuition: "$8,000 USD/year",
        programs: ["Humanities", "Science", "Social Sciences"],
      },
      {
        name: "University of Debrecen",
        ranking: "#601-650 World",
        tuition: "$6,000 USD/year",
        programs: ["Medicine", "Engineering", "Agriculture"],
      },
      {
        name: "Budapest University of Technology",
        ranking: "#651-700 World",
        tuition: "$10,000 USD/year",
        programs: ["Engineering", "IT", "Architecture"],
      },
    ],
  },
];

export default function AllCountries() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  const [selectedCountry, setSelectedCountry] = useState<any>(null);

  const UniversityModal = ({ country }: { country: any }) => (
    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-3 text-2xl">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-teal-600 rounded-lg flex items-center justify-center text-white font-bold">
            {country.code}
          </div>
          {country.name} - University Details
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-6">
        {/* Country Overview */}
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            Study Overview
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-green-600" />
                <span className="font-medium">Tuition Fee:</span>
              </div>
              <p className="text-sm text-gray-600">{country.tuitionFee}</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <span className="font-medium">English Requirement:</span>
              </div>
              <p className="text-sm text-gray-600">
                {country.englishRequirement}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-medium mb-2">Key Benefits:</h4>
            <ul className="space-y-1">
              {country.keyBenefits.map((benefit: string, index: number) => (
                <li
                  key={index}
                  className="text-sm text-gray-600 flex items-start gap-2"
                >
                  <span className="text-green-500 mt-1">•</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Universities List */}
        <div>
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Top Universities
          </h3>
          <div className="space-y-4">
            {country.universities.map((university: any, index: number) => (
              <Card
                key={index}
                className="border border-gray-200 hover:shadow-md transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {university.name}
                      </h4>
                      <div className="flex items-center gap-4 mt-2">
                        <Badge
                          variant="outline"
                          className="text-blue-600 border-blue-200"
                        >
                          {university.ranking}
                        </Badge>
                        <span className="text-sm text-gray-600 flex items-center gap-1">
                          <DollarSign className="w-3 h-3" />
                          {university.tuition}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium mb-2">Popular Programs:</h5>
                    <div className="flex flex-wrap gap-2">
                      {university.programs.map(
                        (program: string, idx: number) => (
                          <Badge
                            key={idx}
                            variant="secondary"
                            className="text-xs"
                          >
                            {program}
                          </Badge>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t flex gap-3">
                    <Link href="/student-information">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        Apply Now
                      </Button>
                    </Link>
                    <Button variant="outline">More Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </DialogContent>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Study Destination
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore world-class education opportunities across the globe. Each
            destination offers unique advantages for your academic and career
            growth.
          </p>
        </div>

        {/* Countries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country) => (
            <Card
              key={country.code}
              className="bg-gray-400 text-white relative overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              <CardContent className="p-6 h-full flex flex-col">
                {/* Country Header */}
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold mb-2">{country.code}</div>
                  <h3 className="text-xl font-semibold">{country.name}</h3>
                </div>

                {/* Info Sections */}
                <div className="flex-1 space-y-4">
                  {/* Tuition Fee */}
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm font-medium">Tuition Fee</span>
                    </div>
                    <p className="text-sm">{country.tuitionFee}</p>
                  </div>

                  {/* English Requirement */}
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-green-400" />
                      <span className="text-sm font-medium">
                        English Requirement
                      </span>
                    </div>
                    <p className="text-sm">{country.englishRequirement}</p>
                  </div>

                  {/* Key Benefits */}
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Star className="w-4 h-4 text-blue-400" />
                      <span className="text-sm font-medium">Key Benefits</span>
                    </div>
                    <ul className="space-y-1">
                      {country.keyBenefits.map((benefit, index) => (
                        <li
                          key={index}
                          className="text-xs flex items-start gap-1"
                        >
                          <span className="text-yellow-400 mt-0.5">•</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-6">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        className="flex-1 bg-teal-600 hover:bg-teal-700 text-white text-sm"
                        onClick={() => setSelectedCountry(country)}
                      >
                        Learn More
                      </Button>
                    </DialogTrigger>
                    {selectedCountry && (
                      <UniversityModal country={selectedCountry} />
                    )}
                  </Dialog>

                  <Link href="/student-information" className="flex-1">
                    <Button
                      variant="outline"
                      className="w-full bg-white/20 border-white/30 text-white hover:bg-white hover:text-gray-900 text-sm"
                    >
                      Apply Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 rounded-2xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Get personalized guidance from our education experts
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/student-information">
                <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3">
                  Apply Now
                </Button>
              </Link>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3"
              >
                Book Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
