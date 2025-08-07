import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, BookOpen, FileText } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";

// Country data based on the provided images
const countries = [
  {
    code: "AU",
    name: "Australia",
    tuitionFee: "$25,000 - $45,000 AUD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 79+",
    keyBenefits: [
      "Post-study work visa up to 4 years",
      "High quality of life and safety"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "CA",
    name: "Canada", 
    tuitionFee: "$15,000 - $35,000 CAD/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 86+",
    keyBenefits: [
      "Pathway to permanent residency",
      "Affordable tuition compared to US/UK"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "CN",
    name: "China",
    tuitionFee: "$3,000 - $10,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 80+ (for English programs)",
    keyBenefits: [
      "Very affordable tuition and living costs",
      "World's second largest economy"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "DK",
    name: "Denmark",
    tuitionFee: "Free for EU students, $15,000-20,000 EUR/year for non-EU",
    englishRequirement: "IELTS 6.5+ or TOEFL 83+",
    keyBenefits: [
      "High quality of life and happiness index",
      "Strong focus on sustainability and innovation"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "AE",
    name: "Dubai",
    tuitionFee: "$15,000 - $25,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Tax-free income and lifestyle",
      "Gateway between East and West"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "FR",
    name: "France",
    tuitionFee: "$3,000 - $15,000 EUR/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+ (for English programs)",
    keyBenefits: [
      "Rich cultural heritage and arts",
      "Affordable education with excellent quality"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "DE",
    name: "Germany",
    tuitionFee: "Free for public universities, $20,000 EUR/year for private",
    englishRequirement: "IELTS 6.5+ or TOEFL 87+",
    keyBenefits: [
      "Free education at public universities",
      "Europe's strongest economy"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "HU",
    name: "Hungary",
    tuitionFee: "$4,000 - $12,000 EUR/year",
    englishRequirement: "IELTS 5.5+ or TOEFL 72+",
    keyBenefits: [
      "Affordable tuition and living costs",
      "Gateway to European Union"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "IN",
    name: "India",
    tuitionFee: "$2,000 - $8,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+ (varies by institution)",
    keyBenefits: [
      "Very affordable education costs",
      "Strong IT and engineering programs"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "JP",
    name: "Japan",
    tuitionFee: "$8,000 - $15,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+ (for English programs)",
    keyBenefits: [
      "World leader in technology and innovation",
      "Unique blend of traditional and modern culture"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "MY",
    name: "Malaysia",
    tuitionFee: "$3,000 - $8,000 USD/year",
    englishRequirement: "IELTS 5.5+ or TOEFL 72+",
    keyBenefits: [
      "Very affordable tuition and living costs",
      "English-taught programs widely available"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "NZ",
    name: "New Zealand",
    tuitionFee: "$20,000 - $45,000 NZD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Stunning natural beauty and outdoor lifestyle",
      "High quality of life and safety"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "NO",
    name: "Norway",
    tuitionFee: "Free for all students at public universities",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Completely free education for all",
      "World's highest living standards"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "PL",
    name: "Poland",
    tuitionFee: "$2,000 - $8,000 EUR/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Very affordable tuition and living costs",
      "Rich history and cultural heritage"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "QA",
    name: "Qatar",
    tuitionFee: "$15,000 - $30,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Tax-free income and top salaries",
      "World-class facilities and infrastructure"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1539650116574-75c0c6d8da96?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "KR",
    name: "South Korea",
    tuitionFee: "$6,000 - $12,000 USD/year",
    englishRequirement: "IELTS 6.0+ or TOEFL 79+",
    keyBenefits: [
      "Advanced technology and innovation hub",
      "Rich cultural heritage and K-culture"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "SE",
    name: "Sweden",
    tuitionFee: "Free for EU students, $15,000-20,000 EUR/year for non-EU",
    englishRequirement: "IELTS 6.5+ or TOEFL 90+",
    keyBenefits: [
      "High quality of life and innovation",
      "Strong focus on sustainability"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=500&h=300&fit=crop&auto=format"
  },
  {
    code: "GB",
    name: "UK",
    tuitionFee: "$25,000 - $45,000 GBP/year",
    englishRequirement: "IELTS 6.5+ or TOEFL 87+",
    keyBenefits: [
      "World's most prestigious universities",
      "Rich academic and cultural heritage"
    ],
    backgroundImage: "https://images.unsplash.com/photo-1520637736862-4d197d17c90a?w=500&h=300&fit=crop&auto=format"
  }
];

// Related articles data
const relatedArticles = [
  {
    id: 1,
    category: "VISA UPDATES",
    title: "Australia Announces New Post-Study Work Visa Extensions for International Students",
    description: "The Australian government has extended post-study work visa durations for graduates in key sectors including healthcare, engineering, and education, providing more opportunities for international students.",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400&h=250&fit=crop&auto=format",
    readTime: "3 min read",
    timeAgo: "19 months ago",
    isLive: true,
    country: "Australia"
  },
  {
    id: 2,
    category: "POLICY CHANGES", 
    title: "Canada Increases International Student Intake Limits for 2024",
    description: "Immigration, Refugees and Citizenship Canada (IRCC) has announced increased intake limits for international students, with priority given to French-speaking applicants and those in healthcare programs.",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?w=400&h=250&fit=crop&auto=format",
    readTime: "4 min read",
    timeAgo: "19 months ago",
    isLive: true,
    country: "Canada"
  },
  {
    id: 3,
    category: "SCHOLARSHIPS",
    title: "UK Universities Launch New Scholarship Programs Worth £50 Million",
    description: "Leading UK universities have announced comprehensive scholarship programs targeting international students from developing countries, covering tuition fees and living expenses.",
    image: "https://images.unsplash.com/photo-1520637736862-4d197d17c90a?w=400&h=250&fit=crop&auto=format",
    readTime: "5 min read",
    timeAgo: "19 months ago",
    isLive: false,
    country: "UK"
  },
  {
    id: 4,
    category: "EDUCATION TRENDS",
    title: "Australian Universities Partner with Tech Giants for AI Research Programs",
    description: "Major Australian universities announce partnerships with leading tech companies to offer specialized AI and machine learning programs with guaranteed internships.",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=400&h=250&fit=crop&auto=format",
    readTime: "5 min read",
    timeAgo: "19 months ago",
    isLive: false,
    country: "Australia"
  }
];

const countryTabs = ["All Countries", "Australia", "Canada", "UK", "US", "Germany", "France"];

export default function StudyDestinations() {
  const [activeTab, setActiveTab] = useState("All Countries");

  const filteredArticles = activeTab === "All Countries" 
    ? relatedArticles 
    : relatedArticles.filter(article => article.country === activeTab);

  // Function to get country-specific routes
  const getCountryRoute = (countryCode: string) => {
    const routes: Record<string, string> = {
      'AU': '/australia-universities',
      'CA': '/canada-universities', 
      'GB': '/uk-universities',
      'US': '/usa-university',
      'DE': '/germany-universities',
      'FR': '/universities',
      'CN': '/universities',
      'DK': '/universities',
      'AE': '/universities',
      'HU': '/universities',
      'IN': '/universities',
      'JP': '/universities',
      'MY': '/universities',
      'NZ': '/universities',
      'NO': '/universities',
      'PL': '/universities',
      'QA': '/universities',
      'KR': '/universities',
      'SE': '/universities'
    };
    return routes[countryCode] || '/universities';
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-blue-900 to-purple-900 overflow-hidden mt-20">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=400&fit=crop&auto=format')"
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <div className="text-center text-white">
            <p className="text-sm font-medium mb-2 tracking-wide">DTR CONSULTATION / STUDY ABROAD</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Study abroad destinations
            </h1>
            <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
              Learn more about exciting places where you can study.
            </p>
            <Link href="/contact">
              <Button className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2 rounded-lg">
                <Phone className="w-4 h-4 mr-2" />
                Contact DTR
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            At DTR Consultation, we connect ambitious students with world-class educational opportunities across the globe.
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto mb-8">
            Every student has unique aspirations and preferences when it comes to their international education journey. Whether you're seeking cutting-edge research facilities, vibrant cultural experiences, or specific career pathways, we're here to guide you toward the perfect academic destination that aligns with your goals and dreams.
          </p>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Nineteen world-class destinations
          </h3>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover exceptional educational opportunities across diverse cultures and innovative learning environments!
          </p>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((country) => (
              <Card 
                key={country.code}
                className="group relative overflow-hidden rounded-xl border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-80"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundImage: `url('${country.backgroundImage}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
                
                {/* Content */}
                <CardContent className="relative h-full flex flex-col justify-between p-6 text-white">
                  {/* Top section */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1">
                        <span className="text-2xl font-bold">{country.code}</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{country.name}</h3>
                  </div>

                  {/* Middle section - Requirements and Benefits */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center mb-1">
                        <span className="text-yellow-400 mr-2">💰</span>
                        <span className="text-sm font-medium">Tuition Fee</span>
                      </div>
                      <p className="text-sm opacity-90">{country.tuitionFee}</p>
                    </div>
                    
                    <div>
                      <div className="flex items-center mb-1">
                        <span className="text-yellow-400 mr-2">📚</span>
                        <span className="text-sm font-medium">English Requirement</span>
                      </div>
                      <p className="text-sm opacity-90">{country.englishRequirement}</p>
                    </div>

                    <div>
                      <div className="flex items-center mb-2">
                        <span className="text-yellow-400 mr-2">⭐</span>
                        <span className="text-sm font-medium">Key Benefits</span>
                      </div>
                      <ul className="space-y-1">
                        {country.keyBenefits.map((benefit, index) => (
                          <li key={index} className="text-sm opacity-90 flex items-start">
                            <span className="text-green-400 mr-2 mt-1">•</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom section - Action buttons */}
                  <div className="flex gap-3 mt-4">
                    <Link href={getCountryRoute(country.code)} className="flex-1">
                      <Button className="w-full bg-teal-500 hover:bg-teal-600 text-white text-sm py-2">
                        Learn More
                      </Button>
                    </Link>
                    <Link href="/student-application" className="flex-1">
                      <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-gray-900 text-sm py-2">
                        Apply Now
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Related Articles Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-gray-600 mr-3" />
              <h2 className="text-3xl font-bold text-gray-900">Related Articles</h2>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest education news, policy changes, and opportunities from around the world. Our curated articles help you make informed decisions about your international education journey.
            </p>
          </div>

          {/* Article Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {countryTabs.map((tab) => (
              <Button
                key={tab}
                onClick={() => setActiveTab(tab)}
                variant={activeTab === tab ? "default" : "outline"}
                className={`px-4 py-2 rounded-full text-sm ${
                  activeTab === tab 
                    ? "bg-teal-500 text-white hover:bg-teal-600" 
                    : "border-gray-300 text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab}
              </Button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <Card key={article.id} className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {article.isLive && (
                      <Badge className="bg-red-500 text-white text-xs px-2 py-1">
                        🔴 LIVE • {article.country}
                      </Badge>
                    )}
                    {!article.isLive && (
                      <Badge className="bg-teal-500 text-white text-xs px-2 py-1">
                        {article.country}
                      </Badge>
                    )}
                  </div>
                  <div className="absolute top-3 right-3">
                    <Badge variant="secondary" className="bg-white/90 text-gray-700 text-xs">
                      {article.readTime}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <Badge className="bg-gray-100 text-gray-700 text-xs mb-3">
                    {article.category}
                  </Badge>
                  <p className="text-sm text-gray-500 mb-2">{article.timeAgo}</p>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {article.description}
                  </p>
                  <Link href="/events">
                    <Button 
                      variant="outline" 
                      className="text-teal-600 border-teal-600 hover:bg-teal-50 text-sm"
                    >
                      Read full article →
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-100 to-blue-100 rounded-full transform translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-100 to-pink-100 rounded-full transform -translate-x-12 translate-y-12"></div>
            
            <div className="relative">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                DTR can help you
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Enter your details and one of our expert counsellors will reach out to connect you to the right course, country, university — and even scholarships!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-3 rounded-lg">
                    <Phone className="w-4 h-4 mr-2" />
                    Enquire now
                  </Button>
                </Link>
                <Link href="/resources">
                  <Button variant="outline" className="border-teal-500 text-teal-600 hover:bg-teal-50 px-8 py-3 rounded-lg">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Download Guide
                  </Button>
                </Link>
              </div>
            </div>
            
            {/* Consultant Image - Right side */}
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 hidden lg:block">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&auto=format"
                  alt="DTR Consultant"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}