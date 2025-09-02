import Header from "@/components/header";
import Footer from "@/components/footer";
import { useEffect } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import {
  Calendar,
  Clock,
  Phone,
  Video,
  MessageCircle,
  CheckCircle,
  User,
  GraduationCap,
  Globe,
  Star,
  Mail,
  MapPin,
  Award,
  Users,
} from "lucide-react";
import heroImage from "@assets/Book-Consultation.jpg";
import heroMobileImage from "@assets/BookConsulting_1.jpg";

const consultationTypes = [
  {
    id: "free",
    title: "Free Initial Consultation",
    duration: "30 minutes",
    price: "Free",
    description:
      "Perfect for first-time consultation to understand your goals and how we can help",
    features: [
      "Academic profile assessment",
      "University recommendations",
      "Eligibility evaluation",
      "Pathway planning overview",
    ],
    popular: true,
  },
  {
    id: "comprehensive",
    title: "Comprehensive Consultation",
    duration: "60 minutes",
    price: "$99",
    description:
      "Detailed consultation with personalized university list and application strategy",
    features: [
      "In-depth profile analysis",
      "Detailed university shortlist",
      "Application timeline",
      "Scholarship opportunities",
      "Test preparation guidance",
    ],
    popular: false,
  },
  {
    id: "premium",
    title: "Premium Strategy Session",
    duration: "90 minutes",
    price: "$199",
    description:
      "Comprehensive session with multiple experts and detailed action plan",
    features: [
      "Multi-expert consultation",
      "Complete application strategy",
      "Financial planning guidance",
      "Career pathway mapping",
      "Priority support access",
    ],
    popular: false,
  },
];

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
];

const consultants = [
  {
    name: "Rove McManus",
    title: "Visa & Immigration Expert",
    specialization: "UK & Australia Programs",
    experience: "8+ years",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face&auto=format",
    rating: 4.8,
    sessions: "1500+",
  },
  {
    name: "Carrie Bickmore",
    title: "Visa & Immigration Expert",
    specialization: "Engineering & Technology",
    experience: "8+ years",
    image:
      "https://images.unsplash.com/photo-1623880840102-7df0a9f3545b?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    rating: 4.9,
    sessions: "1200+",
  },
];

