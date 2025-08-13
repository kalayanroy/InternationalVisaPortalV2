import { useRoute } from "wouter";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { countriesData } from "@/data/countries-data";
import {
  CheckCircle,
  Trophy,
  Briefcase,
  Clock,
  Users,
  Globe,
  MapPin,
  Star,
  Award,
  TrendingUp,
} from "lucide-react";

export default function CountryUniversities() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  
  const [, params] = useRoute("/country/:country");
  const countryKey = params?.country || "australia";
  const countryData = countriesData[countryKey];

  if (!countryData) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Country Not Found</h1>
            <p className="text-gray-600">
              The requested country information is not available.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const statistics = [
    {
      label: "World Ranking",
      value: "Top 10",
      icon: <Trophy className="h-8 w-8" />,
    },
    {
      label: "Universities",
      value: countryData.universities,
      icon: <Award className="h-8 w-8" />,
    },
    {
      label: "International Students",
      value: "500K+",
      icon: <Users className="h-8 w-8" />,
    },
    {
      label: "Graduate Employment",
      value: "85%+",
      icon: <Briefcase className="h-8 w-8" />,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section
        className="relative min-h-[80vh] flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${countryData.heroImage}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="flex items-center justify-center gap-4 mb-6">
            <h1 className="text-5xl md:text-7xl font-bold">
              Study in {countryData.name}
            </h1>
          </div>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            {countryData.description}
          </p>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {statistics.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3 text-teal-400">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-bold">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base opacity-90">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Button
              size="lg"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 text-lg font-semibold rounded-full shadow-lg transition-all duration-300 hover:scale-105"
            >
              Apply Now
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Popular Courses Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              Popular Courses
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {countryData.popularCourses.map((course, index) => {
                const IconComponent = course.icon;
                return (
                  <Card
                    key={index}
                    className="hover:shadow-lg transition-shadow duration-300"
                  >
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto mb-4 p-4 bg-teal-100 rounded-full w-fit">
                        <IconComponent className="h-8 w-8 text-teal-600" />
                      </div>
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center justify-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="font-semibold text-teal-600">
                          {course.tuition}
                        </div>
                        <div className="text-xs bg-gray-100 px-2 py-1 rounded">
                          IELTS: {course.ielts}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Top Universities Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              Top Universities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {countryData.topUniversities.map((university, index) => (
                <Card
                  key={index}
                  className={`${university.color} hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                >
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                      <img
                        src={university.universityLogo}
                        alt={`${university.name} logo`}
                        className="w-16 h-16 object-contain rounded-lg"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src =
                            "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0IiByeD0iOCIgZmlsbD0iIzMzNzNkYyIvPgo8dGV4dCB4PSIzMiIgeT0iMzgiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5VPC90ZXh0Pgo8L3N2Zz4K";
                        }}
                      />
                    </div>
                    <div className="flex justify-center mb-2">
                      <Badge
                        className={`${university.codeColor} text-xs font-bold px-3 py-1`}
                      >
                        {university.code}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-bold">
                      {university.name}
                    </CardTitle>
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      <span>{university.location}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="font-semibold">
                        {university.ranking} Global
                      </span>
                    </div>
                    <div className="text-lg font-bold text-teal-600">
                      {university.fees}
                    </div>
                    <Button className="mt-4 w-full bg-teal-600 hover:bg-teal-700">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Quick Info Cards */}
          <section className="mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <TrendingUp className="h-5 w-5" />
                    Study Costs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Tuition:</strong> {countryData.costs.tuition}
                    </div>
                    <div>
                      <strong>Living:</strong> {countryData.costs.living}
                    </div>
                    <div>
                      <strong>Total:</strong> {countryData.costs.total}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-green-700">
                    <Briefcase className="h-5 w-5" />
                    Work Rights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>During Studies:</strong>
                    </div>
                    <div>{countryData.workPermit}</div>
                    <div>
                      <strong>After Graduation:</strong>
                    </div>
                    <div>{countryData.postStudyWork}</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-purple-50 border-purple-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-purple-700">
                    <Globe className="h-5 w-5" />
                    Visa Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1 text-sm">
                    {countryData.visaRequirements
                      .slice(0, 3)
                      .map((req, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                          <span>{req}</span>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-orange-50 border-orange-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-orange-700">
                    <Award className="h-5 w-5" />
                    Quick Facts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Universities:</strong> {countryData.universities}
                    </div>
                    <div>
                      <strong>Language:</strong> English
                    </div>
                    <div>
                      <strong>Currency:</strong>{" "}
                      {countryData.code === "AU"
                        ? "AUD"
                        : countryData.code === "US"
                          ? "USD"
                          : countryData.code === "CA"
                            ? "CAD"
                            : countryData.code === "GB"
                              ? "GBP"
                              : countryData.code === "CN"
                                ? "CNY"
                                : "Local"}
                    </div>
                    <div>
                      <strong>Time Zone:</strong> Multiple
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Admission Requirements */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              Admission Requirements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {countryData.admissionRequirements.map((req, index) => {
                const IconComponent = req.icon;
                return (
                  <Card
                    key={index}
                    className="text-center hover:shadow-lg transition-shadow duration-300"
                  >
                    <CardHeader>
                      <div className="mx-auto mb-3 p-3 bg-gray-100 rounded-full w-fit">
                        <IconComponent className="h-6 w-6 text-gray-600" />
                      </div>
                      <CardTitle className="text-lg">{req.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">{req.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* CTA Section */}
          <section className="text-center py-16 bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Get expert guidance for your {countryData.name} study abroad
              journey. Our counselors will help you choose the right university
              and course.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-4 font-semibold rounded-full"
              >
                Get Free Consultation
              </Button>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
