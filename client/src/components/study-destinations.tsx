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
    bgImage:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    route: "/australia-universities",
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
    bgImage:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=500&h=300&auto=format&fit=crop&w=1000&q=80",
    route: "/canada-university",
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
    bgImage:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    route: "/uk-university",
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
    bgImage:
      "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    route: "/usa-university",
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
    bgImage:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    route: "/study-destinations",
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
    bgImage:
      "https://plus.unsplash.com/premium_photo-1661963064037-cfcf2e10db2d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    route: "/study-destinations",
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
    bgImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    route: "/study-destinations",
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
    bgImage:
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    route: "/study-destinations",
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
    bgImage:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    route: "/study-destinations",
  },
];
const truncateText = (text: string, length: number) => {
  if (typeof window !== "undefined" && window.innerWidth < 640) {
    return text.length > length ? text.slice(0, length) + "…" : text;
  }
  return text;
};

export default function StudyDestinations() {
  return (
    <section className="py-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Study Destinations
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from top study destinations worldwide. Each country offers
            unique opportunities, world-class education, and unforgettable
            experiences.
          </p>
        </div>


        {/* View All Countries Button */}
        <div className="text-center mb-8">
          <Link href="/study-destinations">
            <Button className="bg-teal-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
              View All Countries
            </Button>
          </Link>
        </div>

        {/* Country Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {studyDestinations.map((country) => (
            <Card
              key={country.code}
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div
                className="text-white p-6 relative min-h-[140px] flex items-end"
                style={{
                  backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%), url(${country.bgImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                <div className="absolute top-4 right-4">
                  <Badge
                    variant="secondary"
                    className="bg-white/20 text-white border-white/30 backdrop-blur-sm"
                  >
                    {country.code}
                  </Badge>
                </div>
                <div className="space-y-2 relative z-10">
                  <h3 className="text-2xl font-bold drop-shadow-lg">
                    {country.name}
                  </h3>
                  <p className="hidden md:block text-white/95 font-medium drop-shadow-md">
                    {country.subtitle}
                  </p>
                </div>

              </div>

              <CardContent className="p-6 space-y-4">
                {/* English Requirements */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-medium">
                    English: {truncateText(country.englishReq, 10)}
                  </span>
                </div>

                {/* Top Universities */}
                {/* Top Universities */}
                <div className="hidden md:block">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">
                      Top Unis:
                    </span>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1 ml-4">
                    {country.topUnis.map((uni, index) => (
                      <li key={index}>• {truncateText(uni, 15)}</li>
                    ))}
                  </ul>
                </div>

                {/* Tuition Range */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">
                    <span className="font-medium text-gray-700">Tuition: </span>
                    <span className="text-gray-600">
                      {truncateText(country.tuition, 12)}
                    </span>
                  </span>
                </div>

                {/* Learn More Button */}
                <div className="pt-4">
                  <Link href={country.route}>
                    <Button
                      className="w-full bg-teal-600 hover:bg-blue-700 text-white transition-colors duration-200 group-hover:bg-blue-700"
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
      </div>
    </section>
  );
}
