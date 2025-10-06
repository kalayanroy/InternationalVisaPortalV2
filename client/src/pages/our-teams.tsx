import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect } from "react";
import { useState } from "react";
import {
  Users,
  Award,
  Globe,
  GraduationCap,
  Briefcase,
  Star,
  Mail,
  Phone,
  LinkedinIcon,
  MapPin,
  Clock,
  Building,
  Target,
} from "lucide-react";

import rafi from "@assets/Rafi.jpg";
import maruf from "@assets/Maruf_image.jpg";
import forahd from "@assets/forhad.jpeg";
import arafat from "@assets/Arafat.jpeg";
import andrew from "@assets/Andrew_Simons.jpeg";
import dulith from "@assets/Dulith_Sangakkara.jpeg";
import shimul from "@assets/shimalDas.jpeg";
import xavier from "@assets/Xavier.jpeg";

import heroImageDesktop from "@assets/Our-team-2.jpg";
import heroImageMobile from "@assets/Our_Team512.jpg";
export default function OurTeams() {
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

  const teamMembers = [
    {
      name: "Forhad Hossain",
      position: "Managing Director",
      department: "Executive Leadership",
      image: forahd,
      bio: "Mr. Forhad leads DTR Consultation with a visionary approach, combining deep industry insight and a passion for student success to create impactful pathways to higher education.",
      expertise: [
        "Student Visa Consulting",
        "International Education",
        "Business Strategy",
        "Team Leadership",
      ],
      experience: "12+ Years",
      email: "forhad.hossain@dtrconsultation.com",
      phone: "+61 28553 0697",
      location: "Sydney, Australia",
      achievements: [
        "Helped 5,000+ students",
        "12+ Years Experience",
        "MBA from University of Sydney",
      ],
      languages: ["English", "Bengali"],
      gradientColor: "from-teal-500 to-green-500",
      active: true,
    },
    {
      name: "Xavier Lefebvre",
      position: "Director of Sales & Marketing",
      department: "International Sales & Marketing",
      image: xavier,
      bio: "Xavier brings a wealth of international experience in sales and marketing within the education sector. He develops strategic initiatives that expand DTR Consultation’s reach, build strong institutional partnerships, and connect students with opportunities worldwide.",
      expertise: [
        "Policy Analysis",
        "International Relations",
        "Market Research",
        "Strategic Planning",
      ],
      experience: "15+ Years",
      email: "xavier.lefebvre@dtrconsultation.com",
      phone: "+61 28553 0701",
      location: "Sydney, Australia",
      achievements: ["MIT Graduate", "Built 15+ Platforms"],
      languages: ["English", "German", "Japanese"],
      gradientColor: "from-blue-500 to-teal-500",
      active: true,
    },
    {
      name: "Andrew Simons",
      position: "Manager-Work Visa Services",
      department: "Work Visa & Migration Services",
      image: andrew,
      bio: "Andrew brings over 15 years of experience specializing pathways. He provides expert guidance to professionals and employers navigating in complex immigration requirements, ensuring compliance and efficiency at every stage.",
      expertise: [
        "Work Visa Processing",
        "Migration Advisory",
        "Compliance & Documentation",
        "Policy Guidance",
      ],
      experience: "15+ Years",
      email: "andrew.simons@dtrconsultation.com",
      phone: "+61 28553 0701",
      location: "Sydney, Australia",
      achievements: ["MIT Graduate", "Built 15+ Platforms"],
      languages: ["English"],
      gradientColor: "from-blue-500 to-teal-500",
      active: true,
    },
    {
      name: "Dulith Sangakkara",
      position: "Legal Counsel",
      department: "Migration & Sponsorship",
      image: dulith,
      bio: "Dulith provides expert legal counsel, ensuring compliance and navigating the complexities of migration sponsorship. He addresses legal challenges and supports clients with their migration goals.",
      expertise: ["Immigration Law", "Contract Law"],
      experience: "10+ Years",
      email: "dulith.Sangakkara@dtrconsultation.com",
      phone: "+61 28553 0701",
      location: "Sydney, Australia",
      achievements: ["MIT Graduate", "Built 15+ Platforms"],
      languages: ["English"],
      gradientColor: "from-blue-500 to-teal-500",
      active: true,
    },

    {
      name: "Arafat Hossain",
      position: "Sales and marketing coordinator",
      department: "Student Sales & Marketing",
      image: arafat,
      bio: "Arafat Hossain is a dedicated Sales and Marketing Coordinator with over three years of experience driving business growth through strategic marketing and client relationship management. He excels in developing targeted campaigns, optimizing sales processes, and fostering brand visibility to strengthen DTR Consultation’s market presence and deliver measurable results.",
      expertise: [
        "Financial Planning",
        "Immigration Law",
        "Investment Advisory",
        "Tax Optimization",
      ],
      experience: "6+ Years",
      email: "arafat.hossain@dtrconsultation.com ",
      phone: "+61 28553 0700",
      location: "Brisbane, Australia",
      achievements: [
        "PhD in Economics",
        "Certified Migration Agent",
        "Managed $50M+ in Student Finances",
      ],
      languages: ["English", "Bengali"],
      gradientColor: "from-purple-500 to-teal-500",
      active: true,
    },
    {
      name: "Mohammed Rafi",
      position: "Marketing Manager",
      department: "Educational Marketing & Student Outreach",
      image: rafi,
      bio: "Rafi specializes in educational marketing strategies and has guided countless students toward the right academic pathways through innovative campaigns and targeted outreach.",
      expertise: [
        "Digital Marketing",
        "Social Media Strategy",
        "Content Creation",
        "Brand Management",
      ],
      experience: "6+ Years",
      email: "a.rafi@dtrconsultation.com",
      phone: "+61 28553 0698",
      location: "Melbourne, Australia",
      achievements: [
        "Managed 50+ Campaigns",
        "Increased Brand Awareness by 200%",
        "Google Ads Certified",
      ],
      languages: ["English", "Bengali"],
      gradientColor: "from-teal-600 to-green-600",
      active: true,
    },

    {
      name: "Maruful Islam",
      position: "Social Media Manager",
      department: "Digital Engagement & Content Strateg",
      image: maruf,
      bio: "Maruful manages DTR Consultation’s digital presence, creating engaging content and campaigns that inspire students and promote our partner institutions across various platforms.",
      expertise: [
        "Social Media Management",
        "Social Marketing",
        "Creative Design",
      ],
      experience: "6+ Years",
      email: "maruf.shadin@dtrconsultation.com",
      phone: "+61 28553 0699",
      location: "Sydney, Australia",
      achievements: [
        "98% Visa Success Rate",
        "Managed 1,000+ Accounts",
        "Customer Service Excellence Award",
      ],
      languages: ["English", "Bengali"],
      gradientColor: "from-green-500 to-teal-500",
      active: true,
    },
    {
      name: "Shimul Das",
      position: "Social Media Manager",
      department: "Digital Media & Branding",
      image: shimul,
      bio: "Shimul has 6 years of experience driving digital engagement and brand awareness. He manages DTR Consultations online presence across multiple platforms creating impactful campaigns that connect with students, partners and global audiences.",
      expertise: [
        "Social Media Strategy",
        "Content Creation",
        "Digital Campaigns",
        "Brand Development",
      ],
      experience: "6+ Years",
      email: "shimul.das @dtrconsultation.com",
      phone: "+61 28553 0699",
      location: "Sydney, Australia",
      achievements: [
        "98% Visa Success Rate",
        "Managed 1,000+ Accounts",
        "Customer Service Excellence Award",
      ],
      languages: ["English", "Bengali"],
      gradientColor: "from-green-500 to-teal-500",
      active: true,
    },
  ];

  const companyStats = [
    { number: "10,000+", label: "Students Helped", icon: Users },
    { number: "50+", label: "Partner Universities", icon: Building },
    { number: "15+", label: "Years Experience", icon: Clock },
    { number: "98%", label: "Success Rate", icon: Target },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-08">
        {/* Hero Section */}
        <div
          className={`relative overflow-hidden text-white ${
            isMobile ? "h-[40vh] pt-20 mt-[40px]" : "h-[45vh] pt-32 mt-[100px]"
          } bg-cover bg-center`}
          style={{
            backgroundImage: `linear-gradient(
                  rgba(6, 182, 212, 0.3),
                  rgba(14, 165, 233, 0.3)
                ), url(${isMobile ? heroImageMobile : heroImageDesktop})`,
            ...backgroundStyles,
          }}
        >
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-600/80 to-green-600/80"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <div className="flex items-center justify-center mb-6">
              <Users className="w-12 h-12 mr-4" />
              <h1 className="text-5xl font-bold">Meet Our Expert Team</h1>
            </div>
            <p className="text-xl text-teal-100 max-w-4xl mx-auto leading-relaxed">
              Our dedicated professionals bring decades of combined experience
              in international education, immigration, and student services.
              Together, we've helped thousands of students achieve their dreams
              of studying abroad.
            </p>
          </div>
        </div>

        {/* Company Statistics */}
        <div className="py-4 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {companyStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="group">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-600 font-medium">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Leadership & Expert Team
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Get to know the experienced professionals who make your
                international education journey possible
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {teamMembers.map((member, index) =>
                // Conditionally render active team members only
                !member.active ? null : (
                  <Card
                    key={index}
                    className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden"
                  >
                    <CardContent className="p-0">
                      {/* Header with Gradient Background */}
                      <div
                        className={`bg-gradient-to-br ${member.gradientColor} h-20 relative`}
                      >
                        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-20 h-28 rounded-full border-4 border-white object-cover shadow-lg group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="pt-12 p-6 text-center">
                        {/* Name & Position */}
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {member.name}
                        </h3>
                        <p className="text-teal-600 font-semibold mb-2">
                          {member.position}
                        </p>
                        <Badge
                          variant="secondary"
                          className="bg-teal-50 text-teal-700 mb-4"
                        >
                          {member.department}
                        </Badge>

                        {/* Bio */}
                        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-4">
                          {member.bio}
                        </p>

                        {/* Experience & Location */}
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {member.experience}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {member.location}
                          </div>
                        </div>

                        {/* Expertise Tags */}
                        <div className="mb-6">
                          <p className="text-xs font-semibold text-gray-700 mb-2">
                            Expertise:
                          </p>
                          <div className="flex flex-wrap gap-1 justify-center">
                            {member.expertise
                              .slice(0, 3)
                              .map((skill, skillIndex) => (
                                <Badge
                                  key={skillIndex}
                                  variant="outline"
                                  className="text-xs border-teal-200 text-teal-700"
                                >
                                  {skill}
                                </Badge>
                              ))}
                            {member.expertise.length > 3 && (
                              <Badge
                                variant="outline"
                                className="text-xs border-gray-200 text-gray-500"
                              >
                                +{member.expertise.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Key Achievements */}
                        {/*<div className="mb-6">
                        <p className="text-xs font-semibold text-gray-700 mb-2">
                          Key Achievements:
                        </p>
                        <div className="space-y-1">
                          {member.achievements
                            .slice(0, 2)
                            .map((achievement, achIndex) => (
                              <div
                                key={achIndex}
                                className="flex items-center text-xs text-gray-600"
                              >
                                <Award className="w-3 h-3 text-teal-500 mr-1 flex-shrink-0" />
                                {achievement}
                              </div>
                            ))}
                        </div>
                      </div>*/}

                        {/* Languages */}
                        {/*<div className="mb-6">
                        <p className="text-xs font-semibold text-gray-700 mb-2">
                          Languages:
                        </p>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {member.languages.map((language, langIndex) => (
                            <span
                              key={langIndex}
                              className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                            >
                              {language}
                            </span>
                          ))}
                        </div>
                      </div>*/}

                        {/* Contact Information */}
                        <div className="border-t pt-4 space-y-2">
                          <div className="flex items-center justify-center text-xs text-gray-600">
                            <Mail className="w-3 h-3 mr-2 text-teal-500" />
                            <a
                              href={`mailto:${member.email}`}
                              className="hover:text-teal-600"
                            >
                              {member.email}
                            </a>
                          </div>
                          {/*<div className="flex items-center justify-center text-xs text-gray-600">
                          <Phone className="w-3 h-3 mr-2 text-teal-500" />
                          <a
                            href={`tel:${member.phone}`}
                            className="hover:text-teal-600"
                          >
                            {member.phone}
                          </a>
                        </div>*/}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Our Values Section */}
        <div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our Core Values
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The principles that guide our team in delivering exceptional
                service to every student
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Excellence</h3>
                <p className="text-sm text-gray-600">
                  We strive for excellence in every service we provide to our
                  students.
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Global Perspective
                </h3>
                <p className="text-sm text-gray-600">
                  We understand international education from a truly global
                  viewpoint.
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Professionalism
                </h3>
                <p className="text-sm text-gray-600">
                  Every interaction reflects our commitment to professional
                  standards.
                </p>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  Student Success
                </h3>
                <p className="text-sm text-gray-600">
                  Your success is our primary goal and measure of achievement.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Join Our Team Section */}
        {/*<div className="py-16 bg-gradient-to-br from-teal-500 to-green-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Join Our Growing Team
            </h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              We're always looking for passionate professionals who share our
              commitment to helping students achieve their international
              education dreams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-teal-600 hover:bg-teal-50 font-semibold px-8 py-3">
                <Briefcase className="w-4 h-4 mr-2" />
                View Career Opportunities
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-teal-600 font-semibold px-8 py-3"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact HR Team
              </Button>
            </div>
          </div>
        </div>*/}
      </main>
      <Footer />
    </div>
  );
}