export default function Consultation() {
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    currentEducation: "",
    interestedCountries: [] as string[],
    preferredProgram: "",
    consultationType: "",
    preferredDate: "",
    preferredTime: "",
    consultationMode: "",
    preferredConsultant: "",
    message: "",
    agreeToTerms: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      console.log("Consultation booked:", formData);
      setIsSubmitting(false);
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        currentEducation: "",
        interestedCountries: [] as string[],
        preferredProgram: "",
        consultationType: "",
        preferredDate: "",
        preferredTime: "",
        consultationMode: "",
        preferredConsultant: "",
        message: "",
        agreeToTerms: false,
      });
      alert(
        "Consultation booked successfully! We'll send you a confirmation email shortly.",
      );
    }, 1000);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCountrySelect = (country: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      interestedCountries: checked
        ? [...prev.interestedCountries, country]
        : prev.interestedCountries.filter((c) => c !== country),
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      <Header />

      {/* Hero Section with Background Image */}
      <div className="relative pt-20 md:pt-24 pb-12 md:pb-16 bg-cover bg-center bg-no-repeat">
        {/* Mobile Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url(${heroMobileImage})`,
          }}
        ></div>

        {/* Desktop Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url(${heroImage})`,
          }}
        ></div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6">
              Expert Consultation Services
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-6 md:mb-8 max-w-3xl mx-auto">
              Get personalized guidance from our expert counselors and take the
              first step towards your international education journey
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
              <div className="bg-white/20 rounded-lg p-3 md:p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  2500+
                </div>
                <div className="text-sm md:text-base text-white/80">
                  Happy Students
                </div>
              </div>
              <div className="bg-white/20 rounded-lg p-3 md:p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  95%
                </div>
                <div className="text-sm md:text-base text-white/80">
                  Success Rate
                </div>
              </div>
              <div className="bg-white/20 rounded-lg p-3 md:p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  50+
                </div>
                <div className="text-sm md:text-base text-white/80">
                  Universities
                </div>
              </div>
              <div className="bg-white/20 rounded-lg p-3 md:p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">
                  15+
                </div>
                <div className="text-sm md:text-base text-white/80">
                  Years Experience
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Consultation Types - Mobile First, Responsive */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-gradient-to-r from-teal-500 to-green-600 text-white p-4 md:p-6 rounded-2xl">
              <h2 className="text-xl md:text-2xl font-bold mb-4">
                Choose Your Consultation
              </h2>
              <p className="text-white/90 text-sm md:text-base">
                Select the consultation type that best fits your needs
              </p>
            </div>

            <div className="space-y-3">
              {consultationTypes.map((type) => (
                <Card
                  key={type.id}
                  className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                    formData.consultationType === type.id
                      ? "ring-2 ring-teal-500 border-teal-500 bg-teal-50"
                      : "hover:border-teal-300"
                  } ${type.popular ? "border-green-500 border-2 bg-green-50" : ""}`}
                  onClick={() => handleInputChange("consultationType", type.id)}
                >
                  <CardContent className="p-3 md:p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 text-sm md:text-base">
                          {type.title}
                        </h3>
                        <div className="text-xs md:text-sm text-gray-600 flex items-center gap-1 mt-1">
                          <Clock className="h-3 w-3 md:h-4 md:w-4" />
                          {type.duration}
                        </div>
                      </div>
                      <div className="text-right ml-2">
                        <div className="font-bold text-lg md:text-xl text-teal-600">
                          {type.price}
                        </div>
                        {type.popular && (
                          <div className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                            Popular
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-xs md:text-sm text-gray-600 mb-2">
                      {type.description}
                    </p>
                    <div className="space-y-1">
                      {type.features.slice(0, 3).map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center text-xs text-gray-600"
                        >
                          <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                          <span className="line-clamp-1">{feature}</span>
                        </div>
                      ))}
                      {type.features.length > 3 && (
                        <div className="text-xs text-gray-500">
                          +{type.features.length - 3} more features
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Consultation Modes - Compact */}
            <div className="bg-gray-50 p-4 rounded-xl">
              <h3 className="font-semibold text-gray-800 mb-3 text-sm md:text-base">
                Consultation Mode
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: "video", label: "Video Call", icon: Video },
                  { id: "phone", label: "Phone Call", icon: Phone },
                  { id: "office", label: "In-Person", icon: User },
                ].map((mode) => {
                  const IconComponent = mode.icon;
                  return (
                    <div
                      key={mode.id}
                      className={`cursor-pointer transition-all duration-300 p-3 rounded-lg border ${
                        formData.consultationMode === mode.id
                          ? "bg-teal-50 border-teal-500 text-teal-700"
                          : "bg-white border-gray-200 hover:border-teal-300"
                      }`}
                      onClick={() =>
                        handleInputChange("consultationMode", mode.id)
                      }
                    >
                      <div className="flex items-center">
                        <IconComponent className="h-4 w-4 mr-3" />
                        <span className="font-medium text-sm">
                          {mode.label}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Compressed Booking Form */}
          <div className="lg:col-span-8">
            <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
              <CardContent className="p-4 md:p-6">
                <div className="bg-gradient-to-r from-teal-500 to-green-600 text-white p-4 md:p-6 rounded-xl mb-6">
                  <h2 className="text-xl md:text-2xl font-bold mb-2">
                    Book Your Session
                  </h2>
                  <p className="text-white/90 text-sm md:text-base">
                    Fill out the form below to schedule your consultation
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Personal Information - Compressed */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-3 text-sm">
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <Label
                          htmlFor="firstName"
                          className="text-xs font-medium"
                        >
                          First Name *
                        </Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) =>
                            handleInputChange("firstName", e.target.value)
                          }
                          className="mt-1 h-9"
                          required
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="lastName"
                          className="text-xs font-medium"
                        >
                          Last Name *
                        </Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) =>
                            handleInputChange("lastName", e.target.value)
                          }
                          className="mt-1 h-9"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email" className="text-xs font-medium">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            handleInputChange("email", e.target.value)
                          }
                          className="mt-1 h-9"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-xs font-medium">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) =>
                            handleInputChange("phone", e.target.value)
                          }
                          className="mt-1 h-9"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Academic Information - Compressed */}
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-3 text-sm">
                      Academic Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs font-medium">
                          Current Education Level *
                        </Label>
                        <select
                          className="border border-gray-300 rounded w-full rounded-l-md px-3 py-2 bg-gray-50 text-sm"
                          //onValueChange={(value) =>
                          //handleInputChange("currentEducation", value)
                          //}
                        >
                          <option value="">Select education level</option>
                          <option value="high-school">High School</option>
                          <option value="bachelor">Bachelor's Degree</option>
                          <option value="master">Master's Degree</option>
                          <option value="professional">
                            Professional Degree
                          </option>
                        </select>
                      </div>
                      <div>
                        <Label className="text-xs font-medium">
                          Preferred Program *
                        </Label>
                        <select
                          className="border border-gray-300 rounded w-full rounded-l-md px-3 py-2 bg-gray-50 text-sm"
                          //onValueChange={(value) =>
                          //  handleInputChange("preferredProgram", value)
                          // }
                        >
                          <option value="">Select program</option>
                          <option value="bachelor">Bachelor's Degree</option>
                          <option value="master">Master's Degree</option>
                          <option value="phd">PhD Program</option>
                          <option value="diploma">Diploma/Certificate</option>
                          <option value="foundation">Foundation Program</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Countries - Compressed */}
                  <div className="bg-green-50 p-4 rounded-lg">
                    <Label className="text-sm font-semibold text-gray-800 mb-3 block">
                      Interested Countries *
                    </Label>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                      {[
                        "USA",
                        "UK",
                        "Canada",
                        "Australia",
                        "Germany",
                        "Singapore",
                      ].map((country) => (
                        <div
                          key={country}
                          className="flex items-center space-x-1"
                        >
                          <Checkbox
                            id={country}
                            checked={formData.interestedCountries.includes(
                              country,
                            )}
                            onCheckedChange={(checked) =>
                              handleCountrySelect(country, checked as boolean)
                            }
                          />
                          <Label htmlFor={country} className="text-xs">
                            {country}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Consultants - Compact */}
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <Label className="text-sm font-semibold text-gray-800 mb-3 block">
                      Preferred Consultant (Optional)
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {consultants.map((consultant) => (
                        <div
                          key={consultant.name}
                          className={`cursor-pointer transition-all duration-300 p-3 rounded-lg border ${
                            formData.preferredConsultant === consultant.name
                              ? "bg-teal-50 border-teal-500 text-teal-700"
                              : "bg-white border-gray-200 hover:border-teal-300"
                          }`}
                          onClick={() =>
                            handleInputChange(
                              "preferredConsultant",
                              consultant.name,
                            )
                          }
                        >
                          <div className="flex items-center gap-2">
                            <img
                              src={consultant.image}
                              alt={consultant.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-xs">
                                {consultant.name}
                              </h4>
                              <p className="text-xs text-gray-600">
                                {consultant.title}
                              </p>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-xs text-gray-500">
                                  {consultant.experience}
                                </span>
                                <div className="flex items-center">
                                  <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                                  <span className="text-xs">
                                    {consultant.rating}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Date and Time - Compressed */}
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-800 mb-3 text-sm">
                      Schedule
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <Label
                          htmlFor="preferredDate"
                          className="text-xs font-medium"
                        >
                          Preferred Date *
                        </Label>
                        <Input
                          id="preferredDate"
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) =>
                            handleInputChange("preferredDate", e.target.value)
                          }
                          min={new Date().toISOString().split("T")[0]}
                          className="mt-1 h-9"
                          required
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-medium">
                          Preferred Time *
                        </Label>
                        <select
                          className="border border-gray-300 rounded w-full rounded-l-md px-3 py-2 bg-gray-50 text-sm"
                          //onValueChange={(value) =>
                          //  handleInputChange("preferredTime", value)
                          //}
                        >
                          <option value="">Select time</option>
                          {timeSlots.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Additional Message - Compressed */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <Label
                      htmlFor="message"
                      className="text-sm font-semibold text-gray-800 mb-2 block"
                    >
                      Additional Information (Optional)
                    </Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        handleInputChange("message", e.target.value)
                      }
                      rows={3}
                      className="resize-none"
                      placeholder="Tell us about your specific goals or questions..."
                    />
                  </div>

                  {/* Terms and Submit */}
                  <div className="space-y-4">
                    <div className="flex items-start space-x-2 p-3 bg-gray-50 rounded-lg">
                      <Checkbox
                        id="terms"
                        checked={formData.agreeToTerms}
                        onCheckedChange={(checked) =>
                          handleInputChange("agreeToTerms", checked)
                        }
                      />
                      <Label htmlFor="terms" className="text-xs text-gray-600">
                        I agree to the Terms of Service and Privacy Policy. I
                        consent to being contacted by DTR Consultation regarding
                        my consultation.
                      </Label>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-teal-500 to-green-600 hover:from-teal-600 hover:to-green-700 text-white py-3 h-12 text-base font-semibold"
                      disabled={isSubmitting || !formData.agreeToTerms}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Booking Consultation...
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          Book Consultation
                        </div>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Support Section - Redesigned */}
      <div className="py-8 md:py-12 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Need Help Booking?
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Our support team is here to assist you with any questions about
              booking your consultation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phone Support */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
              <Phone className="h-8 w-8 text-teal-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Call Us</h3>
              <div className="space-y-1 text-gray-300">
                <p className="text-sm">+61 2 8553 0697</p>
                <p className="text-sm">+1300 138 867</p>
              </div>
              {/*<Button className="mt-4 bg-teal-600 hover:bg-teal-700 text-white w-full">
                <Phone className="h-4 w-4 mr-2" />
                Call Now
              </Button>*/}
            </div>

            {/* Email Support */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
              <Mail className="h-8 w-8 text-green-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">
                Email Us
              </h3>
              <p className="text-gray-300 text-sm mb-4">
                application@dtrconsultation.com
              </p>
              {/*<Button className="mt-4 bg-green-600 hover:bg-green-700 text-white w-full">
                <Mail className="h-4 w-4 mr-2" />
                Send Email
              </Button>*/}
            </div>

            {/* Office Visit */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
              <MapPin className="h-8 w-8 text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">
                Visit Office
              </h3>
              <p className="text-gray-300 text-sm mb-4">
                Level 35, International Tower One, Barangaroo, Sydney
              </p>
              {/*<Button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white w-full">
                <MapPin className="h-4 w-4 mr-2" />
                Get Directions
              </Button>*/}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <div className="bg-white/5 rounded-lg p-4 max-w-2xl mx-auto">
              <p className="text-gray-300 text-sm">
                <Clock className="h-4 w-4 inline mr-2" />
                <strong>Office Hours:</strong> Monday - Friday: 9:00 AM - 6:00
                PM (AEST) | Saturday: 10:00 AM - 4:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
