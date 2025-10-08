import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  Users,
  FileText,
  DollarSign,
  Globe,
  TrendingUp,
  Briefcase,
  AlertCircle,
  Calendar,
  Shield,
  Award,
  Zap,
  Heart,
  Target,
  ChevronRight,
  ChevronLeft,
  Save,
  Send,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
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
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useAuthState } from "@/hooks/useAuth";

export default function SkillsInDemandVisa() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const { toast } = useToast();
  const { user, isAuthenticated } = useAuthState();
  const [currentStep, setCurrentStep] = useState(1);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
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
    
    // Employment Information
    visaStream: "",
    employerName: "",
    employerABN: "",
    jobTitle: "",
    occupationCode: "",
    annualSalary: "",
    employmentStartDate: "",
    jobLocation: "",
    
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
      return await apiRequest("POST", "/api/visa482/applications", data);
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your 482 visa application has been submitted successfully.",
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
        visaStream: "",
        employerName: "",
        employerABN: "",
        jobTitle: "",
        occupationCode: "",
        annualSalary: "",
        employmentStartDate: "",
        jobLocation: "",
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
        description: error.message || "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = () => {
    submitApplicationMutation.mutate(formData);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 pt-16">
        {/* Breadcrumb */}
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-2 text-sm">
              <Link
                href="/migration-service"
                className="text-teal-600 hover:text-teal-700 transition-colors"
                data-testid="link-migration-service"
              >
                Migration Services
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">
                Skills in Demand Visa (Subclass 482)
              </span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex-1 min-w-[300px]">
                <div className="flex items-center space-x-3 mb-4 flex-wrap gap-2">
                  <Badge
                    className="bg-yellow-400 text-yellow-900 hover:bg-yellow-500"
                    data-testid="badge-updated"
                  >
                    UPDATED DEC 2024
                  </Badge>
                  <Badge
                    className="bg-green-400 text-green-900 hover:bg-green-500"
                    data-testid="badge-temporary"
                  >
                    TEMPORARY VISA
                  </Badge>
                  <Badge
                    className="bg-blue-400 text-blue-900 hover:bg-blue-500"
                    data-testid="badge-pathway"
                  >
                    PR PATHWAY
                  </Badge>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                  Skills in Demand Visa
                </h1>
                <p className="text-xl mb-2 text-blue-100">(Subclass 482)</p>
                <p className="text-lg text-blue-50 max-w-3xl leading-relaxed">
                  A temporary work visa allowing Australian employers to sponsor
                  overseas skilled workers when no suitably skilled Australian
                  worker is available. Formerly known as the Temporary Skill
                  Shortage (TSS) visa, rebranded December 7, 2024.
                </p>
              </div>
              <Link href="/migration-service">
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-blue-50 border-2 border-white"
                  data-testid="button-back"
                >
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Services
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Key Features Banner */}
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 rounded-lg p-3">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Up to 4-5 Years
                  </h3>
                  <p className="text-sm text-gray-600">
                    Stay duration for all streams
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 rounded-lg p-3">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    PR After 2 Years
                  </h3>
                  <p className="text-sm text-gray-600">
                    Faster pathway to permanency
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-purple-100 rounded-lg p-3">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Include Family
                  </h3>
                  <p className="text-sm text-gray-600">
                    Spouse & children eligible
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-orange-100 rounded-lg p-3">
                  <Award className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    456 Occupations
                  </h3>
                  <p className="text-sm text-gray-600">
                    Core Skills Occupation List
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-8">
              {/* Costs & Details Section */}
              <Card className="border-2 border-blue-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                  <CardTitle className="text-2xl font-bold text-blue-900 flex items-center">
                    <DollarSign className="h-7 w-7 mr-3 text-blue-600" />
                    Costs & Processing Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-200">
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">
                            Visa Stream
                          </th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">
                            Stay Duration
                          </th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">
                            Cost (AUD)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr className="hover:bg-blue-50 transition-colors">
                          <td
                            className="py-3 px-4 font-medium text-gray-900"
                            data-testid="text-core-stream"
                          >
                            Core Skills Stream
                          </td>
                          <td className="py-3 px-4 text-gray-600">
                            Up to 4 years (5 for HK)
                          </td>
                          <td className="py-3 px-4 text-gray-900 font-semibold">
                            From $3,115
                          </td>
                        </tr>
                        <tr className="hover:bg-purple-50 transition-colors">
                          <td
                            className="py-3 px-4 font-medium text-gray-900"
                            data-testid="text-specialist-stream"
                          >
                            Specialist Skills Stream
                          </td>
                          <td className="py-3 px-4 text-gray-600">
                            Up to 4 years (5 for HK)
                          </td>
                          <td className="py-3 px-4 text-gray-900 font-semibold">
                            From $3,115
                          </td>
                        </tr>
                        <tr className="hover:bg-green-50 transition-colors">
                          <td
                            className="py-3 px-4 font-medium text-gray-900"
                            data-testid="text-labour-stream"
                          >
                            Labour Agreement Stream
                          </td>
                          <td className="py-3 px-4 text-gray-600">
                            Up to 4 years (5 for HK)
                          </td>
                          <td className="py-3 px-4 text-gray-900 font-semibold">
                            From $3,115
                          </td>
                        </tr>
                        <tr className="hover:bg-indigo-50 transition-colors">
                          <td
                            className="py-3 px-4 font-medium text-gray-900"
                            data-testid="text-subsequent-stream"
                          >
                            Subsequent Entrant
                          </td>
                          <td className="py-3 px-4 text-gray-600">
                            Same as primary holder
                          </td>
                          <td className="py-3 px-4 text-gray-900 font-semibold">
                            From $3,115
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                    <div className="flex items-start">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-yellow-800">
                        <p className="font-semibold mb-1">Important Notes:</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>
                            Processing times vary - check visa processing time
                            guide for latest info
                          </li>
                          <li>Fees are indicative and may fluctuate</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Visa Streams Tabs */}
              <Card className="border-2 border-indigo-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
                  <CardTitle className="text-2xl font-bold text-indigo-900 flex items-center">
                    <Briefcase className="h-7 w-7 mr-3 text-indigo-600" />
                    Four Visa Streams
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-2">
                    Choose the stream that best fits your situation and
                    qualifications
                  </p>
                </CardHeader>
                <CardContent className="py-6">
                  <Tabs defaultValue="core" className="w-full">
                    <TabsList
                      className="grid w-full grid-cols-2 lg:grid-cols-4 gap-2 bg-gray-100 p-1"
                      data-testid="tabs-streams"
                    >
                      <TabsTrigger
                        value="core"
                        className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
                        data-testid="tab-core"
                      >
                        Core Skills
                      </TabsTrigger>
                      <TabsTrigger
                        value="specialist"
                        className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
                        data-testid="tab-specialist"
                      >
                        Specialist
                      </TabsTrigger>
                      <TabsTrigger
                        value="labour"
                        className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
                        data-testid="tab-labour"
                      >
                        Labour Agreement
                      </TabsTrigger>
                      <TabsTrigger
                        value="subsequent"
                        className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white"
                        data-testid="tab-subsequent"
                      >
                        Subsequent Entrant
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="core" className="mt-6 space-y-4">
                      <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <Badge
                            className="bg-blue-600 text-white mr-3"
                            data-testid="badge-mainstream"
                          >
                            MAINSTREAM
                          </Badge>
                          <h3 className="text-xl font-bold text-blue-900">
                            Core Skills Stream
                          </h3>
                        </div>
                        <p className="text-gray-700 mb-4">
                          The mainstream route for most 482 applicants. Designed
                          for standard skilled roles across healthcare,
                          engineering, IT, education, trades, and services where
                          Australia has identified national labor shortages.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-blue-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                              <CheckCircle className="h-5 w-5 mr-2 text-blue-600" />
                              Core Requirements
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                CSOL occupation (456 eligible roles)
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                $73,150+ annual salary
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Labour Market Testing required
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Market salary rate compliance
                              </li>
                            </ul>
                          </CardContent>
                        </Card>

                        <Card className="border-blue-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                              <Award className="h-5 w-5 mr-2 text-blue-600" />
                              Key Benefits
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Up to 4 years (5 for HK passport holders)
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                PR pathway after 2 years
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Employer flexibility during 2-year period
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Direct ENS option if occupation remains on CSOL
                              </li>
                            </ul>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-lg">
                        <h4 className="font-semibold mb-2 flex items-center">
                          <Target className="h-5 w-5 mr-2" />
                          Example CSOL Occupations:
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span>• Registered Nurse</span>
                          <span>• ICT Business Analyst</span>
                          <span>• Civil Engineer</span>
                          <span>• Electrician</span>
                          <span>• Chef</span>
                          <span>• Marketing Specialist</span>
                          <span>• Software Developer</span>
                          <span>• Physiotherapist</span>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="specialist" className="mt-6 space-y-4">
                      <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <Badge
                            className="bg-purple-600 text-white mr-3"
                            data-testid="badge-high-salary"
                          >
                            HIGH SALARY
                          </Badge>
                          <h3 className="text-xl font-bold text-purple-900">
                            Specialist Skills Stream
                          </h3>
                        </div>
                        <p className="text-gray-700 mb-4">
                          The premium stream for highly skilled, highly paid
                          professionals. Targets top-tier talent with
                          exceptional expertise and offers the fastest
                          processing times.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-purple-900 mb-3 flex items-center">
                              <Zap className="h-5 w-5 mr-2 text-purple-600" />
                              Premium Features
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-purple-600" />
                                7-day processing target
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-purple-600" />
                                No occupation list restrictions
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-purple-600" />
                                Priority processing guaranteed
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-purple-600" />
                                $135,000+ salary threshold
                              </li>
                            </ul>
                          </CardContent>
                        </Card>

                        <Card className="border-purple-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-purple-900 mb-3 flex items-center">
                              <Briefcase className="h-5 w-5 mr-2 text-purple-600" />
                              Ideal For These Roles
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li>• Chief Technology Officers</li>
                              <li>• Lead Software Architects</li>
                              <li>• Specialist Medical Consultants</li>
                              <li>• Finance Directors</li>
                              <li>• Research Scientists</li>
                              <li>• AI/ML Engineers</li>
                            </ul>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="bg-purple-100 border border-purple-300 p-6 rounded-lg">
                        <h4 className="font-bold text-purple-900 mb-2">
                          Why Choose This Stream?
                        </h4>
                        <p className="text-gray-700 text-sm">
                          Perfect for top-tier professionals earning $135k+ who
                          want the fastest pathway to Australia. The high salary
                          threshold (90th percentile of Australian earnings)
                          ensures you're recognized as truly specialist talent.
                          Get approved in just 7 days and bring unique expertise
                          that drives innovation and economic growth.
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="labour" className="mt-6 space-y-4">
                      <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <Badge
                            className="bg-green-600 text-white mr-3"
                            data-testid="badge-flexible"
                          >
                            FLEXIBLE
                          </Badge>
                          <h3 className="text-xl font-bold text-green-900">
                            Labour Agreement Stream
                          </h3>
                        </div>
                        <p className="text-gray-700 mb-4">
                          The flexible avenue for cases outside standard
                          parameters. Formal agreements between
                          employers/industry bodies and the Australian
                          Government to sponsor workers in situations the
                          standard program doesn't cover.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-green-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-green-900 mb-3 flex items-center">
                              <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                              Flexible Features
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                Non-CSOL occupations allowed
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                Lower salary roles possible
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                Relaxed requirements (age, English, skills)
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                Regional agreements (DAMA)
                              </li>
                            </ul>
                          </CardContent>
                        </Card>

                        <Card className="border-green-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-green-900 mb-3 flex items-center">
                              <Users className="h-5 w-5 mr-2 text-green-600" />
                              Example Use Cases
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li>
                                • Meat processing workers in regional abattoirs
                              </li>
                              <li>• Aged care workers in regional towns</li>
                              <li>• Language-specific roles not on CSOL</li>
                              <li>
                                • Lower-skilled roles in critical industries
                              </li>
                            </ul>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                        <div className="flex items-start">
                          <AlertCircle className="h-5 w-5 text-yellow-600 mr-3 mt-0.5" />
                          <div className="text-sm text-yellow-800">
                            <p className="font-semibold mb-1">
                              Coming Soon: Essential Skills Stream (Tier 3)
                            </p>
                            <p>
                              Expected mid-2025 for essential low-paid roles,
                              especially in care sectors. Until then, use Labour
                              Agreement stream.
                            </p>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="subsequent" className="mt-6 space-y-4">
                      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <h3 className="text-xl font-bold text-indigo-900 flex items-center">
                            <Heart className="h-6 w-6 mr-3 text-indigo-600" />
                            Subsequent Entrant Stream
                          </h3>
                        </div>
                        <p className="text-gray-700 mb-4">
                          For family members of Subclass 482 visa holders. This
                          stream allows you to join your loved ones in Australia
                          and enjoy the same work, study, and lifestyle
                          benefits.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <Card className="border-indigo-200">
                          <CardContent className="pt-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div>
                                <h4 className="font-semibold text-indigo-900 mb-2 flex items-center">
                                  <Calendar className="h-5 w-5 mr-2 text-indigo-600" />
                                  Duration
                                </h4>
                                <p className="text-sm text-gray-700">
                                  As long as the primary visa holder's visa is
                                  valid
                                </p>
                              </div>
                              <div>
                                <h4 className="font-semibold text-indigo-900 mb-2 flex items-center">
                                  <Users className="h-5 w-5 mr-2 text-indigo-600" />
                                  Eligibility
                                </h4>
                                <p className="text-sm text-gray-700">
                                  Family member (spouse, child, etc.) of a
                                  Subclass 482 or 457 visa holder
                                </p>
                              </div>
                              <div>
                                <h4 className="font-semibold text-indigo-900 mb-2 flex items-center">
                                  <CheckCircle className="h-5 w-5 mr-2 text-indigo-600" />
                                  Benefits
                                </h4>
                                <p className="text-sm text-gray-700">
                                  Live, work, and study together in Australia
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <div className="bg-indigo-100 border border-indigo-300 p-6 rounded-lg">
                          <h4 className="font-bold text-indigo-900 mb-2">
                            Why Choose This Stream?
                          </h4>
                          <p className="text-gray-700 text-sm">
                            This stream is perfect if you're looking to reunite
                            with your family in Australia. It ensures that you
                            can live, work, and study together in a dynamic and
                            supportive environment.
                          </p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* December 2024 Improvements */}
              <Card className="border-2 border-emerald-200 shadow-lg bg-gradient-to-br from-emerald-50 to-green-50">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-emerald-900 flex items-center">
                    <TrendingUp className="h-7 w-7 mr-3 text-emerald-600" />
                    Major December 2024 Improvements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-white rounded-lg shadow-md border-2 border-emerald-200">
                      <div className="text-4xl font-bold text-emerald-600 mb-2">
                        4 Years
                      </div>
                      <p className="text-sm text-gray-700">
                        All streams now offer up to 4 years (5 for HK passport
                        holders)
                      </p>
                    </div>
                    <div className="text-center p-6 bg-white rounded-lg shadow-md border-2 border-blue-200">
                      <div className="text-4xl font-bold text-blue-600 mb-2">
                        1 Year
                      </div>
                      <p className="text-sm text-gray-700">
                        Minimum work experience reduced from 2 years to just 1
                        year
                      </p>
                    </div>
                    <div className="text-center p-6 bg-white rounded-lg shadow-md border-2 border-purple-200">
                      <div className="text-4xl font-bold text-purple-600 mb-2">
                        456
                      </div>
                      <p className="text-sm text-gray-700">
                        New Core Skills Occupation List with 456 in-demand
                        occupations
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 border-2 border-emerald-200">
                    <h4 className="font-bold text-emerald-900 mb-4 flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2 text-emerald-600" />
                      Additional Key Improvements
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-start">
                        <span className="text-emerald-600 mr-2 mt-1">•</span>
                        <span className="text-gray-700">
                          <strong>Faster PR pathway:</strong> Apply after just 2
                          years (down from 3)
                        </span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-emerald-600 mr-2 mt-1">•</span>
                        <span className="text-gray-700">
                          <strong>Enhanced job mobility:</strong> 180 days (6
                          months) to find new sponsor
                        </span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-emerald-600 mr-2 mt-1">•</span>
                        <span className="text-gray-700">
                          <strong>Casual work counts:</strong> Part-time and
                          casual work count toward experience
                        </span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-emerald-600 mr-2 mt-1">•</span>
                        <span className="text-gray-700">
                          <strong>No age limit:</strong> You can be over 45 and
                          still qualify
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Eligibility FAQs */}
              <Card className="border-2 border-gray-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-slate-50">
                  <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                    <FileText className="h-7 w-7 mr-3 text-gray-600" />
                    Eligibility & Requirements
                  </CardTitle>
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
                        className="text-left hover:text-blue-600"
                        data-testid="accordion-trigger-nomination"
                      >
                        <span className="font-semibold">
                          1. Employer Nomination
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <p>
                          Must be nominated by an Australian employer who is
                          approved (or has applied to be approved) as a Standard
                          Business Sponsor.
                        </p>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>
                            Job offer required - you generally cannot apply
                            independently
                          </li>
                          <li>
                            Tied to specific position, company, and visa stream
                          </li>
                          <li>
                            This is an employer-driven visa - you need a sponsor
                            before applying
                          </li>
                        </ul>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-2">
                      <AccordionTrigger
                        className="text-left hover:text-blue-600"
                        data-testid="accordion-trigger-occupation"
                      >
                        <span className="font-semibold">
                          2. Occupation Match
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>
                            <strong>Core Skills Stream:</strong> Occupation must
                            be on the CSOL (456 eligible roles)
                          </li>
                          <li>
                            <strong>Specialist Skills Stream:</strong> Any
                            skilled occupation (ANZSCO level 1-2) except
                            trades/manual roles
                          </li>
                          <li>
                            <strong>Labour Agreement:</strong> Occupation
                            specified in the agreement
                          </li>
                          <li>
                            Skills match crucial - your experience must align
                            with the nominated occupation
                          </li>
                        </ul>
                        <div className="bg-red-50 border-l-4 border-red-500 p-3 mt-3 rounded-r">
                          <p className="text-sm text-red-800">
                            <strong>Warning:</strong> Mismatched
                            skills/occupation is a common refusal reason
                          </p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3">
                      <AccordionTrigger
                        className="text-left hover:text-blue-600"
                        data-testid="accordion-trigger-experience"
                      >
                        <span className="font-semibold">
                          3. Work Experience
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>
                            Minimum 1 year full-time (or equivalent) work
                            experience in nominated occupation
                          </li>
                          <li>
                            Within last 5 years - recent and relevant experience
                          </li>
                          <li>
                            All work counts: Full-time, part-time, and casual
                            work can contribute
                          </li>
                          <li>
                            Unpaid work: Internships/volunteer work typically
                            don't count
                          </li>
                        </ul>
                        <div className="bg-green-50 border-l-4 border-green-500 p-3 mt-3 rounded-r">
                          <p className="text-sm text-green-800">
                            <strong>2024 Improvement:</strong> Reduced from 2
                            years to 1 year minimum
                          </p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-4">
                      <AccordionTrigger
                        className="text-left hover:text-blue-600"
                        data-testid="accordion-trigger-english"
                      >
                        <span className="font-semibold">
                          4. English Language & Skills Assessment
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <p className="font-semibold mb-2">
                          English Requirements:
                        </p>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>
                            IELTS 5.0 overall (no band below 5.0) or equivalent
                          </li>
                          <li>
                            Exemptions available for English-speaking country
                            citizens
                          </li>
                        </ul>
                        <p className="font-semibold mb-2 mt-4">
                          Skills Assessment:
                        </p>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>
                            Mandatory for most occupations from recognized
                            assessing authorities
                          </li>
                          <li>
                            Must demonstrate qualifications match nominated
                            occupation
                          </li>
                          <li>
                            Some occupations exempt if salary is high enough
                          </li>
                        </ul>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-5">
                      <AccordionTrigger
                        className="text-left hover:text-blue-600"
                        data-testid="accordion-trigger-salary"
                      >
                        <span className="font-semibold">
                          5. Salary Thresholds
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-blue-50 p-4 rounded-lg">
                            <h4 className="font-bold text-blue-900 mb-2">
                              Core Skills Stream
                            </h4>
                            <p className="text-2xl font-bold text-blue-600">
                              $73,150
                            </p>
                            <p className="text-sm text-gray-600">
                              Minimum annual salary (AUD)
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              *Expected to rise to ~$76k by mid-2025
                            </p>
                          </div>
                          <div className="bg-purple-50 p-4 rounded-lg">
                            <h4 className="font-bold text-purple-900 mb-2">
                              Specialist Skills Stream
                            </h4>
                            <p className="text-2xl font-bold text-purple-600">
                              $135,000
                            </p>
                            <p className="text-sm text-gray-600">
                              Minimum annual salary (AUD)
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              *Increasing to ~$141,210 on July 1, 2025
                            </p>
                          </div>
                        </div>
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mt-3 rounded-r">
                          <p className="text-sm text-yellow-800">
                            <strong>Market Rate Protection:</strong> Employers
                            must pay the local market rate for your occupation
                            AND meet minimum thresholds. This prevents
                            underpayment and safeguards market wage standards.
                          </p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>

              {/* Sponsor (Employer) Eligibility and Obligations */}
              <Card
                className="border-2 border-orange-200 shadow-lg"
                id="employer-obligations"
              >
                <CardHeader className="bg-gradient-to-r from-orange-50 to-amber-50">
                  <CardTitle className="text-2xl font-bold text-orange-900 flex items-center">
                    <Briefcase className="h-7 w-7 mr-3 text-orange-600" />
                    Sponsor (Employer) Eligibility and Obligations
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-2">
                    A comprehensive 3-stage process ensuring genuine business
                    needs and protecting the Australian labor market
                  </p>
                </CardHeader>
                <CardContent className="py-6">
                  <Tabs defaultValue="stage1" className="w-full">
                    <TabsList
                      className="grid w-full grid-cols-2 lg:grid-cols-4 gap-2 bg-gray-100 p-1 mb-6"
                      data-testid="tabs-employer-stages"
                    >
                      <TabsTrigger
                        value="stage1"
                        className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
                        data-testid="tab-stage1"
                      >
                        Stage 1
                      </TabsTrigger>
                      <TabsTrigger
                        value="stage2"
                        className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
                        data-testid="tab-stage2"
                      >
                        Stage 2
                      </TabsTrigger>
                      <TabsTrigger
                        value="stage3"
                        className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
                        data-testid="tab-stage3"
                      >
                        Stage 3
                      </TabsTrigger>
                      <TabsTrigger
                        value="stage4"
                        className="data-[state=active]:bg-orange-600 data-[state=active]:text-white"
                        data-testid="tab-stage4"
                      >
                        Stage 4
                      </TabsTrigger>
                    </TabsList>

                    {/* Stage 1: Approved Sponsor Status */}
                    <TabsContent value="stage1" className="space-y-4">
                      <div className="bg-orange-50 border-l-4 border-orange-600 p-6 rounded-r-lg">
                        <h3 className="text-xl font-bold text-orange-900 mb-2">
                          Stage 1: Approved Sponsor Status
                        </h3>
                        <p className="text-gray-700">
                          Standard Business Sponsorship (SBS) Requirements
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <Card className="border-orange-200">
                          <CardContent className="pt-6 text-center">
                            <Clock className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                            <h4 className="font-semibold text-orange-900 mb-1">
                              Duration
                            </h4>
                            <p className="text-sm text-gray-600">
                              5 years (18 months for start-ups)
                            </p>
                          </CardContent>
                        </Card>
                        <Card className="border-orange-200">
                          <CardContent className="pt-6 text-center">
                            <DollarSign className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                            <h4 className="font-semibold text-orange-900 mb-1">
                              Cost
                            </h4>
                            <p className="text-sm text-gray-600">
                              ~AUD $420 one-time fee
                            </p>
                          </CardContent>
                        </Card>
                        <Card className="border-orange-200">
                          <CardContent className="pt-6 text-center">
                            <Users className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                            <h4 className="font-semibold text-orange-900 mb-1">
                              Benefit
                            </h4>
                            <p className="text-sm text-gray-600">
                              Sponsor multiple workers
                            </p>
                          </CardContent>
                        </Card>
                      </div>

                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="australian-business">
                          <AccordionTrigger className="text-left hover:text-orange-600">
                            <span className="font-semibold flex items-center">
                              <Globe className="h-5 w-5 mr-2 text-orange-600" />
                              Australian Business Requirements
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="space-y-4">
                            <div>
                              <h5 className="font-semibold text-gray-900 mb-2">
                                Legal Establishment
                              </h5>
                              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                                <li>Australian Business Number (ABN)</li>
                                <li>
                                  Australian company registration documents
                                </li>
                                <li>
                                  ASIC company extract or partnership agreements
                                </li>
                                <li>Business structure documentation</li>
                              </ul>
                            </div>
                            <div>
                              <h5 className="font-semibold text-gray-900 mb-2">
                                Active Trading Evidence
                              </h5>
                              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                                <li>
                                  Tax returns and Business Activity Statements
                                  (BAS)
                                </li>
                                <li>
                                  Bank statements showing business transactions
                                </li>
                                <li>
                                  Invoices, receipts, and customer contracts
                                </li>
                                <li>
                                  Commercial lease agreements or property
                                  ownership
                                </li>
                                <li>Employee records and payroll evidence</li>
                              </ul>
                            </div>
                            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                              <h5 className="font-semibold text-blue-900 mb-2">
                                New/Small Business Additional Requirements
                              </h5>
                              <ul className="list-disc list-inside space-y-1 text-sm text-blue-800 ml-4">
                                <li>
                                  Comprehensive business plan with financial
                                  projections
                                </li>
                                <li>
                                  Evidence of startup capital and funding
                                  sources
                                </li>
                                <li>
                                  Contracts or letters of intent from potential
                                  clients
                                </li>
                                <li>Market research and feasibility studies</li>
                                <li>
                                  Higher burden of proof for business viability
                                </li>
                              </ul>
                            </div>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="compliance">
                          <AccordionTrigger className="text-left hover:text-orange-600">
                            <span className="font-semibold flex items-center">
                              <Shield className="h-5 w-5 mr-2 text-orange-600" />
                              Compliance & Good Record Requirements
                            </span>
                          </AccordionTrigger>
                          <AccordionContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <h5 className="font-semibold text-green-900 mb-2 flex items-center">
                                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                  Clean Compliance History
                                </h5>
                                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                                  <li>
                                    No significant violations of immigration
                                    laws
                                  </li>
                                  <li>
                                    No breaches of workplace relations laws
                                  </li>
                                  <li>
                                    No history of failing sponsorship
                                    obligations
                                  </li>
                                  <li>
                                    Good record with previous sponsored workers
                                  </li>
                                </ul>
                              </div>
                              <div>
                                <h5 className="font-semibold text-red-900 mb-2 flex items-center">
                                  <AlertCircle className="h-4 w-4 mr-2 text-red-600" />
                                  Potential Disqualifiers
                                </h5>
                                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700 ml-4">
                                  <li>
                                    Previous sponsorship failures or breaches
                                  </li>
                                  <li>
                                    Outstanding debts to Commonwealth agencies
                                  </li>
                                  <li>
                                    Adverse findings by Fair Work Ombudsman
                                  </li>
                                  <li>Criminal convictions of key personnel</li>
                                  <li>
                                    Bankruptcy or company liquidation
                                    proceedings
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </TabsContent>

                    {/* Stage 2: Labour Market Testing */}
                    <TabsContent value="stage2" className="space-y-4">
                      <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                        <h3 className="text-xl font-bold text-blue-900 mb-2">
                          Stage 2: Genuine Job Position & Labour Market Testing
                        </h3>
                        <p className="text-gray-700">
                          Employers must demonstrate genuine business need and
                          genuine attempts to find suitable Australian workers
                          first
                        </p>
                      </div>

                      <Card className="border-blue-200">
                        <CardHeader className="bg-blue-50">
                          <CardTitle className="text-lg text-blue-900 flex items-center">
                            <Target className="h-5 w-5 mr-2 text-blue-600" />
                            Labour Market Testing (LMT) Requirements
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h5 className="font-semibold text-blue-900 mb-3">
                                Mandatory Advertising Period
                              </h5>
                              <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-start">
                                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Duration: Minimum 28 days
                                </li>
                                <li className="flex items-start">
                                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Within 4 months before nomination
                                </li>
                                <li className="flex items-start">
                                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Job boards, newspapers, company websites
                                </li>
                                <li className="flex items-start">
                                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Must reach Australian job seekers effectively
                                </li>
                              </ul>
                            </div>
                            <div>
                              <h5 className="font-semibold text-blue-900 mb-3">
                                Required Documentation
                              </h5>
                              <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-start">
                                  <FileText className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Screenshots/copies of all job advertisements
                                </li>
                                <li className="flex items-start">
                                  <FileText className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Evidence of advertisement dates and duration
                                </li>
                                <li className="flex items-start">
                                  <FileText className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Summary of applications received
                                </li>
                                <li className="flex items-start">
                                  <FileText className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Reasons why Australian applicants unsuitable
                                </li>
                                <li className="flex items-start">
                                  <FileText className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Interview records and assessment criteria
                                </li>
                              </ul>
                            </div>
                          </div>

                          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                            <h5 className="font-semibold text-yellow-900 mb-2">
                              LMT Exemptions Available
                            </h5>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-yellow-800">
                              <div>
                                <p className="font-semibold mb-1">
                                  Trade Agreement Exemptions:
                                </p>
                                <ul className="list-disc list-inside ml-2">
                                  <li>WTO member country nationals</li>
                                  <li>Free Trade Agreement positions</li>
                                  <li>
                                    Executive and senior management transfers
                                  </li>
                                </ul>
                              </div>
                              <div>
                                <p className="font-semibold mb-1">
                                  Intra-Company Transfers:
                                </p>
                                <ul className="list-disc list-inside ml-2">
                                  <li>
                                    Employee worked overseas for 12+ months
                                  </li>
                                  <li>
                                    Transferring to related Australian entity
                                  </li>
                                  <li>
                                    Executive, senior manager, or specialist
                                    roles
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                        <div className="flex items-start">
                          <AlertCircle className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                          <div className="text-sm text-red-800">
                            <p className="font-semibold mb-2">
                              Critical Compliance Warning
                            </p>
                            <ul className="list-disc list-inside space-y-1">
                              <li>
                                LMT Documentation: Failing to properly conduct
                                or document Labour Market Testing is the most
                                common cause of nomination refusal
                              </li>
                              <li>
                                Genuine Business Need: Positions created solely
                                for visa purposes will be refused
                              </li>
                              <li>
                                Anti-Discrimination: Evidence of preferential
                                treatment of foreign workers can result in
                                sponsorship cancellation
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    {/* Stage 3: Salary & Financial Capacity */}
                    <TabsContent value="stage3" className="space-y-4">
                      <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg">
                        <h3 className="text-xl font-bold text-green-900 mb-2">
                          Stage 3: Salary, Conditions & Financial Capacity
                        </h3>
                        <p className="text-gray-700">
                          Market Rate Protection & Financial Viability
                          Requirements
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-green-200 bg-gradient-to-br from-green-50 to-emerald-50">
                          <CardHeader>
                            <CardTitle className="text-lg text-green-900 flex items-center">
                              <DollarSign className="h-5 w-5 mr-2 text-green-600" />
                              Minimum Salary Thresholds (2024-25)
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium text-gray-700">
                                Core Skills Stream:
                              </span>
                              <span className="text-lg font-bold text-green-600">
                                ≥$73,150
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium text-gray-700">
                                Specialist Skills Stream:
                              </span>
                              <span className="text-lg font-bold text-purple-600">
                                ≥$135,000
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm font-medium text-gray-700">
                                Labour Agreement:
                              </span>
                              <span className="text-sm text-gray-600">
                                As specified
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-2">
                              Note: Thresholds increase annually with wage
                              growth
                            </p>
                          </CardContent>
                        </Card>

                        <Card className="border-green-200">
                          <CardHeader>
                            <CardTitle className="text-lg text-green-900 flex items-center">
                              <Shield className="h-5 w-5 mr-2 text-green-600" />
                              Skilling Australians Fund (SAF) Levy
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-3">
                            <div>
                              <p className="text-sm font-semibold text-gray-700 mb-2">
                                Levy Rates:
                              </p>
                              <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">
                                    Small Business (&lt;$10M):
                                  </span>
                                  <span className="font-bold text-green-600">
                                    $1,200/year
                                  </span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-gray-600">
                                    Large Business (≥$10M):
                                  </span>
                                  <span className="font-bold text-green-600">
                                    $1,800/year
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="bg-red-50 border border-red-200 p-3 rounded-lg">
                              <p className="text-xs font-semibold text-red-800 mb-1">
                                ILLEGAL:
                              </p>
                              <ul className="text-xs text-red-700 space-y-1">
                                <li>
                                  • Cannot pass SAF levy costs to visa holders
                                </li>
                                <li>• No deductions from worker's salary</li>
                                <li>
                                  • Severe sanctions for both employer and
                                  worker
                                </li>
                              </ul>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <Card className="border-green-200">
                        <CardHeader className="bg-green-50">
                          <CardTitle className="text-lg text-green-900 flex items-center">
                            <TrendingUp className="h-5 w-5 mr-2 text-green-600" />
                            Financial Capacity Requirements (New 2024)
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h5 className="font-semibold text-green-900 mb-2">
                                Required Financial Evidence
                              </h5>
                              <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-start">
                                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Profit and loss statements (recent years)
                                </li>
                                <li className="flex items-start">
                                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Bank statements showing adequate cash flow
                                </li>
                                <li className="flex items-start">
                                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Accountant's letter confirming financial
                                  capacity
                                </li>
                                <li className="flex items-start">
                                  <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Business financial projections for visa period
                                </li>
                              </ul>
                            </div>
                            <div>
                              <h5 className="font-semibold text-red-900 mb-2">
                                Potential Refusal Reasons
                              </h5>
                              <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-start">
                                  <AlertCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Insufficient revenue to support salary
                                  commitments
                                </li>
                                <li className="flex items-start">
                                  <AlertCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Recent financial losses or declining
                                  performance
                                </li>
                                <li className="flex items-start">
                                  <AlertCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                                  Debt levels that threaten business viability
                                </li>
                                <li className="flex items-start">
                                  <AlertCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                                  No clear funding source for salary payments
                                </li>
                              </ul>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </TabsContent>

                    {/* Stage 4: Ongoing Obligations */}
                    <TabsContent value="stage4" className="space-y-4">
                      <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-lg">
                        <h3 className="text-xl font-bold text-purple-900 mb-2">
                          Stage 4: Ongoing Sponsorship Obligations
                        </h3>
                        <p className="text-gray-700">
                          Continuous compliance and monitoring throughout the
                          visa period
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <Card className="border-purple-200">
                          <CardHeader className="bg-purple-50">
                            <CardTitle className="text-lg text-purple-900 flex items-center">
                              <DollarSign className="h-5 w-5 mr-2 text-purple-600" />
                              Wage Protection & Cost Recovery
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pt-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h5 className="font-semibold text-purple-900 mb-3">
                                  Pay Correct Wages
                                </h5>
                                <ul className="space-y-2 text-sm text-gray-700">
                                  <li className="flex items-start">
                                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                    Pay promised salary (at least AMSR and
                                    stream threshold)
                                  </li>
                                  <li className="flex items-start">
                                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                    Pay for all hours worked - no underpayment
                                  </li>
                                  <li className="flex items-start">
                                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                    Cannot deduct unreasonable costs from wages
                                  </li>
                                  <li className="flex items-start">
                                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                    Department can request pay slips for
                                    verification
                                  </li>
                                </ul>
                              </div>
                              <div className="bg-red-50 border-2 border-red-500 p-4 rounded-lg">
                                <h5 className="font-semibold text-red-900 mb-2">
                                  ILLEGAL to recover from worker:
                                </h5>
                                <ul className="space-y-1 text-sm text-red-800">
                                  <li>✗ SAF levy payments</li>
                                  <li>
                                    ✗ Migration agent fees paid by company
                                  </li>
                                  <li>
                                    ✗ Recruitment costs (advertising,
                                    interviews)
                                  </li>
                                  <li>✗ Any sponsorship-related expenses</li>
                                </ul>
                                <p className="text-xs text-red-700 mt-2 font-semibold">
                                  All costs are business responsibility
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-purple-200">
                          <CardHeader className="bg-purple-50">
                            <CardTitle className="text-lg text-purple-900 flex items-center">
                              <AlertCircle className="h-5 w-5 mr-2 text-purple-600" />
                              Notification Obligations (28 Days)
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pt-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h5 className="font-semibold text-purple-900 mb-3">
                                  Employment Changes
                                </h5>
                                <ul className="space-y-1 text-sm text-gray-700">
                                  <li>
                                    • Employment ceases (early termination or
                                    agreed end)
                                  </li>
                                  <li>
                                    • Work location changes (different
                                    office/site)
                                  </li>
                                  <li>
                                    • Significant duty changes (role
                                    modification)
                                  </li>
                                  <li>
                                    • Reduction in hours (below full-time)
                                  </li>
                                  <li>
                                    • Salary changes (increases or decreases)
                                  </li>
                                </ul>
                              </div>
                              <div>
                                <h5 className="font-semibold text-purple-900 mb-3">
                                  Business Changes
                                </h5>
                                <ul className="space-y-1 text-sm text-gray-700">
                                  <li>• Company name change or restructure</li>
                                  <li>• Business sale or acquisition</li>
                                  <li>
                                    • Winding up or liquidation proceedings
                                  </li>
                                  <li>
                                    • Change in business ownership or control
                                  </li>
                                  <li>
                                    • Business closure or cessation of
                                    operations
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="bg-orange-50 border-l-4 border-orange-400 p-3 mt-4 rounded-r-lg">
                              <p className="text-sm text-orange-800">
                                <strong>Critical Timing:</strong> 28 calendar
                                days maximum notification period. Must be in
                                writing to Department of Home Affairs. Worker
                                gets 180 days to find new sponsor if employment
                                ends.
                              </p>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-purple-200">
                          <CardHeader className="bg-purple-50">
                            <CardTitle className="text-lg text-purple-900 flex items-center">
                              <FileText className="h-5 w-5 mr-2 text-purple-600" />
                              Record Keeping & Compliance
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="pt-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h5 className="font-semibold text-purple-900 mb-3">
                                  Required Records (Keep for 2+ Years)
                                </h5>
                                <ul className="space-y-1 text-sm text-gray-700">
                                  <li>
                                    • Employment contracts and position
                                    descriptions
                                  </li>
                                  <li>
                                    • Pay records (pay slips, timesheets, salary
                                    reviews)
                                  </li>
                                  <li>
                                    • Leave records (annual, sick, personal
                                    leave)
                                  </li>
                                  <li>
                                    • Superannuation contributions and tax
                                    records
                                  </li>
                                  <li>
                                    • Notification evidence (copies of
                                    letters/emails)
                                  </li>
                                  <li>
                                    • Labour Market Testing evidence and
                                    outcomes
                                  </li>
                                  <li>
                                    • Skills assessment and qualification
                                    verification
                                  </li>
                                </ul>
                              </div>
                              <div>
                                <h5 className="font-semibold text-purple-900 mb-3">
                                  Inspection & Audit Rights
                                </h5>
                                <ul className="space-y-2 text-sm text-gray-700">
                                  <li className="flex items-start">
                                    <AlertCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                    Must provide records promptly when requested
                                  </li>
                                  <li className="flex items-start">
                                    <AlertCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                    Home Affairs can request any
                                    sponsorship-related documents
                                  </li>
                                  <li className="flex items-start">
                                    <AlertCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                    Workplace inspectors have audit powers
                                  </li>
                                  <li className="flex items-start">
                                    <AlertCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                    Random compliance audits can occur at any
                                    time
                                  </li>
                                  <li className="flex items-start">
                                    <AlertCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                                    Both announced and unannounced inspections
                                    possible
                                  </li>
                                </ul>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="bg-red-50 border-2 border-red-500 p-6 rounded-lg">
                        <h4 className="font-bold text-red-900 mb-3 flex items-center text-lg">
                          <AlertCircle className="h-6 w-6 mr-2" />
                          Consequences & Sanctions for Non-Compliance
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h5 className="font-semibold text-red-900 mb-2">
                              Financial Penalties
                            </h5>
                            <ul className="space-y-1 text-sm text-red-800">
                              <li>
                                • Civil penalties for wage underpayment and
                                exploitation
                              </li>
                              <li>
                                • Fines for failing to meet notification
                                obligations
                              </li>
                              <li>
                                • Court-ordered compensation to affected workers
                              </li>
                              <li>
                                • Recovery of unpaid wages plus interest and
                                penalties
                              </li>
                            </ul>
                          </div>
                          <div>
                            <h5 className="font-semibold text-red-900 mb-2">
                              Sponsorship Consequences
                            </h5>
                            <ul className="space-y-1 text-sm text-red-800">
                              <li>
                                • Sponsorship approval cancellation for serious
                                breaches
                              </li>
                              <li>
                                • Barred from sponsoring for specified periods
                              </li>
                              <li>
                                • Criminal charges for serious exploitation
                              </li>
                              <li>
                                • Public naming on non-compliant sponsor
                                registers
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* Partnership Principle */}
                  <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
                    <h4 className="font-bold text-xl mb-4 flex items-center">
                      <Heart className="h-6 w-6 mr-2" />
                      The Partnership Principle
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="font-semibold mb-3">
                          Sponsor Requirements Summary
                        </h5>
                        <ul className="space-y-2 text-sm text-blue-50">
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                            Legitimate business: Law-abiding, financially viable
                            Australian operation
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                            Genuine need: Real skill shortage that can't be
                            filled locally
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                            Fair treatment: Market-rate salary, proper working
                            conditions
                          </li>
                          <li className="flex items-start">
                            <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                            Compliance commitment: Follow all rules throughout
                            visa period
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-semibold mb-3">
                          Critical Success Factors
                        </h5>
                        <ul className="space-y-2 text-sm text-blue-50">
                          <li className="flex items-start">
                            <AlertCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                            Both must qualify: Even brilliant applicants need
                            eligible sponsors
                          </li>
                          <li className="flex items-start">
                            <AlertCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                            Ongoing partnership: Relationship continues
                            throughout visa validity
                          </li>
                          <li className="flex items-start">
                            <AlertCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                            Mutual responsibility: Both parties must maintain
                            compliance
                          </li>
                          <li className="flex items-start">
                            <AlertCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                            Professional guidance: Complex requirements benefit
                            from expert advice
                          </li>
                        </ul>
                      </div>
                    </div>
                    <p className="text-sm text-blue-50 mt-4 italic border-t border-white/20 pt-4">
                      The 482 visa is fundamentally about partnership - a
                      legitimate business with genuine needs working with a
                      qualified professional to address Australia's skill
                      shortages while protecting local workers and maintaining
                      fair employment standards.
                    </p>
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
                    Need Expert Guidance?
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4 space-y-4">
                  <p className="text-sm text-gray-600">
                    Our migration experts can help you navigate the Skills in
                    Demand visa process and choose the right stream.
                  </p>
                  <Link href="/consultation">
                    <Button
                      className="w-full bg-teal-600 hover:bg-teal-700 shadow-md"
                      data-testid="button-consultation"
                    >
                      Book Consultation
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Quick Stream Guide */}
              <Card className="border-2 border-blue-200 shadow-lg">
                <CardHeader className="bg-blue-50">
                  <CardTitle className="text-lg text-blue-800 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-blue-600" />
                    Quick Stream Selection Guide
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <div className="space-y-4">
                    <div className="border-l-4 border-purple-500 pl-4 py-2">
                      <h4 className="font-bold text-purple-900 text-sm mb-1">
                        Specialist Skills
                      </h4>
                      <p className="text-xs text-gray-600">
                        If your job offers ≥$135,000 and isn't a trade/manual
                        role
                      </p>
                    </div>
                    <div className="border-l-4 border-blue-500 pl-4 py-2">
                      <h4 className="font-bold text-blue-900 text-sm mb-1">
                        Core Skills
                      </h4>
                      <p className="text-xs text-gray-600">
                        If your job is on the CSOL and pays ≥$73,150
                      </p>
                    </div>
                    <div className="border-l-4 border-green-500 pl-4 py-2">
                      <h4 className="font-bold text-green-900 text-sm mb-1">
                        Labour Agreement
                      </h4>
                      <p className="text-xs text-gray-600">
                        If neither fits or you need special concessions
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 bg-orange-50 border border-orange-200 p-3 rounded-lg">
                    <p className="text-xs text-orange-800">
                      <strong>⚠️ Important:</strong> Choosing the wrong stream
                      is a common cause of visa refusal. Get professional advice
                      if unsure!
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Key Benefits */}
              <Card className="border-2 border-green-200 shadow-lg">
                <CardHeader className="bg-green-50">
                  <CardTitle className="text-lg text-green-800 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                    Key Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Up to 4-5 years duration with multiple entries
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Include family members (spouse and children)
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Pathway to PR after just 2 years
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        180 days grace period if you lose your job
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        Full work and study rights for dependents
                      </span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">
                        No age limit (can be over 45)
                      </span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Common Refusal Reasons */}
              <Card className="border-2 border-red-200 shadow-lg">
                <CardHeader className="bg-red-50">
                  <CardTitle className="text-lg text-red-800 flex items-center">
                    <AlertCircle className="h-5 w-5 mr-2 text-red-600" />
                    Common Refusal Reasons
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Wrong stream selection
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Occupation mismatch
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Insufficient experience
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      English requirements not met
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Below minimum salary threshold
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Documentation gaps
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Application Form Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Apply for 482 Visa
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start your Skills in Demand visa application process. Complete the form below to submit your application.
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
                    You need to be logged in to submit a 482 visa application. Please login or register to continue.
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Link href="/login">
                      <Button variant="default" size="lg" data-testid="button-login">
                        Login
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button variant="outline" size="lg" data-testid="button-register">
                        Register
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <Button
                  size="lg"
                  onClick={() => setShowApplicationForm(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg"
                  data-testid="button-start-application"
                >
                  <FileText className="h-6 w-6 mr-2" />
                  Start Application Now
                </Button>
              )}
            </div>
          ) : (
            <Card className="max-w-4xl mx-auto shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                <CardTitle className="text-2xl">
                  482 Visa Application Form
                </CardTitle>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-2 w-16 rounded-full transition-all ${
                          step <= currentStep ? "bg-white" : "bg-white/30"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-white/80">Step {currentStep} of 4</span>
                </div>
              </CardHeader>

              <CardContent className="p-8">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          placeholder="Enter your first name"
                          data-testid="input-firstname"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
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
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="your.email@example.com"
                          data-testid="input-email"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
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
                          onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                          data-testid="input-dob"
                        />
                      </div>
                      <div>
                        <Label htmlFor="nationality">Nationality *</Label>
                        <Input
                          id="nationality"
                          value={formData.nationality}
                          onChange={(e) => handleInputChange("nationality", e.target.value)}
                          placeholder="e.g., Australian, Indian"
                          data-testid="input-nationality"
                        />
                      </div>
                      <div>
                        <Label htmlFor="passportNumber">Passport Number *</Label>
                        <Input
                          id="passportNumber"
                          value={formData.passportNumber}
                          onChange={(e) => handleInputChange("passportNumber", e.target.value)}
                          placeholder="Enter passport number"
                          data-testid="input-passport"
                        />
                      </div>
                      <div>
                        <Label htmlFor="passportExpiry">Passport Expiry *</Label>
                        <Input
                          id="passportExpiry"
                          type="date"
                          value={formData.passportExpiry}
                          onChange={(e) => handleInputChange("passportExpiry", e.target.value)}
                          data-testid="input-passport-expiry"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="currentAddress">Current Address *</Label>
                        <Textarea
                          id="currentAddress"
                          value={formData.currentAddress}
                          onChange={(e) => handleInputChange("currentAddress", e.target.value)}
                          placeholder="Enter your current residential address"
                          rows={3}
                          data-testid="textarea-address"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Employment Information */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Employment Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <Label htmlFor="visaStream">Visa Stream *</Label>
                        <Select 
                          value={formData.visaStream} 
                          onValueChange={(value) => handleInputChange("visaStream", value)}
                        >
                          <SelectTrigger data-testid="select-visa-stream">
                            <SelectValue placeholder="Select visa stream" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="core_skills">Core Skills Stream</SelectItem>
                            <SelectItem value="specialist_skills">Specialist Skills Stream</SelectItem>
                            <SelectItem value="labour_agreement">Labour Agreement Stream</SelectItem>
                            <SelectItem value="subsequent_entrant">Subsequent Entrant</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="employerName">Employer Name *</Label>
                        <Input
                          id="employerName"
                          value={formData.employerName}
                          onChange={(e) => handleInputChange("employerName", e.target.value)}
                          placeholder="Enter employer name"
                          data-testid="input-employer"
                        />
                      </div>
                      <div>
                        <Label htmlFor="employerABN">Employer ABN</Label>
                        <Input
                          id="employerABN"
                          value={formData.employerABN}
                          onChange={(e) => handleInputChange("employerABN", e.target.value)}
                          placeholder="XX XXX XXX XXX"
                          data-testid="input-abn"
                        />
                      </div>
                      <div>
                        <Label htmlFor="jobTitle">Job Title *</Label>
                        <Input
                          id="jobTitle"
                          value={formData.jobTitle}
                          onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                          placeholder="e.g., Software Engineer"
                          data-testid="input-jobtitle"
                        />
                      </div>
                      <div>
                        <Label htmlFor="occupationCode">ANZSCO Code</Label>
                        <Input
                          id="occupationCode"
                          value={formData.occupationCode}
                          onChange={(e) => handleInputChange("occupationCode", e.target.value)}
                          placeholder="e.g., 261313"
                          data-testid="input-occupation-code"
                        />
                      </div>
                      <div>
                        <Label htmlFor="annualSalary">Annual Salary (AUD) *</Label>
                        <Input
                          id="annualSalary"
                          type="number"
                          value={formData.annualSalary}
                          onChange={(e) => handleInputChange("annualSalary", e.target.value)}
                          placeholder="e.g., 80000"
                          data-testid="input-salary"
                        />
                      </div>
                      <div>
                        <Label htmlFor="employmentStartDate">Employment Start Date</Label>
                        <Input
                          id="employmentStartDate"
                          type="date"
                          value={formData.employmentStartDate}
                          onChange={(e) => handleInputChange("employmentStartDate", e.target.value)}
                          data-testid="input-start-date"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="jobLocation">Job Location</Label>
                        <Input
                          id="jobLocation"
                          value={formData.jobLocation}
                          onChange={(e) => handleInputChange("jobLocation", e.target.value)}
                          placeholder="e.g., Sydney, NSW"
                          data-testid="input-job-location"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: English Language Test */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">English Language Proficiency</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <Label>Have you taken an English test? *</Label>
                        <Select 
                          value={formData.hasEnglishTest} 
                          onValueChange={(value) => handleInputChange("hasEnglishTest", value)}
                        >
                          <SelectTrigger data-testid="select-has-test">
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="true">Yes</SelectItem>
                            <SelectItem value="false">No</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {formData.hasEnglishTest === "true" && (
                        <>
                          <div>
                            <Label htmlFor="testType">Test Type *</Label>
                            <Select 
                              value={formData.testType} 
                              onValueChange={(value) => handleInputChange("testType", value)}
                            >
                              <SelectTrigger data-testid="select-test-type">
                                <SelectValue placeholder="Select test" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="IELTS">IELTS</SelectItem>
                                <SelectItem value="PTE">PTE Academic</SelectItem>
                                <SelectItem value="TOEFL">TOEFL iBT</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label htmlFor="testDate">Test Date</Label>
                            <Input
                              id="testDate"
                              type="date"
                              value={formData.testDate}
                              onChange={(e) => handleInputChange("testDate", e.target.value)}
                              data-testid="input-test-date"
                            />
                          </div>
                          <div>
                            <Label htmlFor="overallScore">Overall Score</Label>
                            <Input
                              id="overallScore"
                              value={formData.overallScore}
                              onChange={(e) => handleInputChange("overallScore", e.target.value)}
                              placeholder="e.g., 7.5"
                              data-testid="input-overall-score"
                            />
                          </div>
                          <div>
                            <Label htmlFor="listeningScore">Listening Score</Label>
                            <Input
                              id="listeningScore"
                              value={formData.listeningScore}
                              onChange={(e) => handleInputChange("listeningScore", e.target.value)}
                              data-testid="input-listening"
                            />
                          </div>
                          <div>
                            <Label htmlFor="readingScore">Reading Score</Label>
                            <Input
                              id="readingScore"
                              value={formData.readingScore}
                              onChange={(e) => handleInputChange("readingScore", e.target.value)}
                              data-testid="input-reading"
                            />
                          </div>
                          <div>
                            <Label htmlFor="writingScore">Writing Score</Label>
                            <Input
                              id="writingScore"
                              value={formData.writingScore}
                              onChange={(e) => handleInputChange("writingScore", e.target.value)}
                              data-testid="input-writing"
                            />
                          </div>
                          <div>
                            <Label htmlFor="speakingScore">Speaking Score</Label>
                            <Input
                              id="speakingScore"
                              value={formData.speakingScore}
                              onChange={(e) => handleInputChange("speakingScore", e.target.value)}
                              data-testid="input-speaking"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 4: Additional Information */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Additional Information</h3>
                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <Label>Do you have dependents to include? *</Label>
                        <Select 
                          value={formData.hasDependents} 
                          onValueChange={(value) => handleInputChange("hasDependents", value)}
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
                        <Label htmlFor="additionalInfo">Additional Information</Label>
                        <Textarea
                          id="additionalInfo"
                          value={formData.additionalInfo}
                          onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                          placeholder="Any additional information you'd like to provide..."
                          rows={5}
                          data-testid="textarea-additional-info"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t">
                  <div>
                    {currentStep > 1 && (
                      <Button
                        variant="outline"
                        onClick={handlePrevious}
                        data-testid="button-previous"
                      >
                        <ChevronLeft className="h-4 w-4 mr-2" />
                        Previous
                      </Button>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setShowApplicationForm(false)}
                      data-testid="button-cancel"
                    >
                      Cancel
                    </Button>
                    {currentStep < 4 ? (
                      <Button
                        onClick={handleNext}
                        className="bg-blue-600 hover:bg-blue-700"
                        data-testid="button-next"
                      >
                        Next
                        <ChevronRight className="h-4 w-4 ml-2" />
                      </Button>
                    ) : (
                      <Button
                        onClick={handleSubmit}
                        disabled={submitApplicationMutation.isPending}
                        className="bg-green-600 hover:bg-green-700"
                        data-testid="button-submit"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        {submitApplicationMutation.isPending ? "Submitting..." : "Submit Application"}
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your Journey to Australia?
            </h2>
            <p className="text-xl text-teal-50 mb-8 max-w-3xl mx-auto">
              The December 2024 reforms have made the Skills in Demand visa more
              accessible than ever. Let our experts guide you through the
              process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation">
                <Button
                  size="lg"
                  className="bg-white text-teal-600 hover:bg-teal-50 shadow-lg"
                  data-testid="button-book-now"
                >
                  Book Consultation Now
                  <ArrowLeft className="h-5 w-5 ml-2 rotate-180" />
                </Button>
              </Link>
              <Link href="/migration-service">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-2 border-white text-white hover:bg-white/10"
                  data-testid="button-explore-services"
                >
                  Explore All Migration Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
