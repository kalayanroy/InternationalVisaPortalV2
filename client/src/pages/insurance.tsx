import { useState } from "react";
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

// Enhanced Calculate Insurance Cost Section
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

// Simple Coverage Options Component
const CoverageOptions = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Coverage Options
          </h2>
          <p className="text-lg text-gray-600">
            Choose the right coverage for your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Singles */}
          <Card className="text-center p-6 border-2 border-gray-200 hover:border-teal-500 transition-colors">
            <User className="w-12 h-12 text-teal-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Singles</h3>
            <p className="text-gray-600 text-sm mb-4">
              Individual coverage for single students
            </p>
            <div className="text-2xl font-bold text-teal-600">
              From $59/month
            </div>
          </Card>

          {/* Couples */}
          <Card className="text-center p-6 border-2 border-gray-200 hover:border-teal-500 transition-colors">
            <Users className="w-12 h-12 text-teal-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Couples</h3>
            <p className="text-gray-600 text-sm mb-4">
              Coverage for you and your partner
            </p>
            <div className="text-2xl font-bold text-teal-600">
              From $419/month
            </div>
          </Card>

          {/* Single Parent */}
          <Card className="text-center p-6 border-2 border-gray-200 hover:border-teal-500 transition-colors">
            <Heart className="w-12 h-12 text-teal-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Single Parent</h3>
            <p className="text-gray-600 text-sm mb-4">
              Coverage for you and your children
            </p>
            <div className="text-2xl font-bold text-teal-600">
              From $279/month
            </div>
          </Card>

          {/* Family */}
          <Card className="text-center p-6 border-2 border-gray-200 hover:border-teal-500 transition-colors">
            <Users className="w-12 h-12 text-teal-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Family</h3>
            <p className="text-gray-600 text-sm mb-4">
              Comprehensive family coverage
            </p>
            <div className="text-2xl font-bold text-teal-600">
              From $699/month
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

// Main Insurance Component
export default function Insurance() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <InsuranceHero />
      <CalculateInsuranceCost />
      <CoverageOptions />
      <Footer />
    </div>
  );
}