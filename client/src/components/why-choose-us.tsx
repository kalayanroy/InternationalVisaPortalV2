import { Card, CardContent } from "@/components/ui/card";
import { Target, FileCheck, Plane } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Personalized Matching",
    description:
      "Find universities that match your academic profile, budget, and career goals perfectly.",
    iconColor: "text-teal-600",
    bgColor: "bg-teal-50",
  },
  {
    icon: FileCheck,
    title: "Application Support",
    description:
      "Get expert guidance through every step of your application process.",
    iconColor: "text-cyan-600",
    bgColor: "bg-cyan-50",
  },
  {
    icon: Plane,
    title: "Visa Assistance",
    description:
      "Complete visa support to ensure a smooth transition to your new country.",
    iconColor: "text-teal-500",
    bgColor: "bg-teal-50",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Us?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            We make studying abroad simple and accessible
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card
                key={index}
                className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <CardContent className="p-6 sm:p-8">
                  {/* Icon */}
                  <div
                    className={`${feature.bgColor} w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent
                      className={`w-8 h-8 sm:w-10 sm:h-10 ${feature.iconColor}`}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-4">
                    {feature.title}
                  </h3>

                  {/* Description (truncate on mobile) */}
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                    {typeof window !== "undefined" && window.innerWidth < 640
                      ? feature.description.slice(0, 60) +
                        (feature.description.length > 60 ? "…" : "")
                      : feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Trust Indicators */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-center">
          <div className="space-y-1 sm:space-y-2">
            <div className="text-2xl sm:text-3xl font-bold text-teal-600">
              10,000+
            </div>
            <div className="text-xs sm:text-sm text-gray-600">
              Students Placed
            </div>
          </div>
          <div className="space-y-1 sm:space-y-2">
            <div className="text-2xl sm:text-3xl font-bold text-cyan-600">
              500+
            </div>
            <div className="text-xs sm:text-sm text-gray-600">
              Partner Universities
            </div>
          </div>
          <div className="space-y-1 sm:space-y-2">
            <div className="text-2xl sm:text-3xl font-bold text-teal-500">
              15+
            </div>
            <div className="text-xs sm:text-sm text-gray-600">
              Years Experience
            </div>
          </div>
          <div className="space-y-1 sm:space-y-2">
            <div className="text-2xl sm:text-3xl font-bold text-cyan-500">
              98%
            </div>
            <div className="text-xs sm:text-sm text-gray-600">Success Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
}
