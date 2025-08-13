import { useRoute } from "wouter";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { Switch, Route, useLocation } from "wouter";
import {
  BookOpen,
  Clock,
  DollarSign,
  GraduationCap,
  Star,
  TrendingUp,
  Users,
  CheckCircle,
} from "lucide-react";

// Course information database
const getCourseInfo = (courseName: string) => {
  const coursesData: Record<string, any> = {
    "Computer Science": {
      title: "Computer Science",
      level: "Bachelor/Master",
      field: "Technology",
      duration: "3-4 years (Bachelor), 1-2 years (Master)",
      description:
        "Comprehensive program covering software engineering, algorithms, artificial intelligence, and computer systems",
      averageSalary: "$85,000 - $150,000",
      jobProspects: "Excellent",
      prerequisites: [
        "Mathematics (Advanced level)",
        "Physics (Recommended)",
        "English Language Proficiency",
        "Logical thinking and problem-solving skills",
      ],
      careerPaths: [
        "Software Developer/Engineer",
        "Data Scientist",
        "AI/ML Engineer",
        "Cybersecurity Specialist",
        "Systems Architect",
        "Product Manager",
      ],
      topUniversities: [
        "MIT",
        "Stanford University",
        "Carnegie Mellon University",
        "University of California, Berkeley",
        "Oxford University",
      ],
      modules: [
        "Programming Fundamentals",
        "Data Structures and Algorithms",
        "Software Engineering",
        "Database Systems",
        "Computer Networks",
        "Artificial Intelligence",
        "Machine Learning",
        "Cybersecurity",
      ],
    },
    "Business Administration": {
      title: "Business Administration",
      level: "Bachelor/Master/MBA",
      field: "Business",
      duration: "3-4 years (Bachelor), 1-2 years (Master/MBA)",
      description:
        "Comprehensive business education covering management, finance, marketing, and strategic planning",
      averageSalary: "$65,000 - $120,000",
      jobProspects: "Very Good",
      prerequisites: [
        "Mathematics (Basic level)",
        "English Language Proficiency",
        "Communication skills",
        "Analytical thinking",
      ],
      careerPaths: [
        "Business Manager",
        "Financial Analyst",
        "Marketing Manager",
        "Consultant",
        "Entrepreneur",
        "Operations Manager",
      ],
      topUniversities: [
        "Harvard Business School",
        "Wharton School",
        "London Business School",
        "INSEAD",
        "Stanford Graduate School of Business",
      ],
      modules: [
        "Principles of Management",
        "Financial Accounting",
        "Marketing Management",
        "Operations Management",
        "Strategic Planning",
        "Business Ethics",
        "Leadership",
        "Entrepreneurship",
      ],
    },
  };

  return (
    coursesData[courseName] || {
      title: courseName,
      level: "Various levels available",
      field: "Contact for details",
      duration: "Contact for details",
      description: `${courseName} is a comprehensive program designed to provide students with industry-relevant knowledge and skills.`,
      averageSalary: "Contact for salary information",
      jobProspects: "Contact for career prospects",
      prerequisites: [
        "English Language Proficiency",
        "Academic qualifications vary by level",
        "Contact admissions for specific requirements",
      ],
      careerPaths: [
        "Industry Professional",
        "Consultant",
        "Researcher",
        "Manager",
        "Specialist",
      ],
      topUniversities: ["Contact for university recommendations"],
      modules: [
        "Foundational Concepts",
        "Advanced Topics",
        "Practical Applications",
        "Industry Projects",
      ],
    }
  );
};

export default function CourseDetails() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  const [, params] = useRoute("/courses/details/:course");
  const courseName = params?.course ? decodeURIComponent(params.course) : "";

  if (!courseName) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
            <p className="text-gray-600">
              The requested course information is not available.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const courseInfo = getCourseInfo(courseName);

  const quickFacts = [
    {
      label: "Duration",
      value: courseInfo.duration,
      icon: <Clock className="h-5 w-5" />,
    },
    {
      label: "Level",
      value: courseInfo.level,
      icon: <GraduationCap className="h-5 w-5" />,
    },
    {
      label: "Field",
      value: courseInfo.field,
      icon: <BookOpen className="h-5 w-5" />,
    },
    {
      label: "Avg. Salary",
      value: courseInfo.averageSalary,
      icon: <DollarSign className="h-5 w-5" />,
    },
  ];

  const [, setLocation] = useLocation();

  const handleClick = () => {
    setLocation("/consultation");
  };
  const handleApplicationClick = () => {
    setLocation("/student-application");
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <BookOpen className="h-12 w-12 text-purple-200" />
              <h1 className="text-4xl md:text-6xl font-bold">
                {courseInfo.title}
              </h1>
            </div>

            <Badge className="mb-4 bg-white/20 text-white border-white/30 px-4 py-2 text-lg">
              {courseInfo.field}
            </Badge>

            <p className="text-lg md:text-xl text-purple-100 max-w-4xl mx-auto mb-8">
              {courseInfo.description}
            </p>

            {/* Quick Facts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {quickFacts.map((fact, index) => (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-3 text-purple-200">
                    {fact.icon}
                  </div>
                  <div className="text-lg md:text-xl font-semibold">
                    {fact.value}
                  </div>
                  <div className="text-sm text-purple-100 opacity-90">
                    {fact.label}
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
          {/* Course Overview */}
          <section className="mb-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Prerequisites */}
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    Prerequisites
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {courseInfo.prerequisites.map(
                      (prereq: string, index: number) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{prereq}</span>
                        </li>
                      ),
                    )}
                  </ul>
                </CardContent>
              </Card>

              {/* Career Opportunities */}
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                    Career Opportunities
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {courseInfo.careerPaths.map(
                      (career: string, index: number) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="bg-blue-50 border-blue-200 text-blue-800"
                        >
                          {career}
                        </Badge>
                      ),
                    )}
                  </div>
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <p className="text-sm text-green-800">
                      <strong>Job Prospects:</strong> {courseInfo.jobProspects}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Course Modules */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              Course Modules
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {courseInfo.modules.map((module: string, index: number) => (
                <Card
                  key={index}
                  className="text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <CardHeader>
                    <div className="mx-auto mb-3 p-3 bg-purple-100 rounded-full w-fit">
                      <BookOpen className="h-6 w-6 text-purple-600" />
                    </div>
                    <CardTitle className="text-lg">{module}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>

          {/* Top Universities */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">
              Top Universities Offering This Course
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courseInfo.topUniversities.map(
                (university: string, index: number) => (
                  <Card
                    key={index}
                    className="hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <CardHeader className="text-center">
                      <div className="mx-auto mb-4 p-4 bg-teal-100 rounded-full w-fit">
                        <GraduationCap className="h-8 w-8 text-teal-600" />
                      </div>
                      <CardTitle className="text-xl">{university}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <Button className="w-full bg-teal-600 hover:bg-teal-700">
                        View Details
                      </Button>
                    </CardContent>
                  </Card>
                ),
              )}
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center py-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your {courseInfo.title} Journey?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Take the first step towards your dream career. Get personalized
              guidance for your application.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleApplicationClick}
                size="lg"
                className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 font-semibold rounded-full"
              >
                Apply Now
              </Button>
              <Button
                onClick={handleClick}
                size="lg"
                variant="outline"
                className="border-white text-purple-600 hover:bg-white hover:text-purple-600 px-8 py-4 font-semibold rounded-full"
              >
                Get Consultation
              </Button>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
