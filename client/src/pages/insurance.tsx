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
        {/*<div className="mt-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold text-center mb-6">
              Popular Coverage Pricing
            </h3>
            <p className="text-center mb-8 opacity-90">
              Starting prices for international students
            </p>

            <div className="grid md:grid-cols-2 gap-6">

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
        </div>*/}
      </div>
    </section>
  );
};

// Enhanced Calculate Insurance Cost Section
const CalculateInsuranceCost = () => {
  const [selectedProvider, setSelectedProvider] = useState("bupa");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endDateOptions, setEndDateOptions] = useState<
    { value: string; label: string; months: number }[]
  >([]);
  const [numberOfAdults, setNumberOfAdults] = useState("1");
  const [numberOfChildren, setNumberOfChildren] = useState("0");
  const [showComparison, setShowComparison] = useState(false);
  const [calculatedResults, setCalculatedResults] = useState<any>(null);

  // Get current date in YYYY-MM-DD format
  const getCurrentDate = () => {
    return new Date().toISOString().split("T")[0];
  };

  // Validate date is not in the past
  const isValidDate = (dateString: string) => {
    const selectedDate = new Date(dateString);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return selectedDate >= today;
  };

  // Generate month-wise end date options from start date
  const generateEndDateOptions = (startDateStr: string) => {
    if (!startDateStr) return [];

    const startDate = new Date(startDateStr);
    const options = [];

    for (let i = 1; i <= 24; i++) {
      // Up to 24 months
      const endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + i);

      const optionValue = endDate.toISOString().split("T")[0];
      const monthLabel = endDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      options.push({
        value: optionValue,
        label: `${i} Month${i > 1 ? "s" : ""} (${monthLabel})`,
        months: i,
      });
    }

    return options;
  };

  // Handle start date change and generate end date options
  const handleStartDateChange = (dateStr: string) => {
    setStartDate(dateStr);
    setEndDate(""); // Reset end date
    if (dateStr && isValidDate(dateStr)) {
      const options = generateEndDateOptions(dateStr);
      setEndDateOptions(options);
    } else {
      setEndDateOptions([]);
    }
  };

  // Calculate months between two dates or get from selected option
  const calculateMonths = (start: string, end: string): number => {
    if (!start || !end) return 0;

    // Find the selected end date option to get exact month count
    const selectedOption = endDateOptions.find(
      (option) => option.value === end,
    );
    if (selectedOption) {
      return selectedOption.months;
    }

    // Fallback calculation
    const startDate = new Date(start);
    const endDate = new Date(end);
    const months = Math.ceil(
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30),
    );
    return Math.max(1, months);
  };

  // Determine coverage type based on adults and children
  const getCoverageType = (): string => {
    const adults = parseInt(numberOfAdults) || 1;
    const children = parseInt(numberOfChildren) || 0;

    if (adults === 1 && children === 0) return "singles";
    if (adults === 2 && children === 0) return "couples";
    if (adults === 1 && children > 0) return "single-parent";
    return "family";
  };

  // Calculate insurance prices for selected provider only
  const calculatePrices = () => {
    if (
      !startDate ||
      !endDate ||
      !isValidDate(startDate) ||
      !isValidDate(endDate)
    )
      return null;

    const months = calculateMonths(startDate, endDate);
    const coverageType = getCoverageType();
    const adults = parseInt(numberOfAdults) || 1;
    const children = parseInt(numberOfChildren) || 0;

    // Base monthly rates (simplified authentic pricing structure)
    const monthlyRates = {
      singles: { bupa: 59, allianz: 56 },
      couples: { bupa: 419, allianz: 398 },
      "single-parent": { bupa: 279, allianz: 265 },
      family: { bupa: 699, allianz: 669 },
    };

    const baseRates = monthlyRates[coverageType as keyof typeof monthlyRates];

    // Calculate total costs with quantity multipliers
    const totalPeople = adults + children;
    const multiplier =
      coverageType === "family" ? Math.max(1, totalPeople / 4) : 1;

    // Get rate for selected provider
    const selectedRate = baseRates[selectedProvider as keyof typeof baseRates];
    const totalCost = Math.round(selectedRate * months * multiplier);

    return {
      months,
      coverageType,
      totalPeople,
      provider: selectedProvider,
      providerName: selectedProvider === "bupa" ? "Bupa OSHC" : "Allianz Care",
      monthly: selectedRate,
      total: totalCost,
      adults,
      children,
    };
  };

  const handleCompareClick = () => {
    const results = calculatePrices();
    setCalculatedResults(results);
    setShowComparison(true);
  };

  return (
    <section className="py-8 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-2">
            <Calculator className="w-6 h-6 text-teal-600 mr-2" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Calculate Your Insurance Cost
            </h2>
          </div>
          <p className="text-gray-600">
            Get instant quotes by selecting your coverage details
          </p>
        </div>

        <Card className="shadow-lg border-0">
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Insurance Provider Selection */}
              <div>
                <h3 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                  <Shield className="w-4 h-4 mr-2 text-teal-600" />
                  Select Insurance Provider
                </h3>
                <div className="grid md:grid-cols-2 gap-3">
                  <Card
                    className={`cursor-pointer border-2 transition-all duration-300 ${
                      selectedProvider === "bupa"
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedProvider("bupa")}
                  >
                    <CardContent className="p-3 text-center">
                      <div className="w-20 h-20 mx-auto mb-1 rounded-full overflow-hidden flex items-center justify-center bg-[#009de0]">
                        <img
                          src="https://oshcaustralia.com.au/assets/Bupa-logo-08944f6685980bc8b5aaf6032465133e28cedddadede278c852c0a4500d7dd44.jpg"
                          alt="Bupa OSHC Logo"
                          className="w-18 h-18 object-cover"
                        />
                      </div>

                      <h4 className="font-bold text-md">Bupa OSHC</h4>
                      <p className="text-xs text-gray-600">Premium coverage</p>
                    </CardContent>
                  </Card>
                  <Card
                    className={`cursor-pointer border-2 transition-all duration-300 ${
                      selectedProvider === "allianz"
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => setSelectedProvider("allianz")}
                  >
                    <CardContent className="p-3 text-center">
                      <div className="w-20 h-20 mx-auto mb-1 rounded-full overflow-hidden flex items-center justify-center bg-[#00529b]">
                        <img
                          src="https://mediterraneohospital.gr/en3/wp-content/uploads/2015/02/Allianz-Worldwide-Care-logo.jpg"
                          alt="Allianz Care"
                          className="w-19 h-19 object-cover"
                        />
                      </div>

                      <h4 className="font-bold text-md">Allianz Care</h4>
                      <p className="text-xs text-gray-600">
                        Comprehensive care
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Date Selection & Family Details - Combined */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Date Selection */}
                <div>
                  <h3 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-teal-600" />
                    Coverage Period
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <Label
                        htmlFor="startDate"
                        className="text-sm font-medium text-gray-700 mb-1 block"
                      >
                        Start Date <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={startDate}
                        onChange={(e) => handleStartDateChange(e.target.value)}
                        min={getCurrentDate()}
                        className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                        required
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="endDate"
                        className="text-sm font-medium text-gray-700 mb-1 block"
                      >
                        End Date <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={endDate}
                        onValueChange={setEndDate}
                        disabled={!startDate || !isValidDate(startDate)}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-teal-500 focus:ring-teal-500">
                          <SelectValue
                            placeholder={
                              startDate && isValidDate(startDate)
                                ? "Select duration"
                                : "Select start date first"
                            }
                          />
                        </SelectTrigger>
                        <SelectContent>
                          {endDateOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    {startDate && endDate && isValidDate(startDate) && (
                      <div className="text-sm text-teal-600 font-medium">
                        Duration: {calculateMonths(startDate, endDate)} months
                      </div>
                    )}
                  </div>
                </div>

                {/* Family Details */}
                <div>
                  <h3 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                    <Users className="w-4 h-4 mr-2 text-teal-600" />
                    Family Details
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <Label
                        htmlFor="adults"
                        className="text-sm font-medium text-gray-700 mb-1 block"
                      >
                        Number of Adults
                      </Label>
                      <Input
                        id="adults"
                        type="number"
                        value={numberOfAdults}
                        onChange={(e) => setNumberOfAdults(e.target.value)}
                        min="1"
                        max="10"
                        className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="children"
                        className="text-sm font-medium text-gray-700 mb-1 block"
                      >
                        Number of Children
                      </Label>
                      <Input
                        id="children"
                        type="number"
                        value={numberOfChildren}
                        onChange={(e) => setNumberOfChildren(e.target.value)}
                        min="0"
                        max="10"
                        className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                      />
                    </div>
                    <div className="text-sm text-gray-600">
                      Type:{" "}
                      <strong className="text-teal-600 capitalize">
                        {getCoverageType().replace("-", " ")}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Calculate Button */}
              <div className="text-center">
                <Button
                  onClick={handleCompareClick}
                  disabled={!startDate || !endDate || !isValidDate(startDate)}
                  className="bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Calculator className="w-5 h-5 mr-2" />
                  Calculate Cost
                </Button>
              </div>

              {/* Results Section - Compact */}
              {showComparison && calculatedResults && (
                <div className="mt-6 border-t pt-4">
                  <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg p-4 border-2 border-teal-200">
                    {/* Header */}
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center ${selectedProvider === "bupa" ? "bg-red-600" : "bg-blue-600"}`}
                      >
                        <span className="text-white font-bold text-md">
                          {selectedProvider === "bupa" ? "B" : "A"}
                        </span>
                      </div>
                      <h4 className="font-bold text-lg">
                        {calculatedResults.providerName} Quote
                      </h4>
                    </div>

                    {/* Main Info Grid */}
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      {/* Left: Cost Info */}
                      <div className="text-center">
                        <div className="text-3xl font-bold text-gray-900 mb-1">
                          ${calculatedResults.total}
                        </div>
                        <div className="text-sm text-gray-600">
                          ${calculatedResults.monthly}/month ×{" "}
                          {calculatedResults.months} months
                        </div>
                      </div>

                      {/* Right: Coverage Info */}
                      <div className="text-sm space-y-1">
                        <div className="flex justify-between">
                          <span>Coverage:</span>
                          <span className="font-semibold capitalize">
                            {calculatedResults.coverageType.replace("-", " ")}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>People:</span>
                          <span className="font-semibold">
                            {calculatedResults.adults}A
                            {calculatedResults.children > 0 &&
                              `, ${calculatedResults.children}C`}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Benefits:</span>
                          <span className="font-semibold text-green-600">
                            Hospital + GP + Emergency
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <Button
                      className={`w-full ${
                        selectedProvider === "bupa"
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-blue-500 hover:bg-blue-600"
                      } text-white`}
                    >
                      Apply for {calculatedResults.providerName}
                    </Button>

                    {/* Footer Note */}
                    <div className="mt-3 text-center text-xs text-gray-600">
                      Quote valid for 30 days • Coverage starts from selected
                      date
                    </div>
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
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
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
