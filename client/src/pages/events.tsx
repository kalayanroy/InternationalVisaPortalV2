import Header from "@/components/header";
import Footer from "@/components/footer";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  X,
  ExternalLink,
  Share2,
} from "lucide-react";
import heroImage from "@assets/Event-News.jpg";

export default function Events() {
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

  const [selectedArticle, setSelectedArticle] = useState<any>(null);

  const newsItems = [
    {
      id: 1,
      category: "Breaking News",
      categoryColor: "bg-red-100 text-red-600",
      time: "30 minutes ago",
      title: "Germany Launches New AI & Tech Scholarship Initiative",
      description:
        "German universities announce €100M funding for international students in artificial intelligence, robotics, and sustainable technology programs.",
      readMore: "Read More →",
      fullContent: `
        <div class="space-y-4">
          <p class="text-gray-700 leading-relaxed">
            In a groundbreaking announcement today, German universities have unveiled a massive €100 million scholarship initiative specifically designed to attract international students in cutting-edge technology fields.
          </p>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Key Highlights</h3>
          <ul class="list-disc list-inside space-y-2 text-gray-700">
            <li>€100 million in total funding over 3 years</li>
            <li>Focus on AI, robotics, and sustainable technology</li>
            <li>Available to students from all countries</li>
            <li>Covers tuition fees and living expenses</li>
            <li>Industry partnerships with major tech companies</li>
          </ul>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Eligibility Requirements</h3>
          <p class="text-gray-700 leading-relaxed">
            Students must demonstrate exceptional academic performance in STEM fields, with particular emphasis on mathematics, computer science, and engineering backgrounds. Applications open March 2024.
          </p>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Universities Participating</h3>
          <p class="text-gray-700 leading-relaxed">
            Technical University of Munich, RWTH Aachen University, University of Stuttgart, and 15 other leading German institutions are participating in this initiative.
          </p>
        </div>
      `,
      image: "/api/placeholder/600/300",
      author: "Dr. Sarah Mitchell",
      readTime: "5 min read",
    },
    {
      id: 2,
      category: "Visa Update",
      categoryColor: "bg-blue-100 text-blue-600",
      time: "1 hour ago",
      title: "New Zealand Simplifies Student Visa Process",
      description:
        "Immigration New Zealand introduces digital-first visa applications with 40% faster processing times for international students.",
      readMore: "Read More →",
      fullContent: `
        <div class="space-y-4">
          <p class="text-gray-700 leading-relaxed">
            Immigration New Zealand has revolutionized their student visa application process with a comprehensive digital transformation that promises to reduce processing times by up to 40% while improving the overall applicant experience.
          </p>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">What's New</h3>
          <ul class="list-disc list-inside space-y-2 text-gray-700">
            <li>Fully digital application portal with intuitive interface</li>
            <li>AI-powered document verification system</li>
            <li>Real-time application status tracking</li>
            <li>Automated health and character checks</li>
            <li>Mobile-responsive application process</li>
          </ul>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Processing Times</h3>
          <p class="text-gray-700 leading-relaxed">
            Standard student visa applications now process in 15-20 working days (down from 25-35 days). Fast-track options available for eligible applicants with processing in just 5-10 days.
          </p>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Implementation Timeline</h3>
          <p class="text-gray-700 leading-relaxed">
            The new system launches February 2024 and will be mandatory for all new applications from April 2024. Current applicants can opt to transfer to the new system.
          </p>
        </div>
      `,
      image: "/api/placeholder/600/300",
      author: "Immigration NZ Team",
      readTime: "4 min read",
    },
    {
      id: 3,
      category: "Breaking News",
      categoryColor: "bg-red-100 text-red-600",
      time: "2 hours ago",
      title: "Australia Announces New Student Visa Changes for 2024",
      description:
        "The Australian government has introduced streamlined visa processing for international students, reducing wait times by up to 30%.",
      readMore: "Read More →",
      fullContent: `
        <div class="space-y-4">
          <p class="text-gray-700 leading-relaxed">
            The Australian Department of Home Affairs has announced significant changes to the student visa system, introducing streamlined processing that will reduce wait times and improve the experience for international students.
          </p>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Major Changes</h3>
          <ul class="list-disc list-inside space-y-2 text-gray-700">
            <li>Reduced processing times by up to 30%</li>
            <li>Digital-first application process</li>
            <li>Enhanced English language pathways</li>
            <li>Simplified document requirements</li>
            <li>Extended work rights for certain programs</li>
          </ul>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Impact on Students</h3>
          <p class="text-gray-700 leading-relaxed">
            International students will benefit from faster decision-making, clearer communication throughout the process, and more flexible work arrangements that support their studies.
          </p>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Effective Date</h3>
          <p class="text-gray-700 leading-relaxed">
            These changes take effect from March 1, 2024, and apply to all new visa applications. Current visa holders will also benefit from some of the new work provisions.
          </p>
        </div>
      `,
      image: "/api/placeholder/600/300",
      author: "Australia Immigration",
      readTime: "6 min read",
    },
    {
      id: 4,
      category: "Scholarships",
      categoryColor: "bg-green-100 text-green-600",
      time: "3 hours ago",
      title: "New $50M Scholarship Program Launched for International Students",
      description:
        "Major universities across Canada announce expanded scholarship opportunities for students from developing countries.",
      readMore: "Read More →",
      fullContent: `
        <div class="space-y-4">
          <p class="text-gray-700 leading-relaxed">
            Canadian universities have collectively announced a transformative $50 million scholarship program designed to increase accessibility for international students from developing nations, representing the largest collaborative funding initiative in Canadian higher education history.
          </p>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Program Details</h3>
          <ul class="list-disc list-inside space-y-2 text-gray-700">
            <li>$50 million total funding pool</li>
            <li>2,500 scholarships available annually</li>
            <li>Full tuition coverage plus living allowance</li>
            <li>Priority for developing countries</li>
            <li>Research and undergraduate programs included</li>
          </ul>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Participating Universities</h3>
          <p class="text-gray-700 leading-relaxed">
            University of Toronto, McGill University, UBC, and 20+ other institutions are participating, offering opportunities across all major academic disciplines.
          </p>
        </div>
      `,
      image: "/api/placeholder/600/300",
      author: "Canadian Education Council",
      readTime: "4 min read",
    },
    {
      id: 5,
      category: "Test Updates",
      categoryColor: "bg-cyan-100 text-cyan-600",
      time: "4 hours ago",
      title: "IELTS Introduces New Computer-Based Speaking Test",
      description:
        "British Council announces pilot program for AI-assisted IELTS speaking tests, offering more flexible scheduling options.",
      readMore: "Read More →",
      fullContent: `
        <div class="space-y-4">
          <p class="text-gray-700 leading-relaxed">
            The British Council has launched an innovative pilot program introducing AI-assisted computer-based speaking tests for IELTS, revolutionizing how students can access and complete their English proficiency assessments.
          </p>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">New Features</h3>
          <ul class="list-disc list-inside space-y-2 text-gray-700">
            <li>24/7 test availability</li>
            <li>AI-powered conversation simulation</li>
            <li>Instant preliminary scoring</li>
            <li>More flexible scheduling options</li>
            <li>Reduced test anxiety environment</li>
          </ul>
          
          <h3 class="text-lg font-semibold text-gray-900 mt-6">Pilot Program</h3>
          <p class="text-gray-700 leading-relaxed">
            Initially launching in 15 countries, with global rollout planned for late 2024. Traditional face-to-face speaking tests remain available.
          </p>
        </div>
      `,
      image: "/api/placeholder/600/300",
      author: "British Council",
      readTime: "3 min read",
    },
  ];

  const upcomingSeminars = [
    {
      title: "Study in Australia - Information Session",
      description:
        "Learn about Australian universities, visa requirements, and scholarship opportunities. Meet with university representatives.",
      date: "March 15, 2024",
      time: "2:00 PM - 5:00 PM",
      location: "DTR Office, Barangaroo",
      buttonText: "Book Seat",
      buttonColor: "bg-teal-500 hover:bg-teal-600",
    },
    {
      title: "IELTS Preparation Workshop",
      description:
        "Intensive IELTS preparation workshop covering all four skills with expert trainers and practice tests.",
      date: "March 28, 2024",
      time: "10:00 AM - 4:00 PM",
      location: "Online Webinar",
      buttonText: "Register Now",
      buttonColor: "bg-teal-500 hover:bg-teal-600",
    },
    {
      title: "Canada Study Visa Seminar",
      description:
        "Complete guide to Canadian student visa application process, requirements, and tips for success.",
      date: "April 10, 2024",
      time: "3:00 PM - 6:00 PM",
      location: "DTR Office, Barangaroo",
      buttonText: "Book Seat",
      buttonColor: "bg-teal-500 hover:bg-teal-600",
    },
  ];

  const pastEvents = [
    {
      title: "UK Universities Fair 2024",
      description:
        "February 2024 - Representatives from 25+ UK universities met with prospective students for direct admissions.",
      actionText: "View Recordings →",
      actionColor: "text-teal-500 hover:text-teal-600",
    },
    {
      title: "Scholarship Success Workshop",
      description:
        "January 2024 - Intensive workshop on scholarship applications with tips from successful recipients.",
      actionText: "Download Guide →",
      actionColor: "text-teal-500 hover:text-teal-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        {/* Hero Section */}
        <div
          className={`relative overflow-hidden text-white ${
            isMobile ? "h-[40vh] pt-20 mt-[40px]" : "h-[45vh] pt-32 mt-[100px]"
          } bg-cover bg-center bg-gradient-to-br from-teal-600 via-teal-500 to-green-500`}
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(6, 182, 212, 0.0) 0%, rgba(14, 165, 233, 0.0) 100%), url(${heroImage})`,
          }}
        >
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-600/80 to-green-600/80"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <div className="flex items-center justify-center mb-6">
              <h1 className="text-5xl font-bold"> Events & News</h1>
            </div>
            <p className="text-xl text-teal-100 max-w-4xl mx-auto leading-relaxed">
              Stay updated with the latest education news and join our seminars
              and workshops for study abroad guidance.
            </p>
          </div>
        </div>

        {/* Today's Education News */}
        <div className="py-8 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Latest Education News
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsItems.map((news) => (
                <Card
                  key={news.id}
                  className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  {/*<div className="aspect-video bg-gradient-to-br from-teal-50 to-blue-50 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-blue-500/10"></div>
                    <div className="absolute top-4 left-4">
                      <Badge className={`${news.categoryColor} font-medium`}>
                        {news.category}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="text-xs text-gray-600 bg-white/80 px-2 py-1 rounded-full">
                        {news.time}
                      </span>
                    </div>
                  </div>*/}
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-teal-600 transition-colors">
                      {news.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {news.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span>{news.author}</span>
                        <span>•</span>
                        <span>{news.readTime}</span>
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-teal-600 border-teal-200 hover:bg-teal-50 hover:text-black hover:border-teal-300"
                            onClick={() => setSelectedArticle(news)}
                          >
                            Read More
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <div className="flex items-center justify-between mb-4">
                              <Badge
                                className={`${news.categoryColor} font-medium`}
                              >
                                {news.category}
                              </Badge>
                              <span className="text-sm text-gray-500">
                                {news.time}
                              </span>
                            </div>
                            <DialogTitle className="text-2xl font-bold text-gray-900 mb-4">
                              {news.title}
                            </DialogTitle>
                            <div className="flex items-center space-x-4 mb-6 text-sm text-gray-600">
                              <span>By {news.author}</span>
                              <span>•</span>
                              <span>{news.readTime}</span>
                            </div>
                          </DialogHeader>
                          <div
                            className="prose prose-lg max-w-none"
                            dangerouslySetInnerHTML={{
                              __html: news.fullContent,
                            }}
                          />
                          {/*<div className="flex justify-end space-x-2 mt-6 pt-6 border-t">
                            <Button variant="outline">
                              <Share2 className="h-4 w-4 mr-2" />
                              Share Article
                            </Button>
                            <Button>
                              <ExternalLink className="h-4 w-4 mr-2" />
                              View Source
                            </Button>
                          </div>*/}
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Seminars & Workshops */}
        {/*<div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Upcoming Seminars & Workshops
            </h2>
            <div className="space-y-6">
              {upcomingSeminars.map((seminar, index) => (
                <Card
                  key={index}
                  className="bg-white border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {seminar.title}
                        </h3>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                          {seminar.description}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-500">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            {seminar.date}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2" />
                            {seminar.time}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" />
                            {seminar.location}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 lg:mt-0 lg:ml-6">
                        <Button
                          className={`${seminar.buttonColor} text-white px-6 py-2`}
                        >
                          {seminar.buttonText}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>*/}

        {/* Past Events */}
        {/* <div className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Past Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pastEvents.map((event, index) => (
                <Card
                  key={index}
                  className="bg-white border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">
                      {event.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {event.description}
                    </p>
                    <a
                      href="#"
                      className={`${event.actionColor} font-medium text-sm inline-flex items-center`}
                    >
                      {event.actionText}
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>*/}

        {/* Newsletter Subscription */}
        {/*<div className="py-16 bg-teal-500">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Stay Updated with Study Abroad News</h2>
            <p className="text-xl text-teal-100 mb-8">
              Subscribe to our newsletter for the latest education news, visa updates, and seminar announcements.
            </p>
            <Button className="bg-white text-teal-600 hover:bg-teal-50 font-semibold px-8 py-3">
              Subscribe Now
            </Button>
          </div>
        </div>*/}
      </main>
      <Footer />
    </div>
  );
}
