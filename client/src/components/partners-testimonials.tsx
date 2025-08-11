import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, User, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Testimonial {
  name: string;
  position: string;
  company: string;
  content: string;
  duration: string;
  category: "expert" | "student" | "partner";
}

const testimonials: Testimonial[] = [
  // Expert Team
  {
    name: "Ananya Patel",
    position: "University Selection Expert",
    company: "Harvard University, USA",
    content:
      "With 15 years of experience in international education, I'll guide you through the university selection process and help you find the perfect match for your academic goals.",
    duration: "3:45 min",
    category: "expert",
  },
  {
    name: "Dr. Sarah Johnson",
    position: "Visa Consultant",
    company: "Oxford University, UK",
    content:
      "Our comprehensive visa guidance ensures 98% success rate. I specialize in helping students navigate complex visa requirements with confidence.",
    duration: "4:20 min",
    category: "expert",
  },
  {
    name: "Michael Chen",
    position: "Migration Specialist",
    company: "University of Toronto, Canada",
    content:
      "From student visas to permanent residency, I provide end-to-end migration solutions tailored to your unique circumstances.",
    duration: "5:10 min",
    category: "expert",
  },

  // Student Success Stories
  {
    name: "Priya Sharma",
    position: "Computer Science Graduate",
    company: "MIT, USA",
    content:
      "Thanks to their expert guidance, I secured admission to MIT with a full scholarship. The personalized support throughout the application process was invaluable.",
    duration: "2:30 min",
    category: "student",
  },
  {
    name: "Ahmed Al-Rahman",
    position: "Medical Student",
    company: "University of Melbourne, Australia",
    content:
      "Their team helped me fulfill my dream of studying medicine abroad. The visa process was seamless and stress-free with their professional assistance.",
    duration: "3:15 min",
    category: "student",
  },
  {
    name: "Elena Rodriguez",
    position: "Business Administration",
    company: "London School of Economics, UK",
    content:
      "From course selection to visa approval, they supported me every step of the way. I'm now pursuing my MBA at one of the world's top universities.",
    duration: "4:05 min",
    category: "student",
  },

  // Partners
  {
    name: "Prof. David Wilson",
    position: "International Relations Director",
    company: "Stanford University, USA",
    content:
      "We've partnered with them for over 5 years. Their students are well-prepared and consistently demonstrate exceptional academic performance.",
    duration: "3:55 min",
    category: "partner",
  },
  {
    name: "Dr. Emma Thompson",
    position: "Admissions Officer",
    company: "Cambridge University, UK",
    content:
      "The quality of applications we receive through their services is outstanding. They truly understand what top universities are looking for.",
    duration: "4:30 min",
    category: "partner",
  },
  {
    name: "Prof. Lisa Zhang",
    position: "Dean of International Students",
    company: "University of Sydney, Australia",
    content:
      "Their comprehensive preparation ensures students are ready for the challenges of international education. We highly value this partnership.",
    duration: "3:40 min",
    category: "partner",
  },
];

const categories = [
  {
    id: "expert",
    name: "Our Expert Team",
    color: "bg-teal-500",
    textColor: "text-white",
  },
  {
    id: "student",
    name: "Student Success Stories",
    color: "bg-teal-500",
    textColor: "text-white",
  },
  {
    id: "partner",
    name: "Our partners",
    color: "bg-teal-500",
    textColor: "text-white",
  },
];

export default function PartnersTestimonials() {
  const [activeCategory, setActiveCategory] = useState<
    "expert" | "student" | "partner"
  >("expert");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const filteredTestimonials = testimonials.filter(
    (t) => t.category === activeCategory,
  );

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % filteredTestimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, filteredTestimonials.length]);

  // Reset slide when category changes
  useEffect(() => {
    setCurrentSlide(0);
  }, [activeCategory]);

  const handleCategoryChange = (category: "expert" | "student" | "partner") => {
    setActiveCategory(category);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % filteredTestimonials.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) =>
        (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length,
    );
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const currentTestimonial = filteredTestimonials[currentSlide];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white bg-teal-600 px-8 py-4 inline-block rounded-lg mb-8">
            Here is what our partners and universities say
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-0 rounded-lg overflow-hidden shadow-lg">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() =>
                  handleCategoryChange(
                    category.id as "expert" | "student" | "partner",
                  )
                }
                className={`px-8 py-4 font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? `${category.color} ${category.textColor} transform scale-105`
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials Slider */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>

          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-16">
            {filteredTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 shadow-lg transition-all duration-500 ${
                  index === currentSlide
                    ? "transform scale-105 border-2 border-teal-400 shadow-2xl"
                    : "opacity-75"
                }`}
              >
                {/* Video Icon Placeholder */}
                <div className="flex justify-center mb-6">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-16 h-16 text-teal-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>

                {/* Profile */}
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mr-3">
                    <User className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.company}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  "{testimonial.content}"
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    <span>{testimonial.position}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{testimonial.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {filteredTestimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide ? "bg-teal-500" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
