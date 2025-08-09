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
  // Education Partners - Real University/Education Institution Images
  {
    id: 1,
    name: "Charles University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/en/5/5e/Charles_Sturt_University_2019_logo.svg",
    category: "education",
    url: "/universities",
    description: "Prestigious Ivy League institution",
  },
  {
    id: 2,
    name: "Stanford University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Stanford_Cardinal_logo.svg/200px-Stanford_Cardinal_logo.svg.png",
    category: "education",
    url: "/universities",
    description: "Leading research university",
  },
  {
    id: 3,
    name: "MIT",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/MIT_logo.svg/200px-MIT_logo.svg.png",
    category: "education",
    url: "/universities",
    description: "Massachusetts Institute of Technology",
  },
  {
    id: 4,
    name: "Oxford University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/Oxford-University-Circlet.svg/200px-Oxford-University-Circlet.svg.png",
    category: "education",
    url: "/universities",
    description: "Historic British university",
  },
  {
    id: 5,
    name: "Cambridge University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/University_of_Cambridge_coat_of_arms_official.svg/200px-University_of_Cambridge_coat_of_arms_official.svg.png",
    category: "education",
    url: "/universities",
    description: "World-renowned institution",
  },
  {
    id: 6,
    name: "University of Toronto",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/University_of_Toronto_coat_of_arms.svg/200px-University_of_Toronto_coat_of_arms.svg.png",
    category: "education",
    url: "/universities",
    description: "Top Canadian university",
  },
  {
    id: 19,
    name: "Australian National University",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Australian_National_University_Logo.svg/200px-Australian_National_University_Logo.svg.png",
    category: "education",
    url: "/universities",
    description: "Leading Australian institution",
  },
  {
    id: 20,
    name: "University of Melbourne",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/University_of_Melbourne_Logo.svg/200px-University_of_Melbourne_Logo.svg.png",
    category: "education",
    url: "/universities",
    description: "Premier Australian university",
  },
  {
    id: 21,
    name: "Imperial College London",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Imperial_College_London_logo.svg/200px-Imperial_College_London_logo.svg.png",
    category: "education",
    url: "/universities",
    description: "Science and technology focus",
  },
  {
    id: 22,
    name: "University College London",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/UCL_logo.svg/200px-UCL_logo.svg.png",
    category: "education",
    url: "/universities",
    description: "London's global university",
  },
  {
    id: 23,
    name: "ETH Zurich",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/ETH_Zurich_logo.svg/200px-ETH_Zurich_logo.svg.png",
    category: "education",
    url: "/universities",
    description: "Swiss technology institute",
  },
  {
    id: 24,
    name: "University of Edinburgh",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/University_of_Edinburgh_ceremonial_roundel.svg/200px-University_of_Edinburgh_ceremonial_roundel.svg.png",
    category: "education",
    url: "/universities",
    description: "Historic Scottish university",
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
