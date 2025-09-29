import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import {
  Target,
  Eye,
  Heart,
  Users,
  Globe,
  Award,
  BookOpen,
  TrendingUp,
  Lightbulb,
  CheckCircle,
  Star,
  Shield,
  Compass,
  Building,
  GraduationCap,
} from "lucide-react";

export default function MissionVision() {
  const [isMobile, setIsMobile] = useState(false);
  const [backgroundStyles, setBackgroundStyles] = useState({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Set responsive background styles for optimal viewing
    const updateBackgroundStyles = () => {
      const width = window.innerWidth;
      const mobile = width <= 768;
      setIsMobile(mobile);

      if (mobile) {
        // Mobile: Use contain to show full image without cropping
        setBackgroundStyles({
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
        });
      } else {
        // Desktop: Use cover for cinematic effect
        setBackgroundStyles({
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
        });
      }
    };

    updateBackgroundStyles();
    window.addEventListener("resize", updateBackgroundStyles);

    return () => window.removeEventListener("resize", updateBackgroundStyles);
  }, []);

  const coreValues = [
    {
      icon: Shield,
      title: "Integrity",
      description:
        "We maintain the highest ethical standards in all our interactions",
      color: "from-blue-500 to-teal-500",
    },
    {
      icon: Users,
      title: "Student-Centric",
      description:
        "Every decision we make puts our students' success at the center",
      color: "from-teal-500 to-green-500",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in every service and interaction",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Globe,
      title: "Global Perspective",
      description: "We embrace diversity and think globally in our approach",
      color: "from-orange-500 to-red-500",
    },
  ];

  const achievements = [
    { icon: Users, number: "15,000+", label: "Students Guided" },
    { icon: GraduationCap, number: "95%", label: "Visa Success Rate" },
    { icon: Globe, number: "25+", label: "Countries Covered" },
    { icon: Building, number: "500+", label: "Partner Universities" },
  ];

  const brandPromises = [
    {
      icon: Compass,
      title: "Clear Guidance",
      description:
        "We provide transparent, step-by-step guidance throughout your educational journey.",
    },
    {
      icon: CheckCircle,
      title: "Proven Results",
      description:
        "Our 95% visa success rate speaks to our expertise and dedication.",
    },
    {
      icon: Heart,
      title: "Personal Care",
      description:
        "Every student receives personalized attention and support tailored to their unique needs.",
    },
    {
      icon: TrendingUp,
      title: "Continuous Growth",
      description:
        "We constantly evolve our services to meet changing global education trends.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}

      <section
        className={`relative overflow-hidden text-white ${
          isMobile ? "h-[40vh] pt-20 mt-[40px]" : "h-[45vh] pt-32 mt-[100px]"
        } bg-cover bg-center bg-gradient-to-br from-teal-600 via-teal-500 to-green-500`}
      >
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Mission, Vision
          </h1>
          <p className="text-xl lg:text-2xl mb-8 text-teal-100 max-w-3xl mx-auto leading-relaxed">
            Discover the core values and commitments that drive DTR
            Consultation's dedication to transforming international education
            dreams into reality.
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
            {achievements.map((stat, index) => (
              <div
                key={index}
                className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4"
              >
                <stat.icon className="h-8 w-8 mx-auto mb-2 text-yellow-300" />
                <div className="text-2xl lg:text-3xl font-bold">
                  {stat.number}
                </div>
                <div className="text-sm text-teal-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-teal-100 text-teal-700 rounded-full px-4 py-2 mb-6">
                <Target className="h-5 w-5" />
                <span className="font-semibold">Our Mission</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Empowering Global Education Dreams
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                To empower students and professionals by providing expert
                guidance in education and migration, ensuring every individual
                finds the right pathway to achieve their global aspirations.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-teal-500 flex-shrink-0" />
                  <span className="text-gray-700">
                    Simplify complex visa and application processes
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-teal-500 flex-shrink-0" />
                  <span className="text-gray-700">
                    Connect students with the right educational institutions
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-teal-500 flex-shrink-0" />
                  <span className="text-gray-700">
                    Provide ongoing support throughout the educational journey
                  </span>
                </div>
              </div>
            </div>
            <div className="relative">
              <Card className="bg-gradient-to-br from-teal-50 to-green-50 border-0 shadow-xl">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-br from-teal-500 to-green-500 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <Target className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Mission Impact
                  </h3>
                  <div className="text-3xl font-bold text-teal-600 mb-2">
                    15,000+
                  </div>
                  <p className="text-gray-700">
                    Students successfully guided to their dream universities
                    worldwide
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-0 shadow-xl">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                    <Eye className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    Vision 2030
                  </h3>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    Global Leader
                  </div>
                  <p className="text-gray-700">
                    Becoming the most trusted international education
                    consultancy worldwide
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 rounded-full px-4 py-2 mb-6">
                <Eye className="h-5 w-5" />
                <span className="font-semibold">Our Vision</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Transforming Global Education Access
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                To be a globally recognised consultancy that transforms
                opportunities into achievements, becoming the first choice for
                students and migrants seeking a brighter future abroad.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-blue-500 flex-shrink-0" />
                  <span className="text-gray-700">
                    Innovation in educational technology and services
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-blue-500 flex-shrink-0" />
                  <span className="text-gray-700">
                    Expanding partnerships with top global institutions
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-blue-500 flex-shrink-0" />
                  <span className="text-gray-700">
                    Building bridges between diverse educational systems
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 rounded-full px-4 py-2 mb-6">
              <Heart className="h-5 w-5" />
              <span className="font-semibold">Core Values</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Values That Guide Us
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our core values shape every interaction, decision, and service we
              provide to students worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50"
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`bg-gradient-to-br ${value.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Promise Section */}
      <section className="py-16 bg-gradient-to-br from-teal-600 via-teal-500 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Shield className="h-5 w-5" />
              <span className="font-semibold">Our Promise</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Our Commitment to Your Success
            </h2>
            <p className="text-lg text-teal-100 max-w-3xl mx-auto">
              These promises represent our unwavering commitment to every
              student who trusts us with their educational dreams.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {brandPromises.map((promise, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 transition-all duration-300"
              >
                <CardContent className="p-6 text-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <promise.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{promise.title}</h3>
                  <p className="text-sm text-teal-100 leading-relaxed">
                    {promise.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4">
                  Our Ultimate Promise
                </h3>
                <p className="text-lg text-teal-100 leading-relaxed mb-6">
                  "Your trusted partner in turning global education and
                  migration dreams into reality with transparency, care, and
                  results"
                </p>
                <Badge className="bg-yellow-500 text-yellow-900 hover:bg-yellow-400 px-4 py-2 text-sm font-semibold">
                  95% Visa Success Rate
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      {/*<section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Let our mission, vision, and values guide you toward achieving your international education goals.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button
              size="lg"
              className="bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              asChild
            >
              <a href="/consultation">Book Free Consultation</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-teal-500 text-teal-400 hover:bg-teal-500 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300"
              asChild
            >
              <a href="/contact-fixed">Contact Our Team</a>
            </Button>
          </div>
        </div>
      </section>*/}

      <Footer />
    </div>
  );
}
