import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Info, ExternalLink, GraduationCap, Shield, Scale, Building2, Users, FileText, Search, Monitor, TrendingUp } from "lucide-react";

interface Partner {
  id: number;
  name: string;
  icon: any;
  category: string;
  url: string;
  description: string;
}

const partners: Partner[] = [
  // Education Partners
  { id: 1, name: "University Network", icon: GraduationCap, category: "education", url: "/universities", description: "Global university partnerships" },
  { id: 2, name: "Academic Alliance", icon: Users, category: "education", url: "/universities", description: "Academic collaboration network" },
  { id: 3, name: "Education Board", icon: Monitor, category: "education", url: "/universities", description: "Educational certification body" },
  { id: 4, name: "Research Institute", icon: Search, category: "education", url: "/universities", description: "Research and development center" },
  { id: 5, name: "Study Abroad", icon: FileText, category: "education", url: "/universities", description: "International study programs" },
  { id: 6, name: "Campus Global", icon: Building2, category: "education", url: "/universities", description: "Global campus network" },
  
  // Insurance Partners
  { id: 7, name: "Student Shield", icon: Shield, category: "insurance", url: "/services", description: "Student insurance coverage" },
  { id: 8, name: "Travel Guard", icon: Monitor, category: "insurance", url: "/services", description: "Travel insurance provider" },
  { id: 9, name: "Health Plus", icon: TrendingUp, category: "insurance", url: "/services", description: "Health insurance solutions" },
  { id: 10, name: "Visa Protect", icon: FileText, category: "insurance", url: "/services", description: "Visa protection services" },
  { id: 11, name: "Study Safe", icon: Users, category: "insurance", url: "/services", description: "Student safety insurance" },
  { id: 12, name: "Global Cover", icon: Search, category: "insurance", url: "/services", description: "Comprehensive coverage" },
  
  // Legal Partners
  { id: 13, name: "Immigration Law", icon: Scale, category: "legal", url: "/services", description: "Immigration legal services" },
  { id: 14, name: "Student Legal", icon: FileText, category: "legal", url: "/services", description: "Student legal assistance" },
  { id: 15, name: "Visa Experts", icon: Monitor, category: "legal", url: "/services", description: "Visa legal consultation" },
  { id: 16, name: "Education Law", icon: GraduationCap, category: "legal", url: "/services", description: "Education legal services" },
  { id: 17, name: "Legal Aid", icon: Building2, category: "legal", url: "/services", description: "Legal aid and support" },
  { id: 18, name: "Rights Protect", icon: Shield, category: "legal", url: "/services", description: "Rights protection services" }
];

export default function InstitutionalPartners() {
  const [activeCategory, setActiveCategory] = useState<string>("education");
  const [hoveredPartner, setHoveredPartner] = useState<number | null>(null);

  const categories = [
    { id: "education", name: "EDUCATION PARTNERS", color: "bg-gray-900" },
    { id: "insurance", name: "INSURANCE PARTNERS", color: "bg-gray-300" },
    { id: "legal", name: "LEGAL PARTNERS", color: "bg-gray-900" }
  ];

  const getPartnersForCategory = (category: string) => {
    return partners.filter(partner => partner.category === category);
  };

  const PartnerIcon = ({ partner, index }: { partner: Partner; index: number }) => {
    const IconComponent = partner.icon;
    
    return (
      <div
        className="relative group"
        onMouseEnter={() => setHoveredPartner(partner.id)}
        onMouseLeave={() => setHoveredPartner(null)}
      >
        <div 
          className={`
            w-20 h-20 rounded-full border-4 border-teal-600 bg-white
            flex items-center justify-center cursor-pointer
            transition-all duration-300 hover:scale-110 hover:shadow-lg
            animate-slide-in
          `}
          style={{
            animationDelay: `${index * 0.1}s`,
            animationFillMode: 'both'
          }}
        >
          <IconComponent className="w-8 h-8 text-teal-600" />
        </div>
        
        {/* Info Button - appears on hover */}
        {hoveredPartner === partner.id && (
          <div className="absolute -bottom-2 -right-2 animate-fade-in">
            <Button
              size="sm"
              onClick={() => window.location.href = partner.url}
              className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 p-0 shadow-lg"
            >
              <Info className="w-4 h-4" />
            </Button>
          </div>
        )}
        
        {/* Tooltip */}
        {hoveredPartner === partner.id && (
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 z-10 animate-fade-in">
            <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
              <div className="font-semibold">{partner.name}</div>
              <div className="text-gray-300">{partner.description}</div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const SlidingRow = ({ partners, direction = "left" }: { partners: Partner[]; direction?: "left" | "right" }) => (
    <div className="relative overflow-hidden py-4">
      <div 
        className={`flex gap-8 ${direction === "left" ? "animate-slide-left" : "animate-slide-right"}`}
        style={{
          width: `${partners.length * 120}px`
        }}
      >
        {/* Duplicate partners for continuous scroll */}
        {[...partners, ...partners].map((partner, index) => (
          <PartnerIcon 
            key={`${partner.id}-${index}`} 
            partner={partner} 
            index={index % partners.length}
          />
        ))}
      </div>
    </div>
  );

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            OUR PARTNERS
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Trusted partnerships that enhance your educational journey
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex gap-4 bg-white rounded-2xl p-2 shadow-lg">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300
                  ${activeCategory === category.id 
                    ? `${category.color} text-white shadow-lg transform scale-105` 
                    : 'bg-transparent text-gray-600 hover:bg-gray-100'
                  }
                `}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Partner Icons - Sliding Animation */}
        <div className="space-y-8">
          {activeCategory === "education" && (
            <>
              <SlidingRow partners={getPartnersForCategory("education").slice(0, 3)} direction="left" />
              <SlidingRow partners={getPartnersForCategory("education").slice(3, 6)} direction="right" />
            </>
          )}
          
          {activeCategory === "insurance" && (
            <>
              <SlidingRow partners={getPartnersForCategory("insurance").slice(0, 3)} direction="left" />
              <SlidingRow partners={getPartnersForCategory("insurance").slice(3, 6)} direction="right" />
            </>
          )}
          
          {activeCategory === "legal" && (
            <>
              <SlidingRow partners={getPartnersForCategory("legal").slice(0, 3)} direction="left" />
              <SlidingRow partners={getPartnersForCategory("legal").slice(3, 6)} direction="right" />
            </>
          )}
        </div>

        {/* Stats */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-8 bg-white rounded-2xl p-6 shadow-lg">
            <div className="text-center">
              <div className="text-3xl font-bold text-teal-600">500+</div>
              <div className="text-sm text-gray-600">Partner Institutions</div>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">50+</div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">15+</div>
              <div className="text-sm text-gray-600">Years Partnership</div>
            </div>
          </div>
        </div>
      </div>


    </section>
  );
}