import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { useLocation } from "wouter";
import { Link } from "wouter";
import { useEffect, useState } from "react";
import {
  GraduationCap,
  Clock,
  Building2,
  Globe,
  Home,
  Briefcase,
  Users,
  Plane,
  TrendingUp,
  Shield,
  Heart,
  CheckCircle,
  AlertCircle,
  FileText,
  DollarSign,
  Calendar,
  BookOpen,
  Target,
  Award,
  Stethoscope,
  Handshake,
  ArrowLeft,
  Send,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useAuthState } from "@/hooks/useAuth";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import heroImageDesktop from "@assets/Training_Visa_2.jpg";
import heroImageMobile from "@assets/Training_Visa_2.jpg";

export default function TrainingVisaPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [backgroundStyles, setBackgroundStyles] = useState({});
  // Loading state variables
  const [loadingService, setLoadingService] = useState<string | null>(null);
  const [, setLocation] = useLocation();

  const { isAuthenticated } = useAuthState();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [showApplicationForm, setShowApplicationForm] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    nationality: "",
    passportNumber: "",
    passportExpiry: "",
    currentAddress: "",

    // Training Program Information
    trainingProgramName: "",
    trainingField: "",
    trainingDuration: "",
    trainingStartDate: "",
    trainingEndDate: "",
    programObjectives: "",

    // Sponsor/Host Organization Information
    sponsorName: "",
    sponsorABN: "",
    sponsorAddress: "",
    sponsorContactPerson: "",
    sponsorContactEmail: "",
    sponsorContactPhone: "",

    // Current Occupation/Study Information
    currentOccupation: "",
    currentEmployer: "",
    highestQualification: "",

    // English Language Test
    hasEnglishTest: "false",
    testType: "",
    testDate: "",
    overallScore: "",
    listeningScore: "",
    readingScore: "",
    writingScore: "",
    speakingScore: "",

    // Additional Information
    hasDependents: "false",
    additionalInfo: "",
  });

  const submitApplicationMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      // Convert string boolean values to actual booleans
      const sanitizedData = {
        ...data,
        hasEnglishTest: data.hasEnglishTest === "true",
        hasDependents: data.hasDependents === "true",
      };
      return await apiRequest(
        "POST",
        "/api/visa407/applications",
        sanitizedData,
      );
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description:
          "Your 407 visa application has been submitted successfully.",
      });
      setShowApplicationForm(false);
      setCurrentStep(1);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        nationality: "",
        passportNumber: "",
        passportExpiry: "",
        currentAddress: "",
        trainingProgramName: "",
        trainingField: "",
        trainingDuration: "",
        trainingStartDate: "",
        trainingEndDate: "",
        programObjectives: "",
        sponsorName: "",
        sponsorABN: "",
        sponsorAddress: "",
        sponsorContactPerson: "",
        sponsorContactEmail: "",
        sponsorContactPhone: "",
        currentOccupation: "",
        currentEmployer: "",
        highestQualification: "",
        hasEnglishTest: "false",
        testType: "",
        testDate: "",
        overallScore: "",
        listeningScore: "",
        readingScore: "",
        writingScore: "",
        speakingScore: "",
        hasDependents: "false",
        additionalInfo: "",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description:
          error.message || "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    submitApplicationMutation.mutate(formData);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section - Mobile & Desktop Optimized */}
        <div
          className={`relative overflow-hidden text-white ${
            isMobile ? "h-[40vh] pt-20 mt-[40px]" : "h-[70vh] pt-32 mt-[100px]"
          } bg-cover bg-center`}
          style={{
            backgroundImage: `linear-gradient(
                rgba(6, 182, 212, 0.3),
                rgba(14, 165, 233, 0.3)
              ), url(${isMobile ? heroImageMobile : heroImageDesktop})`,
            ...backgroundStyles,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-between">
            {/* Top Content */}
            <div
              className={`w-full ${
                isMobile
                  ? "flex flex-col items-start"
                  : "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
              }`}
            >
              {/* Content Section */}
              <div className={`${isMobile ? "max-w-sm" : "text-left"} z-10`}>
                <h1
                  className={`font-bold leading-tight drop-shadow-lg ${
                    isMobile
                      ? "text-lg sm:text-xl mb-2 text-white text-left"
                      : "text-2xl sm:text-4xl md:text-3xl lg:text-4xl text-white mb-6"
                  }`}
                >
                  Training Visa (Subclass 407)
                </h1>

                {isMobile && (
                  <p className="text-xs mb-3 text-white/95 text-justify leading-relaxed drop-shadow-lg">
                    Undertake occupational <br />
                    training or professional development
                    <br />
                    in Australia through structured
                    <br />
                    workplace-based programs
                  </p>
                )}
                {!isMobile && (
                  <p className="text-lg mb-8 text-white/95 max-w-lg leading-relaxed drop-shadow-lg">
                    Undertake occupational training or professional development
                    in Australia through structured workplace-based programs
                  </p>
                )}
              </div>
            </div>

            {/* 👇 Quick Status Inside Hero (Bottom Overlay) */}
            <div className="absolute bottom-0 left-0 right-0 pb-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  {/* ✅ 2x2 on mobile, 4x1 on md+ */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                    {/* Purpose */}
                    <div className="bg-white/10 rounded-lg p-3 sm:p-4 border border-white/20">
                      <div className="flex items-center mb-1 sm:mb-2">
                        <Target className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2 text-cyan-300" />
                        <h3 className="font-semibold text-xs sm:text-sm text-white">
                          Purpose
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-teal-50">
                        {isMobile
                          ? "Workplace training"
                          : "Structured workplace-based training for professional development"}
                      </p>
                    </div>

                    {/* Duration */}
                    <div className="bg-white/10 rounded-lg p-3 sm:p-4 border border-white/20">
                      <div className="flex items-center mb-1 sm:mb-2">
                        <Clock className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2 text-cyan-300" />
                        <h3 className="font-semibold text-xs sm:text-sm text-white">
                          Duration
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-teal-50">
                        {isMobile
                          ? "Up to 2 yrs"
                          : "Up to 2 years (based on training program length)"}
                      </p>
                    </div>

                    {/* Sponsorship */}
                    <div className="bg-white/10 rounded-lg p-3 sm:p-4 border border-white/20">
                      <div className="flex items-center mb-1 sm:mb-2">
                        <Building2 className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2 text-cyan-300" />
                        <h3 className="font-semibold text-xs sm:text-sm text-white">
                          Sponsorship
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-teal-50">
                        {isMobile
                          ? "Employer-backed"
                          : "Employer-sponsored by approved Australian organization"}
                      </p>
                    </div>

                    {/* Eligibility */}
                    <div className="bg-white/10 rounded-lg p-3 sm:p-4 border border-white/20">
                      <div className="flex items-center mb-1 sm:mb-2">
                        <Globe className="h-4 w-4 sm:h-5 sm:w-5 mr-1 sm:mr-2 text-cyan-300" />
                        <h3 className="font-semibold text-xs sm:text-sm text-white">
                          Eligibility
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-teal-50">
                        {isMobile
                          ? "Open globally"
                          : "Open to applicants worldwide, including Bangladesh"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto max-w-7xl px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* What is 407 Visa */}
              <Card className="border-2 border-teal-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                  <CardTitle className="text-2xl font-bold text-teal-900 flex items-center">
                    <BookOpen className="h-7 w-7 mr-3 text-teal-600" />
                    What is the 407 Visa?
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Temporary visa for occupational training in Australia
                        </span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Allows structured workplace-based training programs
                        </span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Can apply from inside or outside Australia
                        </span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Includes family members as secondary visa holders
                        </span>
                      </div>
                      <div className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Multiple entry visa with travel flexibility
                        </span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900 mb-2">
                        Training Categories:
                      </h4>
                      <div className="flex items-start">
                        <Target className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Professional development training
                        </span>
                      </div>
                      <div className="flex items-start">
                        <Target className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Capacity building in home country
                        </span>
                      </div>
                      <div className="flex items-start">
                        <Target className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Training for registration requirements
                        </span>
                      </div>
                      <div className="flex items-start">
                        <Target className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Structured workplace training programs
                        </span>
                      </div>
                      <div className="flex items-start">
                        <Target className="h-5 w-5 text-teal-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">
                          Skills enhancement in specialized fields
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
                    <div className="flex items-start">
                      <AlertCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-amber-900 mb-1">
                          Important Note
                        </p>
                        <p className="text-sm text-amber-800">
                          This visa is not intended as a general work visa to
                          fill labor shortages. All work must be part of the
                          approved training program. The training must add value
                          and not be used to replace Australian workers.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Training Categories */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border-2 border-blue-200 shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="bg-gradient-to-br from-blue-50 to-blue-100">
                    <div className="flex items-center justify-center mb-3">
                      <div className="bg-blue-600 rounded-full p-3">
                        <Award className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-lg text-center text-blue-900">
                      #1. Occupational Training for Registration
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-sm text-gray-700 text-center">
                      Designed for individuals who need specific registration,
                      membership, or a licence to work in their field. This
                      hands-on training helps you meet registration requirements
                      in Australia or your home country.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-purple-200 shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="bg-gradient-to-br from-purple-50 to-purple-100">
                    <div className="flex items-center justify-center mb-3">
                      <div className="bg-purple-600 rounded-full p-3">
                        <TrendingUp className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-lg text-center text-purple-900">
                      #2. Skills Improvement
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-sm text-gray-700 text-center">
                      Join structured workplace training programs to enhance
                      your abilities in occupations listed on the skilled
                      occupation list. Gain practical experience while boosting
                      your employability.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-green-200 shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="bg-gradient-to-br from-green-50 to-green-100">
                    <div className="flex items-center justify-center mb-3">
                      <div className="bg-green-600 rounded-full p-3">
                        <Globe className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <CardTitle className="text-lg text-center text-green-900">
                      #3. Capacity Building Overseas
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-sm text-gray-700 text-center">
                      For those needing training as part of overseas studies or
                      professionals supported by government organizations.
                      Perfect for managers and professionals wanting to develop
                      skills further.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Key Benefits */}
              <Card className="border-2 border-indigo-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-indigo-50 to-blue-50">
                  <CardTitle className="text-2xl font-bold text-indigo-900 flex items-center">
                    <Heart className="h-7 w-7 mr-3 text-indigo-600" />
                    Key Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                        <Home className="h-8 w-8 text-indigo-600" />
                      </div>
                      <h4 className="font-bold text-indigo-900 mb-2">
                        Live in Australia
                      </h4>
                      <p className="text-sm text-gray-700">
                        Reside in Australia for up to 2 years during your
                        training program
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                        <Briefcase className="h-8 w-8 text-purple-600" />
                      </div>
                      <h4 className="font-bold text-purple-900 mb-2">
                        Workplace Training
                      </h4>
                      <p className="text-sm text-gray-700">
                        Gain hands-on experience through structured training
                        programs
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                        <Users className="h-8 w-8 text-green-600" />
                      </div>
                      <h4 className="font-bold text-green-900 mb-2">
                        Include Family
                      </h4>
                      <p className="text-sm text-gray-700">
                        Bring spouse and children as secondary visa holders
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                        <Plane className="h-8 w-8 text-blue-600" />
                      </div>
                      <h4 className="font-bold text-blue-900 mb-2">
                        Multiple Entry Travel
                      </h4>
                      <p className="text-sm text-gray-700">
                        Free travel in and out of Australia during visa validity
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="bg-teal-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                        <Globe className="h-8 w-8 text-teal-600" />
                      </div>
                      <h4 className="font-bold text-teal-900 mb-2">
                        Global Opportunity
                      </h4>
                      <p className="text-sm text-gray-700">
                        Open to professionals worldwide for international
                        experience
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                        <TrendingUp className="h-8 w-8 text-orange-600" />
                      </div>
                      <h4 className="font-bold text-orange-900 mb-2">
                        Career Boost
                      </h4>
                      <p className="text-sm text-gray-700">
                        Significant enhancement to your professional development
                      </p>
                    </div>
                  </div>

                  {/* Work Rights and Family Benefits */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-r-lg">
                      <h4 className="font-bold text-blue-900 mb-3 flex items-center">
                        <Briefcase className="h-5 w-5 mr-2" />
                        Work Rights for Primary Visa Holders
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                          Work only as part of approved training program
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                          Cannot work outside the training arrangement
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                          Training must be supervised and structured
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                          Must comply with sponsor's training plan
                        </li>
                      </ul>
                    </div>

                    <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-r-lg">
                      <h4 className="font-bold text-purple-900 mb-3 flex items-center">
                        <Users className="h-5 w-5 mr-2" />
                        Family Member Benefits
                      </h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                          Can work up to 20 hours per week
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                          Access to Australian healthcare (conditions apply)
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                          Children can attend Australian schools
                        </li>
                        <li className="flex items-start">
                          <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                          Same travel rights as primary visa holder
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Eligibility Criteria */}
              <Card className="border-2 border-gray-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-slate-50">
                  <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                    <Shield className="h-7 w-7 mr-3 text-gray-600" />
                    Eligibility Criteria
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-2">
                    To qualify for the Training Visa (Subclass 407), you'll need
                    to meet several important criteria
                  </p>
                </CardHeader>
                <CardContent className="py-6">
                  <Accordion
                    type="single"
                    collapsible
                    className="w-full"
                    data-testid="accordion-eligibility"
                  >
                    <AccordionItem value="item-1">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-sponsor"
                      >
                        <span className="font-semibold">
                          1. Have an Approved Sponsor
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          You must be sponsored by an organisation that is
                          approved as a temporary activities sponsor in
                          Australia. This sponsor will play a crucial role in
                          supporting your training.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-2">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-nomination"
                      >
                        <span className="font-semibold">2. Be Nominated</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          Your sponsor needs to nominate you for the visa. The
                          nomination must be for a specific type of occupational
                          training.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-age"
                      >
                        <span className="font-semibold">
                          3. Age Requirement
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          Generally, you should be at least 18 years old at the
                          time your visa application is decided. This helps
                          ensure you are prepared for the responsibilities of
                          the visa.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-4">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-valid-visa"
                      >
                        <span className="font-semibold">
                          4. Hold a Valid Visa
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          If applying from within Australia, you must currently
                          hold a valid temporary substantive visa. Certain visas
                          like Subclass 403 or 771 are not eligible.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-5">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-health"
                      >
                        <span className="font-semibold">
                          5. Meet Health Requirements
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          You and any family members applying with you must meet
                          the health requirements set by the Australian
                          government. This may involve a health examination.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-6">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-character"
                      >
                        <span className="font-semibold">
                          6. Meet Character Requirements
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          All applicants aged 16 years and over must meet
                          character criteria. This usually involves providing a
                          police clearance or similar documentation.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-7">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-insurance"
                      >
                        <span className="font-semibold">
                          7. Adequate Health Insurance
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          You must maintain adequate health insurance for the
                          entire duration of your stay. This ensures you are
                          covered for any medical treatment you may require
                          while in Australia.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-8">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-gte"
                      >
                        <span className="font-semibold">
                          8. Genuine Temporary Entrant
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          You must intend to stay in Australia temporarily and
                          comply with the conditions of the visa. It's crucial
                          to demonstrate that you plan to return to your home
                          country after your training.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-9">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-english"
                      >
                        <span className="font-semibold">
                          9. Functional English
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          A good level of English is required to ensure you can
                          engage effectively in your training program. This is
                          essential for meeting the safety and training
                          standards.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-10">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-values"
                      >
                        <span className="font-semibold">
                          10. Sign Australian Values Statement
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          If you're over 18, you'll need to read the Life in
                          Australia booklet and sign an Australian Values
                          Statement. This shows your commitment to respecting
                          Australian laws and values.
                        </p>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-11">
                      <AccordionTrigger
                        className="text-left hover:text-teal-600"
                        data-testid="accordion-trigger-visa-history"
                      >
                        <span className="font-semibold">
                          11. No Previous Visa Issues
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700">
                        <p>
                          If you've had a visa cancelled or an application
                          refused in the past, it may affect your eligibility
                          for this visa. Your immigration history is taken into
                          consideration.
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  <div className="mt-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-green-900 mb-1">
                          Don't Worry - You Don't Need to Be Perfect!
                        </p>
                        <p className="text-sm text-green-800">
                          Don't worry if you're not a superstar in your field
                          yet! This visa is all about helping you improve your
                          skills and gain valuable experience in Australia. If
                          you meet the requirements, you could be well on your
                          way to enhancing your career!
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Detailed Requirements */}
              <Card className="border-2 border-orange-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50">
                  <CardTitle className="text-2xl font-bold text-orange-900 flex items-center">
                    <FileText className="h-7 w-7 mr-3 text-orange-600" />
                    Detailed Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <Tabs defaultValue="english" className="w-full">
                    <TabsList
                      className="grid w-full grid-cols-2 lg:grid-cols-5 gap-2 bg-gray-100 p-1 mb-6"
                      data-testid="tabs-requirements"
                    >
                      <TabsTrigger
                        value="english"
                        className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
                        data-testid="tab-english"
                      >
                        English
                      </TabsTrigger>
                      <TabsTrigger
                        value="financial"
                        className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
                        data-testid="tab-financial"
                      >
                        Financial
                      </TabsTrigger>
                      <TabsTrigger
                        value="health"
                        className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
                        data-testid="tab-health"
                      >
                        Health
                      </TabsTrigger>
                      <TabsTrigger
                        value="character"
                        className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
                        data-testid="tab-character"
                      >
                        Character
                      </TabsTrigger>
                      <TabsTrigger
                        value="qualification"
                        className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
                        data-testid="tab-qualification"
                      >
                        Qualification
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="english" className="space-y-4">
                      <h3 className="text-xl font-bold text-orange-900 mb-4">
                        English Language Requirements
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-orange-200">
                          <CardHeader className="bg-orange-50">
                            <CardTitle className="text-sm font-semibold text-orange-900">
                              IELTS General Training
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pt-4">
                            <p className="text-sm text-gray-700">
                              Average band score of <strong>4.5</strong> with no
                              band less than <strong>4.0</strong>
                            </p>
                          </CardContent>
                        </Card>

                        <Card className="border-orange-200">
                          <CardHeader className="bg-orange-50">
                            <CardTitle className="text-sm font-semibold text-orange-900">
                              TOEFL iBT
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pt-4">
                            <p className="text-sm text-gray-700">
                              Total score of <strong>32</strong> with minimum
                              scores in each section
                            </p>
                          </CardContent>
                        </Card>

                        <Card className="border-orange-200">
                          <CardHeader className="bg-orange-50">
                            <CardTitle className="text-sm font-semibold text-orange-900">
                              PTE Academic
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pt-4">
                            <p className="text-sm text-gray-700">
                              Overall score of <strong>30</strong> with no
                              communicative skill less than <strong>30</strong>
                            </p>
                          </CardContent>
                        </Card>

                        <Card className="border-orange-200">
                          <CardHeader className="bg-orange-50">
                            <CardTitle className="text-sm font-semibold text-orange-900">
                              Exemptions
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pt-4">
                            <p className="text-sm text-gray-700">
                              Citizens of UK, Ireland, USA, Canada, New Zealand
                            </p>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>

                    <TabsContent value="financial" className="space-y-4">
                      <h3 className="text-xl font-bold text-orange-900 mb-4">
                        Financial Requirements
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">
                            Required Funds
                          </h4>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                              <span className="text-sm font-medium text-gray-700">
                                Primary Applicant (12 months):
                              </span>
                              <span className="text-lg font-bold text-orange-600">
                                AUD $21,041
                              </span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                              <span className="text-sm font-medium text-gray-700">
                                Partner/Spouse (12 months):
                              </span>
                              <span className="text-lg font-bold text-orange-600">
                                AUD $7,362
                              </span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                              <span className="text-sm font-medium text-gray-700">
                                Each Child (12 months):
                              </span>
                              <span className="text-lg font-bold text-orange-600">
                                AUD $3,152
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            *Proportionate amount for shorter durations
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">
                            Evidence Required
                          </h4>
                          <ul className="space-y-2 text-sm text-gray-700">
                            <li className="flex items-start">
                              <CheckCircle className="h-4 w-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                              Bank statements
                            </li>
                            <li className="flex items-start">
                              <CheckCircle className="h-4 w-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                              Employment letters
                            </li>
                            <li className="flex items-start">
                              <CheckCircle className="h-4 w-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                              Sponsor support documentation
                            </li>
                            <li className="flex items-start">
                              <CheckCircle className="h-4 w-4 text-orange-600 mr-2 mt-0.5 flex-shrink-0" />
                              Proof of funds availability
                            </li>
                          </ul>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="health" className="space-y-4">
                      <h3 className="text-xl font-bold text-orange-900 mb-4">
                        Health Requirements
                      </h3>
                      <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <Stethoscope className="h-6 w-6 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-blue-900 mb-2">
                              Required Medical Examinations
                            </h4>
                            <ul className="space-y-2 text-sm text-blue-800">
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                Medical examination by panel doctor
                              </li>
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                Chest X-ray (if required)
                              </li>
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                HIV test (if required)
                              </li>
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                Health insurance recommended
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="character" className="space-y-4">
                      <h3 className="text-xl font-bold text-orange-900 mb-4">
                        Character Requirements
                      </h3>
                      <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <Shield className="h-6 w-6 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-purple-900 mb-2">
                              Police Clearance Requirements
                            </h4>
                            <ul className="space-y-2 text-sm text-purple-800">
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                Police clearance certificates from all countries
                                lived in 12+ months
                              </li>
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                Must be issued within 12 months of application
                              </li>
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                No serious criminal history
                              </li>
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                All applicants 16+ years must meet character
                                criteria
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="qualification" className="space-y-4">
                      <h3 className="text-xl font-bold text-orange-900 mb-4">
                        Qualification Requirements
                      </h3>
                      <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg">
                        <div className="flex items-start">
                          <Award className="h-6 w-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-green-900 mb-3">
                              Educational and Professional Requirements
                            </h4>
                            <ul className="space-y-2 text-sm text-green-800">
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                Relevant educational background
                              </li>
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                Work experience in related field
                              </li>
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                Skills assessment (if required)
                              </li>
                              <li className="flex items-start">
                                <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                Professional registration (if applicable)
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Application Process */}
              <Card className="border-2 border-blue-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                  <CardTitle className="text-2xl font-bold text-blue-900 flex items-center">
                    <Handshake className="h-7 w-7 mr-3 text-blue-600" />
                    Application Process
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center">
                      <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                        1
                      </div>
                      <h4 className="font-bold text-blue-900 mb-2">
                        Find Sponsor
                      </h4>
                      <p className="text-sm text-gray-700">
                        Secure an approved Australian sponsor and training
                        program
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="bg-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                        2
                      </div>
                      <h4 className="font-bold text-purple-900 mb-2">
                        Sponsor Nomination
                      </h4>
                      <p className="text-sm text-gray-700">
                        Sponsor submits nomination application to Department of
                        Home Affairs
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                        3
                      </div>
                      <h4 className="font-bold text-green-900 mb-2">
                        Prepare Documents
                      </h4>
                      <p className="text-sm text-gray-700">
                        Gather all required documents including qualifications
                        and English test
                      </p>
                    </div>

                    <div className="text-center">
                      <div className="bg-orange-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3 text-xl font-bold">
                        4
                      </div>
                      <h4 className="font-bold text-orange-900 mb-2">
                        Submit Application
                      </h4>
                      <p className="text-sm text-gray-700">
                        Lodge visa application online with all supporting
                        documents
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    <Card className="border-blue-200">
                      <CardHeader className="bg-blue-50">
                        <CardTitle className="text-lg text-blue-900 flex items-center">
                          <FileText className="h-5 w-5 mr-2 text-blue-600" />
                          Required Documents
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-4">
                        <ul className="space-y-2 text-sm text-gray-700">
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            Valid passport
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            Completed visa application form
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            English language test results
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            Educational qualifications
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            Work experience evidence
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            Police clearance certificates
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            Medical examination results
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            Financial evidence
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                            Sponsor nomination approval
                          </li>
                        </ul>
                      </CardContent>
                    </Card>

                    <Card className="border-green-200">
                      <CardHeader className="bg-green-50">
                        <CardTitle className="text-lg text-green-900 flex items-center">
                          <Clock className="h-5 w-5 mr-2 text-green-600" />
                          Processing Times & Costs
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-4 space-y-4">
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-2">
                            Processing Time
                          </h5>
                          <p className="text-sm text-gray-700">
                            Average processing: <strong>2-4 months</strong>
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Some applications may take longer
                          </p>
                        </div>
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-2">
                            Visa Application Charge
                          </h5>
                          <div className="space-y-1 text-sm text-gray-700">
                            <div className="flex justify-between">
                              <span>Primary applicant:</span>
                              <span className="font-bold text-green-600">
                                AUD $415
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Additional applicant 18+:</span>
                              <span className="font-bold text-green-600">
                                AUD $165
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Additional applicant under 18:</span>
                              <span className="font-bold text-green-600">
                                AUD $80
                              </span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <h5 className="font-semibold text-gray-900 mb-2">
                            Additional Costs
                          </h5>
                          <p className="text-sm text-gray-700">
                            English test, medical exams, police checks, document
                            translations
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Contact */}
              <Card className="border-2 border-teal-200 shadow-lg sticky top-24 lg:top-36">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                  <CardTitle className="text-lg text-teal-800 flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-teal-600" />
                    Ready to Start Your Journey?
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4 space-y-4">
                  <p className="text-sm text-gray-600">
                    Take the first step towards your Australian training
                    experience. Contact us for personalized guidance and
                    support.
                  </p>
                  <Link href="/consultation">
                    <Button
                      className="w-full bg-teal-600 hover:bg-teal-700 shadow-md"
                      data-testid="button-consultation"
                    >
                      Get Expert Consultation
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Why Choose Professional Help */}
              <Card className="border-2 border-blue-200 shadow-lg">
                <CardHeader className="bg-blue-50">
                  <CardTitle className="text-lg text-blue-800 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-blue-600" />
                    Why Choose Professional Help?
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <p className="text-sm text-gray-700 mb-4">
                    The 407 visa process involves complex sponsor arrangements
                    and detailed documentation. Professional guidance
                    significantly increases your success rate and reduces
                    processing delays.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">
                        <strong>Professional consultation</strong> visa
                      </span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">
                        <strong>Application assistance</strong>
                      </span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">
                        <strong>Sponsor matching</strong> services
                      </span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">
                        <strong>Document preparation</strong> support
                      </span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">
                        <strong>Success rate</strong> tracking
                      </span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">
                        <strong>Fast-track processing</strong> guidance
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Key Features */}
              <Card className="border-2 border-green-200 shadow-lg">
                <CardHeader className="bg-green-50">
                  <CardTitle className="text-lg text-green-800 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                    Key Features
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Up to 2 years training duration
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Include family members on visa
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Multiple entry travel rights
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Work as part of training program
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Family can work 20 hours/week
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Access to Australian healthcare
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Children can attend schools
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
            {/* Application Form Section */}
            <div className="lg:col-span-2 space-y-8 mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Apply for 407 Training Visa
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Start your Training visa application process. Complete the
                  form below to submit your application.
                </p>
              </div>

              {!showApplicationForm ? (
                <div className="text-center space-y-4">
                  {!isAuthenticated ? (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-2xl mx-auto">
                      <AlertCircle className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Login Required
                      </h3>
                      <p className="text-gray-600 mb-4">
                        You need to be logged in to submit a 407 visa
                        application. Please login or register to continue.
                      </p>
                      <div className="flex gap-3 justify-center">
                        <Link href="/login">
                          <Button
                            variant="default"
                            size="lg"
                            data-testid="button-login"
                          >
                            Login
                          </Button>
                        </Link>
                        <Link href="/register">
                          <Button
                            variant="outline"
                            size="lg"
                            data-testid="button-register"
                          >
                            Register
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <Button
                      size="lg"
                      onClick={() => setShowApplicationForm(true)}
                      className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg"
                      data-testid="button-start-application"
                    >
                      <FileText className="h-6 w-6 mr-2" />
                      Start Application Now
                    </Button>
                  )}
                </div>
              ) : (
                <Card className="max-w-4xl mx-auto shadow-xl">
                  <CardHeader className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
                    <CardTitle className="text-2xl">
                      407 Training Visa Application Form
                    </CardTitle>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex space-x-2">
                        {[1, 2, 3, 4].map((step) => (
                          <div
                            key={step}
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                              currentStep === step
                                ? "bg-white text-teal-600"
                                : currentStep > step
                                  ? "bg-teal-500 text-white"
                                  : "bg-teal-700 text-teal-200"
                            }`}
                          >
                            {step}
                          </div>
                        ))}
                      </div>
                      <div className="text-sm text-teal-100">
                        Step {currentStep} of 4
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    {/* Step 1: Personal Information */}
                    {currentStep === 1 && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">
                          Personal Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <Label htmlFor="firstName">First Name *</Label>
                            <Input
                              id="firstName"
                              value={formData.firstName}
                              onChange={(e) =>
                                handleInputChange("firstName", e.target.value)
                              }
                              placeholder="Enter your first name"
                              data-testid="input-firstname"
                            />
                          </div>
                          <div>
                            <Label htmlFor="lastName">Last Name *</Label>
                            <Input
                              id="lastName"
                              value={formData.lastName}
                              onChange={(e) =>
                                handleInputChange("lastName", e.target.value)
                              }
                              placeholder="Enter your last name"
                              data-testid="input-lastname"
                            />
                          </div>
                          <div>
                            <Label htmlFor="email">Email *</Label>
                            <Input
                              id="email"
                              type="email"
                              value={formData.email}
                              onChange={(e) =>
                                handleInputChange("email", e.target.value)
                              }
                              placeholder="your.email@example.com"
                              data-testid="input-email"
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone *</Label>
                            <Input
                              id="phone"
                              value={formData.phone}
                              onChange={(e) =>
                                handleInputChange("phone", e.target.value)
                              }
                              placeholder="+61 XXX XXX XXX"
                              data-testid="input-phone"
                            />
                          </div>
                          <div>
                            <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                            <Input
                              id="dateOfBirth"
                              type="date"
                              value={formData.dateOfBirth}
                              onChange={(e) =>
                                handleInputChange("dateOfBirth", e.target.value)
                              }
                              data-testid="input-dob"
                            />
                          </div>
                          <div>
                            <Label htmlFor="nationality">Nationality *</Label>
                            <Input
                              id="nationality"
                              value={formData.nationality}
                              onChange={(e) =>
                                handleInputChange("nationality", e.target.value)
                              }
                              placeholder="e.g., Bangladeshi"
                              data-testid="input-nationality"
                            />
                          </div>
                          <div>
                            <Label htmlFor="passportNumber">
                              Passport Number *
                            </Label>
                            <Input
                              id="passportNumber"
                              value={formData.passportNumber}
                              onChange={(e) =>
                                handleInputChange(
                                  "passportNumber",
                                  e.target.value,
                                )
                              }
                              placeholder="Passport number"
                              data-testid="input-passport"
                            />
                          </div>
                          <div>
                            <Label htmlFor="passportExpiry">
                              Passport Expiry Date *
                            </Label>
                            <Input
                              id="passportExpiry"
                              type="date"
                              value={formData.passportExpiry}
                              onChange={(e) =>
                                handleInputChange(
                                  "passportExpiry",
                                  e.target.value,
                                )
                              }
                              data-testid="input-passport-expiry"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <Label htmlFor="currentAddress">
                              Current Address *
                            </Label>
                            <Textarea
                              id="currentAddress"
                              value={formData.currentAddress}
                              onChange={(e) =>
                                handleInputChange(
                                  "currentAddress",
                                  e.target.value,
                                )
                              }
                              placeholder="Your full address"
                              rows={3}
                              data-testid="textarea-address"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Training Program Information */}
                    {currentStep === 2 && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">
                          Training Program Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="md:col-span-2">
                            <Label htmlFor="trainingProgramName">
                              Training Program Name *
                            </Label>
                            <Input
                              id="trainingProgramName"
                              value={formData.trainingProgramName}
                              onChange={(e) =>
                                handleInputChange(
                                  "trainingProgramName",
                                  e.target.value,
                                )
                              }
                              placeholder="e.g., Advanced Clinical Training Program"
                              data-testid="input-program-name"
                            />
                          </div>
                          <div>
                            <Label htmlFor="trainingField">
                              Training Field *
                            </Label>
                            <Input
                              id="trainingField"
                              value={formData.trainingField}
                              onChange={(e) =>
                                handleInputChange(
                                  "trainingField",
                                  e.target.value,
                                )
                              }
                              placeholder="e.g., Healthcare, IT, Engineering"
                              data-testid="input-training-field"
                            />
                          </div>
                          <div>
                            <Label htmlFor="trainingDuration">
                              Training Duration (months) *
                            </Label>
                            <Input
                              id="trainingDuration"
                              type="number"
                              value={formData.trainingDuration}
                              onChange={(e) =>
                                handleInputChange(
                                  "trainingDuration",
                                  e.target.value,
                                )
                              }
                              placeholder="e.g., 12"
                              data-testid="input-duration"
                            />
                          </div>
                          <div>
                            <Label htmlFor="trainingStartDate">
                              Training Start Date
                            </Label>
                            <Input
                              id="trainingStartDate"
                              type="date"
                              value={formData.trainingStartDate}
                              onChange={(e) =>
                                handleInputChange(
                                  "trainingStartDate",
                                  e.target.value,
                                )
                              }
                              data-testid="input-start-date"
                            />
                          </div>
                          <div>
                            <Label htmlFor="trainingEndDate">
                              Training End Date
                            </Label>
                            <Input
                              id="trainingEndDate"
                              type="date"
                              value={formData.trainingEndDate}
                              onChange={(e) =>
                                handleInputChange(
                                  "trainingEndDate",
                                  e.target.value,
                                )
                              }
                              data-testid="input-end-date"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <Label htmlFor="programObjectives">
                              Program Objectives
                            </Label>
                            <Textarea
                              id="programObjectives"
                              value={formData.programObjectives}
                              onChange={(e) =>
                                handleInputChange(
                                  "programObjectives",
                                  e.target.value,
                                )
                              }
                              placeholder="Describe the objectives and expected outcomes of the training program"
                              rows={4}
                              data-testid="textarea-objectives"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Sponsor/Host Organization & Current Background */}
                    {currentStep === 3 && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">
                          Sponsor & Background Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="md:col-span-2 bg-teal-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-teal-900 mb-2">
                              Host Organization Details
                            </h4>
                          </div>
                          <div>
                            <Label htmlFor="sponsorName">
                              Sponsor/Organization Name *
                            </Label>
                            <Input
                              id="sponsorName"
                              value={formData.sponsorName}
                              onChange={(e) =>
                                handleInputChange("sponsorName", e.target.value)
                              }
                              placeholder="Organization name"
                              data-testid="input-sponsor-name"
                            />
                          </div>
                          <div>
                            <Label htmlFor="sponsorABN">Sponsor ABN</Label>
                            <Input
                              id="sponsorABN"
                              value={formData.sponsorABN}
                              onChange={(e) =>
                                handleInputChange("sponsorABN", e.target.value)
                              }
                              placeholder="ABN number"
                              data-testid="input-sponsor-abn"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <Label htmlFor="sponsorAddress">
                              Sponsor Address
                            </Label>
                            <Textarea
                              id="sponsorAddress"
                              value={formData.sponsorAddress}
                              onChange={(e) =>
                                handleInputChange(
                                  "sponsorAddress",
                                  e.target.value,
                                )
                              }
                              placeholder="Organization address"
                              rows={2}
                              data-testid="textarea-sponsor-address"
                            />
                          </div>
                          <div>
                            <Label htmlFor="sponsorContactPerson">
                              Contact Person
                            </Label>
                            <Input
                              id="sponsorContactPerson"
                              value={formData.sponsorContactPerson}
                              onChange={(e) =>
                                handleInputChange(
                                  "sponsorContactPerson",
                                  e.target.value,
                                )
                              }
                              placeholder="Contact person name"
                              data-testid="input-contact-person"
                            />
                          </div>
                          <div>
                            <Label htmlFor="sponsorContactEmail">
                              Contact Email
                            </Label>
                            <Input
                              id="sponsorContactEmail"
                              type="email"
                              value={formData.sponsorContactEmail}
                              onChange={(e) =>
                                handleInputChange(
                                  "sponsorContactEmail",
                                  e.target.value,
                                )
                              }
                              placeholder="contact@organization.com"
                              data-testid="input-contact-email"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <Label htmlFor="sponsorContactPhone">
                              Contact Phone
                            </Label>
                            <Input
                              id="sponsorContactPhone"
                              value={formData.sponsorContactPhone}
                              onChange={(e) =>
                                handleInputChange(
                                  "sponsorContactPhone",
                                  e.target.value,
                                )
                              }
                              placeholder="+61 XXX XXX XXX"
                              data-testid="input-contact-phone"
                            />
                          </div>

                          <div className="md:col-span-2 bg-gray-50 p-4 rounded-lg mt-4">
                            <h4 className="font-semibold text-gray-900 mb-2">
                              Your Current Background
                            </h4>
                          </div>
                          <div>
                            <Label htmlFor="currentOccupation">
                              Current Occupation
                            </Label>
                            <Input
                              id="currentOccupation"
                              value={formData.currentOccupation}
                              onChange={(e) =>
                                handleInputChange(
                                  "currentOccupation",
                                  e.target.value,
                                )
                              }
                              placeholder="Your current job title"
                              data-testid="input-occupation"
                            />
                          </div>
                          <div>
                            <Label htmlFor="currentEmployer">
                              Current Employer
                            </Label>
                            <Input
                              id="currentEmployer"
                              value={formData.currentEmployer}
                              onChange={(e) =>
                                handleInputChange(
                                  "currentEmployer",
                                  e.target.value,
                                )
                              }
                              placeholder="Your current employer"
                              data-testid="input-employer"
                            />
                          </div>
                          <div className="md:col-span-2">
                            <Label htmlFor="highestQualification">
                              Highest Qualification
                            </Label>
                            <Input
                              id="highestQualification"
                              value={formData.highestQualification}
                              onChange={(e) =>
                                handleInputChange(
                                  "highestQualification",
                                  e.target.value,
                                )
                              }
                              placeholder="e.g., Bachelor of Medicine, Master of Engineering"
                              data-testid="input-qualification"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 4: English Test & Additional Information */}
                    {currentStep === 4 && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">
                          English Language & Additional Information
                        </h3>
                        <div className="space-y-6">
                          <div>
                            <Label htmlFor="hasEnglishTest">
                              Have you taken an English language test?
                            </Label>
                            <Select
                              value={formData.hasEnglishTest}
                              onValueChange={(value) =>
                                handleInputChange("hasEnglishTest", value)
                              }
                            >
                              <SelectTrigger data-testid="select-english-test">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="true">Yes</SelectItem>
                                <SelectItem value="false">No</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {formData.hasEnglishTest === "true" && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <Label htmlFor="testType">Test Type</Label>
                                <Select
                                  value={formData.testType}
                                  onValueChange={(value) =>
                                    handleInputChange("testType", value)
                                  }
                                >
                                  <SelectTrigger data-testid="select-test-type">
                                    <SelectValue placeholder="Select test type" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="IELTS">IELTS</SelectItem>
                                    <SelectItem value="PTE">
                                      PTE Academic
                                    </SelectItem>
                                    <SelectItem value="TOEFL">
                                      TOEFL iBT
                                    </SelectItem>
                                    <SelectItem value="OET">OET</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label htmlFor="testDate">Test Date</Label>
                                <Input
                                  id="testDate"
                                  type="date"
                                  value={formData.testDate}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "testDate",
                                      e.target.value,
                                    )
                                  }
                                  data-testid="input-test-date"
                                />
                              </div>
                              <div>
                                <Label htmlFor="overallScore">
                                  Overall Score
                                </Label>
                                <Input
                                  id="overallScore"
                                  value={formData.overallScore}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "overallScore",
                                      e.target.value,
                                    )
                                  }
                                  placeholder="e.g., 7.0"
                                  data-testid="input-overall-score"
                                />
                              </div>
                              <div>
                                <Label htmlFor="listeningScore">
                                  Listening Score
                                </Label>
                                <Input
                                  id="listeningScore"
                                  value={formData.listeningScore}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "listeningScore",
                                      e.target.value,
                                    )
                                  }
                                  placeholder="e.g., 7.5"
                                  data-testid="input-listening"
                                />
                              </div>
                              <div>
                                <Label htmlFor="readingScore">
                                  Reading Score
                                </Label>
                                <Input
                                  id="readingScore"
                                  value={formData.readingScore}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "readingScore",
                                      e.target.value,
                                    )
                                  }
                                  placeholder="e.g., 7.0"
                                  data-testid="input-reading"
                                />
                              </div>
                              <div>
                                <Label htmlFor="writingScore">
                                  Writing Score
                                </Label>
                                <Input
                                  id="writingScore"
                                  value={formData.writingScore}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "writingScore",
                                      e.target.value,
                                    )
                                  }
                                  placeholder="e.g., 6.5"
                                  data-testid="input-writing"
                                />
                              </div>
                              <div>
                                <Label htmlFor="speakingScore">
                                  Speaking Score
                                </Label>
                                <Input
                                  id="speakingScore"
                                  value={formData.speakingScore}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "speakingScore",
                                      e.target.value,
                                    )
                                  }
                                  placeholder="e.g., 7.0"
                                  data-testid="input-speaking"
                                />
                              </div>
                            </div>
                          )}

                          <div>
                            <Label htmlFor="hasDependents">
                              Will you include dependents in your application?
                            </Label>
                            <Select
                              value={formData.hasDependents}
                              onValueChange={(value) =>
                                handleInputChange("hasDependents", value)
                              }
                            >
                              <SelectTrigger data-testid="select-dependents">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="true">Yes</SelectItem>
                                <SelectItem value="false">No</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label htmlFor="additionalInfo">
                              Additional Information
                            </Label>
                            <Textarea
                              id="additionalInfo"
                              value={formData.additionalInfo}
                              onChange={(e) =>
                                handleInputChange(
                                  "additionalInfo",
                                  e.target.value,
                                )
                              }
                              placeholder="Any additional information you would like to provide..."
                              rows={5}
                              data-testid="textarea-additional-info"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Form Navigation */}
                    <div className="flex justify-between mt-8 pt-6 border-t">
                      <Button
                        variant="outline"
                        onClick={handlePrevious}
                        disabled={currentStep === 1}
                        data-testid="button-previous"
                      >
                        <ChevronLeft className="h-4 w-4 mr-2" />
                        Previous
                      </Button>
                      {currentStep < 4 ? (
                        <Button
                          onClick={handleNext}
                          className="bg-teal-600 hover:bg-teal-700"
                          data-testid="button-next"
                        >
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                      ) : (
                        <Button
                          onClick={handleSubmit}
                          disabled={submitApplicationMutation.isPending}
                          className="bg-teal-600 hover:bg-teal-700"
                          data-testid="button-submit"
                        >
                          <Send className="h-4 w-4 mr-2" />
                          {submitApplicationMutation.isPending
                            ? "Submitting..."
                            : "Submit Application"}
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
