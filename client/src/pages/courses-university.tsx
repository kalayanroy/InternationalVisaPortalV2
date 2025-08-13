import { useRoute } from "wouter";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { Switch, Route, useLocation } from "wouter";
import {
  GraduationCap,
  MapPin,
  Star,
  Clock,
  BookOpen,
  Laptop,
  Heart,
  TrendingUp,
  Users,
  Globe,
  Award,
  DollarSign,
} from "lucide-react";

// Course data for the university
const getCoursesForUniversity = (universityName: string) => {
  const courses = [
    {
      title: "Bachelor of Computer Science",
      duration: "4 Years",
      tuition: "$45,000/year",
      level: "Undergraduate",
      description:
        "Comprehensive program covering software engineering, algorithms, and AI",
      icon: Laptop,
      color: "bg-blue-50 border-blue-200",
    },
    {
      title: "Master of Business Administration",
      duration: "2 Years",
      tuition: "$60,000/year",
      level: "Postgraduate",
      description: "Advanced business leadership and management program",
      icon: BookOpen,
      color: "bg-green-50 border-green-200",
    },
    {
      title: "Bachelor of Medicine",
      duration: "6 Years",
      tuition: "$55,000/year",
      level: "Undergraduate",
      description: "Comprehensive medical degree with clinical training",
      icon: Heart,
      color: "bg-red-50 border-red-200",
    },
    {
      title: "Master of Engineering",
      duration: "2 Years",
      tuition: "$50,000/year",
      level: "Postgraduate",
      description: "Advanced engineering program with research focus",
      icon: TrendingUp,
      color: "bg-purple-50 border-purple-200",
    },
    {
      title: "Bachelor of Psychology",
      duration: "4 Years",
      tuition: "$40,000/year",
      level: "Undergraduate",
      description: "Study of human behavior and mental processes",
      icon: Users,
      color: "bg-orange-50 border-orange-200",
    },
    {
      title: "Master of Data Science",
      duration: "2 Years",
      tuition: "$52,000/year",
      level: "Postgraduate",
      description: "Advanced analytics and machine learning program",
      icon: TrendingUp,
      color: "bg-teal-50 border-teal-200",
    },
  ];

  return courses;
};

// University information
const getUniversityInfo = (universityName: string) => {
  const universitiesData: Record<string, any> = {
    "Oxford University": {
      fullName: "University of Oxford",
      location: "Oxford, United Kingdom",
      established: "1096",
      ranking: "#2 Globally",
      type: "Public Research University",
      students: "25,000+ Students",
      description:
        "One of the world's oldest and most prestigious universities, renowned for academic excellence and research innovation.",
      highlights: [
        "Oldest university in the English-speaking world",
        "38 Nobel Prize winners among alumni",
        "Tutorial-based teaching system",
        "Outstanding research facilities",
      ],
    },
    "Cambridge University": {
      fullName: "University of Cambridge",
      location: "Cambridge, United Kingdom",
      established: "1209",
      ranking: "#5 Globally",
      type: "Public Research University",
      students: "23,000+ Students",
      description:
        "Historic university known for its rigorous academic programs and groundbreaking research across all disciplines.",
      highlights: [
        "Second-oldest university in English-speaking world",
        "121 Nobel Prize winners",
        "Collegiate system",
        "World-class research facilities",
      ],
    },
    "Harvard University": {
      fullName: "Harvard University",
      location: "Cambridge, Massachusetts, USA",
      established: "1636",
      ranking: "#3 Globally",
      type: "Private Research University",
      students: "23,000+ Students",
      description:
        "America's oldest institution of higher education and one of the most prestigious universities worldwide.",
      highlights: [
        "Oldest university in the United States",
        "160 Nobel Prize winners",
        "Largest academic library system",
        "Distinguished alumni network",
      ],
    },
  };

  return (
    universitiesData[universityName] || {
      fullName: universityName,
      location: "Location Available Upon Request",
      established: "Contact for details",
      ranking: "Top Ranked Institution",
      type: "Research University",
      students: "Contact for enrollment",
      description: `${universityName} is a prestigious institution offering world-class education and research opportunities.`,
      highlights: [
        "Excellent academic reputation",
        "Research-focused programs",
        "International student community",
        "Career development support",
      ],
    }
  );
};

