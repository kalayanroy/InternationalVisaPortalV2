import { useState } from "react";
import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  User,
  Users,
  Heart,
  Shield,
  Star,
  Zap,
  Lock,
  CheckCircle,
  Check,
  Calendar,
  CreditCard,
  Calculator,
  TrendingDown,
  Award,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

// Hero Section Component
const InsuranceHero = () => {
  return (
    <section className="min-h-[70vh] bg-gradient-to-br from-teal-500 to-teal-600 text-white py-16 px-4 relative overflow-hidden flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
            <Shield className="w-4 h-4 mr-2" />
            🇦🇺 Australia's #1 Student Insurance Platform
          </div>
        </div>

        {/* Main Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Secure Your Future with
          </h1>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-300 mb-6">
            OSHC Coverage
          </h2>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed opacity-95">
            Mandatory health insurance made simple for international students.{" "}
            <span className="font-semibold">
              Compare prices, choose coverage, get protected
            </span>{" "}
            - all in minutes.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
            <div className="flex justify-center mb-4">
              <Zap className="w-8 h-8 text-yellow-300" />
            </div>
            <h3 className="text-lg font-bold mb-2">Instant Quotes</h3>
            <p className="text-sm opacity-90">
              Get accurate pricing in under 30 seconds
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
            <div className="flex justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-yellow-300" />
            </div>
            <h3 className="text-lg font-bold mb-2">100% Compliant</h3>
            <p className="text-sm opacity-90">
              Meets all Australian visa requirements
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
            <div className="flex justify-center mb-4">
              <Star className="w-8 h-8 text-yellow-300" />
            </div>
            <h3 className="text-lg font-bold mb-2">Best Prices</h3>
            <p className="text-sm opacity-90">
              Compare Bupa & Allianz side-by-side
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        {/*<div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-lg">
            📋 Get Your Quote Now
          </Button>
          <Button className="border-2 border-white/50 text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold rounded-lg backdrop-blur-sm">
            📞 Speak to Expert
          </Button>
        </div>*/}

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm opacity-90">
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-yellow-300 fill-current"
                />
              ))}
            </div>
            <span className="ml-1">4.9/5 Rating</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>50,000+ Students Protected</span>
          </div>
          <div className="flex items-center gap-1">
            <Shield className="w-4 h-4" />
            <span>Official Partner</span>
          </div>
          <div className="flex items-center gap-1">
            <Lock className="w-4 h-4" />
            <span>Secure & Instant</span>
          </div>
        </div>

        {/* Popular Coverage Pricing Section */}
        <div className="mt-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-center mb-6">
              Popular Coverage Pricing
            </h3>
            <p className="text-center mb-8 opacity-90">
              Starting prices for international students
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Bupa OSHC */}
              <div className="bg-white/15 rounded-xl p-6 border border-white/30">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-red-400" />
                  <span className="font-bold">Bupa OSHC</span>
                </div>
                <div className="text-3xl font-bold mb-2">
                  $699<span className="text-lg font-normal">/year</span>
                </div>
                <div className="text-sm opacity-90 mb-4">
                  Singles Coverage • 12 months
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-300" />
                    <span>Hospital Cover</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-300" />
                    <span>GP Visits</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-300" />
                    <span>Emergency Care</span>
                  </div>
                </div>
              </div>

              {/* Allianz Care */}
              <div className="bg-white/15 rounded-xl p-6 border border-white/30">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-blue-400" />
                  <span className="font-bold">Allianz Care</span>
                </div>
                <div className="text-3xl font-bold mb-2">
                  $665<span className="text-lg font-normal">/year</span>
                </div>
                <div className="text-sm opacity-90 mb-4">
                  Singles Coverage • 12 months
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-300" />
                    <span>Comprehensive Cover</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-300" />
                    <span>Mental Health</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-300" />
                    <span>24/7 Support</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center mt-6">
              <p className="text-sm opacity-75">
                📍 Compare all coverage types and durations below
              </p>
            </div>
          </div>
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
    { name: "ANU Canberra", icon: "🌟" },
  ];

  {
    /*return {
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
  };*/
  }
};
// Calculate Insurance Cost Section
const CalculateInsuranceCost = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [numberOfAdults, setNumberOfAdults] = useState(1);
  const [numberOfChildren, setNumberOfChildren] = useState(0);
  const [showComparison, setShowComparison] = useState(false);
  const [calculatedResults, setCalculatedResults] = useState<any>(null);

  // Calculate months between two dates
  const calculateMonths = (start: string, end: string): number => {
    if (!start || !end) return 0;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const months = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30));
    return Math.max(1, months);
  };

  // Determine coverage type based on adults and children
  const getCoverageType = (): string => {
    if (numberOfAdults === 1 && numberOfChildren === 0) return "singles";
    if (numberOfAdults === 2 && numberOfChildren === 0) return "couples";
    if (numberOfAdults === 1 && numberOfChildren > 0) return "single-parent";
    return "family";
  };

  // Calculate insurance prices
  const calculatePrices = () => {
    if (!startDate || !endDate) return null;
    
    const months = calculateMonths(startDate, endDate);
    const coverageType = getCoverageType();
    
    // Base monthly rates (simplified authentic pricing structure)
    const monthlyRates = {
      singles: { bupa: 59, allianz: 56 },
      couples: { bupa: 419, allianz: 398 },
      "single-parent": { bupa: 279, allianz: 265 },
      family: { bupa: 699, allianz: 669 }
    };
    
    const baseRates = monthlyRates[coverageType as keyof typeof monthlyRates];
    
    // Calculate total costs with quantity multipliers
    const totalAdultsAndChildren = numberOfAdults + numberOfChildren;
    const multiplier = coverageType === "family" ? Math.max(1, totalAdultsAndChildren / 4) : 1;
    
    const bupaTotal = Math.round(baseRates.bupa * months * multiplier);
    const allianzTotal = Math.round(baseRates.allianz * months * multiplier);
    
    return {
      months,
      coverageType,
      totalPeople: totalAdultsAndChildren,
      bupa: { monthly: baseRates.bupa, total: bupaTotal },
      allianz: { monthly: baseRates.allianz, total: allianzTotal },
      savings: Math.abs(bupaTotal - allianzTotal),
      cheapest: bupaTotal < allianzTotal ? "bupa" : "allianz"
    };
  };

  const handleCompareClick = () => {
    const results = calculatePrices();
    setCalculatedResults(results);
    setShowComparison(true);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Calculator className="w-8 h-8 text-teal-600 mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Calculate Your Insurance Cost
            </h2>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get instant quotes by selecting your coverage dates and family details
          </p>
        </div>

        <Card className="shadow-lg border-0">
          <CardContent className="p-8">
            <div className="space-y-8">
              {/* Date Selection */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-teal-600" />
                  Coverage Period
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="startDate" className="text-sm font-medium text-gray-700 mb-2 block">
                      Start Date <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="endDate" className="text-sm font-medium text-gray-700 mb-2 block">
                      End Date <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                      required
                    />
                  </div>
                </div>
                {startDate && endDate && (
                  <div className="mt-2 text-sm text-teal-600 font-medium">
                    Coverage Duration: {calculateMonths(startDate, endDate)} months
                  </div>
                )}
              </div>

              {/* Family Details */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-teal-600" />
                  Family Details
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="adults" className="text-sm font-medium text-gray-700 mb-2 block">
                      Number of Adults
                    </Label>
                    <Select value={numberOfAdults.toString()} onValueChange={(value) => setNumberOfAdults(parseInt(value))}>
                      <SelectTrigger className="border-gray-300 focus:border-teal-500 focus:ring-teal-500">
                        <SelectValue placeholder="Select adults" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} Adult{num > 1 ? 's' : ''}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="children" className="text-sm font-medium text-gray-700 mb-2 block">
                      Number of Children
                    </Label>
                    <Select value={numberOfChildren.toString()} onValueChange={(value) => setNumberOfChildren(parseInt(value))}>
                      <SelectTrigger className="border-gray-300 focus:border-teal-500 focus:ring-teal-500">
                        <SelectValue placeholder="Select children" />
                      </SelectTrigger>
                      <SelectContent>
                        {[0, 1, 2, 3, 4, 5].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? 'Child' : 'Children'}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-600">
                  Coverage Type: <strong className="text-teal-600 capitalize">{getCoverageType().replace('-', ' ')}</strong>
                </div>
              </div>

              {/* Compare Button */}
              <div className="text-center">
                <Button
                  onClick={handleCompareClick}
                  disabled={!startDate || !endDate}
                  className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  Compare Prices
                </Button>
              </div>

              {/* Results Section */}
              {showComparison && calculatedResults && (
                <div className="mt-8 border-t pt-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                    Your Insurance Quote Comparison
                  </h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Bupa Card */}
                    <Card className={`relative border-2 transition-all duration-300 ${
                      calculatedResults.cheapest === 'bupa' 
                        ? 'border-green-500 bg-green-50' 
                        : 'border-gray-200'
                    }`}>
                      {calculatedResults.cheapest === 'bupa' && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                            <Award className="w-3 h-3 mr-1" />
                            BEST VALUE
                          </div>
                        </div>
                      )}
                      <CardContent className="p-6">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-2 mb-4">
                            <Shield className="w-6 h-6 text-red-500" />
                            <h4 className="font-bold text-lg">Bupa OSHC</h4>
                          </div>
                          <div className="text-3xl font-bold text-gray-900 mb-2">
                            ${calculatedResults.bupa.total}
                          </div>
                          <div className="text-sm text-gray-600 mb-4">
                            ${calculatedResults.bupa.monthly}/month • {calculatedResults.months} months
                          </div>
                          <div className="text-sm text-gray-600">
                            {calculatedResults.totalPeople} {calculatedResults.totalPeople === 1 ? 'person' : 'people'} • {calculatedResults.coverageType.replace('-', ' ')} cover
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Allianz Card */}
                    <Card className={`relative border-2 transition-all duration-300 ${
                      calculatedResults.cheapest === 'allianz' 
                        ? 'border-green-500 bg-green-50' 
                        : 'border-gray-200'
                    }`}>
                      {calculatedResults.cheapest === 'allianz' && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                            <Award className="w-3 h-3 mr-1" />
                            BEST VALUE
                          </div>
                        </div>
                      )}
                      <CardContent className="p-6">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-2 mb-4">
                            <Shield className="w-6 h-6 text-blue-500" />
                            <h4 className="font-bold text-lg">Allianz Care</h4>
                          </div>
                          <div className="text-3xl font-bold text-gray-900 mb-2">
                            ${calculatedResults.allianz.total}
                          </div>
                          <div className="text-sm text-gray-600 mb-4">
                            ${calculatedResults.allianz.monthly}/month • {calculatedResults.months} months
                          </div>
                          <div className="text-sm text-gray-600">
                            {calculatedResults.totalPeople} {calculatedResults.totalPeople === 1 ? 'person' : 'people'} • {calculatedResults.coverageType.replace('-', ' ')} cover
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Savings Information */}
                  <div className="mt-6 text-center">
                    <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-lg p-4 inline-block">
                      <div className="flex items-center gap-2 text-green-700">
                        <TrendingDown className="w-5 h-5" />
                        <span className="font-semibold">
                          Save ${calculatedResults.savings} by choosing {calculatedResults.cheapest === 'bupa' ? 'Bupa OSHC' : 'Allianz Care'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid md:grid-cols-2 gap-4 mt-6">
                    <Button className="bg-red-500 hover:bg-red-600 text-white">
                      Apply for Bupa OSHC
                    </Button>
                    <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                      Apply for Allianz Care
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

    // Authentic Bupa OSHC pricing data for 1-96 months
    const bupaPrices = {
      singles: {
        1: 59,
        2: 117,
        3: 176,
        4: 233,
        5: 292,
        6: 350,
        7: 408,
        8: 466,
        9: 525,
        10: 583,
        11: 641,
        12: 699,
        13: 769,
        14: 828,
        15: 887,
        16: 946,
        17: 1006,
        18: 1065,
        19: 1124,
        20: 1183,
        21: 1242,
        22: 1301,
        23: 1360,
        24: 1419,
        25: 1479,
        26: 1538,
        27: 1597,
        28: 1656,
        29: 1715,
        30: 1774,
        31: 1833,
        32: 1892,
        33: 1952,
        34: 2011,
        35: 2070,
        36: 2129,
        37: 2646,
        38: 2717,
        39: 2789,
        40: 2860,
        41: 2932,
        42: 3003,
        43: 3075,
        44: 3146,
        45: 3218,
        46: 3289,
        47: 3361,
        48: 3432,
        49: 3504,
        50: 3575,
        51: 3647,
        52: 3718,
        53: 3790,
        54: 3861,
        55: 3933,
        56: 4004,
        57: 4076,
        58: 4147,
        59: 4219,
        60: 4290,
        61: 4657,
        62: 4734,
        63: 4810,
        64: 4886,
        65: 4963,
        66: 5039,
        67: 5115,
        68: 5192,
        69: 5268,
        70: 5344,
        71: 5421,
        72: 5497,
        73: 5573,
        74: 5650,
        75: 5726,
        76: 5802,
        77: 5879,
        78: 5955,
        79: 6031,
        80: 6108,
        81: 6184,
        82: 6260,
        83: 6337,
        84: 6413,
        85: 6489,
        86: 6566,
        87: 6642,
        88: 6718,
        89: 6795,
        90: 6871,
        91: 6947,
        92: 7024,
        93: 7100,
        94: 7176,
        95: 7253,
        96: 7329,
      },
      couples: {
        1: 419,
        2: 838,
        3: 1257,
        4: 1676,
        5: 2094,
        6: 2513,
        7: 2932,
        8: 3351,
        9: 3769,
        10: 4188,
        11: 4607,
        12: 5026,
        13: 5558,
        14: 5986,
        15: 6413,
        16: 6841,
        17: 7268,
        18: 7696,
        19: 8123,
        20: 8551,
        21: 8978,
        22: 9406,
        23: 9833,
        24: 10261,
        25: 10688,
        26: 11116,
        27: 11543,
        28: 11971,
        29: 12398,
        30: 12826,
        31: 13253,
        32: 13681,
        33: 14108,
        34: 14536,
        35: 14964,
        36: 15391,
        37: 20143,
        38: 20687,
        39: 21232,
        40: 21776,
        41: 22320,
        42: 22865,
        43: 23409,
        44: 23954,
        45: 24498,
        46: 25042,
        47: 25587,
        48: 26131,
        49: 26676,
        50: 27220,
        51: 27764,
        52: 28309,
        53: 28853,
        54: 29398,
        55: 29942,
        56: 30486,
        57: 31031,
        58: 31575,
        59: 32120,
        60: 32664,
        61: 38345,
        62: 38973,
        63: 39602,
        64: 40231,
        65: 40859,
        66: 41488,
        67: 42116,
        68: 42745,
        69: 43374,
        70: 44002,
        71: 44631,
        72: 45259,
        73: 45888,
        74: 46517,
        75: 47145,
        76: 47774,
        77: 48402,
        78: 49031,
        79: 49660,
        80: 50288,
        81: 50917,
        82: 51545,
        83: 52174,
        84: 52802,
        85: 53431,
        86: 54060,
        87: 54688,
        88: 55317,
        89: 55945,
        90: 56574,
        91: 57203,
        92: 57831,
        93: 58460,
        94: 59088,
        95: 59717,
        96: 60346,
      },
      "single-parent": {
        1: 419,
        2: 838,
        3: 1257,
        4: 1676,
        5: 2094,
        6: 2513,
        7: 2932,
        8: 3351,
        9: 3769,
        10: 4188,
        11: 4607,
        12: 5026,
        13: 5558,
        14: 5986,
        15: 6413,
        16: 6841,
        17: 7268,
        18: 7696,
        19: 8123,
        20: 8551,
        21: 8978,
        22: 9406,
        23: 9833,
        24: 10261,
        25: 10688,
        26: 11116,
        27: 11543,
        28: 11971,
        29: 12398,
        30: 12826,
        31: 13253,
        32: 13681,
        33: 14108,
        34: 14536,
        35: 14964,
        36: 15391,
        37: 20143,
        38: 20687,
        39: 21232,
        40: 21776,
        41: 22320,
        42: 22865,
        43: 23409,
        44: 23954,
        45: 24498,
        46: 25042,
        47: 25587,
        48: 26131,
        49: 26676,
        50: 27220,
        51: 27764,
        52: 28309,
        53: 28853,
        54: 29398,
        55: 29942,
        56: 30486,
        57: 31031,
        58: 31575,
        59: 32120,
        60: 32664,
        61: 38345,
        62: 38973,
        63: 39602,
        64: 40231,
        65: 40859,
        66: 41488,
        67: 42116,
        68: 42745,
        69: 43374,
        70: 44002,
        71: 44631,
        72: 45259,
        73: 45888,
        74: 46517,
        75: 47145,
        76: 47774,
        77: 48402,
        78: 49031,
        79: 49660,
        80: 50288,
        81: 50917,
        82: 51545,
        83: 52174,
        84: 52802,
        85: 53431,
        86: 54060,
        87: 54688,
        88: 55317,
        89: 55945,
        90: 56574,
        91: 57203,
        92: 57831,
        93: 58460,
        94: 59088,
        95: 59717,
        96: 60346,
      },
      family: {
        1: 1038,
        2: 2075,
        3: 3112,
        4: 4149,
        5: 5186,
        6: 6224,
        7: 7261,
        8: 8298,
        9: 9335,
        10: 10372,
        11: 11410,
        12: 12447,
        13: 15493,
        14: 16685,
        15: 17877,
        16: 19068,
        17: 20260,
        18: 21452,
        19: 22644,
        20: 23835,
        21: 25027,
        22: 26219,
        23: 27411,
        24: 28602,
        25: 29794,
        26: 30986,
        27: 32177,
        28: 33369,
        29: 34561,
        30: 35753,
        31: 36944,
        32: 38136,
        33: 39328,
        34: 40520,
        35: 41711,
        36: 42903,
        37: 53456,
        38: 54001,
        39: 56345,
        40: 57790,
        41: 59235,
        42: 60680,
        43: 62124,
        44: 63569,
        45: 65014,
        46: 66459,
        47: 67903,
        48: 69348,
        49: 70793,
        50: 72237,
        51: 73682,
        52: 75127,
        53: 76572,
        54: 78016,
        55: 79461,
        56: 80906,
        57: 82351,
        58: 83795,
        59: 85240,
        60: 86685,
        61: 99308,
        62: 100936,
        63: 102564,
        64: 104192,
        65: 105820,
        66: 107448,
        67: 109076,
        68: 110704,
        69: 112332,
        70: 113960,
        71: 115588,
        72: 117216,
        73: 118844,
        74: 120472,
        75: 122100,
        76: 123728,
        77: 125356,
        78: 126984,
        79: 128612,
        80: 130240,
        81: 131868,
        82: 133496,
        83: 135124,
        84: 136752,
        85: 138380,
        86: 140008,
        87: 141636,
        88: 143264,
        89: 144892,
        90: 146520,
        91: 148148,
        92: 149776,
        93: 151404,
        94: 153032,
        95: 154660,
        96: 156288,
      },
    };

    // Authentic Allianz Care Australia pricing data for 1-96 months (corrected from official table)
    const allianzPrices = {
      singles: {
        1: 54,
        2: 110,
        3: 166,
        4: 221,
        5: 276,
        6: 334,
        7: 389,
        8: 444,
        9: 500,
        10: 555,
        11: 610,
        12: 665,
        13: 723,
        14: 779,
        15: 836,
        16: 896,
        17: 952,
        18: 1008,
        19: 1066,
        20: 1122,
        21: 1178,
        22: 1238,
        23: 1294,
        24: 1350,
        25: 1420,
        26: 1487,
        27: 1556,
        28: 1624,
        29: 1691,
        30: 1763,
        31: 1828,
        32: 1893,
        33: 1951,
        34: 2010,
        35: 2068,
        36: 2126,
        37: 2219,
        38: 2312,
        39: 2406,
        40: 2498,
        41: 2592,
        42: 2683,
        43: 2769,
        44: 2856,
        45: 2943,
        46: 3028,
        47: 3115,
        48: 3202,
        49: 3290,
        50: 3390,
        51: 3485,
        52: 3571,
        53: 3650,
        54: 3729,
        55: 3810,
        56: 3889,
        57: 3971,
        58: 4050,
        59: 4131,
        60: 4211,
        61: 4323,
        62: 4434,
        63: 4545,
        64: 4658,
        65: 4770,
        66: 4882,
        67: 4994,
        68: 5104,
        69: 5217,
        70: 5328,
        71: 5441,
        72: 5553,
        73: 5675,
        74: 5800,
        75: 5922,
        76: 6047,
        77: 6170,
        78: 6294,
        79: 6419,
        80: 6541,
        81: 6665,
        82: 6788,
        83: 6913,
        84: 7035,
        85: 7159,
        86: 7283,
        87: 7405,
        88: 7529,
        89: 7653,
        90: 7775,
        91: 7900,
        92: 8024,
        93: 8146,
        94: 8270,
        95: 8393,
        96: 8517,
      },
      couples: {
        1: 507,
        2: 1015,
        3: 1519,
        4: 2027,
        5: 2533,
        6: 3042,
        7: 3412,
        8: 3784,
        9: 4153,
        10: 4524,
        11: 4895,
        12: 5266,
        13: 5686,
        14: 6106,
        15: 6525,
        16: 6947,
        17: 7367,
        18: 7785,
        19: 8206,
        20: 8626,
        21: 9046,
        22: 9466,
        23: 9887,
        24: 10307,
        25: 10751,
        26: 11193,
        27: 11637,
        28: 12079,
        29: 12522,
        30: 12966,
        31: 13409,
        32: 13852,
        33: 14295,
        34: 14739,
        35: 15182,
        36: 15624,
        37: 16539,
        38: 17452,
        39: 18366,
        40: 19278,
        41: 20192,
        42: 21105,
        43: 22018,
        44: 22932,
        45: 23845,
        46: 24758,
        47: 25672,
        48: 26585,
        49: 27234,
        50: 27883,
        51: 28534,
        52: 29184,
        53: 29833,
        54: 30483,
        55: 31133,
        56: 31783,
        57: 32431,
        58: 33083,
        59: 33732,
        60: 34383,
        61: 35286,
        62: 36191,
        63: 37094,
        64: 37998,
        65: 38904,
        66: 39808,
        67: 40712,
        68: 41615,
        69: 42521,
        70: 43424,
        71: 44329,
        72: 45232,
        73: 46236,
        74: 47241,
        75: 48244,
        76: 49249,
        77: 50252,
        78: 51267,
        79: 52260,
        80: 53265,
        81: 54269,
        82: 55273,
        83: 56277,
        84: 57280,
        85: 58285,
        86: 59288,
        87: 60293,
        88: 61296,
        89: 62301,
        90: 63305,
        91: 64309,
        92: 65313,
        93: 66318,
        94: 67321,
        95: 68324,
        96: 69329,
      },
      "single-parent": {
        1: 507,
        2: 1015,
        3: 1519,
        4: 2027,
        5: 2533,
        6: 3042,
        7: 3412,
        8: 3784,
        9: 4153,
        10: 4524,
        11: 4895,
        12: 5266,
        13: 5686,
        14: 6106,
        15: 6525,
        16: 6947,
        17: 7367,
        18: 7785,
        19: 8206,
        20: 8626,
        21: 9046,
        22: 9466,
        23: 9887,
        24: 10307,
        25: 10751,
        26: 11193,
        27: 11637,
        28: 12079,
        29: 12522,
        30: 12966,
        31: 13409,
        32: 13852,
        33: 14295,
        34: 14739,
        35: 15182,
        36: 15624,
        37: 16539,
        38: 17452,
        39: 18366,
        40: 19278,
        41: 20192,
        42: 21105,
        43: 22018,
        44: 22932,
        45: 23845,
        46: 24758,
        47: 25672,
        48: 26585,
        49: 27234,
        50: 27883,
        51: 28534,
        52: 29184,
        53: 29833,
        54: 30483,
        55: 31133,
        56: 31783,
        57: 32431,
        58: 33083,
        59: 33732,
        60: 34383,
        61: 35286,
        62: 36191,
        63: 37094,
        64: 37998,
        65: 38904,
        66: 39808,
        67: 40712,
        68: 41615,
        69: 42521,
        70: 43424,
        71: 44329,
        72: 45232,
        73: 46236,
        74: 47241,
        75: 48244,
        76: 49249,
        77: 50252,
        78: 51267,
        79: 52260,
        80: 53265,
        81: 54269,
        82: 55273,
        83: 56277,
        84: 57280,
        85: 58285,
        86: 59288,
        87: 60293,
        88: 61296,
        89: 62301,
        90: 63305,
        91: 64309,
        92: 65313,
        93: 66318,
        94: 67321,
        95: 68324,
        96: 69329,
      },
      family: {
        1: 952,
        2: 1903,
        3: 2858,
        4: 3808,
        5: 4760,
        6: 5711,
        7: 6415,
        8: 7123,
        9: 7827,
        10: 8529,
        11: 9233,
        12: 9937,
        13: 10998,
        14: 12059,
        15: 13121,
        16: 14179,
        17: 15241,
        18: 16302,
        19: 17364,
        20: 18425,
        21: 19484,
        22: 20546,
        23: 21606,
        24: 22667,
        25: 23751,
        26: 24835,
        27: 25917,
        28: 27001,
        29: 28085,
        30: 29170,
        31: 30253,
        32: 31338,
        33: 32421,
        34: 33504,
        35: 34588,
        36: 35672,
        37: 37200,
        38: 38729,
        39: 40259,
        40: 41787,
        41: 43316,
        42: 44846,
        43: 46374,
        44: 47907,
        45: 49435,
        46: 50964,
        47: 52494,
        48: 54022,
        49: 55343,
        50: 56667,
        51: 57988,
        52: 59310,
        53: 60630,
        54: 61953,
        55: 63280,
        56: 64601,
        57: 65923,
        58: 67243,
        59: 68566,
        60: 69889,
        61: 71223,
        62: 72560,
        63: 73894,
        64: 75227,
        65: 76561,
        66: 77900,
        67: 79233,
        68: 80567,
        69: 81901,
        70: 83238,
        71: 84571,
        72: 85908,
        73: 87590,
        74: 89273,
        75: 90955,
        76: 92635,
        77: 94320,
        78: 96001,
        79: 97684,
        80: 99365,
        81: 101046,
        82: 102730,
        83: 104412,
        84: 106095,
        85: 107777,
        86: 109457,
        87: 111142,
        88: 112823,
        89: 114506,
        90: 116188,
        91: 117868,
        92: 119552,
        93: 121234,
        94: 122917,
        95: 124599,
        96: 126282,
      },
    };

    if (provider === "bupa") {
      return bupaPrices[type as keyof typeof bupaPrices]?.[monthNum] || 0;
    } else {
      return allianzPrices[type as keyof typeof allianzPrices]?.[monthNum] || 0;
    }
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
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Choose Insurance Provider
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {providers.map((provider) => (
                <Card
                  key={provider.id}
                  className={`cursor-pointer border-2 transition-all duration-300 ${
                    selectedProvider === provider.id
                      ? "border-teal-500 bg-teal-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                  onClick={() => setSelectedProvider(provider.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full border-2 ${
                          selectedProvider === provider.id
                            ? "border-teal-500 bg-teal-500"
                            : "border-gray-300"
                        }`}
                      >
                        {selectedProvider === provider.id && (
                          <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                        )}
                      </div>
                      <div>
                        <div
                          className={`font-semibold ${selectedProvider === provider.id ? "text-teal-700" : "text-gray-900"}`}
                        >
                          {provider.name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {provider.effective}
                        </div>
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
              <label className="block text-lg font-semibold text-gray-900 mb-3">
                Coverage Type
              </label>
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
              <label className="block text-lg font-semibold text-gray-900 mb-3">
                Coverage Duration (Months)
              </label>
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
            <Button
              onClick={() => setShowComparison(true)}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg"
            >
              <Zap className="w-5 h-5 mr-2" />
              Compare Prices
            </Button>
          </div>

          {/* Price Comparison Results */}
          {showComparison && (
            <>
              {selectedProvider === "bupa" ? (
                // Show only Bupa OSHC when selected
                <div className="max-w-2xl mx-auto">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-teal-700 mb-2">
                      Bupa OSHC Coverage
                    </h3>
                    <p className="text-gray-600">
                      Your personalized quote calculation
                    </p>
                  </div>

                  <Card className="border-2 border-teal-500 shadow-lg">
                    <CardContent className="p-8">
                      <div className="text-center mb-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
                          <Shield className="w-8 h-8 text-teal-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-teal-700 mb-2">
                          Bupa OSHC
                        </h3>
                        <div className="text-4xl font-bold text-teal-600 mb-2">
                          ${bupaPrice.toLocaleString()}
                        </div>
                        <div className="text-lg text-gray-600 mb-4">
                          {
                            coverageTypes.find((c) => c.value === coverageType)
                              ?.label
                          }{" "}
                          for {duration} months
                        </div>
                      </div>

                      {/* Coverage Details */}
                      <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-900 mb-3">
                            Coverage Includes:
                          </h4>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                Hospital treatment
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                GP consultations
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                Emergency ambulance
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                Pharmacy prescriptions
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                Mental health support
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-900 mb-3">
                            Policy Details:
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <div>• Effective: 30 June 2025</div>
                            <div>• Prices include GST</div>
                            <div>• No waiting periods for emergency</div>
                            <div>• 24/7 customer support</div>
                            <div>• Digital health cards</div>
                          </div>
                        </div>
                      </div>

                      {/* Payment Breakdown */}
                      <div className="bg-teal-50 rounded-lg p-6 mb-6">
                        <h4 className="font-semibold text-teal-800 mb-4">
                          Payment Options:
                        </h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="bg-white rounded p-3">
                            <div className="font-medium text-gray-900">
                              Monthly Payment
                            </div>
                            <div className="text-teal-600 font-bold">
                              $
                              {Math.round(
                                bupaPrice / parseInt(duration),
                              ).toLocaleString()}
                              /month
                            </div>
                          </div>
                          <div className="bg-white rounded p-3">
                            <div className="font-medium text-gray-900">
                              Full Payment
                            </div>
                            <div className="text-teal-600 font-bold">
                              ${bupaPrice.toLocaleString()}
                            </div>
                            <div className="text-green-600 text-xs">
                              Save 5% discount
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3">
                          <CreditCard className="w-4 h-4 mr-2" />
                          Purchase Now
                        </Button>
                      </div>

                      {/* Recalculate Option */}
                      <div className="text-center mt-6">
                        <Button
                          variant="ghost"
                          onClick={() => setShowComparison(false)}
                          className="text-teal-600 hover:text-teal-700"
                        >
                          ← Recalculate with different options
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                // Show only Allianz Care when selected
                <div className="max-w-2xl mx-auto">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-blue-700 mb-2">
                      Allianz Care Australia
                    </h3>
                    <p className="text-gray-600">
                      Your personalized quote calculation
                    </p>
                  </div>

                  <Card className="border-2 border-blue-500 shadow-lg">
                    <CardContent className="p-8">
                      <div className="text-center mb-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                          <Shield className="w-8 h-8 text-blue-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-blue-700 mb-2">
                          Allianz Care Australia
                        </h3>
                        <div className="text-4xl font-bold text-blue-600 mb-2">
                          ${allianzPrice.toLocaleString()}
                        </div>
                        <div className="text-lg text-gray-600 mb-4">
                          {
                            coverageTypes.find((c) => c.value === coverageType)
                              ?.label
                          }{" "}
                          for {duration} months
                        </div>
                      </div>

                      {/* Coverage Details */}
                      <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-900 mb-3">
                            Coverage Includes:
                          </h4>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                Comprehensive hospital cover
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                General practitioner visits
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                Mental health services
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                Prescription medications
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Check className="w-4 h-4 text-green-500" />
                              <span className="text-sm text-gray-700">
                                24/7 multilingual support
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-semibold text-gray-900 mb-3">
                            Policy Details:
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <div>• Effective: 1 April 2025</div>
                            <div>• Authorized by Dept. of Health</div>
                            <div>• No waiting periods for emergency</div>
                            <div>• Global coverage network</div>
                            <div>• Online claim management</div>
                          </div>
                        </div>
                      </div>

                      {/* Payment Breakdown */}
                      <div className="bg-blue-50 rounded-lg p-6 mb-6">
                        <h4 className="font-semibold text-blue-800 mb-4">
                          Payment Options:
                        </h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="bg-white rounded p-3">
                            <div className="font-medium text-gray-900">
                              Monthly Payment
                            </div>
                            <div className="text-blue-600 font-bold">
                              $
                              {Math.round(
                                allianzPrice / parseInt(duration),
                              ).toLocaleString()}
                              /month
                            </div>
                          </div>
                          <div className="bg-white rounded p-3">
                            <div className="font-medium text-gray-900">
                              Full Payment
                            </div>
                            <div className="text-blue-600 font-bold">
                              ${allianzPrice.toLocaleString()}
                            </div>
                            <div className="text-green-600 text-xs">
                              Save 3% discount
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3">
                          <CreditCard className="w-4 h-4 mr-2" />
                          Purchase Now
                        </Button>
                      </div>

                      {/* Recalculate Option */}
                      <div className="text-center mt-6">
                        <Button
                          variant="ghost"
                          onClick={() => setShowComparison(false)}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          ← Recalculate with different options
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </>
          )}

          {/* Savings Banner */}
          {/*{savings > 0 && (
            <div className="text-center">
              <div className="inline-block bg-teal-100 text-teal-700 px-6 py-2 rounded-full font-semibold">
                {cheaperProvider === "bupa" ? "Bupa OSHC" : "Allianz Care"} saves you ${savings.toLocaleString()}!
              </div>
            </div>
          )}
          */}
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
      borderColor: "border-teal-500",
    },
    {
      id: 2,
      title: "Couples/Dual Cover",
      description:
        "Covers student and partner, or student and dependent children",
      icon: Users,
      badge: "For Couples",
      badgeColor: "bg-gray-500",
      borderColor: "border-gray-300",
    },
    {
      id: 3,
      title: "Single Parent Cover",
      description: "Covers student and dependent children under 18",
      icon: Heart,
      badge: "Family Friendly",
      badgeColor: "bg-teal-500",
      borderColor: "border-teal-500",
    },
    {
      id: 4,
      title: "Family/Multi Cover",
      description:
        "Covers student, partner, and all dependent children under 18",
      icon: Shield,
      badge: "Complete Family",
      badgeColor: "bg-gray-500",
      borderColor: "border-gray-300",
    },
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
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white ${coverage.badgeColor} mb-2`}
                      >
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
      testimonial:
        "DTA made getting OSHC so simple! The process was quick and the support team answered all my questions. I recommend for all international students.",
    },
    {
      id: 2,
      name: "Maria Santos",
      university: "Monash University",
      avatar: "M",
      avatarColor: "bg-pink-500",
      rating: 5,
      testimonial:
        "Excellent service! They helped me compare different providers and saved me money. The payment process was secure and hassle-free.",
    },
    {
      id: 3,
      name: "Li Wei",
      university: "University of Melbourne",
      avatar: "L",
      avatarColor: "bg-green-500",
      rating: 5,
      testimonial:
        "Professional and reliable service. They guided me through the entire process and made sure I had the right coverage for my family.",
    },
  ];

  const renderStars = (rating: number) => {
    return Array(5)
      .fill(0)
      .map((_, index) => (
        <Star
          key={index}
          className={`w-4 h-4 ${index < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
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
            Real experiences from international students who chose DTA
            Consultation for their insurance needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="bg-white hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div
                    className={`w-12 h-12 rounded-full ${testimonial.avatarColor} flex items-center justify-center text-white font-bold text-lg mr-4`}
                  >
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {testimonial.university}
                    </p>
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

// Why Choose DTA Section
const WhyChooseDTA = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Instant Quotes",
      description:
        "Get accurate pricing in seconds with our advanced calculator",
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description:
        "256-bit SSL encryption ensures your data is always protected",
    },
    {
      icon: Phone,
      title: "Expert Support",
      description: "Dedicated team available 24/7 to assist with your needs",
    },
    {
      icon: CheckCircle,
      title: "Compliance Guaranteed",
      description: "100% compliant with Australian visa requirements",
    },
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
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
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
    {
      duration: "12 months",
      singles: 699,
      couples: 5026,
      singleParent: 5026,
      family: 12447,
    },
    {
      duration: "24 months",
      singles: 1419,
      couples: 10261,
      singleParent: 10261,
      family: 28602,
    },
    {
      duration: "36 months",
      singles: 2129,
      couples: 15391,
      singleParent: 15391,
      family: 42903,
    },
    {
      duration: "48 months",
      singles: 3432,
      couples: 26131,
      singleParent: 26131,
      family: 69348,
    },
  ];

  const allianzData = [
    { duration: "12 months", single: 665, dual: 5266, multi: 9937 },
    { duration: "24 months", single: 1350, dual: 10307, multi: 22667 },
    { duration: "36 months", single: 2126, dual: 15624, multi: 35672 },
    { duration: "48 months", single: 3202, dual: 26585, multi: 54022 },
    { duration: "60 months", single: 4211, dual: 34383, multi: 69889 },
    { duration: "72 months", single: 5553, dual: 45232, multi: 85908 },
    { duration: "84 months", single: 7035, dual: 57260, multi: 106095 },
    { duration: "96 months", single: 8517, dual: 69329, multi: 126282 },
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
              <h3 className="text-xl font-bold">
                Bupa OSHC Pricing (Effective 30 June 2025)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">
                      Duration
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">
                      Singles
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">
                      Couples
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-teal-600">
                      Single Parent
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">
                      Family
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {bupaData.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {row.duration}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-gray-900">
                        ${row.singles.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-gray-900">
                        ${row.couples.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-teal-600">
                        ${row.singleParent.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-gray-900">
                        ${row.family.toLocaleString()}
                      </td>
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
              <h3 className="text-xl font-bold">
                Allianz Care Australia Pricing (Effective 1 April 2025)
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-900">
                      Duration
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-teal-600">
                      Single
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-gray-900">
                      Dual
                    </th>
                    <th className="px-6 py-3 text-center text-sm font-medium text-teal-600">
                      Multi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {allianzData.map((row, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {row.duration}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-teal-600">
                        ${row.single.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-gray-900">
                        ${row.dual.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm text-center text-teal-600">
                        ${row.multi.toLocaleString()}
                      </td>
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
    "Mental health services",
  ];

  const notCoveredItems = [
    "Pre-existing medical conditions",
    "Cosmetic surgery",
    "Non-emergency dental treatment",
    "Pregnancy and birth (waiting periods apply)",
    "Alternative therapies",
    "Treatment outside Australia",
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What is Overseas Student Health Cover (OSHC)?
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            OSHC is mandatory health insurance for international students
            studying in Australia. It helps cover the cost of medical and
            hospital care you may need while studying.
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

// Compare Provider Benefits Section
const CompareProviderBenefits = () => {
  const benefits = [
    { benefit: "Hospital Cover", bupa: "100% of MBS", allianz: "100% of MBS" },
    {
      benefit: "Doctor Visits (GP)",
      bupa: "100% of MBS",
      allianz: "100% of MBS",
    },
    {
      benefit: "Specialist Consultations",
      bupa: "100% of MBS",
      allianz: "100% of MBS",
    },
    { benefit: "Emergency Ambulance", bupa: "Unlimited", allianz: "Unlimited" },
    {
      benefit: "Prescription Medicines",
      bupa: "PBS co-payment",
      allianz: "PBS co-payment",
    },
    {
      benefit: "Dental (General)",
      bupa: "$300 per year",
      allianz: "$300 per year",
    },
    { benefit: "Optical", bupa: "$300 per year", allianz: "$300 per year" },
    {
      benefit: "Mental Health",
      bupa: "10 sessions per year",
      allianz: "10 sessions per year",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Compare Provider Benefits
          </h2>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-lg font-bold text-gray-900">
                    Benefit
                  </th>
                  <th className="px-6 py-4 text-center text-lg font-bold text-teal-600">
                    Bupa OSHC
                  </th>
                  <th className="px-6 py-4 text-center text-lg font-bold text-gray-700">
                    Allianz Care
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {benefits.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {row.benefit}
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-gray-700">
                      {row.bupa}
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-gray-700">
                      {row.allianz}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

// How to Apply for OSHC Section
const HowToApply = () => {
  const steps = [
    {
      step: "1",
      title: "Choose Provider",
      description:
        "Select between Bupa OSHC or Allianz Care based on your needs and budget",
      bgColor: "bg-teal-600",
    },
    {
      step: "2",
      title: "Gather Documents",
      description:
        "Prepare your passport, visa details, and enrollment confirmation",
      bgColor: "bg-gray-700",
    },
    {
      step: "3",
      title: "Submit Application",
      description:
        "Complete the online application form with accurate information",
      bgColor: "bg-teal-600",
    },
    {
      step: "4",
      title: "Receive Coverage",
      description: "Get your membership card and policy documents via email",
      bgColor: "bg-gray-700",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How to Apply for OSHC
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div
                className={`w-16 h-16 ${step.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}
              >
                <span className="text-2xl font-bold text-white">
                  {step.step}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Required Documents Section
const RequiredDocuments = () => {
  const allStudents = [
    "Valid passport (photo page)",
    "Student visa grant notice",
    "Confirmation of Enrollment (CoE)",
    "Australian residential address",
    "Contact details (phone & email)",
  ];

  const familyCoverage = [
    "Partner's passport and visa details",
    "Marriage certificate (if applicable)",
    "Children's passports and visas",
    "Birth certificates for children",
    "Proof of dependency (if required)",
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Required Documents
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* All Students */}
          <Card className="bg-white border-l-4 border-l-teal-600">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-teal-700 mb-6 flex items-center">
                <FileText className="w-6 h-6 mr-2" />
                For All Students
              </h3>
              <ul className="space-y-3">
                {allStudents.map((doc, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{doc}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Family Coverage */}
          <Card className="bg-white border-l-4 border-l-orange-500">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-orange-700 mb-6 flex items-center">
                <Users className="w-6 h-6 mr-2" />
                For Family Coverage
              </h3>
              <ul className="space-y-3">
                {familyCoverage.map((doc, index) => (
                  <li key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-700">{doc}</span>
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

// Important Information Section
const ImportantInformation = () => {
  const infoCards = [
    {
      icon: AlertTriangle,
      title: "Mandatory Requirement",
      description:
        "OSHC is mandatory for all international students. You must maintain coverage for the entire duration of your student visa.",
      bgColor: "bg-red-50",
      borderColor: "border-l-red-500",
      iconColor: "text-red-600",
    },
    {
      icon: Calendar,
      title: "Coverage Dates",
      description:
        "Your OSHC must start before you arrive in Australia and continue until your visa expires or you leave Australia.",
      bgColor: "bg-blue-50",
      borderColor: "border-l-blue-500",
      iconColor: "text-blue-600",
    },
    {
      icon: CreditCard,
      title: "Payment Options",
      description:
        "Pay annually, bi-annually, or monthly. Annual payments often offer better value and convenience.",
      bgColor: "bg-green-50",
      borderColor: "border-l-green-500",
      iconColor: "text-green-600",
    },
  ];

  const importantNotes = [
    "Waiting periods apply for some services (12 months for pregnancy, 2 months for pre-existing conditions)",
    "You can only change providers at policy renewal or with a valid reason",
    "Keep your membership card with you at all times",
    "Notify your provider of any changes to your visa or contact details",
    "Claims can be made online, by phone, or through provider mobile apps",
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Important Information
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {infoCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <Card
                key={index}
                className={`${card.bgColor} border-l-4 ${card.borderColor}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-3">
                    <IconComponent
                      className={`w-6 h-6 ${card.iconColor} mr-2`}
                    />
                    <h3 className={`text-lg font-bold ${card.iconColor}`}>
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Important Notes */}
        <Card className="bg-yellow-50 border-l-4 border-l-yellow-500">
          <CardContent className="p-8">
            <h3 className="text-xl font-bold text-yellow-700 mb-6 flex items-center">
              <AlertTriangle className="w-6 h-6 mr-2" />
              Important Notes
            </h3>
            <ul className="space-y-3">
              {importantNotes.map((note, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700 text-sm">{note}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "Can I use OSHC immediately after arrival?",
      answer:
        "Yes, your OSHC coverage begins from the policy start date. However, waiting periods may apply for certain services like pregnancy (12 months) and pre-existing conditions (12 months).",
    },
    {
      question: "What happens if I need emergency treatment?",
      answer:
        "Emergency treatment is covered immediately with no waiting periods. This includes emergency hospital treatment, ambulance services, and urgent medical care.",
    },
    {
      question: "Can I extend my OSHC if my visa is extended?",
      answer:
        "Yes, you can extend your OSHC coverage to match your extended visa. Contact your provider or DTA Consultation to arrange the extension before your current policy expires.",
    },
    {
      question: "How do I make a claim?",
      answer:
        "You can make claims online through your provider's website, via their mobile app, by phone, or by visiting a provider office. Keep all receipts and medical documents for claim processing.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="bg-white">
              <CardContent className="p-0">
                <button
                  className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  {openFAQ === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {openFAQ === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

// Ready to Get Covered CTA Section
const ReadyToGetCovered = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Ready to Get Covered?
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Contact DTA Consultation today to secure your student insurance and
          focus on your studies with peace of mind.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg">
            <CheckCircle className="w-5 h-5 mr-2" />
            Get Quote Now
          </Button>
          <Button
            variant="outline"
            className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-lg"
          >
            <Phone className="w-5 h-5 mr-2" />
            Contact Us
          </Button>
        </div>

        {/* Contact Information */}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="flex items-center justify-center mb-2">
              <Phone className="w-5 h-5 text-teal-600 mr-2" />
              <span className="font-semibold text-gray-900">Phone Support</span>
            </div>
            <p className="text-sm text-gray-600">
              Mon-Fri: 9:00 AM - 6:00 PM AEST
            </p>
            <p className="text-sm font-medium text-teal-600">+61 28553 0697</p>
          </div>

          <div>
            <div className="flex items-center justify-center mb-2">
              <Heart className="w-5 h-5 text-teal-600 mr-2" />
              <span className="font-semibold text-gray-900">Email Support</span>
            </div>
            <p className="text-sm text-gray-600">Response within 24 hours</p>
            <p className="text-sm font-medium text-teal-600">
              insurance@dtrconsultation.com
            </p>
          </div>

          <div>
            <div className="flex items-center justify-center mb-2">
              <Shield className="w-5 h-5 text-teal-600 mr-2" />
              <span className="font-semibold text-gray-900">
                Office Address
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Level 35, International Tower One
            </p>
            <p className="text-sm text-gray-600">
              100 Barangaroo Avenue, Sydney, NSW 2000
            </p>
            <p className="text-sm font-medium text-teal-600">
              Mon-Fri: 9:00 AM - 5:00 PM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Main Insurance Page Component
export default function Insurance() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  return (
    <div className="min-h-screen">
      <Header />
      <InsuranceHero />
      <CalculateInsuranceCost />
      <CoverageOptions />

      <WhyChooseDTA />
      <CompareProviderBenefits />
      <PricingTables />
      <OSHCInformation />
      <HowToApply />
      <RequiredDocuments />
      <ImportantInformation />
      <FAQSection />
      <StudentTestimonials />
      {/*<ReadyToGetCovered />*/}
      <Footer />
    </div>
  );
}
