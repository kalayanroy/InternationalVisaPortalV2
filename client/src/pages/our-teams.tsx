import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
  Target
} from "lucide-react";

export default function OurTeams() {
  const teamMembers = [
    {
      name: "Forhad Hossain",
      position: "CEO & Founder",
      department: "Executive Leadership",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      bio: "With over 15 years of experience in international education consultation, Forhad leads EduVisa Global with a vision to make global education accessible to every ambitious student. He holds an MBA from University of Sydney and has personally guided over 5,000 students to achieve their dreams of studying abroad.",
      expertise: ["Student Visa Consulting", "International Education", "Business Strategy", "Team Leadership"],
      experience: "15+ Years",
      email: "forhad@dtrconsultation.com",
      phone: "+61 28553 0697",
      location: "Sydney, Australia",
      achievements: ["Helped 5,000+ students", "15+ Years Experience", "MBA from University of Sydney"],
      languages: ["English", "Bengali", "Hindi"],
      gradientColor: "from-teal-500 to-green-500"
    },
    {
      name: "Mohammed Rafi",
      position: "Marketing Manager",
      department: "Marketing & Communications",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      bio: "Mohammed brings 8+ years of digital marketing expertise to our team, specializing in educational marketing strategies. He has successfully launched campaigns that helped thousands of students discover the right academic opportunities across Australia, Canada, and the UK.",
      expertise: ["Digital Marketing", "Social Media Strategy", "Content Creation", "Brand Management"],
      experience: "8+ Years",
      email: "rafi@dtrconsultation.com",
      phone: "+61 28553 0698",
      location: "Melbourne, Australia",
      achievements: ["Managed 50+ Campaigns", "Increased Brand Awareness by 200%", "Google Ads Certified"],
      languages: ["English", "Bengali", "Urdu"],
      gradientColor: "from-teal-600 to-green-600"
    },
    {
      name: "Arafat Hossain",
      position: "Senior Account Manager",
      department: "Student Services",
      image: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=400&h=400&fit=crop&crop=face",
      bio: "Arafat manages complex student accounts and ensures seamless application processes. With his attention to detail and commitment to excellence, he has maintained a 98% success rate in student visa approvals and university admissions over the past 6 years.",
      expertise: ["Account Management", "Visa Processing", "University Applications", "Customer Relations"],
      experience: "6+ Years",
      email: "arafat@dtrconsultation.com",
      phone: "+61 28553 0699",
      location: "Sydney, Australia",
      achievements: ["98% Visa Success Rate", "Managed 1,000+ Accounts", "Customer Service Excellence Award"],
      languages: ["English", "Bengali", "Arabic"],
      gradientColor: "from-green-500 to-teal-500"
    },
    {
      name: "Dr. Sarah Wilson",
      position: "Financial Advisor & Immigration Specialist",
      department: "Financial Advisory",
      image: "https://images.unsplash.com/photo-1494790108755-2616c0763289?w=400&h=400&fit=crop&crop=face",
      bio: "Dr. Sarah brings 12+ years of expertise in financial planning and immigration law. She holds a PhD in Economics and is a certified migration agent. Sarah has helped thousands of families plan their financial journey for international education and permanent residency.",
      expertise: ["Financial Planning", "Immigration Law", "Investment Advisory", "Tax Optimization"],
      experience: "12+ Years",
      email: "sarah@dtrconsultation.com",
      phone: "+61 28553 0700",
      location: "Brisbane, Australia",
      achievements: ["PhD in Economics", "Certified Migration Agent", "Managed $50M+ in Student Finances"],
      languages: ["English", "French", "Spanish"],
      gradientColor: "from-purple-500 to-teal-500"
    },
    {
      name: "Robert Taylor",
      position: "Chief Technology Officer",
      department: "Technology & Innovation",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face",
      bio: "Robert leads our technology initiatives and digital transformation efforts. With a Master's in Computer Science from MIT, he has built cutting-edge platforms that streamline the student application process and enhance user experience through innovative solutions.",
      expertise: ["Software Development", "Digital Solutions", "System Architecture", "AI Integration"],
      experience: "10+ Years",
      email: "robert@dtrconsultation.com",
      phone: "+61 28553 0701",
      location: "Sydney, Australia",
      achievements: ["MIT Graduate", "Built 10+ Platforms", "AI Innovation Leader"],
      languages: ["English", "German", "Japanese"],
      gradientColor: "from-blue-500 to-teal-500"
    },
    {
      name: "Lisa Davis",
      position: "Marketing Specialist & Content Creator",
      department: "Creative Marketing",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      bio: "Lisa develops comprehensive marketing strategies that drive brand awareness and student engagement. With her creative background and data-driven approach, she has increased our social media engagement by 300% and created award-winning campaigns for international education.",
      expertise: ["Content Strategy", "Social Media Marketing", "Creative Design", "Brand Development"],
      experience: "7+ Years",
      email: "lisa@dtrconsultation.com",
      phone: "+61 28553 0702",
      location: "Melbourne, Australia",
      achievements: ["300% Social Media Growth", "Award-Winning Campaigns", "Content Marketing Expert"],
      languages: ["English", "Italian", "Portuguese"],
      gradientColor: "from-pink-500 to-teal-500"
    },
    {
      name: "Ahmed Rahman",
      position: "Senior Education Counselor",
      department: "Student Counseling",
      image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop&crop=face",
      bio: "Ahmed specializes in personalized education counseling and career guidance. With his extensive knowledge of global universities and admission requirements, he has helped over 2,000 students choose the perfect academic path aligned with their career goals.",
      expertise: ["Education Counseling", "Career Guidance", "University Selection", "Academic Planning"],
      experience: "9+ Years",
      email: "ahmed@dtrconsultation.com",
      phone: "+61 28553 0703",
      location: "Perth, Australia",
      achievements: ["Guided 2,000+ Students", "Career Counseling Certification", "University Partnership Expert"],
      languages: ["English", "Bengali", "Arabic", "Hindi"],
      gradientColor: "from-orange-500 to-teal-500"
    },
    {
      name: "Dr. Emily Chen",
      position: "Research Director & Policy Analyst",
      department: "Research & Development",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
      bio: "Dr. Emily leads our research initiatives and policy analysis. With a PhD in International Relations and 11+ years of experience, she ensures our services align with the latest immigration policies and educational trends across different countries.",
      expertise: ["Policy Analysis", "International Relations", "Market Research", "Strategic Planning"],
      experience: "11+ Years",
      email: "emily@dtrconsultation.com",
      phone: "+61 28553 0704",
      location: "Canberra, Australia",
      achievements: ["PhD in International Relations", "Published 50+ Research Papers", "Policy Expert"],
      languages: ["English", "Mandarin", "Korean"],
      gradientColor: "from-indigo-500 to-teal-500"
    }
  ];

  const companyStats = [
    { number: "10,000+", label: "Students Helped", icon: Users },
    { number: "50+", label: "Partner Universities", icon: Building },
    { number: "15+", label: "Years Experience", icon: Clock },
    { number: "98%", label: "Success Rate", icon: Target }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-teal-500 to-green-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-6">
                <Users className="w-12 h-12 mr-4" />
                <h1 className="text-5xl font-bold">
                  Meet Our Expert Team
                </h1>
              </div>
              <p className="text-xl text-teal-100 max-w-4xl mx-auto leading-relaxed">
                Our dedicated professionals bring decades of combined experience in international education, immigration, and student services. 
                Together, we've helped thousands of students achieve their dreams of studying abroad.
              </p>
            </div>
          </div>
        </div>

        {/* Company Statistics */}
        <div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {companyStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="group">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Leadership & Expert Team</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Get to know the experienced professionals who make your international education journey possible
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <Card
                  key={index}
                  className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden"
                >
                  <CardContent className="p-0">
                    {/* Header with Gradient Background */}
                    <div className={`bg-gradient-to-br ${member.gradientColor} h-20 relative`}>
                      <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-20 h-20 rounded-full border-4 border-white object-cover shadow-lg group-hover:scale-110 transition-transform duration-300"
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
                      <Badge variant="secondary" className="bg-teal-50 text-teal-700 mb-4">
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
                        <p className="text-xs font-semibold text-gray-700 mb-2">Expertise:</p>
                        <div className="flex flex-wrap gap-1 justify-center">
                          {member.expertise.slice(0, 3).map((skill, skillIndex) => (
                            <Badge 
                              key={skillIndex} 
                              variant="outline" 
                              className="text-xs border-teal-200 text-teal-700"
                            >
                              {skill}
                            </Badge>
                          ))}
                          {member.expertise.length > 3 && (
                            <Badge variant="outline" className="text-xs border-gray-200 text-gray-500">
                              +{member.expertise.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Key Achievements */}
                      <div className="mb-6">
                        <p className="text-xs font-semibold text-gray-700 mb-2">Key Achievements:</p>
                        <div className="space-y-1">
                          {member.achievements.slice(0, 2).map((achievement, achIndex) => (
                            <div key={achIndex} className="flex items-center text-xs text-gray-600">
                              <Award className="w-3 h-3 text-teal-500 mr-1 flex-shrink-0" />
                              {achievement}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Languages */}
                      <div className="mb-6">
                        <p className="text-xs font-semibold text-gray-700 mb-2">Languages:</p>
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
                      </div>

                      {/* Contact Information */}
                      <div className="border-t pt-4 space-y-2">
                        <div className="flex items-center justify-center text-xs text-gray-600">
                          <Mail className="w-3 h-3 mr-2 text-teal-500" />
                          <a href={`mailto:${member.email}`} className="hover:text-teal-600">
                            {member.email}
                          </a>
                        </div>
                        <div className="flex items-center justify-center text-xs text-gray-600">
                          <Phone className="w-3 h-3 mr-2 text-teal-500" />
                          <a href={`tel:${member.phone}`} className="hover:text-teal-600">
                            {member.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Our Values Section */}
        <div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Values</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                The principles that guide our team in delivering exceptional service to every student
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Excellence</h3>
                <p className="text-sm text-gray-600">We strive for excellence in every service we provide to our students.</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Global Perspective</h3>
                <p className="text-sm text-gray-600">We understand international education from a truly global viewpoint.</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Professionalism</h3>
                <p className="text-sm text-gray-600">Every interaction reflects our commitment to professional standards.</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Student Success</h3>
                <p className="text-sm text-gray-600">Your success is our primary goal and measure of achievement.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Join Our Team Section */}
        <div className="py-16 bg-gradient-to-br from-teal-500 to-green-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Join Our Growing Team</h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              We're always looking for passionate professionals who share our commitment to helping students achieve their international education dreams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-teal-600 hover:bg-teal-50 font-semibold px-8 py-3">
                <Briefcase className="w-4 h-4 mr-2" />
                View Career Opportunities
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-teal-600 font-semibold px-8 py-3">
                <Mail className="w-4 h-4 mr-2" />
                Contact HR Team
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
