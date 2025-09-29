import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useEffect, useState } from "react";
import heroImage from "@assets/Learning-Resources.jpg";
//Learning-Resources.jpg
import {
  BookOpen,
  FileText,
  BarChart3,
  GraduationCap,
  Search,
  Trophy,
  Download,
  ExternalLink,
  Star,
  Globe,
  Users,
  Award,
  Calendar,
  Clock,
  CheckCircle,
  ArrowRight,
  Filter,
  BookMarked,
  Lightbulb,
  TrendingUp,
} from "lucide-react";

export default function Resources() {
  const [activeFilter, setActiveFilter] = useState("all");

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

  const resourceCategories = [
    { id: "all", name: "All Resources", count: 12 },
    { id: "tests", name: "Language Tests", count: 3 },
    { id: "university", name: "University Guides", count: 4 },
    { id: "visa", name: "Visa & Immigration", count: 3 },
    { id: "scholarships", name: "Scholarships", count: 2 },
  ];

  const featuredResources = [
    {
      icon: BookOpen,
      title: "Complete IELTS Preparation Package",
      description:
        "IELTS study guide with questions, speaking templates, and writing samples from band 9 students.",
      category: "tests",
      level: "Beginner to Advanced",
      duration: "6-8 weeks",
      rating: 4.8,
      downloads: "25,341",
      actionText: "Download Free",
      actionLink:
        "https://drive.google.com/file/d/1CBVd92xtjDv7NTCu0oWkg_ld1vw6vFvr/view",
      isPremium: false,
      badge: "Most Popular",
      gradientColor: "from-teal-500 to-green-500",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/IELTS_logo.svg/1920px-IELTS_logo.svg.png",
    },
    {
      icon: BarChart3,
      title: "PTE Academic Study Kit",
      description:
        "Comprehensive PTE preparation materials and mock tests with AI scoring.",
      category: "tests",
      type: "Study Materials",
      duration: "4-6 weeks",
      actionLink:
        "https://drive.google.com/drive/folders/1Wnzefahi81CCArvL5PJTSgRRgareyHPW?usp=sharing",
      gradientColor: "from-green-400 to-teal-400",
      logo: "https://edubenchmark.com/blog/wp-content/uploads/2018/08/pte-test-do.webp",
    },
    {
      icon: Trophy,
      title: "Global Scholarship Directory 2024",
      description:
        "Curated list of 500+ scholarships worldwide with application deadlines, eligibility criteria, and success tips.",
      category: "scholarships",
      level: "All Levels",
      duration: "Ongoing",
      rating: 4.7,
      downloads: "31,542",
      actionText: "Browse Database",
      actionLink:
        "https://englishtest-static.duolingo.com/media/resources/test-taker-guide/DET%20Official%20Guide%202024%20English.pdf",
      isPremium: false,
      badge: "Updated Weekly",
      gradientColor: "from-teal-600 to-green-400",
    },
  ];

  const allResources = [
    // Language Tests
    {
      icon: BookOpen,
      title: "Complete IELTS Preparation Package",
      description:
        "IELTS study guide with questions, speaking templates, and writing",
      category: "tests",
      level: "Beginner to Advanced",
      duration: "6-8 weeks",
      rating: 4.8,
      downloads: "25,341",
      actionText: "Download Free",
      actionLink:
        "https://drive.google.com/file/d/1CBVd92xtjDv7NTCu0oWkg_ld1vw6vFvr/view",
      isPremium: false,
      badge: "Most Popular",
      gradientColor: "from-teal-500 to-green-500",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/IELTS_logo.svg/1920px-IELTS_logo.svg.png",
    },

    {
      icon: FileText,
      title: "TOEFL iBT Practice Tests",
      description:
        "Full-length TOEFL practice tests with detailed explanations and scoring guides.",
      category: "tests",
      type: "Practice Test",
      duration: "3 hours",
      actionLink:
        "https://bayanebartar.org/file-dl/library/TOFEL1/Essential-Words-for-the-TOEFL-7th/Essential-Words-For-The-TOEFL-th.pdf",
      gradientColor: "from-teal-400 to-green-400",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/TOEFL_Logo.svg/1200px-TOEFL_Logo.svg.png?20140125030623",
    },
    {
      icon: BarChart3,
      title: "PTE Academic Study Kit",
      description:
        "Comprehensive PTE preparation materials and mock tests with AI scoring.",
      category: "tests",
      type: "Study Materials",
      duration: "4-6 weeks",
      actionLink:
        "https://drive.google.com/drive/folders/1Wnzefahi81CCArvL5PJTSgRRgareyHPW?usp=sharing",
      gradientColor: "from-green-400 to-teal-400",
      logo: "https://edubenchmark.com/blog/wp-content/uploads/2018/08/pte-test-do.webp",
    },
    {
      icon: BookMarked,
      title: "Duolingo English Test Guide",
      description:
        "Complete preparation guide for the Duolingo English Test with tips and strategies.",
      category: "tests",
      type: "Study Guide",
      duration: "2-3 weeks",
      actionLink:
        "https://drive.google.com/file/d/1u-5kQMFgkUys07iTMSttjNPxrCQuOU2r/view",
      gradientColor: "from-teal-500 to-green-500",
      logo: "https://www.nafsa.org/sites/default/files/styles/partner_logo/public/media/image/DET-Logo-3.png?itok=kk-mW2Ql",
    },

    // University Resources

    /*{
      icon: Search,
      title: "Course Comparison Tool",
      description: "Interactive tool to compare courses, fees, and requirements across universities.",
      category: "university",
      type: "Interactive Tool",
      duration: "Real-time",
      actionLink: "#",
      gradientColor: "from-green-500 to-teal-500",
    },
    {
      icon: Star,
      title: "University Rankings 2024",
      description: "Latest world university rankings with detailed analysis and selection criteria.",
      category: "university",
      type: "Research Report",
      duration: "1 hour read",
      actionLink: "#",
      gradientColor: "from-teal-600 to-green-400",
    },
    {
      icon: Globe,
      title: "Country Study Guides",
      description: "Detailed guides for studying in USA, UK, Canada, Australia, and Europe.",
      category: "university",
      type: "Country Guides",
      duration: "2-3 hours",
      actionLink: "#",
      gradientColor: "from-green-400 to-teal-400",
    },
    {
      icon: Users,
      title: "Alumni Success Stories",
      description: "Inspiring stories and tips from successful international students.",
      category: "university",
      type: "Case Studies",
      duration: "30 min read",
      actionLink: "#",
      gradientColor: "from-teal-500 to-green-500",
    },

    // Visa & Immigration
    {
      icon: FileText,
      title: "Student Visa Checklist",
      description: "Complete checklist and timeline for student visa applications by country.",
      category: "visa",
      type: "Checklist",
      duration: "1 hour",
      actionLink: "#",
      gradientColor: "from-green-500 to-teal-500",
    },
    {
      icon: Clock,
      title: "Visa Interview Preparation",
      description: "Common questions, answers, and tips for successful visa interviews.",
      category: "visa",
      type: "Interview Prep",
      duration: "2-3 hours",
      actionLink: "#",
      gradientColor: "from-teal-400 to-green-400",
    },
    {
      icon: CheckCircle,
      title: "Document Verification Guide",
      description: "Step-by-step guide to authenticate and verify academic documents.",
      category: "visa",
      type: "Verification Guide",
      duration: "45 minutes",
      actionLink: "#",
      gradientColor: "from-green-600 to-teal-400",
    },

    // Scholarships
    {
      icon: Award,
      title: "Merit Scholarship Applications",
      description: "Templates and strategies for merit-based scholarship applications.",
      category: "scholarships",
      type: "Application Kit",
      duration: "3-4 hours",
      actionLink: "#",
      gradientColor: "from-teal-500 to-green-500",
    },*/
  ];

  const filteredResources =
    activeFilter === "all"
      ? allResources
      : allResources.filter((resource) => resource.category === activeFilter);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        {/* Hero Section with Gradient */}
        {/* Hero Section */}
        <div
          className={`relative overflow-hidden text-white ${
            isMobile ? "h-[40vh] pt-20 mt-[40px]" : "h-[45vh] pt-32 mt-[100px]"
          } bg-cover bg-center bg-gradient-to-br from-teal-600 via-teal-500 to-green-500`}
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(14, 165, 233, 0.1) 100%), url(${heroImage})`,
          }}
        >
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-600/80 to-green-600/80"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <div className="flex items-center justify-center mb-6">
              <Users className="w-12 h-12 mr-4" />
              <h1 className="text-5xl font-bold"> Learning Resources</h1>
            </div>
            <p className="text-xl text-teal-100 max-w-4xl mx-auto leading-relaxed">
              Comprehensive guides, tools, and materials to accelerate your
              study abroad journey
            </p>
            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-sm text-teal-50">Resources Available</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">75K+</div>
                <div className="text-sm text-teal-50">Downloads</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">4.8★</div>
                <div className="text-sm text-teal-50">Average Rating</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-4">
                <div className="text-2xl font-bold text-white">Free</div>
                <div className="text-sm text-teal-50">Access</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        {/*<section className="bg-white py-8 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
              {/* Search Bar */}
        {/*<div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search resources..."
                  className="pl-10 h-12 border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                />
              </div>*/}

        {/* Category Filters */}
        {/*<div className="flex flex-wrap gap-3">
                {resourceCategories.map((category) => (
                  <Button
                    key={category.id}
                    variant={
                      activeFilter === category.id ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setActiveFilter(category.id)}
                    className={`${
                      activeFilter === category.id
                        ? "bg-teal-500 hover:bg-teal-600 text-white"
                        : "border-teal-200 text-teal-700 hover:bg-teal-50"
                    }`}
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    {category.name}
                    <span className="ml-2 bg-teal-100 text-teal-700 px-2 py-1 rounded-full text-xs">
                      {category.count}
                    </span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>*/}

        {/* Featured Resources */}
        {/*<section className="py-8 bg-gradient-to-br from-green-50 to-teal-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center mb-8">
              <Star className="w-8 h-8 text-yellow-500 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">
                Featured Resources
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredResources.map((resource, index) => (
                <Card
                  key={index}
                  className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden"
                >
                  <div
                    className={`h-2 bg-gradient-to-r ${resource.gradientColor}`}
                  ></div>
                  <CardHeader className="p-6 pb-4">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`p-3 rounded-lg bg-gradient-to-r ${resource.gradientColor} shadow-lg`}
                      >
                        <resource.icon className="h-6 w-6 text-white" />
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          resource.isPremium
                            ? "bg-yellow-100 text-yellow-800"
                            : resource.badge === "Most Popular"
                              ? "bg-green-100 text-green-800"
                              : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {resource.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {resource.description}
                    </p>
                  </CardHeader>

                  <CardContent className="p-6 pt-0">
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {resource.duration}
                      </div>
                      <div className="flex items-center">
                        <Download className="w-4 h-4 mr-1" />
                        {resource.downloads}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 mr-1 text-yellow-500" />
                        {resource.rating} rating
                      </div>
                      <div className="text-teal-600 font-medium">
                        {resource.level}
                      </div>
                    </div>

                    <Button
                      className={`w-full bg-gradient-to-r ${resource.gradientColor} hover:opacity-90 text-white border-none`}
                      onClick={() => window.open(resource.actionLink, "_blank")}
                    >
                      {resource.actionText}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>*/}

        {/* All Resources Grid */}
        <section className="py-8 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                All Resources
                <span className="text-lg text-gray-500 font-normal ml-3">
                  ({filteredResources.length} resources)
                </span>
              </h2>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <TrendingUp className="w-4 h-4" />
                Sorted by popularity
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource, index) => (
                <Card
                  key={index}
                  className="bg-white border border-gray-200 hover:border-teal-300 hover:shadow-lg transition-all duration-300 group cursor-pointer"
                  onClick={() => window.open(resource.actionLink, "_blank")}
                >
                  <div
                    className={`h-1 bg-gradient-to-r ${resource.gradientColor}`}
                  ></div>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-16 h-16 bg-cyan-500 rounded-full flex mb-4 text-white">
                        <img
                          src={resource.logo}
                          alt={`${resource.title} logo`}
                          className="w-full h-full object-contain p-1 bg-white rounded-full"
                        />
                      </div>

                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                        {resource.type}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {resource.description}
                    </p>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {resource.duration}
                      </div>
                      <div className="text-teal-600 font-medium capitalize">
                        {resource.category}
                      </div>
                    </div>

                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full text-teal-600 border-teal-200 hover:bg-teal-50 hover:text-black"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(resource.actionLink, "_blank");
                      }}
                    >
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Download Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call-to-Action Section */}
        {/*<section className="py-8 bg-gradient-to-r from-teal-600 to-green-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-white mb-4">
                Ready to Start Your Journey?
              </h2>
              <p className="text-xl text-teal-50 mb-8">
                Get personalized guidance from our expert consultants and access
                premium resources
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Consultation
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-teal-600 px-8 py-3"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download All Guides
                </Button>
              </div>
            </div>
          </div>
        </section>*/}
      </main>
      <Footer />
    </div>
  );
}
