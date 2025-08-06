import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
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
  ChevronDown
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

// Hero Section Component
const ETicketingHero = () => {
  return (
    <section className="bg-gradient-to-br from-teal-500 to-teal-600 text-white py-20 px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-10 right-10 opacity-20">
        <div className="w-32 h-32 rounded-full border-2 border-white flex items-center justify-center">
          <Plane className="w-16 h-16" />
        </div>
      </div>
      <div className="absolute top-20 right-32 w-4 h-4 bg-white rounded-full opacity-60"></div>
      <div className="absolute top-32 right-20 w-6 h-6 bg-yellow-400 rounded-full opacity-80"></div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          {/* Promo Banner */}
          <div className="bg-black bg-opacity-20 rounded-full px-6 py-2 inline-flex items-center mb-8">
            <span className="text-yellow-400 mr-2">✈️</span>
            <span className="text-sm font-medium">Limited Time: Up to 30% Off International Flights!</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Your Dream <span className="text-yellow-400">Journey</span>
          </h1>
          <h2 className="text-3xl font-bold mb-6">Starts Here</h2>
          
          <p className="text-xl mb-8 leading-relaxed">
            Experience seamless flight booking with our premium e-ticketing service. 
            <span className="text-yellow-400 font-semibold"> From Bangladesh to Australia</span> and 
            beyond - <span className="text-pink-300">we make travel dreams come true.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button className="bg-white text-teal-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
              <Plane className="w-5 h-5 mr-2" />
              Book Now
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-teal-600 px-8 py-3 text-lg">
              ▶ Watch Demo
            </Button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold mb-1">50K+</div>
              <div className="text-sm opacity-90">Happy Travelers</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">200+</div>
              <div className="text-sm opacity-90">Destinations</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-sm opacity-90">Support</div>
            </div>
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
              <div className="text-2xl font-bold text-yellow-400 mb-1">From $1,299</div>
              <div className="text-sm text-gray-300 mb-2">Round trip • Economy</div>
              <div className="text-xs text-gray-300">✈️ Next departure in 7h 56m</div>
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
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    // Travel Details
    tripType: 'roundtrip',
    from: '',
    to: '',
    departureDate: '',
    returnDate: '',
    travelClass: '',
    adults: '1',
    children: '0',
    infants: '0',
    // Passport Info
    passportNumber: '',
    issuingCountry: '',
    issuingDate: '',
    expiryDate: '',
    // Documents
    passportCopy: null,
    visaCopy: null,
    vaccinationCert: null,
    travelInsurance: null,
    // Terms
    agreeTerms: false,
    confirmAccurate: false,
    receiveUpdates: false
  });

  const steps = [
    { number: 1, title: 'Personal Info', icon: User },
    { number: 2, title: 'Travel Details', icon: Plane },
    { number: 3, title: 'Passport Info', icon: FileText },
    { number: 4, title: 'Documents', icon: Upload }
  ];

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <section className="py-16 bg-gray-50">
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
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    currentStep === step.number 
                      ? 'bg-teal-600 text-white' 
                      : currentStep > step.number 
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-300 text-gray-600'
                  }`}>
                    {currentStep > step.number ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      step.number
                    )}
                  </div>
                  <span className={`ml-2 font-medium ${
                    currentStep === step.number ? 'text-teal-600' : 'text-gray-600'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-4 ${
                      currentStep > step.number ? 'bg-green-500' : 'bg-gray-300'
                    }`}></div>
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
                  <h3 className="text-2xl font-bold text-gray-900">Personal Information</h3>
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
                      onChange={(e) => updateFormData('firstName', e.target.value)}
                      className="h-12"
                    />
                  </div>
                  
                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <User className="w-4 h-4 inline mr-2" />
                      Last Name *
                    </Label>
                    <Input 
                      placeholder="Enter your last name"
                      value={formData.lastName}
                      onChange={(e) => updateFormData('lastName', e.target.value)}
                      className="h-12"
                    />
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
                      onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
                      className="h-12"
                    />
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Users className="w-4 h-4 inline mr-2" />
                      Gender *
                    </Label>
                    <Select value={formData.gender} onValueChange={(value) => updateFormData('gender', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select Gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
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
                      onChange={(e) => updateFormData('email', e.target.value)}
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
                      value={formData.phone}
                      onChange={(e) => updateFormData('phone', e.target.value)}
                      className="h-12"
                    />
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
                    onChange={(e) => updateFormData('address', e.target.value)}
                    className="min-h-24"
                  />
                </div>

                <div className="flex justify-end mt-8">
                  <Button onClick={nextStep} className="bg-teal-600 hover:bg-teal-700 px-8 py-3">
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
                  <h3 className="text-2xl font-bold text-gray-900">Travel Details</h3>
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
                        formData.tripType === 'roundtrip' ? 'border-teal-500 bg-teal-50' : 'border-gray-200'
                      }`}
                      onClick={() => updateFormData('tripType', 'roundtrip')}
                    >
                      <div className="text-teal-600 mb-2">⇄</div>
                      <div className="font-medium">Round Trip</div>
                    </div>
                    <div 
                      className={`border-2 rounded-lg p-4 cursor-pointer text-center transition-all ${
                        formData.tripType === 'oneway' ? 'border-teal-500 bg-teal-50' : 'border-gray-200'
                      }`}
                      onClick={() => updateFormData('tripType', 'oneway')}
                    >
                      <div className="text-teal-600 mb-2">→</div>
                      <div className="font-medium">One Way</div>
                    </div>
                    <div 
                      className={`border-2 rounded-lg p-4 cursor-pointer text-center transition-all ${
                        formData.tripType === 'multicity' ? 'border-teal-500 bg-teal-50' : 'border-gray-200'
                      }`}
                      onClick={() => updateFormData('tripType', 'multicity')}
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
                    <Select value={formData.from} onValueChange={(value) => updateFormData('from', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select Departure City" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dhc">Dhaka (DAC)</SelectItem>
                        <SelectItem value="cgp">Chittagong (CGP)</SelectItem>
                        <SelectItem value="syl">Sylhet (ZYL)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      To *
                    </Label>
                    <Select value={formData.to} onValueChange={(value) => updateFormData('to', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select Destination City" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="syd">Sydney (SYD)</SelectItem>
                        <SelectItem value="mel">Melbourne (MEL)</SelectItem>
                        <SelectItem value="bne">Brisbane (BNE)</SelectItem>
                        <SelectItem value="per">Perth (PER)</SelectItem>
                      </SelectContent>
                    </Select>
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
                      onChange={(e) => updateFormData('departureDate', e.target.value)}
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
                      onChange={(e) => updateFormData('returnDate', e.target.value)}
                      className="h-12"
                      disabled={formData.tripType === 'oneway'}
                    />
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Plane className="w-4 h-4 inline mr-2" />
                      Travel Class *
                    </Label>
                    <Select value={formData.travelClass} onValueChange={(value) => updateFormData('travelClass', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select Class" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="economy">Economy</SelectItem>
                        <SelectItem value="premium">Premium Economy</SelectItem>
                        <SelectItem value="business">Business</SelectItem>
                        <SelectItem value="first">First Class</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-6">
                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <User className="w-4 h-4 inline mr-2" />
                      Adults (12+ years) *
                    </Label>
                    <Select value={formData.adults} onValueChange={(value) => updateFormData('adults', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="1 Adult" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Adult</SelectItem>
                        <SelectItem value="2">2 Adults</SelectItem>
                        <SelectItem value="3">3 Adults</SelectItem>
                        <SelectItem value="4">4 Adults</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Users className="w-4 h-4 inline mr-2" />
                      Children (2-11 years)
                    </Label>
                    <Select value={formData.children} onValueChange={(value) => updateFormData('children', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="0 Children" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">0 Children</SelectItem>
                        <SelectItem value="1">1 Child</SelectItem>
                        <SelectItem value="2">2 Children</SelectItem>
                        <SelectItem value="3">3 Children</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <Users className="w-4 h-4 inline mr-2" />
                      Infants (0-2 years)
                    </Label>
                    <Select value={formData.infants} onValueChange={(value) => updateFormData('infants', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="0 Infants" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">0 Infants</SelectItem>
                        <SelectItem value="1">1 Infant</SelectItem>
                        <SelectItem value="2">2 Infants</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <Button onClick={prevStep} variant="outline" className="px-8 py-3">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Previous
                  </Button>
                  <Button onClick={nextStep} className="bg-teal-600 hover:bg-teal-700 px-8 py-3">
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
                  <h3 className="text-2xl font-bold text-gray-900">Passport Information</h3>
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
                      onChange={(e) => updateFormData('passportNumber', e.target.value)}
                      className="h-12"
                    />
                  </div>

                  <div>
                    <Label className="text-teal-600 font-medium mb-2 block">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      Issuing Country *
                    </Label>
                    <Select value={formData.issuingCountry} onValueChange={(value) => updateFormData('issuingCountry', value)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="🇧🇩 Bangladesh" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bd">🇧🇩 Bangladesh</SelectItem>
                        <SelectItem value="in">🇮🇳 India</SelectItem>
                        <SelectItem value="pk">🇵🇰 Pakistan</SelectItem>
                        <SelectItem value="lk">🇱🇰 Sri Lanka</SelectItem>
                      </SelectContent>
                    </Select>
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
                      onChange={(e) => updateFormData('issuingDate', e.target.value)}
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
                      onChange={(e) => updateFormData('expiryDate', e.target.value)}
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="flex justify-between mt-8">
                  <Button onClick={prevStep} variant="outline" className="px-8 py-3">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Previous
                  </Button>
                  <Button onClick={nextStep} className="bg-teal-600 hover:bg-teal-700 px-8 py-3">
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
                  <h3 className="text-2xl font-bold text-gray-900">Document Upload</h3>
                </div>

                {/* Required Documents Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
                  <div className="flex items-center mb-3">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-2">
                      <span className="text-white text-sm">i</span>
                    </div>
                    <h4 className="text-blue-700 font-semibold">Required Documents</h4>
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
                      <p className="text-gray-600 font-medium mb-1">Click to upload passport copy</p>
                      <p className="text-gray-500 text-sm">PDF, JPG, PNG (Max 5MB)</p>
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
                      <p className="text-gray-600 font-medium mb-1">Click to upload visa copy</p>
                      <p className="text-gray-500 text-sm">PDF, JPG, PNG (Max 5MB)</p>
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
                      <p className="text-gray-600 font-medium mb-1">Click to upload vaccination certificate</p>
                      <p className="text-gray-500 text-sm">PDF, JPG, PNG (Max 5MB)</p>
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
                      <p className="text-gray-600 font-medium mb-1">Click to upload insurance document</p>
                      <p className="text-gray-500 text-sm">PDF, JPG, PNG (Max 5MB)</p>
                    </div>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="mt-12">
                  <div className="flex items-center mb-8">
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center mr-3">
                      <FileText className="w-4 h-4 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900">Terms and Conditions</h4>
                  </div>

                  {/* Expandable Terms Section */}
                  <div className="bg-gray-50 border rounded-lg mb-6">
                    <button className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors">
                      <span className="font-medium text-gray-900">Click to read complete Terms & Conditions</span>
                      <ChevronDown className="w-5 h-5 text-gray-600" />
                    </button>
                    
                    <div className="p-6 border-t bg-white">
                      <div className="space-y-6">
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-3">🇧🇩 Bangladesh Travel Regulations</h5>
                          <ul className="text-sm text-gray-700 space-y-1 ml-4">
                            <li>• Valid passport with minimum 6 months validity required</li>
                            <li>• Exit clearance from Bangladesh immigration mandatory</li>
                            <li>• Tax clearance certificate may be required for certain travelers</li>
                            <li>• Foreign exchange regulations as per Bangladesh Bank guidelines</li>
                            <li>• COVID-19 vaccination certificate required for international travel</li>
                          </ul>
                        </div>

                        <div>
                          <h5 className="font-semibold text-gray-900 mb-3">🇦🇺 Australia Entry Requirements</h5>
                          <ul className="text-sm text-gray-700 space-y-1 ml-4">
                            <li>• Valid visa required for all Bangladeshi passport holders</li>
                            <li>• Passport must be valid for entire stay duration</li>
                            <li>• Proof of sufficient funds for stay required</li>
                            <li>• Return or onward travel ticket mandatory</li>
                            <li>• Health insurance coverage recommended</li>
                            <li>• Quarantine requirements as per current health protocols</li>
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
                        onCheckedChange={(checked) => updateFormData('agreeTerms', checked)}
                      />
                      <Label htmlFor="terms" className="text-gray-700 leading-relaxed">
                        I have read and agree to the <strong>Terms and Conditions</strong> mentioned above. *
                      </Label>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Checkbox 
                        id="accurate"
                        checked={formData.confirmAccurate}
                        onCheckedChange={(checked) => updateFormData('confirmAccurate', checked)}
                      />
                      <Label htmlFor="accurate" className="text-gray-700 leading-relaxed">
                        I confirm that all the information provided is accurate and complete. *
                      </Label>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Checkbox 
                        id="updates"
                        checked={formData.receiveUpdates}
                        onCheckedChange={(checked) => updateFormData('receiveUpdates', checked)}
                      />
                      <Label htmlFor="updates" className="text-gray-700 leading-relaxed">
                        I would like to receive updates and promotional offers via email and SMS.
                      </Label>
                    </div>
                  </div>

                  {/* Submit Section */}
                  <div className="flex justify-between items-center mt-8">
                    <Button onClick={prevStep} variant="outline" className="px-8 py-3">
                      <ArrowLeft className="w-5 h-5 mr-2" />
                      Previous
                    </Button>
                    <Button className="bg-teal-600 hover:bg-teal-700 px-8 py-3 text-lg">
                      <Plane className="w-5 h-5 mr-2" />
                      Submit Booking Request
                    </Button>
                  </div>

                  <p className="text-center text-gray-600 text-sm mt-4">
                    After submission, our team will review your request and contact you within 2 hours with flight options and pricing.
                  </p>
                </div>

                <div className="flex justify-between mt-8">
                  <Button onClick={prevStep} variant="outline" className="px-8 py-3">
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

// Main E-Ticketing Page Component
export default function ETicketing() {
  return (
    <div className="min-h-screen">
      <Header />
      <ETicketingHero />
      <BookingForm />
      <Footer />
    </div>
  );
}