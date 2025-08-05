import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Aisha Patel",
    university: "Oxford University, UK",
    avatar: "A",
    avatarColor: "bg-purple-500",
    rating: 5,
    text: "I never thought I could get into Oxford! DTR's personalized approach helped me craft the perfect application. Their support was invaluable throughout the entire journey."
  },
  {
    id: 2,
    name: "David Kim",
    university: "MIT, United States",
    avatar: "D",
    avatarColor: "bg-red-500",
    rating: 5,
    text: "Getting into MIT seemed impossible, but DTR's expert guidance made it happen. They helped me showcase my strengths and navigate the competitive application process."
  },
  {
    id: 3,
    name: "Lisa Rodriguez",
    university: "TU Munich, Germany",
    avatar: "L",
    avatarColor: "bg-orange-500",
    rating: 5,
    text: "Studying engineering in Germany was my dream. DTR not only helped with applications but also prepared me for the cultural transition. Excellent service!"
  },
  {
    id: 4,
    name: "Raj Sharma",
    university: "University of Tokyo, Japan",
    avatar: "R",
    avatarColor: "bg-teal-500",
    rating: 5,
    text: "They understood my passion for robotics and matched me perfectly with Tokyo University. Their knowledge of international programs is exceptional!"
  },
  {
    id: 5,
    name: "Sarah Johnson",
    university: "University of Melbourne, Australia",
    avatar: "S",
    avatarColor: "bg-blue-500",
    rating: 5,
    text: "DTR Consultancy made studying in Australia a reality. Their guidance through the entire process was amazing and I was accepted to my dream university!"
  }
];

export default function StudentTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000); // Resume auto-play after 10 seconds
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Real experiences from students who achieved their dreams
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Main Carousel Container */}
          <div className="relative overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                  <Card className="max-w-4xl mx-auto bg-white shadow-xl border-0">
                    <CardContent className="p-8 md:p-12">
                      <div className="flex flex-col md:flex-row items-center gap-8">
                        {/* Avatar and Info */}
                        <div className="flex-shrink-0 text-center">
                          <div className={`w-20 h-20 ${testimonial.avatarColor} rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto`}>
                            {testimonial.avatar}
                          </div>
                          <h3 className="font-bold text-lg text-gray-900 mb-1">
                            {testimonial.name}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            {testimonial.university}
                          </p>
                          <div className="flex justify-center gap-1">
                            {renderStars(testimonial.rating)}
                          </div>
                        </div>

                        {/* Testimonial Text */}
                        <div className="flex-1">
                          <div className="relative">
                            <div className="text-6xl text-blue-100 absolute -top-4 -left-2 font-serif">"</div>
                            <p className="text-lg text-gray-700 leading-relaxed italic relative z-10 pl-8">
                              {testimonial.text}
                            </p>
                            <div className="text-6xl text-blue-100 absolute -bottom-8 right-4 font-serif rotate-180">"</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl border-2 z-10"
            onClick={goToPrevious}
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl border-2 z-10"
            onClick={goToNext}
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-8 gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-blue-600 w-8' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-blue-600">4.9/5</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-green-600">2,500+</div>
            <div className="text-sm text-gray-600">Happy Students</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-purple-600">95%+</div>
            <div className="text-sm text-gray-600">Recommendation Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}