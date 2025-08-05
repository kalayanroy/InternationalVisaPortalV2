import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Trophy, ArrowRight, Globe } from "lucide-react";
import { Link } from "wouter";

export default function Universities() {
  // Countries data matching SearchInterface format
  const countries = [
    { name: "Australia", flag: "🇦🇺", unis: "26 Universities", students: "700K+", workRights: "2-4 Years", code: "au", route: "/australia-universities", description: "World-class education with post-study work opportunities" },
    { name: "United Kingdom", flag: "🇬🇧", unis: "22 Universities", students: "500K+", workRights: "2 Years", code: "uk", route: "/uk-universities", description: "Historic institutions with global recognition" },
    { name: "Canada", flag: "🇨🇦", unis: "15+ Universities", students: "400K+", workRights: "3 Years", code: "ca", route: "/canada-universities", description: "Affordable education with pathway to PR" },
    { name: "United States", flag: "🇺🇸", unis: "100+ Universities", students: "1M+", workRights: "1 Year", code: "us", route: "/usa-universities", description: "Leading research universities and innovation hubs" },
    { name: "New Zealand", flag: "🇳🇿", unis: "8 Universities", students: "50K+", workRights: "3 Years", code: "nz", route: "/newzealand-universities", description: "High quality education in stunning natural environment" },
    { name: "Germany", flag: "🇩🇪", unis: "400+ Universities", students: "350K+", workRights: "18 Months", code: "de", route: "/germany-universities", description: "Tuition-free education at world-renowned institutions" },
    { name: "France", flag: "🇫🇷", unis: "80+ Universities", students: "300K+", workRights: "2 Years", code: "fr", route: "/france-universities", description: "Rich cultural heritage with excellent academic programs" },
    { name: "Singapore", flag: "🇸🇬", unis: "6 Universities", students: "80K+", workRights: "1 Year", code: "sg", route: "/singapore-universities", description: "Gateway to Asia with top-ranked universities" },
  ];

  return (
    <section id="universities" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50/30 relative overflow-hidden">
      {/* Background animations to match SearchInterface */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-400/5 to-purple-400/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-teal-400/5 to-blue-400/5 rounded-full blur-2xl animate-drift"></div>
      <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-gradient-to-r from-pink-400/5 to-yellow-400/5 rounded-full blur-xl animate-wave"></div>
      
      {/* Floating particles */}
      <div className="absolute top-20 left-20 w-4 h-4 bg-blue-300/20 rounded-full animate-float"></div>
      <div className="absolute top-40 right-32 w-3 h-3 bg-purple-300/30 rounded-full animate-drift delay-500"></div>
      <div className="absolute bottom-32 left-40 w-2 h-2 bg-teal-300/40 rounded-full animate-shimmer delay-1000"></div>
      <div className="absolute bottom-40 right-20 w-5 h-5 bg-pink-300/20 rounded-full animate-float delay-1500"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full mb-6">
            <Trophy className="h-4 w-4 mr-2 text-blue-600" />
            <span className="text-blue-700 font-medium text-sm">Premium Education Destinations</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
            Study at World's Best Universities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover exceptional opportunities across top education destinations, each offering unique advantages for your academic and career growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country, index) => (
            <Link key={country.code} href={country.route} className="block">
              <div className="group relative overflow-hidden bg-white hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 p-6 rounded-2xl border border-gray-200 hover:border-blue-300 cursor-pointer transition-all duration-500 hover:shadow-xl hover:scale-105 transform">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{country.flag}</div>
                  <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200">
                    {country.unis}
                  </Badge>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700">
                  {country.name}
                </h4>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {country.description}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Students:</span>
                    <span className="font-medium text-gray-700">{country.students}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Work Rights:</span>
                    <span className="font-medium text-gray-700">{country.workRights}</span>
                  </div>
                </div>
                <Button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  More Details
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </Link>
          ))}
        </div>

        {/* Additional CTA Section */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 cursor-pointer">
            <Globe className="h-5 w-5" />
            Explore All Destinations
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </section>
  );
}