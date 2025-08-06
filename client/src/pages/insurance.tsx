import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { User, Users, Heart, Shield, Star, Zap, Lock, Phone, CheckCircle, Check, X } from "lucide-react";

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

// Calculate Insurance Cost Section
const CalculateInsuranceCost = () => {
  const [selectedProvider, setSelectedProvider] = useState("bupa");
  const [coverageType, setCoverageType] = useState("couples");
  const [duration, setDuration] = useState("12");

  const providers = [
    { id: "bupa", name: "Bupa OSHC Coverage", effective: "Effective 30 June 2025" },
    { id: "allianz", name: "Allianz Care Australia", effective: "Effective 1 April 2025" }
  ];

  const coverageTypes = [
    { value: "singles", label: "Singles Cover" },
    { value: "couples", label: "Couples/Dual Cover" },
    { value: "single-parent", label: "Single Parent Cover" },
    { value: "family", label: "Family/Multi Cover" }
  ];

  const getPricing = (provider: string, type: string, months: string) => {
    const prices = {
      bupa: {
        singles: { 12: 699, 24: 1419, 36: 2129, 48: 3432 },
        couples: { 12: 5026, 24: 10261, 36: 15391, 48: 26131 },
        "single-parent": { 12: 5026, 24: 10261, 36: 15391, 48: 26131 },
        family: { 12: 12447, 24: 28602, 36: 42903, 48: 69348 }
      },
      allianz: {
        singles: { 12: 665, 24: 1350, 36: 2126, 48: 3202 },
        couples: { 12: 5266, 24: 10307, 36: 15624, 48: 26585 },
        "single-parent": { 12: 5266, 24: 10307, 36: 15624, 48: 26585 },
        family: { 12: 9937, 24: 22667, 36: 35672, 48: 54022 }
      }
    };
    return prices[provider as keyof typeof prices]?.[type as keyof typeof prices.bupa]?.[months as keyof typeof prices.bupa.singles] || 0;
  };

  const bupaPrice = getPricing("bupa", coverageType, duration);
  const allianzPrice = getPricing("allianz", coverageType, duration);
  const savings = Math.abs(bupaPrice - allianzPrice);
  const cheaperProvider = bupaPrice < allianzPrice ? "bupa" : "allianz";

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Calculate Your Insurance Cost
          </h2>
        </div>

        <div className="space-y-8">
          {/* Provider Selection */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Insurance Provider</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {providers.map((provider) => (
                <Card 
                  key={provider.id}
                  className={`cursor-pointer border-2 transition-all duration-300 ${
                    selectedProvider === provider.id ? 'border-teal-500 bg-teal-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedProvider(provider.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        selectedProvider === provider.id ? 'border-teal-500 bg-teal-500' : 'border-gray-300'
                      }`}>
                        {selectedProvider === provider.id && (
                          <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                        )}
                      </div>
                      <div>
                        <div className={`font-semibold ${selectedProvider === provider.id ? 'text-teal-700' : 'text-gray-900'}`}>
                          {provider.name}
                        </div>
                        <div className="text-sm text-gray-600">{provider.effective}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Coverage Options */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-3">Coverage Type</label>
              <Select value={coverageType} onValueChange={setCoverageType}>
                <SelectTrigger className="h-12">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {coverageTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-3">Coverage Duration (Months)</label>
              <Input 
                type="number" 
                value={duration} 
                onChange={(e) => setDuration(e.target.value)}
                className="h-12"
                min="1"
                max="96"
              />
            </div>
          </div>

          {/* Compare Button */}
          <div className="text-center">
            <Button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg">
              <Zap className="w-5 h-5 mr-2" />
              Compare Prices
            </Button>
          </div>

          {/* Price Comparison */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-2 border-teal-500">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-teal-700 mb-2">Bupa OSHC</h3>
                <div className="text-3xl font-bold text-teal-600 mb-2">${bupaPrice.toLocaleString()}</div>
                <div className="text-sm text-gray-600 mb-1">Couples/Dual Cover for {duration} months</div>
                <div className="text-sm text-gray-500 mb-1">✓ Effective 30 June 2025</div>
                <div className="text-sm text-gray-500 mb-4">✓ Prices include GST</div>
                <Button className="w-full bg-teal-600 hover:bg-teal-700">
                  Choose Bupa OSHC
                </Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-700 mb-2">Allianz Care Australia</h3>
                <div className="text-3xl font-bold text-gray-600 mb-2">${allianzPrice.toLocaleString()}</div>
                <div className="text-sm text-gray-600 mb-1">Couples/Dual Cover for {duration} months</div>
                <div className="text-sm text-gray-500 mb-1">✓ Effective 1 April 2025</div>
                <div className="text-sm text-gray-500 mb-4">✓ Authorised by Dept. of Health</div>
                <Button className="w-full bg-gray-700 hover:bg-gray-800">
                  Choose Allianz Care
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Savings Banner */}
          {savings > 0 && (
            <div className="text-center">
              <div className="inline-block bg-teal-100 text-teal-700 px-6 py-2 rounded-full font-semibold">
                {cheaperProvider === "bupa" ? "Bupa OSHC" : "Allianz Care"} saves you ${savings.toLocaleString()}!
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Why Choose DTA Section
const WhyChooseDTA = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Instant Quotes",
      description: "Get accurate pricing in seconds with our advanced calculator"
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description: "256-bit SSL encryption ensures your data is always protected"
    },
    {
      icon: Phone,
      title: "Expert Support",
      description: "Dedicated team available 24/7 to assist with your needs"
    },
    {
      icon: CheckCircle,
      title: "Compliance Guaranteed",
      description: "100% compliant with Australian visa requirements"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose DTA Consultation?
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-teal-600 flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Pricing Tables Section
const PricingTables = () => {
  const [activeProvider, setActiveProvider] = useState("bupa");

  const bupaData = [
    { duration: "12 months", singles: 699, couples: 5026, singleParent: 5026, family: 12447 },
    { duration: "24 months", singles: 1419, couples: 10261, singleParent: 10261, family: 28602 },
    { duration: "36 months", singles: 2129, couples: 15391, singleParent: 15391, family: 42903 },
    { duration: "48 months", singles: 3432, couples: 26131, singleParent: 26131, family: 69348 }
  ];

  const allianzData = [
    { duration: "12 months", single: 665, dual: 5266, multi: 9937 },
    { duration: "24 months", single: 1350, dual: 10307, multi: 22667 },
    { duration: "36 months", single: 2126, dual: 15624, multi: 35672 },
    { duration: "48 months", single: 3202, dual: 26585, multi: 54022 },
    { duration: "60 months", single: 4211, dual: 34383, multi: 69889 },
    { duration: "72 months", single: 5553, dual: 45232, multi: 85908 },
    { duration: "84 months", single: 7035, dual: 57260, multi: 106095 },
    { duration: "96 months", single: 8517, dual: 69329, multi: 126282 }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Popular Duration Pricing
          </h2>
        </div>

        {/* Provider Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 rounded-lg p-1 flex">
            <button
              className={`px-6 py-2 rounded-md font-medium transition-all duration-300 ${
                activeProvider === "bupa" 
                  ? "bg-teal-600 text-white shadow-md" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
              onClick={() => setActiveProvider("bupa")}
            >
              🏥 Bupa OSHC
            </button>
            <button
              className={`px-6 py-2 rounded-md font-medium transition-all duration-300 ${
                activeProvider === "allianz" 
                  ? "bg-gray-700 text-white shadow-md" 
                  : "text-gray-600 hover:text-gray-900"
              }`}
              onClick={() => setActiveProvider("allianz")}
            >
              🛡️ Allianz Care
            </button>
          </div>
        </div>

        {/* Bupa Pricing Table */}
        {activeProvider === "bupa" && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-teal-600 text-white p-4 text-center">
              <h3 className="text-xl font-bold">Bupa OSHC Pricing (Effective 30 June 2025)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Duration</th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">Singles</th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">Couples</th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-teal-600">Single Parent</th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">Family</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {bupaData.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.duration}</td>
                      <td className="px-6 py-4 text-sm text-center text-gray-900">${row.singles.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-center text-gray-900">${row.couples.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-center text-teal-600">${row.singleParent.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-center text-gray-900">${row.family.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Allianz Pricing Table */}
        {activeProvider === "allianz" && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gray-700 text-white p-4 text-center">
              <h3 className="text-xl font-bold">Allianz Care Australia Pricing (Effective 1 April 2025)</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">Duration</th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-teal-600">Single</th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">Dual</th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-teal-600">Multi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {allianzData.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">{row.duration}</td>
                      <td className="px-6 py-4 text-sm text-center text-teal-600">${row.single.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-center text-gray-900">${row.dual.toLocaleString()}</td>
                      <td className="px-6 py-4 text-sm text-center text-teal-600">${row.multi.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// OSHC Information Section
const OSHCInformation = () => {
  const coveredItems = [
    "Doctor visits and consultations",
    "Hospital accommodation and treatment",
    "Emergency ambulance services", 
    "Prescription medications (PBS listed)",
    "Basic dental and optical services",
    "Mental health services"
  ];

  const notCoveredItems = [
    "Pre-existing medical conditions",
    "Cosmetic surgery",
    "Non-emergency dental treatment",
    "Pregnancy and birth (waiting periods apply)",
    "Alternative therapies",
    "Treatment outside Australia"
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What is Overseas Student Health Cover (OSHC)?
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            OSHC is mandatory health insurance for international students studying in Australia. It helps cover the 
            cost of medical and hospital care you may need while studying.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* What's Covered */}
          <Card className="bg-white border-l-4 border-l-green-500">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-green-700 mb-6 flex items-center">
                <Check className="w-6 h-6 mr-2" />
                What's Covered
              </h3>
              <ul className="space-y-3">
                {coveredItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* What's Not Covered */}
          <Card className="bg-white border-l-4 border-l-red-500">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-red-700 mb-6 flex items-center">
                <X className="w-6 h-6 mr-2" />
                What's Not Covered
              </h3>
              <ul className="space-y-3">
                {notCoveredItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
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
      <CalculateInsuranceCost />
      <WhyChooseDTA />
      <PricingTables />
      <OSHCInformation />
      <StudentTestimonials />
    </div>
  );
}