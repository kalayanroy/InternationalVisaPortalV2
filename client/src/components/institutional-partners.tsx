import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Info,
  ExternalLink,
  GraduationCap,
  Shield,
  Scale,
  Building2,
  Users,
  FileText,
  Search,
  Monitor,
  TrendingUp,
} from "lucide-react";

interface Partner {
  id: number;
  name: string;
  icon?: any;
  imageUrl?: string;
  category: string;
  url: string;
  description: string;
}

const partners: Partner[] = [
  // Education Partners - Australian Universities
  {
    id: 1,
    name: "Central Queensland University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/8/8a/Central_Queensland_University_logo.svg/200px-Central_Queensland_University_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Leading Australian university",
  },
  {
    id: 2,
    name: "Charles Sturt University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/c/c7/Charles_Sturt_University_logo.svg/200px-Charles_Sturt_University_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Multi-campus Australian university",
  },
  {
    id: 3,
    name: "La Trobe University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/b/ba/La_Trobe_University_logo.svg/200px-La_Trobe_University_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Research-intensive university",
  },
  {
    id: 4,
    name: "Murdoch University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/1/1f/Murdoch_University_logo.svg/200px-Murdoch_University_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Innovation-focused institution",
  },
  {
    id: 5,
    name: "Queensland University of Technology",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/8/8a/Queensland_University_of_Technology_logo.svg/200px-Queensland_University_of_Technology_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Technology and innovation leader",
  },
  {
    id: 6,
    name: "Southern Cross University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/f/f4/Southern_Cross_University_logo.svg/200px-Southern_Cross_University_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Regional Australian university",
  },
  {
    id: 7,
    name: "Swinburne University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/c/c3/Swinburne_University_of_Technology_logo.svg/200px-Swinburne_University_of_Technology_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Technology and design focus",
  },
  {
    id: 8,
    name: "Torrens University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Torrens_University_Australia_logo.svg/200px-Torrens_University_Australia_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Private higher education",
  },
  {
    id: 9,
    name: "University of Canberra",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/c/c5/University_of_Canberra_logo.svg/200px-University_of_Canberra_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Capital city university",
  },
  {
    id: 10,
    name: "University of Sunshine Coast",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/d/d7/University_of_the_Sunshine_Coast_logo.svg/200px-University_of_the_Sunshine_Coast_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Coastal Queensland university",
  },
  {
    id: 11,
    name: "University of Tasmania",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/9/9f/University_of_Tasmania_logo.svg/200px-University_of_Tasmania_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Island state university",
  },
  {
    id: 12,
    name: "University of Western Australia",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/f/f4/University_of_Western_Australia_logo.svg/200px-University_of_Western_Australia_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Sandstone university",
  },
  {
    id: 13,
    name: "Victoria University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/f/f7/Victoria_University_%28Australia%29_logo.svg/200px-Victoria_University_%28Australia%29_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Melbourne-based university",
  },
  {
    id: 14,
    name: "Western Sydney University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/1/10/Western_Sydney_University_logo.svg/200px-Western_Sydney_University_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Greater Sydney region",
  },
  
  // Australian Colleges and Institutes
  {
    id: 15,
    name: "Academies Australasia Pty Limited (AAPoly)",
    imageUrl:
      "https://www.aapolytechnic.edu.au/wp-content/uploads/2021/02/AAPoly_Logo-1.png",
    category: "education",
    url: "/australia-universities",
    description: "Polytechnic education provider",
  },
  {
    id: 16,
    name: "ACFE (Australian College of Further Education)",
    imageUrl:
      "https://www.acfe.edu.au/wp-content/uploads/2020/06/ACFE-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Further education specialist",
  },
  {
    id: 17,
    name: "Acumen Institute of Further Education (AIFE)",
    imageUrl:
      "https://www.aife.edu.au/images/logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Professional training institute",
  },
  {
    id: 18,
    name: "Adelaide College of Technical Education",
    imageUrl:
      "https://www.acte.edu.au/wp-content/uploads/2019/08/ACTE-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Technical education provider",
  },
  {
    id: 19,
    name: "AHTS Training & Education",
    imageUrl:
      "https://www.ahts.edu.au/wp-content/uploads/2020/03/AHTS-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Training and education services",
  },
  {
    id: 20,
    name: "AIBI Higher Education",
    imageUrl:
      "https://www.aibi.edu.au/wp-content/uploads/2019/12/AIBI-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Higher education provider",
  },
  {
    id: 21,
    name: "AIBI (Australian Institute of Business & Technology)",
    imageUrl:
      "https://www.aibt.global/wp-content/uploads/2020/09/AIBT-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Business and technology institute",
  },
  {
    id: 22,
    name: "Asia Pacific International College (APIC)",
    imageUrl:
      "https://www.apicollege.edu.au/wp-content/uploads/2019/11/APIC-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "International college",
  },
  {
    id: 23,
    name: "Australian Institute of Engineering",
    imageUrl:
      "https://www.aie.edu.au/wp-content/uploads/2020/01/AIE-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Engineering education specialist",
  },
  {
    id: 24,
    name: "Kings Own Institute",
    imageUrl:
      "https://www.koi.edu.au/wp-content/uploads/2019/10/KOI-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Private higher education",
  },
  {
    id: 25,
    name: "National Training College of Australia",
    imageUrl:
      "https://www.ntca.edu.au/wp-content/uploads/2020/02/NTCA-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "National training provider",
  },
  {
    id: 26,
    name: "Southern Cross Higher Education (SCHE)",
    imageUrl:
      "https://www.sche.edu.au/wp-content/uploads/2019/12/SCHE-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Higher education specialist",
  },
  {
    id: 27,
    name: "STOTTS College",
    imageUrl:
      "https://www.stotts.edu.au/wp-content/uploads/2020/04/STOTTS-Logo.png",
    category: "education",
    url: "/australia-universities",
    description: "Vocational training college",
  },
  {
    id: 28,
    name: "TAFE NSW",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/TAFE_NSW_logo.svg/200px-TAFE_NSW_logo.svg.png",
    category: "education",
    url: "/australia-universities",
    description: "Technical and further education",
  },

  // Insurance Partners
  {
    id: 7,
    name: "Student Shield",
    icon: Shield,
    category: "insurance",
    url: "/services",
    description: "Student insurance coverage",
  },
  {
    id: 8,
    name: "Travel Guard",
    icon: Monitor,
    category: "insurance",
    url: "/services",
    description: "Travel insurance provider",
  },
  {
    id: 9,
    name: "Health Plus",
    icon: TrendingUp,
    category: "insurance",
    url: "/services",
    description: "Health insurance solutions",
  },
  {
    id: 10,
    name: "Visa Protect",
    icon: FileText,
    category: "insurance",
    url: "/services",
    description: "Visa protection services",
  },
  {
    id: 11,
    name: "Study Safe",
    icon: Users,
    category: "insurance",
    url: "/services",
    description: "Student safety insurance",
  },
  {
    id: 12,
    name: "Global Cover",
    icon: Search,
    category: "insurance",
    url: "/services",
    description: "Comprehensive coverage",
  },
  {
    id: 25,
    name: "Care Plus",
    icon: GraduationCap,
    category: "insurance",
    url: "/services",
    description: "Medical care insurance",
  },
  {
    id: 26,
    name: "Safety Net",
    icon: Building2,
    category: "insurance",
    url: "/services",
    description: "Emergency assistance",
  },
  {
    id: 27,
    name: "Secure Life",
    icon: Scale,
    category: "insurance",
    url: "/services",
    description: "Life insurance coverage",
  },
  {
    id: 28,
    name: "Travel Ease",
    icon: Info,
    category: "insurance",
    url: "/services",
    description: "Travel insurance solutions",
  },
  {
    id: 29,
    name: "Health Guard",
    icon: ExternalLink,
    category: "insurance",
    url: "/services",
    description: "Health protection plans",
  },
  {
    id: 30,
    name: "Student Care",
    icon: Monitor,
    category: "insurance",
    url: "/services",
    description: "Comprehensive student coverage",
  },

  // Legal Partners
  {
    id: 13,
    name: "Immigration Law",
    icon: Scale,
    category: "legal",
    url: "/services",
    description: "Immigration legal services",
  },
  {
    id: 14,
    name: "Student Legal",
    icon: FileText,
    category: "legal",
    url: "/services",
    description: "Student legal assistance",
  },
  {
    id: 15,
    name: "Visa Experts",
    icon: Monitor,
    category: "legal",
    url: "/services",
    description: "Visa legal consultation",
  },
  {
    id: 16,
    name: "Education Law",
    icon: GraduationCap,
    category: "legal",
    url: "/services",
    description: "Education legal services",
  },
  {
    id: 17,
    name: "Legal Aid",
    icon: Building2,
    category: "legal",
    url: "/services",
    description: "Legal aid and support",
  },
  {
    id: 18,
    name: "Rights Protect",
    icon: Shield,
    category: "legal",
    url: "/services",
    description: "Rights protection services",
  },
  {
    id: 31,
    name: "Law Associates",
    icon: Users,
    category: "legal",
    url: "/services",
    description: "Legal consulting firm",
  },
  {
    id: 32,
    name: "Visa Law",
    icon: Search,
    category: "legal",
    url: "/services",
    description: "Specialized visa law",
  },
  {
    id: 33,
    name: "Legal Support",
    icon: TrendingUp,
    category: "legal",
    url: "/services",
    description: "Legal advisory services",
  },
  {
    id: 34,
    name: "Rights First",
    icon: Info,
    category: "legal",
    url: "/services",
    description: "Human rights advocacy",
  },
  {
    id: 35,
    name: "Legal Plus",
    icon: ExternalLink,
    category: "legal",
    url: "/services",
    description: "Premium legal services",
  },
  {
    id: 36,
    name: "Justice Hub",
    icon: Monitor,
    category: "legal",
    url: "/services",
    description: "Legal justice platform",
  },
];

