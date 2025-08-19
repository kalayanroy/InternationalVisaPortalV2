import { useState } from "react";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Plane,
  Shield,
  Clock,
  DollarSign,
  Users,
  MapPin,
  Calendar,
  User,
  Phone,
  Mail,
  FileText,
  Upload,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  ChevronUp,
  ChevronDown,
  Sun,
  CloudRain,
  Cloud,
  RefreshCw,
  Star,
  Zap,
  RotateCcw,
  Gift,
  X,
  Search,
  Filter,
  CreditCard,
  MessageCircle,
} from "lucide-react";
import { SiFacebook, SiX, SiInstagram, SiLinkedin } from "react-icons/si";
import Header from "@/components/header";
import Footer from "@/components/footer";

// Hero Section Component
const ETicketingHero = () => {
  return (
    <section className="relative h-[70vh] text-white px-4 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/api/placeholder/1920/800"
          alt="Aircraft taking off from runway"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600/80 to-teal-700/90"></div>
      </div>
      {/* Background decorative elements */}
      <div className="absolute top-10 right-10 opacity-20">
        <div className="w-32 h-32 rounded-full border-2 border-white flex items-center justify-center">
          <Plane className="w-16 h-16" />
        </div>
      </div>
      <div className="absolute top-20 right-32 w-4 h-4 bg-white rounded-full opacity-60"></div>
      <div className="absolute top-32 right-20 w-6 h-6 bg-yellow-400 rounded-full opacity-80"></div>

      <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center h-full py-20">
        {/* Left Content */}
        <div>
          {/* Promo Banner */}
          <div className="bg-black bg-opacity-20 rounded-full px-6 py-2 inline-flex items-center mb-8">
            <span className="text-yellow-400 mr-2">✈️</span>
            <span className="text-sm font-medium">
              Limited Time: Up to 30% Off International Flights!
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Your Dream <span className="text-yellow-400">Journey</span>
          </h1>
          <h2 className="text-3xl font-bold mb-6">Starts Here</h2>

          <p className="text-xl mb-8 leading-relaxed">
            Experience seamless flight booking with our premium e-ticketing
            service.
            <span className="text-pink-300">
              we make travel dreams come true.
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              onClick={() => {
                document.getElementById("book-now")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
              className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
            >
              <Plane className="w-5 h-5 mr-2" />
              Book Now
            </Button>
            {/*<Button
              variant="outline"
              className="border-white text-teal-600 hover:bg-white hover:text-teal-600 px-8 py-3 text-lg"
            >
              ▶ Watch Demo
            </Button>*/}
          </div>
        </div>

        {/* Right Content - Feature Cards */}
        <div className="space-y-6">
          {/* Feature Cards */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-black bg-opacity-20 rounded-lg p-4 text-center">
              <Shield className="w-8 h-8 mx-auto mb-2 text-green-400" />
              <div className="text-sm font-medium">Secure Booking</div>
            </div>
            <div className="bg-black bg-opacity-20 rounded-lg p-4 text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 text-blue-400" />
              <div className="text-sm font-medium">24/7 Support</div>
            </div>
            <div className="bg-black bg-opacity-20 rounded-lg p-4 text-center">
              <DollarSign className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
              <div className="text-sm font-medium">Best Prices</div>
            </div>
          </div>

          {/* Flight Card Example */}
          <div className="bg-black bg-opacity-30 rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <div className="text-left">
                <div className="text-2xl font-bold">AU</div>
                <div className="text-sm">Sydney</div>
                <div className="text-xs text-gray-300">SYD</div>
                <div className="text-xs text-gray-300">03:04</div>
              </div>
              <div className="text-center flex-1 px-4">
                <div className="text-sm text-gray-300">14h 25m</div>
                <div className="w-full h-px bg-gray-400 my-2"></div>
                <div className="text-xs text-gray-300">● Arrived in Dhaka</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">BD</div>
                <div className="text-sm">Dhaka</div>
                <div className="text-xs text-gray-300">DAC</div>
                <div className="text-xs text-gray-300">23:04</div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-400 mb-1">
                From $1,299
              </div>
              <div className="text-sm text-gray-300 mb-2">
                Round trip • Economy
              </div>
              <div className="text-xs text-gray-300">
                ✈️ Next departure in 7h 56m
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Multi-Step Booking Form Component
const BookingForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
    // Travel Details
    tripType: "roundtrip",
    from: "",
    to: "",
    departureDate: "",
    returnDate: "",
    travelClass: "",
    adults: "1",
    children: "0",
    infants: "0",
    // Passport Info
    passportNumber: "",
    issuingCountry: "",
    issuingDate: "",
    expiryDate: "",
    // Documents
    passportCopy: null,
    visaCopy: null,
    vaccinationCert: null,
    travelInsurance: null,
    // Terms
    agreeTerms: false,
    confirmAccurate: false,
    receiveUpdates: false,
  });

  const steps = [
    { number: 1, title: "Personal Info", icon: User },
    { number: 2, title: "Travel Details", icon: Plane },
    { number: 3, title: "Passport Info", icon: FileText },
    { number: 4, title: "Documents", icon: Upload },
  ];

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear field error when user starts typing
    if (formErrors[field]) {
      setFormErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateStep = (step: number) => {
    const errors: { [key: string]: string } = {};

    if (step === 1) {
      if (!formData.firstName) errors.firstName = "First name is required";
      if (!formData.lastName) errors.lastName = "Last name is required";
      if (!formData.dateOfBirth)
        errors.dateOfBirth = "Date of birth is required";
      if (!formData.gender) errors.gender = "Gender is required";
      if (!formData.email) errors.email = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.email = "Please enter a valid email address";
      }
      if (!formData.phone) errors.phone = "Phone number is required";
      if (!formData.address) errors.address = "Address is required";
    } else if (step === 2) {
      if (!formData.tripType) errors.tripType = "Trip type is required";
      if (!formData.from) errors.from = "Departure city is required";
      if (!formData.to) errors.to = "Destination city is required";
      if (!formData.departureDate)
        errors.departureDate = "Departure date is required";
      if (formData.tripType === "roundtrip" && !formData.returnDate) {
        errors.returnDate = "Return date is required for round trip";
      }
      if (!formData.travelClass)
        errors.travelClass = "Travel class is required";
      if (!formData.adults) errors.adults = "Number of adults is required";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep) && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <section id="book-now" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Plane className="w-8 h-8 text-teal-600 mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Complete Flight Booking
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            Fill out the form below to complete your flight booking
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={step.number} className="flex items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                      currentStep === step.number
                        ? "bg-teal-600 text-white"
                        : currentStep > step.number
                          ? "bg-green-500 text-white"
                          : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {currentStep > step.number ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      step.number
                    )}
                  </div>
                  <span
                    className={`ml-2 font-medium ${
                      currentStep === step.number
                        ? "text-teal-600"
                        : "text-gray-600"
                    }`}
                  >
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-16 h-1 mx-4 ${
                        currentStep > step.number
                          ? "bg-green-500"
                          : "bg-gray-300"
                      }`}
                    ></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <Card className="max-w-4xl mx-auto">
          <CardContent className="p-8">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div>
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mr-4">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Personal Information
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <User className="w-4 h-4 inline mr-2" />
                      First Name *
                    </Label>
                    <Input
                      placeholder="Enter your first name"
                      value={formData.firstName}
                      onChange={(e) =>
                        updateFormData("firstName", e.target.value)
                      }
                      className={`h-12 ${formErrors.firstName ? "border-red-500" : ""}`}
                    />
                    {formErrors.firstName && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <User className="w-4 h-4 inline mr-2" />
                      Last Name *
                    </Label>
                    <Input
                      placeholder="Enter your last name"
                      value={formData.lastName}
                      onChange={(e) =>
                        updateFormData("lastName", e.target.value)
                      }
                      className={`h-12 ${formErrors.lastName ? "border-red-500" : ""}`}
                    />
                    {formErrors.lastName && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.lastName}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Date of Birth *
                    </Label>
                    <Input
                      type="date"
                      placeholder="yyyy-mm-dd"
                      value={formData.dateOfBirth}
                      onChange={(e) =>
                        updateFormData("dateOfBirth", e.target.value)
                      }
                      className={`h-12 ${formErrors.dateOfBirth ? "border-red-500" : ""}`}
                    />
                    {formErrors.dateOfBirth && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.dateOfBirth}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Users className="w-4 h-4 inline mr-2" />
                      Gender *
                    </Label>
                    <select
                      className={`px-3 py-3 border border-gray-300 rounded w-full focus:border-teal-500 focus:ring-teal-500 ${formErrors.gender ? "border-red-500" : ""}`}
                      value={formData.gender}
                      onChange={(e) => updateFormData("gender", e.target.value)}
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    {formErrors.gender && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.gender}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address *
                    </Label>
                    <Input
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => updateFormData("email", e.target.value)}
                      className={`h-12 ${formErrors.email ? "border-red-500" : ""}`}
                    />
                    {formErrors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Phone className="w-4 h-4 inline mr-2" />
                      Phone Number *
                    </Label>
                    <Input
                      placeholder="+880 1700-000000"
                      value={formData.phone}
                      onChange={(e) => updateFormData("phone", e.target.value)}
                      className={`h-12 ${formErrors.phone ? "border-red-500" : ""}`}
                    />
                    {formErrors.phone && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <Label className="text-teal-600 font-medium mb-2 block">
                    <MapPin className="w-4 h-4 inline mr-2" />
                    Address *
                  </Label>
                  <Textarea
                    placeholder="Enter your complete address"
                    value={formData.address}
                    onChange={(e) => updateFormData("address", e.target.value)}
                    className={`min-h-24 ${formErrors.address ? "border-red-500" : ""}`}
                  />
                  {formErrors.address && (
                    <p className="text-red-500 text-sm mt-1">
                      {formErrors.address}
                    </p>
                  )}
                </div>

                <div className="flex justify-end mt-8">
                  <Button
                    onClick={nextStep}
                    className="bg-teal-600 hover:bg-teal-700 px-8 py-3"
                  >
                    Next: Travel Details
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Travel Details */}
            {currentStep === 2 && (
              <div>
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mr-4">
                    <Plane className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Travel Details
                  </h3>
                </div>

                {/* Trip Type */}
                <div className="mb-6">
                  <Label className="text-teal-600 font-medium mb-4 block">
                    <Plane className="w-4 h-4 inline mr-2" />
                    Trip Type *
                  </Label>
                  <div className="grid grid-cols-3 gap-4">
                    <div
                      className={`border-2 rounded-lg p-4 cursor-pointer text-center transition-all ${
                        formData.tripType === "roundtrip"
                          ? "border-teal-500 bg-teal-50"
                          : "border-gray-200"
                      }`}
                      onClick={() => updateFormData("tripType", "roundtrip")}
                    >
                      <div className="text-teal-600 mb-2">⇄</div>
                      <div className="font-medium">Round Trip</div>
                    </div>
                    <div
                      className={`border-2 rounded-lg p-4 cursor-pointer text-center transition-all ${
                        formData.tripType === "oneway"
                          ? "border-teal-500 bg-teal-50"
                          : "border-gray-200"
                      }`}
                      onClick={() => updateFormData("tripType", "oneway")}
                    >
                      <div className="text-teal-600 mb-2">→</div>
                      <div className="font-medium">One Way</div>
                    </div>
                    <div
                      className={`border-2 rounded-lg p-4 cursor-pointer text-center transition-all ${
                        formData.tripType === "multicity"
                          ? "border-teal-500 bg-teal-50"
                          : "border-gray-200"
                      }`}
                      onClick={() => updateFormData("tripType", "multicity")}
                    >
                      <div className="text-teal-600 mb-2">⊚</div>
                      <div className="font-medium">Multi-City</div>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Plane className="w-4 h-4 inline mr-2" />
                      From *
                    </Label>
                    <select
                      className={`px-3 py-3 border border-gray-300 rounded w-full focus:border-teal-500 focus:ring-teal-500 ${formErrors.from ? "border-red-500" : ""}`}
                      value={formData.from}
                      onChange={(e) => updateFormData("from", e.target.value)}
                    >
                      <option value="">Select Departure City</option>
                      <option value="dhc">Dhaka (DAC)</option>
                      <option value="cgp">Chittagong (CGP)</option>
                      <option value="syl">Sylhet (ZYL)</option>
                    </select>
                    {formErrors.from && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.from}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      To *
                    </Label>
                    <select
                      className={`px-3 py-3 border border-gray-300 rounded w-full focus:border-teal-500 focus:ring-teal-500 ${formErrors.to ? "border-red-500" : ""}`}
                      value={formData.to}
                      onChange={(e) => updateFormData("to", e.target.value)}
                    >
                      <option value="">Select Destination City</option>
                      <option value="syd">Sydney (SYD)</option>
                      <option value="mel">Melbourne (MEL)</option>
                      <option value="bne">Brisbane (BNE)</option>
                      <option value="per">Perth (PER)</option>
                    </select>
                    {formErrors.to && (
                      <p className="text-red-500 text-sm mt-1">
                        {formErrors.to}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Departure Date *
                    </Label>
                    <Input
                      type="date"
                      placeholder="yyyy-mm-dd"
                      value={formData.departureDate}
                      onChange={(e) =>
                        updateFormData("departureDate", e.target.value)
                      }
                      className="h-12"
                    />
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Return Date
                    </Label>
                    <Input
                      type="date"
                      placeholder="yyyy-mm-dd"
                      value={formData.returnDate}
                      onChange={(e) =>
                        updateFormData("returnDate", e.target.value)
                      }
                      className="h-12"
                      disabled={formData.tripType === "oneway"}
                    />
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Plane className="w-4 h-4 inline mr-2" />
                      Travel Class *
                    </Label>
                    <select
                      className="pl-10 py-2 border border-gray-300 rounded w-full focus:border-blue-500 focus:ring-blue-500"
                      value={formData.travelClass}
                      //onValueChange={(value) =>
                      //  updateFormData("travelClass", value)
                      // }
                    >
                      <option value="">Select Class</option>
                      <option value="economy">Economy</option>
                      <option value="premium">Premium Economy</option>
                      <option value="business">Business</option>
                      <option value="first">First Class</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-6">
                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <User className="w-4 h-4 inline mr-2" />
                      Adults (12+ years) *
                    </Label>
                    <select
                      className="pl-10 py-2 border border-gray-300 rounded w-full focus:border-blue-500 focus:ring-blue-500"
                      value={formData.adults}
                      //onValueChange={(value) => updateFormData("adults", value)}
                    >
                      <option value="">Select Adults</option>
                      <option value="1">1 Adult</option>
                      <option value="2">2 Adults</option>
                      <option value="3">3 Adults</option>
                      <option value="4">4 Adults</option>
                      <option value="5">5 Adults</option>
                    </select>
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Users className="w-4 h-4 inline mr-2" />
                      Children (2-11 years)
                    </Label>
                    <select
                      className="pl-10 py-2 border border-gray-300 rounded w-full focus:border-blue-500 focus:ring-blue-500"
                      value={formData.children}
                      //onValueChange={(value) =>
                      //  updateFormData("children", value)
                      //}
                    >
                      <option value="">Select Children</option>
                      <option value="0">0 Children</option>
                      <option value="1">1 Child</option>
                      <option value="2">2 Children</option>
                      <option value="3">3 Children</option>
                      <option value="4">4 Children</option>
                      <option value="5">5 Children</option>
                    </select>
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Users className="w-4 h-4 inline mr-2" />
                      Infants (0-2 years)
                    </Label>
                    <select
                      className="pl-10 py-2 border border-gray-300 rounded w-full focus:border-blue-500 focus:ring-blue-500"
                      value={formData.infants}
                      //onValueChange={(value) =>
                      //  updateFormData("infants", value)
                      //}
                    >
                      <option value="">Select Infants</option>
                      <option value="0">0 Infants</option>
                      <option value="1">1 Infant</option>
                      <option value="2">2 Infants</option>
                      <option value="3">3 Infants</option>
                      <option value="4">4 Infants</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <Button
                    onClick={prevStep}
                    variant="outline"
                    className="px-8 py-3"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Previous
                  </Button>
                  <Button
                    onClick={nextStep}
                    className="bg-teal-600 hover:bg-teal-700 px-8 py-3"
                  >
                    Next: Passport Info
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Passport Information */}
            {currentStep === 3 && (
              <div>
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mr-4">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Passport Information
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <FileText className="w-4 h-4 inline mr-2" />
                      Passport Number *
                    </Label>
                    <Input
                      placeholder="344365326456234"
                      value={formData.passportNumber}
                      onChange={(e) =>
                        updateFormData("passportNumber", e.target.value)
                      }
                      className="h-12"
                    />
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      Issuing Country *
                    </Label>
                    <select
                      className="pl-10 py-2 border border-gray-300 rounded w-full focus:border-blue-500 focus:ring-blue-500"
                      value={formData.issuingCountry}
                      //onValueChange={(value) =>
                      //  updateFormData("issuingCountry", value)
                      // }
                    >
                      <option value="">Select Issuing Country</option>
                      <option value="bd">🇧🇩 Bangladesh</option>
                      <option value="in">🇮🇳 India</option>
                      <option value="pk">🇵🇰 Pakistan</option>
                      <option value="lk">🇱🇰 Sri Lanka</option>
                    </select>
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Issuing Date *
                    </Label>
                    <Input
                      type="date"
                      placeholder="2025-08-09"
                      value={formData.issuingDate}
                      onChange={(e) =>
                        updateFormData("issuingDate", e.target.value)
                      }
                      className="h-12"
                    />
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Expiry Date *
                    </Label>
                    <Input
                      type="date"
                      placeholder="2025-08-30"
                      value={formData.expiryDate}
                      onChange={(e) =>
                        updateFormData("expiryDate", e.target.value)
                      }
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <Button
                    onClick={prevStep}
                    variant="outline"
                    className="px-8 py-3"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Previous
                  </Button>
                  <Button
                    onClick={nextStep}
                    className="bg-teal-600 hover:bg-teal-700 px-8 py-3"
                  >
                    Next: Documents
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 4: Document Upload */}
            {currentStep === 4 && (
              <div>
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mr-4">
                    <Upload className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Document Upload
                  </h3>
                </div>

                {/* Required Documents Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                  <div className="flex items-center mb-3">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-2">
                      <span className="text-white text-sm">i</span>
                    </div>
                    <h4 className="text-blue-700 font-semibold">
                      Required Documents
                    </h4>
                  </div>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Passport copy (clear, colored scan)</li>
                    <li>• Visa (if required for destination)</li>
                    <li>• COVID-19 vaccination certificate</li>
                    <li>• Travel insurance (recommended)</li>
                  </ul>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Passport Copy */}
                  <div>
                    <Label className="text-teal-600 font-medium mb-3 block">
                      <FileText className="w-4 h-4 inline mr-2" />
                      Passport Copy *
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-500 transition-colors cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium mb-1">
                        Click to upload passport copy
                      </p>
                      <p className="text-gray-500 text-sm">
                        PDF, JPG, PNG (Max 5MB)
                      </p>
                    </div>
                  </div>

                  {/* Visa Copy */}
                  <div>
                    <Label className="text-teal-600 font-medium mb-3 block">
                      <FileText className="w-4 h-4 inline mr-2" />
                      Visa Copy (if applicable)
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-500 transition-colors cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium mb-1">
                        Click to upload visa copy
                      </p>
                      <p className="text-gray-500 text-sm">
                        PDF, JPG, PNG (Max 5MB)
                      </p>
                    </div>
                  </div>

                  {/* Vaccination Certificate */}
                  <div>
                    <Label className="text-teal-600 font-medium mb-3 block">
                      <Shield className="w-4 h-4 inline mr-2" />
                      Vaccination Certificate
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-500 transition-colors cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium mb-1">
                        Click to upload vaccination certificate
                      </p>
                      <p className="text-gray-500 text-sm">
                        PDF, JPG, PNG (Max 5MB)
                      </p>
                    </div>
                  </div>

                  {/* Travel Insurance */}
                  <div>
                    <Label className="text-teal-600 font-medium mb-3 block">
                      <Shield className="w-4 h-4 inline mr-2" />
                      Travel Insurance
                    </Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-500 transition-colors cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium mb-1">
                        Click to upload insurance document
                      </p>
                      <p className="text-gray-500 text-sm">
                        PDF, JPG, PNG (Max 5MB)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="mt-12">
                  <div className="flex items-center mb-8">
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center mr-3">
                      <FileText className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900">
                      Terms and Conditions
                    </h4>
                  </div>

                  {/* Expandable Terms Section */}
                  <div className="bg-gray-50 border rounded-lg mb-6">
                    <button className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors">
                      <span className="font-medium text-gray-900">
                        Click to read complete Terms & Conditions
                      </span>
                      <ChevronDown className="w-5 h-5 text-gray-600" />
                    </button>

                    <div className="p-6 border-t bg-white">
                      <div className="space-y-6">
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-3">
                            🇧🇩 Bangladesh Travel Regulations
                          </h5>
                          <ul className="text-sm text-gray-700 space-y-1 ml-4">
                            <li>
                              • Valid passport with minimum 6 months validity
                              required
                            </li>
                            <li>
                              • Exit clearance from Bangladesh immigration
                              mandatory
                            </li>
                            <li>
                              • Tax clearance certificate may be required for
                              certain travelers
                            </li>
                            <li>
                              • Foreign exchange regulations as per Bangladesh
                              Bank guidelines
                            </li>
                            <li>
                              • COVID-19 vaccination certificate required for
                              international travel
                            </li>
                          </ul>
                        </div>

                        <div>
                          <h5 className="font-semibold text-gray-900 mb-3">
                            🇦🇺 Australia Entry Requirements
                          </h5>
                          <ul className="text-sm text-gray-700 space-y-1 ml-4">
                            <li>
                              • Valid visa required for all Bangladeshi passport
                              holders
                            </li>
                            <li>
                              • Passport must be valid for entire stay duration
                            </li>
                            <li>
                              • Proof of sufficient funds for stay required
                            </li>
                            <li>• Return or onward travel ticket mandatory</li>
                            <li>• Health insurance coverage recommended</li>
                            <li>
                              • Quarantine requirements as per current health
                              protocols
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Checkboxes */}
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="terms"
                        checked={formData.agreeTerms}
                        onCheckedChange={(checked) =>
                          updateFormData("agreeTerms", checked)
                        }
                      />
                      <Label
                        htmlFor="terms"
                        className="text-gray-700 leading-relaxed"
                      >
                        I have read and agree to the{" "}
                        <strong>Terms and Conditions</strong> mentioned above. *
                      </Label>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="accurate"
                        checked={formData.confirmAccurate}
                        onCheckedChange={(checked) =>
                          updateFormData("confirmAccurate", checked)
                        }
                      />
                      <Label
                        htmlFor="accurate"
                        className="text-gray-700 leading-relaxed"
                      >
                        I confirm that all the information provided is accurate
                        and complete. *
                      </Label>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id="updates"
                        checked={formData.receiveUpdates}
                        onCheckedChange={(checked) =>
                          updateFormData("receiveUpdates", checked)
                        }
                      />
                      <Label
                        htmlFor="updates"
                        className="text-gray-700 leading-relaxed"
                      >
                        I would like to receive updates and promotional offers
                        via email and SMS.
                      </Label>
                    </div>
                  </div>

                  {/* Submit Section */}
                  <div className="flex justify-between items-center mt-8">
                    <Button
                      onClick={prevStep}
                      variant="outline"
                      className="px-8 py-3"
                    >
                      <ArrowLeft className="w-5 h-5 mr-2" />
                      Previous
                    </Button>
                    <Button className="bg-teal-600 hover:bg-teal-700 px-8 py-3 text-lg">
                      <Plane className="w-5 h-5 mr-2" />
                      Submit Booking Request
                    </Button>
                  </div>

                  <p className="text-center text-gray-600 text-sm mt-4">
                    After submission, our team will review your request and
                    contact you within 2 hours with flight options and pricing.
                  </p>
                </div>

                <div className="flex justify-between mt-8">
                  <Button
                    onClick={prevStep}
                    variant="outline"
                    className="px-8 py-3"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Previous
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

// Live Travel Information Section
const LiveTravelInfo = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Plane className="w-8 h-8 text-teal-600 mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Live Travel Information
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            Stay updated with real-time travel data and essential information
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Essential Travel Documents */}
          <Card className="bg-blue-50 border-blue-100">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Essential Travel Documents
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <FileText className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-700">
                      Valid Passport
                    </h4>
                    <p className="text-sm text-blue-600">
                      Must be valid for at least 6 months from travel date
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-700">
                      Australian Visa
                    </h4>
                    <p className="text-sm text-green-600">
                      Required for all Bangladeshi passport holders
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Shield className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-700">
                      Health Certificate
                    </h4>
                    <p className="text-sm text-purple-600">
                      COVID-19 vaccination proof may be required
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-orange-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Shield className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-orange-700">
                      Travel Insurance
                    </h4>
                    <p className="text-sm text-orange-600">
                      Highly recommended for international travel
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Smart Packing Tips */}
          <Card className="bg-green-50 border-green-100">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                  <Upload className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Smart Packing Tips
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-gray-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Upload className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-700">
                      Baggage Allowance
                    </h4>
                    <p className="text-sm text-gray-600">
                      Economy: 23kg, Business: 32kg, First: 40kg
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-red-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <X className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-700">
                      Prohibited Items
                    </h4>
                    <p className="text-sm text-red-600">
                      Liquids over 100ml, sharp objects, batteries in checked
                      bags
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Cloud className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-blue-700">
                      Climate Preparation
                    </h4>
                    <p className="text-sm text-blue-600">
                      Australia has opposite seasons - pack accordingly
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-yellow-600 rounded flex items-center justify-center flex-shrink-0 mt-1">
                    <Zap className="w-3 h-3 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-yellow-700">
                      Power Adapters
                    </h4>
                    <p className="text-sm text-yellow-600">
                      Australia uses Type I plugs (3-pin flat)
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

// Live Data Section (Weather, Currency, News) - Now with real API integration
const LiveDataSection = () => {
  // Fetch live weather data
  const {
    data: weatherData,
    isLoading: weatherLoading,
    refetch: refetchWeather,
  } = useQuery({
    queryKey: ["/api/live/weather"],
    refetchInterval: 60000, // Refresh every minute
  });

  // Fetch live currency data
  const {
    data: currencyData,
    isLoading: currencyLoading,
    refetch: refetchCurrency,
  } = useQuery({
    queryKey: ["/api/live/currency"],
    refetchInterval: 300000, // Refresh every 5 minutes
  });

  // Fetch live news data
  const {
    data: newsData,
    isLoading: newsLoading,
    refetch: refetchNews,
  } = useQuery({
    queryKey: ["/api/live/news"],
    refetchInterval: 600000, // Refresh every 10 minutes
  });

  const getWeatherIcon = (condition: string) => {
    if (condition.includes("Clear") || condition.includes("Sunny")) return Sun;
    if (condition.includes("Rain") || condition.includes("Overcast"))
      return CloudRain;
    return Cloud;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Live Weather */}
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                    <Sun className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900">Live Weather</h3>
                  <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                    LIVE
                  </span>
                </div>
                <button onClick={() => refetchWeather()}>
                  <RefreshCw
                    className={`w-4 h-4 text-gray-400 hover:text-gray-600 ${weatherLoading ? "animate-spin" : ""}`}
                  />
                </button>
              </div>

              <div className="space-y-4">
                {weatherLoading ? (
                  <div className="text-center py-8">
                    <RefreshCw className="w-6 h-6 animate-spin text-gray-400 mx-auto" />
                    <p className="text-sm text-gray-500 mt-2">
                      Loading weather data...
                    </p>
                  </div>
                ) : weatherData?.cities ? (
                  weatherData.cities.map((city: any, index: number) => {
                    const WeatherIcon = getWeatherIcon(city.condition);
                    return (
                      <div
                        key={index}
                        className="flex items-center justify-between"
                      >
                        <div>
                          <div className="flex items-center">
                            <span className="text-xs text-gray-500 mr-2">
                              {city.code}
                            </span>
                            <span className="font-medium">{city.city}</span>
                          </div>
                          <div className="text-xs text-gray-500">
                            {city.time}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center">
                            <WeatherIcon className="w-5 h-5 text-yellow-500 mr-2" />
                            <span className="text-2xl font-bold">
                              {city.temp}
                            </span>
                          </div>
                          <div className="text-xs text-gray-600">
                            {city.condition}
                          </div>
                          <div className="text-xs text-gray-500">
                            Feels {city.feels} • {city.humidity} humidity
                          </div>
                          {city.rain && (
                            <div className="text-xs text-blue-600">
                              💧 Rain: {city.rain}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    Weather data unavailable
                  </div>
                )}
              </div>

              <div className="text-xs text-gray-500 text-center mt-4">
                Updated {weatherData?.lastUpdated || "Never"}
              </div>
            </CardContent>
          </Card>

          {/* Live Currency Rates */}
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                    <DollarSign className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900">
                    Live Currency Rates
                  </h3>
                  <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                    LIVE
                  </span>
                </div>
                <button onClick={() => refetchCurrency()}>
                  <RefreshCw
                    className={`w-4 h-4 text-gray-400 hover:text-gray-600 ${currencyLoading ? "animate-spin" : ""}`}
                  />
                </button>
              </div>

              <div className="bg-green-50 rounded-lg p-3 mb-4 text-center">
                <div className="text-sm text-green-700 font-medium">
                  Base Currency
                </div>
                <div className="text-2xl font-bold text-green-800">
                  1 {currencyData?.base || "AUD"} =
                </div>
              </div>

              <div className="space-y-3">
                {currencyLoading ? (
                  <div className="text-center py-8">
                    <RefreshCw className="w-6 h-6 animate-spin text-gray-400 mx-auto" />
                    <p className="text-sm text-gray-500 mt-2">
                      Loading rates...
                    </p>
                  </div>
                ) : currencyData?.rates ? (
                  Object.entries(currencyData.rates).map(
                    ([code, rate]: [string, any]) => {
                      const currencies = {
                        AUD: {
                          name: "Australian Dollar",
                          flag: "AU",
                          color: "blue",
                        },
                        BDT: {
                          name: "Bangladeshi Taka",
                          flag: "BD",
                          color: "green",
                        },
                        USD: { name: "US Dollar", flag: "US", color: "blue" },
                        AED: {
                          name: "UAE Dirham",
                          flag: "AE",
                          color: "orange",
                        },
                        SGD: {
                          name: "Singapore Dollar",
                          flag: "SG",
                          color: "red",
                        },
                      };
                      const currency =
                        currencies[code as keyof typeof currencies];

                      return (
                        <div
                          key={code}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center">
                            <span
                              className={`text-xs bg-${currency?.color || "gray"}-100 text-${currency?.color || "gray"}-700 px-2 py-1 rounded mr-2`}
                            >
                              {currency?.flag || code}
                            </span>
                            <div>
                              <div className="font-medium text-sm">{code}</div>
                              <div className="text-xs text-gray-500">
                                {currency?.name || code}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">
                              {typeof rate === "number"
                                ? rate.toFixed(rate < 1 ? 4 : 2)
                                : rate}
                            </div>
                            <div className="text-xs text-gray-500">
                              {code === currencyData.base ? "Base" : "—"}
                            </div>
                          </div>
                        </div>
                      );
                    },
                  )
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    Currency data unavailable
                  </div>
                )}
              </div>

              <div className="text-xs text-gray-500 text-center mt-4">
                Updated {currencyData?.lastUpdated || "Never"}
              </div>
            </CardContent>
          </Card>

          {/* Live Travel News - Compressed */}
          <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center mr-2">
                    <FileText className="w-3 h-3 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    Live Travel News
                  </h3>
                  <span className="ml-2 text-xs bg-green-500 text-white px-1.5 py-0.5 rounded-full">
                    LIVE
                  </span>
                </div>
                <button onClick={() => refetchNews()}>
                  <RefreshCw
                    className={`w-3 h-3 text-gray-400 hover:text-gray-600 ${newsLoading ? "animate-spin" : ""}`}
                  />
                </button>
              </div>

              <div className="space-y-2">
                {newsLoading ? (
                  <div className="text-center py-4">
                    <RefreshCw className="w-4 h-4 animate-spin text-gray-400 mx-auto" />
                    <p className="text-xs text-gray-500 mt-1">Loading...</p>
                  </div>
                ) : newsData?.articles?.length ? (
                  newsData.articles.map((article: any, index: number) => (
                    <div
                      key={article.id || index}
                      className="border-l-2 border-purple-500 pl-2 py-1"
                    >
                      <div className="flex items-center mb-1">
                        <span className="text-xs bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded mr-2">
                          {article.keyword?.toUpperCase() || "TRAVEL"}
                        </span>
                        <span className="text-xs font-medium text-gray-600">
                          {article.source}
                        </span>
                      </div>
                      <h4 className="text-xs font-semibold text-gray-900 mb-1 line-clamp-2">
                        {article.title}
                      </h4>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-purple-600">
                          {article.publishedAt
                            ? new Date(article.publishedAt).toLocaleDateString()
                            : "Today"}
                        </span>
                        {article.url && article.url !== "#" && (
                          <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-blue-500 hover:text-blue-700"
                          >
                            Read →
                          </a>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-2 text-gray-500 text-xs">
                    No travel news available
                  </div>
                )}
              </div>

              <div className="text-xs text-gray-500 text-center mt-2">
                Updated {newsData?.lastUpdated || "Never"}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

// Popular Destinations Section
const PopularDestinations = () => {
  const [showAllDestinations, setShowAllDestinations] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    travelDate: "",
    passengers: "1",
    message: "",
  });

  const handleBookNow = (destination) => {
    setSelectedDestination(destination);
    setShowBookingModal(true);
  };

  const updateBookingForm = (field, value) => {
    setBookingForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const submitBooking = async () => {
    try {
      await apiRequest("/api/destination-bookings", {
        method: "POST",
        body: JSON.stringify({
          destination: selectedDestination,
          ...bookingForm,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      setShowBookingModal(false);
      setBookingForm({
        name: "",
        email: "",
        phone: "",
        travelDate: "",
        passengers: "1",
        message: "",
      });

      // Show success message
      alert("Booking request submitted successfully!");
    } catch (error) {
      console.error("Error submitting booking:", error);
      alert("Failed to submit booking. Please try again.");
    }
  };

  const destinations = [
    {
      city: "Sydney",
      country: "Australia",
      logo: "http://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg",
      description:
        "Iconic Opera House, Harbour Bridge, and stunning beaches await in this vibrant city.",
      price: "$1,299",
      rating: 4.9,
      duration: "14h 30m",
      stops: "Direct",
      gradient: "from-blue-400 to-blue-600",
      icon: "🏙️",
      backgroundImage:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg/1920px-Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg",
    },
    {
      city: "Melbourne",
      country: "Australia",
      logo: "http://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg",
      description:
        "Cultural capital with amazing coffee culture, street art, and world-class dining scene.",
      price: "$1,399",
      rating: 4.8,
      duration: "15h 45m",
      stops: "1 Stop",
      gradient: "from-purple-400 to-purple-600",
      icon: "☕",
      backgroundImage:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Melburnian_Skyline_b.jpg/1280px-Melburnian_Skyline_b.jpg",
    },
    {
      city: "Brisbane",
      country: "Australia",
      logo: "http://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg",
      description:
        "Gateway to Gold Coast and Great Barrier Reef with perfect subtropical climate.",
      price: "$1,199",
      rating: 4.7,
      duration: "16h 20m",
      stops: "1 Stop",
      gradient: "from-green-400 to-green-600",
      icon: "🌴",
      backgroundImage:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Brisbane_CBD_seen_from_Kangaroo_Point%2C_2024%2C_01_%282%29.jpg/1920px-Brisbane_CBD_seen_from_Kangaroo_Point%2C_2024%2C_01_%282%29.jpg",
    },
    {
      city: "Perth",
      country: "Australia",
      logo: "http://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg",
      description:
        "Beautiful beaches, wine regions, and one of the world's most isolated major cities.",
      price: "$1,599",
      rating: 4.6,
      duration: "18h 15m",
      stops: "2 Stops",
      gradient: "from-orange-400 to-red-500",
      icon: "🏖️",
      backgroundImage:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Perth_CBD_skyline_from_State_War_Memorial_Lookout%2C_2023%2C_04_b.jpg/1920px-Perth_CBD_skyline_from_State_War_Memorial_Lookout%2C_2023%2C_04_b.jpg",
    },
  ];

  const allDestinations = [
    ...destinations,
    {
      city: "Adelaide",
      country: "Australia",
      price: "$1,449",
      icon: "🍷",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Adelaide_skyline%2C_December_2022_b.jpg/1920px-Adelaide_skyline%2C_December_2022_b.jpg",
    },
    {
      city: "Gold Coast",
      country: "Australia",
      price: "$1,249",
      icon: "🏄",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Gold_Coast_skyline_%28Unsplash%29.jpg/1280px-Gold_Coast_skyline_%28Unsplash%29.jpg",
    },
    { city: "Dubai", country: "UAE", price: "$899", icon: "🏗️", logo: "" },
    {
      city: "Singapore",
      country: "Singapore",
      price: "$699",
      icon: "🏙️",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Dubai_Marina_Skyline.jpg/1280px-Dubai_Marina_Skyline.jpg",
    },
    {
      city: "Kuala Lumpur",
      country: "Malaysia",
      price: "$599",
      icon: "🏢",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Kl-skyline-at-night-2022.jpg/1920px-Kl-skyline-at-night-2022.jpg",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mr-4">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Popular Destinations
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            Discover amazing places around the world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {destinations.map((destination, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer flex flex-col"
            >
              <div className="h-32 relative overflow-hidden">
                {destination.backgroundImage && (
                  <img
                    src={destination.backgroundImage}
                    alt={`${destination.city} destination`}
                    className="w-full h-full object-cover"
                  />
                )}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${destination.gradient} opacity-10`}
                ></div>
                <div className="absolute top-2 left-2">
                  <img
                    src={(destination as any).logo}
                    alt={`${(destination as any).logo} logo`}
                    width={40}
                    height={40}
                    className="w12 h12 object-contain rounded-md"
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  {/*<div className="text-4xl opacity-80">{destination.icon}</div>*/}
                </div>
                <div className="absolute bottom-2 right-2">
                  <div className="text-white font-bold text-lg">
                    {destination.city}
                  </div>
                </div>
                {destination.city === "Brisbane" && (
                  <div className="absolute top-2 right-2">
                    <Sun className="w-6 h-6 text-yellow-300" />
                  </div>
                )}
              </div>

              <CardContent className="p-4 flex flex-col h-full">
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  {destination.city}, {destination.country}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">
                  {destination.description}
                </p>

                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(destination.rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-2">
                    ({destination.rating})
                  </span>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-lg text-gray-600">From</div>
                    <div className="text-2xl font-bold text-teal-600">
                      {destination.price}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {destination.duration}
                  </div>
                  <div className="flex items-center">
                    <Plane className="w-4 h-4 mr-1" />
                    {destination.stops}
                  </div>
                </div>

                <Button
                  //onClick={() => handleBookNow(destination)}
                  onClick={() => {
                    document.getElementById("book-now")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  className="w-full bg-teal-600 hover:bg-teal-700 mt-auto"
                >
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Dialog
            open={showAllDestinations}
            onOpenChange={setShowAllDestinations}
          >
            <DialogTrigger asChild>
              <Button className="bg-teal-600 hover:bg-teal-700 px-8 py-3 text-lg">
                🌍 View All Destinations
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold mb-4">
                  All Destinations
                </DialogTitle>
                <p className="text-gray-600">
                  Choose from 50+ amazing destinations worldwide
                </p>
              </DialogHeader>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                {allDestinations.map((dest, index) => (
                  <Card
                    key={index}
                    className="p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <span className="text-2xl mr-3">{dest.icon}</span>
                        <div>
                          <h4 className="font-bold">{dest.city}</h4>
                          <p className="text-sm text-gray-500">
                            {dest.country}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-teal-600">
                          {dest.price}
                        </div>
                        <div className="text-xs text-gray-500">from</div>
                      </div>
                    </div>
                    <Button
                      //onClick={() => handleBookNow(dest)}
                      onClick={() => {
                        document.getElementById("book-now")?.scrollIntoView({
                          behavior: "smooth",
                        });
                      }}
                      className="w-full bg-teal-600 hover:bg-teal-700"
                    >
                      Book Now
                    </Button>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowAllDestinations(false)}
                >
                  Close
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Destination Booking Modal */}
        <Dialog open={showBookingModal} onOpenChange={setShowBookingModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-teal-600">
                Book {selectedDestination?.city}, {selectedDestination?.country}
              </DialogTitle>
              <p className="text-gray-600">
                Complete your booking request for this amazing destination
              </p>
            </DialogHeader>

            <div className="space-y-4 mt-6">
              <div>
                <Label className="text-teal-600 font-medium mb-2 block">
                  <User className="w-4 h-4 inline mr-2" />
                  Full Name *
                </Label>
                <Input
                  placeholder="Enter your full name"
                  value={bookingForm.name}
                  onChange={(e) => updateBookingForm("name", e.target.value)}
                  className="h-12"
                />
              </div>

              <div>
                <Label className="text-teal-600 font-medium mb-2 block">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email Address *
                </Label>
                <Input
                  type="email"
                  placeholder="your.email@example.com"
                  value={bookingForm.email}
                  onChange={(e) => updateBookingForm("email", e.target.value)}
                  className="h-12"
                />
              </div>

              <div>
                <Label className="text-teal-600 font-medium mb-2 block">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone Number *
                </Label>
                <Input
                  placeholder="+880 1700-000000"
                  value={bookingForm.phone}
                  onChange={(e) => updateBookingForm("phone", e.target.value)}
                  className="h-12"
                />
              </div>

              <div>
                <Label className="text-teal-600 font-medium mb-2 block">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Travel Date *
                </Label>
                <Input
                  type="date"
                  value={bookingForm.travelDate}
                  onChange={(e) =>
                    updateBookingForm("travelDate", e.target.value)
                  }
                  className="h-12"
                />
              </div>

              <div>
                <Label className="text-teal-600 font-medium mb-2 block">
                  <Users className="w-4 h-4 inline mr-2" />
                  Number of Passengers *
                </Label>
                <select
                  className="px-3 py-3 border border-gray-300 rounded w-full focus:border-teal-500 focus:ring-teal-500"
                  value={bookingForm.passengers}
                  onChange={(e) =>
                    updateBookingForm("passengers", e.target.value)
                  }
                >
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4 Passengers</option>
                  <option value="5">5 Passengers</option>
                  <option value="6">6+ Passengers</option>
                </select>
              </div>

              <div>
                <Label className="text-teal-600 font-medium mb-2 block">
                  <MessageCircle className="w-4 h-4 inline mr-2" />
                  Special Requirements
                </Label>
                <Textarea
                  placeholder="Any special requirements or notes..."
                  value={bookingForm.message}
                  onChange={(e) => updateBookingForm("message", e.target.value)}
                  className="min-h-20"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={submitBooking}
                  className="flex-1 bg-teal-600 hover:bg-teal-700"
                >
                  Submit Booking
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

// Why Choose DTR E-Ticketing Section
const WhyChooseDTR = () => {
  const features = [
    {
      title: "Best Price Guarantee",
      description:
        "We guarantee the lowest prices on flights. Find a better deal elsewhere? We'll match it plus give you an extra 5% off!",
      icon: DollarSign,
      color: "bg-green-500",
      highlight: "Save up to 30%",
      subtext: "compared to other booking sites",
    },
    {
      title: "24/7 Expert Support",
      description:
        "Our travel experts are available round the clock to assist you with bookings, changes, and any travel-related queries.",
      icon: Clock,
      color: "bg-blue-500",
      highlight: "Average Response",
      subtext: "under 2 minutes",
    },
    {
      title: "100% Secure Booking",
      description:
        "Your personal and payment information is protected with bank-level SSL encryption and secure payment gateways.",
      icon: Shield,
      color: "bg-purple-500",
      highlight: "SSL Encrypted",
      subtext: "Bank-level security",
    },
    {
      title: "Instant Confirmation",
      description:
        "Get your e-tickets instantly via email and SMS. No waiting, no delays - your booking is confirmed immediately.",
      icon: Zap,
      color: "bg-orange-500",
      highlight: "Instant Delivery",
      subtext: "E-tickets in seconds",
    },
    {
      title: "Flexible Changes",
      description:
        "Plans changed? No problem! Modify your bookings easily with our flexible change and cancellation policies.",
      icon: RotateCcw,
      color: "bg-teal-500",
      highlight: "Free Changes",
      subtext: "within 24 hours",
    },
    {
      title: "Loyalty Rewards",
      description:
        "Earn points with every booking and unlock exclusive discounts, upgrades, and special offers for future travels.",
      icon: Gift,
      color: "bg-yellow-500",
      highlight: "Earn Points",
      subtext: "on every booking",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Plane className="w-8 h-8 text-teal-600 mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why Choose DTR E-Ticketing?
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            Experience the difference with our premium service
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card
                key={index}
                className="bg-gray-50 border-gray-100 hover:shadow-lg transition-all duration-300 group"
              >
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="bg-white rounded-lg p-3 border">
                    <div className="font-semibold text-gray-900">
                      {feature.highlight}
                    </div>
                    <div className="text-sm text-gray-600">
                      {feature.subtext}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Simple Booking Process Section
const SimpleBookingProcess = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mr-4">
              <Plane className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Simple Booking Process
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            Book your flight in just 3 easy steps
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Step 1 - Search Flights */}
          <div className="text-center">
            <div className="relative mb-6">
              <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto relative z-10">
                <span className="text-3xl font-bold text-white">1</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Search Flights
            </h3>
            <p className="text-gray-600 mb-6">
              Enter your departure and destination cities, select your travel
              dates, and choose the number of passengers.
            </p>

            <Card className="bg-blue-50 border-blue-100 p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                  <Search className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-blue-800">Quick Search</h4>
                  <p className="text-sm text-blue-600">200+ destinations</p>
                </div>
              </div>
              <p className="text-xs text-blue-700">
                Average search time: 3 seconds
              </p>
            </Card>
          </div>

          {/* Step 2 - Select & Compare */}
          <div className="text-center">
            <div className="relative mb-6">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto relative z-10">
                <span className="text-3xl font-bold text-white">2</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Select & Compare
            </h3>
            <p className="text-gray-600 mb-6">
              Browse through available flights, compare prices, timings, and
              airlines to find the perfect option for you.
            </p>

            <Card className="bg-green-50 border-green-100 p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                  <Filter className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-green-800">
                    Smart Filters
                  </h4>
                  <p className="text-sm text-green-600">Price, time, airline</p>
                </div>
              </div>
              <p className="text-xs text-green-700">Best price guarantee</p>
            </Card>
          </div>

          {/* Step 3 - Book & Pay */}
          <div className="text-center">
            <div className="relative mb-6">
              <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center mx-auto relative z-10">
                <span className="text-3xl font-bold text-white">3</span>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Book & Pay</h3>
            <p className="text-gray-600 mb-6">
              Enter passenger details, choose your preferred payment method, and
              complete your secure booking in minutes.
            </p>

            <Card className="bg-purple-50 border-purple-100 p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3">
                  <CreditCard className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-purple-800">
                    Secure Payment
                  </h4>
                  <p className="text-sm text-purple-600">SSL encrypted</p>
                </div>
              </div>
              <p className="text-xs text-purple-700">
                Instant e-ticket delivery
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

// Complete Booking Timeline Section
const BookingTimeline = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Complete Booking Timeline
          </h2>
        </div>

        <Card className="bg-white shadow-lg border-0">
          <CardContent className="p-8">
            <div className="space-y-8">
              {/* Step 1 */}
              <div className="flex items-center">
                <div className="flex-shrink-0 w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center mr-6">
                  <Search className="w-6 h-6 text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-lg text-gray-900">
                    Search & Select Flight
                  </h3>
                  <p className="text-gray-600">Browse and compare options</p>
                </div>
                <div className="flex items-center text-teal-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">2-3 minutes</span>
                </div>
              </div>

              {/* Connecting Line */}
              <div className="flex">
                <div className="w-12 flex justify-center">
                  <div className="w-0.5 h-8 bg-teal-200"></div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-center">
                <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-6">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-lg text-gray-900">
                    Enter Passenger Details
                  </h3>
                  <p className="text-gray-600">Fill in traveler information</p>
                </div>
                <div className="flex items-center text-green-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">3-5 minutes</span>
                </div>
              </div>

              {/* Connecting Line */}
              <div className="flex">
                <div className="w-12 flex justify-center">
                  <div className="w-0.5 h-8 bg-green-200"></div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-center">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-6">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-lg text-gray-900">
                    Secure Payment
                  </h3>
                  <p className="text-gray-600">Multiple payment options</p>
                </div>
                <div className="flex items-center text-purple-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">1-2 minutes</span>
                </div>
              </div>

              {/* Connecting Line */}
              <div className="flex">
                <div className="w-12 flex justify-center">
                  <div className="w-0.5 h-8 bg-purple-200"></div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex items-center">
                <div className="flex-shrink-0 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mr-6">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-lg text-gray-900">
                    Receive E-Ticket
                  </h3>
                  <p className="text-gray-600">Email & SMS confirmation</p>
                </div>
                <div className="flex items-center text-yellow-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Instant</span>
                </div>
              </div>
            </div>

            {/* Total Time */}
            <div className="mt-8 bg-green-50 rounded-lg p-6 text-center">
              <h3 className="text-2xl font-bold text-green-800 mb-2">
                Total Time: 6-10 Minutes
              </h3>
              <p className="text-green-600">From search to confirmed booking</p>
            </div>

            {/* CTA Button */}
            <div className="mt-8 text-center">
              <Button
                onClick={() => {
                  document.getElementById("book-now")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="bg-gradient-to-r from-teal-500 to-purple-600 hover:from-teal-600 hover:to-purple-700 px-8 py-4 text-lg font-semibold"
              >
                <Plane className="w-5 h-5 mr-2" />
                Start Booking Now
                <span className="block text-sm font-normal">
                  It only takes a few minutes!
                </span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

// Premium Services Section
const PremiumServices = () => {
  const services = [
    {
      title: "Visa Assistance",
      description:
        "Complete visa processing support for all destinations. We handle the paperwork, you enjoy the journey.",
      icon: FileText,
      color: "bg-blue-600",
      features: [
        "Document verification",
        "Application submission",
        "Status tracking",
        "Express processing",
      ],
      buttonText: "Learn More",
      buttonColor: "bg-blue-600 hover:bg-blue-700",
    },
    {
      title: "Travel Insurance",
      description:
        "Comprehensive coverage for medical emergencies, trip cancellations, and lost luggage worldwide.",
      icon: Shield,
      color: "bg-green-600",
      features: [
        "Medical coverage up to $500K",
        "Trip cancellation protection",
        "Baggage loss coverage",
        "24/7 emergency assistance",
      ],
      buttonText: "Get Quote",
      buttonColor: "bg-green-600 hover:bg-green-700",
    },
    {
      title: "Airport Services",
      description:
        "Premium airport assistance including lounge access, fast-track security, and meet & greet services.",
      icon: Plane,
      color: "bg-purple-600",
      features: [
        "VIP lounge access",
        "Fast-track security",
        "Meet & greet service",
        "Baggage assistance",
      ],
      buttonText: "Book Service",
      buttonColor: "bg-purple-600 hover:bg-purple-700",
    },
  ];

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Star className="w-8 h-8 text-teal-600 mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Premium Services
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            Experience luxury travel with our comprehensive services
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card
                key={index}
                className="bg-white border-2 border-teal-100 hover:border-teal-300 hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 text-center mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-center mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-teal-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    onClick={() => {
                      document
                        .getElementById("contact-section")
                        ?.scrollIntoView({
                          behavior: "smooth",
                        });
                    }}
                    className="w-full bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-700 hover:to-green-700 text-white font-semibold shadow-md"
                  >
                    {service.buttonText}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Get In Touch Section
const GetInTouch = () => {
  return (
    <section id="contact-section" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Phone className="w-8 h-8 text-teal-600 mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Get In Touch
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            Ready to book your dream flight? Contact our travel experts
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Phone</h4>
                  <p className="text-teal-600 font-semibold">+61 28553 0697</p>
                  <p className="text-sm text-gray-600">
                    Mon-Fri: 9:00 AM - 6:00 PM AEST
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email</h4>
                  <p className="text-teal-600 font-semibold">
                    eticket@dtrconsultation.com
                  </p>
                  <p className="text-sm text-gray-600">
                    Response within 2 hours
                  </p>
                </div>
              </div>

              {/* Office */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Office</h4>
                  <p className="text-gray-700">
                    {" "}
                    Level 35, 100 Barangaroo Avenue, Sydney, NSW 2000
                  </p>
                  <p className="text-sm text-gray-600">
                    Mon-Fri: 9:00 AM - 5:00 PM
                  </p>
                </div>
              </div>

              {/* Live Chat */}
              <div className="flex items-start">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Live Chat</h4>
                  <p className="text-gray-700">Instant support available</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8">
              <h4 className="font-bold text-gray-900 mb-4">Follow Us</h4>
              <div className="flex space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <a
                    href="https://www.facebook.com/profile.php?id=61569619870100"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {" "}
                    <SiFacebook className="w-5 h-5 text-white" />
                  </a>
                </div>

                <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors cursor-pointer">
                  <a
                    href="https://www.instagram.com/dtr.consultation/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiInstagram className="w-5 h-5 text-white" />
                  </a>
                </div>
                <div className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-900 transition-colors cursor-pointer">
                  <a
                    href="https://www.linkedin.com/company/dtrconsultation/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiLinkedin className="w-5 h-5 text-white" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-white shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Send us a Message
              </h3>

              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" placeholder="+880 1700-000000" />
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <select className="pl-10 py-2 border border-gray-300 rounded w-full focus:border-blue-500 focus:ring-blue-500">
                    <option value="">Select a subject</option>
                    <option value="booking">Flight Booking</option>
                    <option value="visa">Visa Assistance</option>
                    <option value="insurance">Travel Insurance</option>
                    <option value="support">General Support</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us how we can help you..."
                    className="min-h-[120px]"
                  />
                </div>

                <Button className="w-full bg-teal-600 hover:bg-teal-700 font-semibold">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

// Main E-Ticketing Page Component
export default function ETicketing() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  return (
    <div className="min-h-screen">
      <Header />
      <ETicketingHero />
      <BookingForm />
      <LiveTravelInfo />
      <LiveDataSection />
      <PopularDestinations />
      <WhyChooseDTR />
      <SimpleBookingProcess />
      <BookingTimeline />
      <PremiumServices />
      <GetInTouch />
      <Footer />
    </div>
  );
}