export default function CoursesUniversity() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  const [, setLocation] = useLocation();

  const handleClick = () => {
    setLocation("/consultation");
  };
  const handleApplicationClick = () => {
    setLocation("/student-application");
  };

  const [, params] = useRoute("/courses/university/:university");
  const universityName = params?.university
    ? decodeURIComponent(params.university)
    : "";

  if (!universityName) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">University Not Found</h1>
            <p className="text-gray-600">
              The requested university information is not available.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const universityInfo = getUniversityInfo(universityName);
  const courses = getCoursesForUniversity(universityName);

  const statistics = [
    {
      label: "Global Ranking",
      value: universityInfo.ranking,
      icon: <Trophy className="h-6 w-6" />,
    },
    {
      label: "Established",
      value: universityInfo.established,
      icon: <Award className="h-6 w-6" />,
    },
    {
      label: "Students",
      value: universityInfo.students,
      icon: <Users className="h-6 w-6" />,
    },
    {
      label: "Type",
      value: universityInfo.type,
      icon: <Globe className="h-6 w-6" />,
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-purple-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <GraduationCap className="h-12 w-12 text-blue-200" />
              <h1 className="text-4xl md:text-6xl font-bold">
                {universityInfo.fullName}
              </h1>
            </div>

            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-blue-200" />
              <p className="text-xl text-blue-100">{universityInfo.location}</p>
            </div>

            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-8">
              {universityInfo.description}
            </p>

            {/* Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {statistics.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-3 text-blue-200">
                    {stat.icon}
                  </div>
                  <div className="text-xl md:text-2xl font-bold">
                    {stat.value}
                  </div>
                  <div className="text-sm text-blue-100 opacity-90">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* University Highlights */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              Why Choose {universityInfo.fullName}?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {universityInfo.highlights.map(
                (highlight: string, index: number) => (
                  <Card
                    key={index}
                    className="text-center hover:shadow-lg transition-shadow duration-300"
                  >
                    <CardHeader>
                      <div className="mx-auto mb-3 p-3 bg-teal-100 rounded-full w-fit">
                        <Star className="h-6 w-6 text-teal-600" />
                      </div>
                      <CardTitle className="text-lg">{highlight}</CardTitle>
                    </CardHeader>
                  </Card>
                ),
              )}
            </div>
          </section>

          {/* Available Courses */}
          <section className="mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">
                Available Courses at {universityInfo.fullName}
              </h2>
              <p className="text-lg text-gray-600">
                Explore our comprehensive range of academic programs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course, index) => {
                const IconComponent = course.icon;
                return (
                  <Card
                    key={index}
                    className={`${course.color} hover:shadow-xl transition-all duration-300 transform hover:scale-105`}
                  >
                    <CardHeader className="text-center pb-4">
                      <div className="mx-auto mb-4 p-4 bg-white rounded-full w-fit shadow-md">
                        <IconComponent className="h-8 w-8 text-teal-600" />
                      </div>
                      <Badge variant="outline" className="mb-2 w-fit mx-auto">
                        {course.level}
                      </Badge>
                      <CardTitle className="text-xl font-bold">
                        {course.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <p className="text-gray-600 mb-4">{course.description}</p>
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-center gap-2">
                          <Clock className="h-4 w-4 text-gray-500" />
                          <span className="text-sm text-gray-600">
                            {course.duration}
                          </span>
                        </div>
                        <div className="flex items-center justify-center gap-2">
                          <DollarSign className="h-4 w-4 text-green-600" />
                          <span className="text-lg font-semibold text-green-600">
                            {course.tuition}
                          </span>
                        </div>
                      </div>
                      <Button
                        onClick={handleApplicationClick}
                        className="w-full bg-teal-600 hover:bg-teal-700"
                      >
                        Apply Now
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center py-16 bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Journey at {universityInfo.fullName}?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of students who have chosen{" "}
              {universityInfo.fullName} for their academic and career success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleApplicationClick}
                size="lg"
                className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-4 font-semibold rounded-full"
              >
                Apply for Admission
              </Button>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

const Trophy = ({ className }: { className: string }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
    />
  </svg>
);