export default function InstitutionalPartners() {
  const [activeCategory, setActiveCategory] = useState<string>("education");
  const [hoveredPartner, setHoveredPartner] = useState<number | null>(null);

  const categories = [
    { id: "education", name: "EDUCATION PARTNERS", color: "bg-gray-900" },
    { id: "insurance", name: "INSURANCE PARTNERS", color: "bg-gray-300" },
    { id: "legal", name: "LEGAL PARTNERS", color: "bg-gray-900" },
  ];

  const getPartnersForCategory = (category: string) => {
    return partners.filter((partner) => partner.category === category);
  };

  const PartnerIcon = ({
    partner,
    index,
  }: {
    partner: Partner;
    index: number;
  }) => {
    const IconComponent = partner.icon;

    return (
      <div className="relative group">
        <div
          className={`
            w-20 h-20 rounded-full border-4 border-teal-600 bg-white
            flex items-center justify-center cursor-pointer
            transition-all duration-300
            animate-slide-in
            overflow-hidden
          `}
          style={{
            animationDelay: `${index * 0.1}s`,
            animationFillMode: "both",
          }}
        >
          {partner.imageUrl ? (
            <img
              src={partner.imageUrl}
              alt={partner.name}
              className="w-12 h-12 object-contain"
              loading="lazy"
              onError={(e) => {
                // Fallback to icon if image fails to load
                const target = e.target as HTMLElement;
                target.style.display = "none";
                target.nextElementSibling?.classList.remove("hidden");
              }}
            />
          ) : (
            <IconComponent className="w-8 h-8 text-teal-600" />
          )}
          {partner.imageUrl && IconComponent && (
            <IconComponent className="w-8 h-8 text-teal-600 hidden" />
          )}
        </div>
      </div>
    );
  };

  const SlidingRow = ({
    partners,
    direction = "left",
  }: {
    partners: Partner[];
    direction?: "left" | "right";
  }) => {
    if (!partners || partners.length === 0) return null;

    return (
      <div className="relative overflow-hidden py-6">
        <div
          className={`flex gap-8 ${direction === "left" ? "animate-slide-left" : "animate-slide-right"}`}
          style={{
            width: "max-content",
          }}
        >
          {/* Create enough duplicates for seamless infinite scroll */}
          {Array(4)
            .fill(partners)
            .flat()
            .map((partner, index) => (
              <div
                key={`${partner.id}-${index}-${direction}`}
                className="flex-shrink-0"
              >
                <PartnerIcon
                  partner={partner}
                  index={index % partners.length}
                />
              </div>
            ))}
        </div>
      </div>
    );
  };

  return (
    <section className="py-8 bg-gradient-to-br from-gray-50 to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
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
                  ${
                    activeCategory === category.id
                      ? `${category.color} text-white shadow-lg transform scale-105`
                      : "bg-transparent text-gray-600 hover:bg-gray-100"
                  }
                `}
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Partner Icons - Sliding Animation with 4 rows */}
        <div className="space-y-8">
          {/* Row 1 - Sliding Left */}
          <SlidingRow
            partners={getPartnersForCategory(activeCategory).slice(0, 6)}
            direction="left"
          />

          {/* Row 2 - Sliding Right */}
          <SlidingRow
            partners={getPartnersForCategory(activeCategory).slice(6, 12)}
            direction="right"
          />

          {/* Row 3 - Sliding Left (repeat first set with different animation) */}
          <SlidingRow
            partners={getPartnersForCategory(activeCategory).slice(12, 18)}
            direction="left"
          />

          {/* Row 4 - Sliding Right (repeat second set with different animation) */}
          <SlidingRow
            partners={[
              ...getPartnersForCategory(activeCategory),
              ...getPartnersForCategory(activeCategory),
            ].slice(0, 6)}
            direction="right"
          />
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
