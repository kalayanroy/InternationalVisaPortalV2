import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Users, Heart, Shield, Star } from "lucide-react";

// Hero Section Component
const InsuranceHero = () => {
  return (
    <section className="bg-gradient-to-br from-teal-500 to-teal-600 text-white py-20 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-10 left-10 opacity-20">
        <Shield className="w-16 h-16" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-20">
        <Heart className="w-12 h-12" />
      </div>
      <div className="absolute top-20 right-20 opacity-10">
        <Users className="w-20 h-20" />
      </div>

      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          DTA Consultation
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 opacity-90">
          Student Insurance Services
        </h2>
        <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed">
          Comprehensive Overseas Student Health Cover for your educational journey in Australia
        </p>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold mb-2 text-teal-200">50K+</div>
            <div className="text-lg opacity-90">Students Covered</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold mb-2 text-teal-200">99.8%</div>
            <div className="text-lg opacity-90">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold mb-2 text-teal-200">24/7</div>
            <div className="text-lg opacity-90">Support Available</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
            Get Quote Now
          </Button>
          <Button className="border-2 border-white text-white hover:bg-white hover:text-teal-600 px-8 py-3 text-lg font-semibold">
            Contact Expert
          </Button>
        </div>
      </div>
    </section>
  );
};

// Trusted Universities Section
const TrustedUniversities = () => {
  const universities = [
    { name: "University of Sydney", icon: "🏛️" },
    { name: "Monash University", icon: "🎓" },
    { name: "UNSW Sydney", icon: "📚" },
    { name: "University of Melbourne", icon: "🏫" },
    { name: "ANU Canberra", icon: "🌟" }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Trusted by Leading Universities
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Official insurance partner for international students across Australia
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {universities.map((university, index) => (
            <div key={index} className="flex flex-col items-center group">
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {university.icon}
              </div>
              <div className="text-sm font-medium text-gray-700 text-center">
                {university.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Coverage Options Section
const CoverageOptions = () => {
  const coverageTypes = [
    {
      id: 1,
      title: "Singles Cover",
      description: "Covers the primary student visa holder only",
      icon: User,
      badge: "Most Popular",
      badgeColor: "bg-teal-500",
      borderColor: "border-teal-500"
    },
    {
      id: 2,
      title: "Couples/Dual Cover",
      description: "Covers student and partner, or student and dependent children",
      icon: Users,
      badge: "For Couples",
      badgeColor: "bg-gray-500",
      borderColor: "border-gray-300"
    },
    {
      id: 3,
      title: "Single Parent Cover",
      description: "Covers student and dependent children under 18",
      icon: Heart,
      badge: "Family Friendly",
      badgeColor: "bg-teal-500",
      borderColor: "border-teal-500"
    },
    {
      id: 4,
      title: "Family/Multi Cover",
      description: "Covers student, partner, and all dependent children under 18",
      icon: Shield,
      badge: "Complete Family",
      badgeColor: "bg-gray-500",
      borderColor: "border-gray-300"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Coverage Options
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coverageTypes.map((coverage) => {
            const IconComponent = coverage.icon;
            return (
              <Card 
                key={coverage.id} 
                className={`border-l-4 ${coverage.borderColor} hover:shadow-lg transition-all duration-300 group cursor-pointer`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-gray-100 group-hover:bg-teal-50 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-teal-600" />
                    </div>
                    <div className="flex-1">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white ${coverage.badgeColor} mb-2`}>
                        {coverage.badge}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {coverage.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {coverage.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Student Testimonials Section
const StudentTestimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Arjun Patel",
      university: "University of Sydney",
      avatar: "A",
      avatarColor: "bg-blue-500",
      rating: 5,
      testimonial: "DTA made getting OSHC so simple! The process was quick and the support team answered all my questions. I recommend for all international students."
    },
    {
      id: 2,
      name: "Maria Santos",
      university: "Monash University",
      avatar: "M",
      avatarColor: "bg-pink-500",
      rating: 5,
      testimonial: "Excellent service! They helped me compare different providers and saved me money. The payment process was secure and hassle-free."
    },
    {
      id: 3,
      name: "Li Wei",
      university: "University of Melbourne",
      avatar: "L",
      avatarColor: "bg-green-500",
      rating: 5,
      testimonial: "Professional and reliable service. They guided me through the entire process and made sure I had the right coverage for my family."
    }
  ];

  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, index) => (
      <Star 
        key={index} 
        className={`w-4 h-4 ${index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Real experiences from international students who chose DTA Consultation for their insurance needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-white hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-full ${testimonial.avatarColor} flex items-center justify-center text-white font-bold text-lg mr-4`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.university}</p>
                  </div>
                </div>

                <div className="flex mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                <p className="text-gray-700 italic leading-relaxed">
                  "{testimonial.testimonial}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// Main Insurance Page Component
export default function Insurance() {
  return (
    <div className="min-h-screen">
      <InsuranceHero />
      <TrustedUniversities />
      <CoverageOptions />
      <StudentTestimonials />
    </div>
  );
}