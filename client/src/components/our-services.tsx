import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, FileText, Plane, Trophy, BookOpen, Home, Check } from "lucide-react";

interface Service {
  id: number;
  title: string;
  description: string;
  icon: any;
  bgColor: string;
  features: string[];
}

const services: Service[] = [
  {
    id: 1,
    title: "University Selection",
    description: "Expert guidance to choose the right university based on your profile, preferences, and career goals.",
    icon: GraduationCap,
    bgColor: "bg-blue-50",
    features: [
      "Profile assessment",
      "University matching", 
      "Program recommendations"
    ]
  },
  {
    id: 2,
    title: "Application Assistance",
    description: "Complete support for your university applications, from documents to submission.",
    icon: FileText,
    bgColor: "bg-green-50",
    features: [
      "Document preparation",
      "Essay writing support",
      "Application review"
    ]
  },
  {
    id: 3,
    title: "Visa Support",
    description: "End-to-end visa assistance to ensure smooth approval and travel preparation.",
    icon: Plane,
    bgColor: "bg-purple-50",
    features: [
      "Visa documentation",
      "Interview preparation",
      "Travel guidance"
    ]
  },
  {
    id: 4,
    title: "Scholarship Guidance",
    description: "Help you find and apply for scholarships to reduce your education costs.",
    icon: Trophy,
    bgColor: "bg-orange-50",
    features: [
      "Scholarship search",
      "Application support",
      "Financial planning"
    ]
  },
  {
    id: 5,
    title: "Test Preparation",
    description: "Comprehensive preparation for IELTS, TOEFL, GRE, GMAT, and other required tests.",
    icon: BookOpen,
    bgColor: "bg-pink-50",
    features: [
      "Practice tests",
      "Study materials",
      "Expert coaching"
    ]
  },
  {
    id: 6,
    title: "Pre-Departure Support",
    description: "Complete preparation for your journey including accommodation and cultural orientation.",
    icon: Home,
    bgColor: "bg-teal-50",
    features: [
      "Accommodation assistance",
      "Cultural orientation",
      "Travel arrangements"
    ]
  }
];

export default function OurServices() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      services.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => [...prev, index]);
        }, index * 150);
      });
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
    const IconComponent = service.icon;
    const isHovered = hoveredService === service.id;
    const isVisible = visibleCards.includes(index);

    return (
      <div
        className="group"
        onMouseEnter={() => setHoveredService(service.id)}
        onMouseLeave={() => setHoveredService(null)}
      >
        <Card 
          className={`
            ${service.bgColor} border-0 h-full cursor-pointer relative overflow-hidden
            transition-all duration-700 ease-out transform
            hover:shadow-2xl hover:-translate-y-1 sm:hover:-translate-y-2 lg:hover:-translate-y-3 hover:scale-105
            ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}
          `}
        >
          <CardContent className="p-4 sm:p-6 lg:p-8">
            {/* Icon */}
            <div className={`
              w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 lg:mb-6
              transition-all duration-300
              ${isHovered ? 'bg-white shadow-lg scale-110' : 'bg-white/60'}
            `}>
              <IconComponent className={`
                w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 transition-all duration-300
                ${service.id === 1 ? 'text-blue-600' : 
                  service.id === 2 ? 'text-green-600' :
                  service.id === 3 ? 'text-purple-600' :
                  service.id === 4 ? 'text-orange-600' :
                  service.id === 5 ? 'text-pink-600' :
                  'text-teal-600'}
                ${isHovered ? 'scale-110' : ''}
              `} />
            </div>

            {/* Content */}
            <div className="space-y-3 sm:space-y-4">
              <h3 className={`
                text-lg sm:text-xl font-bold transition-all duration-300
                ${service.id === 1 ? 'text-blue-800' : 
                  service.id === 2 ? 'text-green-800' :
                  service.id === 3 ? 'text-purple-800' :
                  service.id === 4 ? 'text-orange-800' :
                  service.id === 5 ? 'text-pink-800' :
                  'text-teal-800'}
                ${isHovered ? 'scale-105' : ''}
              `}>
                {service.title}
              </h3>
              
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Features List */}
              <div className="space-y-1 sm:space-y-2 pt-2">
                {service.features.map((feature, idx) => (
                  <div 
                    key={idx}
                    className={`
                      flex items-center gap-2 text-xs sm:text-sm transition-all duration-300
                      ${isHovered ? 'translate-x-1' : ''}
                    `}
                    style={{
                      transitionDelay: `${idx * 50}ms`
                    }}
                  >
                    <Check className={`
                      w-3 h-3 sm:w-4 sm:h-4 transition-all duration-300 flex-shrink-0
                      ${service.id === 1 ? 'text-blue-600' : 
                        service.id === 2 ? 'text-green-600' :
                        service.id === 3 ? 'text-purple-600' :
                        service.id === 4 ? 'text-orange-600' :
                        service.id === 5 ? 'text-pink-600' :
                        'text-teal-600'}
                      ${isHovered ? 'scale-110' : ''}
                    `} />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hover Effect Overlay - Removed blur */}
            <div className={`
              absolute inset-0 rounded-lg transition-all duration-300
              ${isHovered ? 'bg-transparent' : 'bg-transparent'}
            `} />
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <section className="py-4 sm:py-6 lg:py-8 bg-gradient-to-br from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
            Our Services
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-3xl mx-auto px-2">
            Comprehensive support for your study abroad journey
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8 sm:mt-12 lg:mt-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 lg:gap-8 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-xl max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-blue-600">15+</div>
              <div className="text-xs sm:text-sm text-gray-600">Years Experience</div>
            </div>
            <div className="hidden sm:block w-px h-8 sm:h-10 lg:h-12 bg-gray-200"></div>
            <div className="sm:hidden w-full h-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-600">10,000+</div>
              <div className="text-xs sm:text-sm text-gray-600">Students Served</div>
            </div>
            <div className="hidden sm:block w-px h-8 sm:h-10 lg:h-12 bg-gray-200"></div>
            <div className="sm:hidden w-full h-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-purple-600">98%</div>
              <div className="text-xs sm:text-sm text-gray-600">Success Rate</div>
            </div>
            <div className="hidden sm:block w-px h-8 sm:h-10 lg:h-12 bg-gray-200"></div>
            <div className="sm:hidden w-full h-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-orange-600">50+</div>
              <div className="text-xs sm:text-sm text-gray-600">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}