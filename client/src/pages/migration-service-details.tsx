import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
import {
  ArrowLeft,
  Clock,
  MapPin,
  Users,
  Calendar,
  BookOpen,
  CheckCircle,
  Phone,
  Mail,
  User,
  FileText,
  Shield,
  Scale,
  DollarSign,
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useToast } from "@/hooks/use-toast";

const preferredOptions = [
  { value: "morning", label: "Morning (9:00 AM - 12:00 PM)" },
  { value: "afternoon", label: "Afternoon (1:00 PM - 5:00 PM)" },
  { value: "evening", label: "Evening (6:00 PM - 9:00 PM)" },
];
const migrationDetails = {
  "employer-nomination-scheme": {
    name: "Employer Nomination Scheme (Subclass 186)",
    category: "Permanent Visa",
    badges: ["POPULAR", "PERMANENT VISA"],
    description:
      "The Employer Nomination Scheme (ENS) is a permanent visa for skilled workers who have an Australian employer sponsor them for a specific position.",
    processingTime: "8-12 months",
    cost: "$4,640",
    streams: [
      {
        name: "Direct Entry Stream",
        description:
          "This stream is designed for skilled workers whose occupations are on the eligible skilled occupation list.",
        requirements: [
          "At least 3 years of relevant work experience",
          "Skills assessment (unless exempt)",
          "English language proficiency",
          "Meet age requirements (under 45)",
        ],
        benefits: [
          "Permanent residency with no time limit",
          "Work and study indefinitely",
          "Sponsor family members",
          "Pathway to Australian citizenship",
        ],
        color: "blue",
      },
      {
        name: "Labour Agreement Stream",
        description:
          "This stream supports workers employed under a labour agreement tailored to specific workforce shortages.",
        requirements: [
          "Meet age, skills, and English requirements in agreement",
          "Employed under a labour agreement",
          "Health and character requirements",
          "Employer sponsorship",
        ],
        benefits: [
          "Permanent residency",
          "Flexibility for niche industries",
          "Tailored to specific roles",
          "Direct employer pathway",
        ],
        color: "green",
      },
      {
        name: "Transition Stream",
        description:
          "For temporary skilled workers already in Australia who want to transition to permanent residency.",
        requirements: [
          "Worked for sponsoring employer for at least 3 years",
          "On a temporary visa",
          "Health and character requirements",
          "English language proficiency",
        ],
        benefits: [
          "Permanent residency",
          "Smooth transition from temporary status",
          "Established in Australia",
          "Employer continuity",
        ],
        color: "purple",
      },
    ],
    eligibilityRequirements: [
      "Australian employer sponsorship",
      "Relevant skills and qualifications",
      "Meet health and character requirements",
      "Age requirements (under 45 for most streams)",
      "English language proficiency",
    ],
  },
  "national-innovation-visa": {
    name: "National Innovation Visa (Subclass 858)",
    category: "Permanent Visa",
    badges: ["INNOVATION", "ENTREPRENEUR"],
    description:
      "A permanent visa for exceptional individuals who will be of benefit to Australia through their innovative work in any field.",
    processingTime: "6-9 months",
    cost: "$4,640",
    streams: [
      {
        name: "Exceptional Talent Stream",
        description:
          "For individuals with exceptional talent in specific sectors to contribute to Australia's economy.",
        requirements: [
          "Internationally recognized record of exceptional achievement",
          "Nomination by Australian organization or citizen",
          "Evidence of exceptional talent",
          "Health and character requirements",
        ],
        benefits: [
          "Permanent residency immediately",
          "No employer sponsorship required",
          "Include family members",
          "Fast track to citizenship",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Exceptional talent in your field",
      "International recognition",
      "Nomination by Australian organization",
      "Meet health and character requirements",
      "Evidence of achievements",
    ],
  },
  "labour-agreement": {
    name: "Labour Agreement",
    category: "Employer Program",
    badges: ["FLEXIBLE", "INDUSTRY SPECIFIC"],
    description:
      "Formal agreements between Australian employers and the government to recruit workers when no Australian workers are available.",
    processingTime: "12-18 months",
    cost: "Variable",
    streams: [
      {
        name: "Company Specific Agreement",
        description:
          "Tailored agreement for individual companies with specific workforce needs.",
        requirements: [
          "Demonstrate genuine need for overseas workers",
          "Labor market testing conducted",
          "Training benchmarks met",
          "Industry consultation completed",
        ],
        benefits: [
          "Access to overseas workers",
          "Flexible visa conditions",
          "Long-term workforce planning",
          "Industry-specific solutions",
        ],
        color: "green",
      },
      {
        name: "Industry Labour Agreement",
        description:
          "Agreements covering entire industries or regions facing consistent labor shortages.",
        requirements: [
          "Industry-wide labor shortage",
          "Training commitments",
          "Australian worker priorities",
          "Regional development focus",
        ],
        benefits: [
          "Multiple employer access",
          "Regional development support",
          "Industry transformation",
          "Skills development programs",
        ],
        color: "purple",
      },
    ],
    eligibilityRequirements: [
      "Demonstrated labor market need",
      "Training benchmarks compliance",
      "Australian worker prioritization",
      "Industry consultation requirements",
      "Regional or industry focus",
    ],
  },
  "subclass-494-visa": {
    name: "Skilled Employer Sponsored Regional (Subclass 494) Visa",
    category: "Provisional Visa",
    badges: ["REGIONAL", "5 YEAR VISA"],
    description:
      "A 5-year provisional visa for skilled workers nominated by an approved Australian employer in designated regional areas.",
    processingTime: "6-9 months",
    cost: "$4,640",
    streams: [
      {
        name: "Employer Sponsored Stream",
        description:
          "For skilled workers sponsored by an approved employer in designated regional areas.",
        requirements: [
          "Employer nomination in designated regional area",
          "Relevant skills and experience",
          "Age under 45 years",
          "English language proficiency",
          "Health and character requirements",
        ],
        benefits: [
          "5-year work rights in regional areas",
          "Include family members",
          "Study rights",
          "Pathway to permanent residency (subclass 191)",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Employer nomination in regional area",
      "Relevant occupation on skilled occupation list",
      "Skills assessment",
      "Age under 45 years",
      "Competent English or higher",
    ],
  },
  "subclass-400-visa": {
    name: "Temporary Work (Short Stay Specialist) Visa (Subclass 400)",
    category: "Temporary Visa",
    badges: ["SHORT TERM", "SPECIALIST"],
    description:
      "A short-term visa for people who want to work in Australia for up to 6 months in highly specialized, non-ongoing work.",
    processingTime: "17-25 days",
    cost: "$315",
    streams: [
      {
        name: "Short Stay Specialist Stream",
        description:
          "For highly specialized work that cannot be done by an Australian worker.",
        requirements: [
          "Invitation or contract for highly specialized work",
          "Skills not available in Australian labor market",
          "Work period up to 6 months",
          "Health and character requirements",
        ],
        benefits: [
          "Quick processing times",
          "Flexible work arrangements",
          "Specialist expertise recognition",
          "Short-term commitment",
        ],
        color: "orange",
      },
    ],
    eligibilityRequirements: [
      "Highly specialized skills",
      "Work cannot be done by Australian",
      "Maximum 6 months duration",
      "Health insurance requirements",
      "Character requirements",
    ],
  },
  "subclass-407-visa": {
    name: "Training Visa (Subclass 407)",
    category: "Temporary Visa",
    badges: ["TRAINING", "SKILLS DEVELOPMENT"],
    description:
      "A temporary visa that lets you take part in workplace-based training, professional development, or structured workplace training in Australia.",
    processingTime: "26-42 days",
    cost: "$315",
    streams: [
      {
        name: "Occupational Training Stream",
        description:
          "For structured workplace training to enhance skills in your occupation.",
        requirements: [
          "Sponsor approval for training program",
          "Training plan approved by Department",
          "Health and character requirements",
          "English language requirements",
        ],
        benefits: [
          "Up to 2 years training",
          "Professional skill development",
          "Australian work experience",
          "Include family members",
        ],
        color: "blue",
      },
      {
        name: "Professional Development Stream",
        description:
          "For professional development activities to improve skills in your field.",
        requirements: [
          "Sponsor nomination",
          "Professional development program",
          "Relevant qualifications",
          "Health and character clearance",
        ],
        benefits: [
          "Professional network building",
          "Industry knowledge enhancement",
          "Cultural exchange",
          "Career advancement",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "Sponsor nomination required",
      "Approved training program",
      "Relevant qualifications or experience",
      "English language proficiency",
      "Health and character requirements",
    ],
  },
  "subclass-482-visa": {
    name: "Temporary Skill Shortage Visa (Subclass 482)",
    category: "Temporary Visa",
    badges: ["SKILLS SHORTAGE", "EMPLOYER SPONSORED"],
    description:
      "A temporary visa that allows skilled workers to work in Australia for an approved sponsor for up to 4 years.",
    processingTime: "2-5 months",
    cost: "$1,330-$2,770",
    streams: [
      {
        name: "Short-term Stream",
        description:
          "For occupations on the Short-term Skilled Occupation List (STSOL).",
        requirements: [
          "Occupation on STSOL",
          "At least 2 years relevant work experience",
          "Employer sponsorship",
          "English language proficiency",
        ],
        benefits: [
          "Up to 2 years work rights",
          "Include family members",
          "Multiple entry visa",
          "Work for approved sponsor",
        ],
        color: "orange",
      },
      {
        name: "Medium-term Stream",
        description:
          "For occupations on the Medium and Long-term Strategic Skills List (MLTSSL).",
        requirements: [
          "Occupation on MLTSSL",
          "At least 2 years relevant work experience",
          "Skills assessment",
          "English language proficiency",
        ],
        benefits: [
          "Up to 4 years work rights",
          "Pathway to permanent residency",
          "Include family members",
          "Renewable visa",
        ],
        color: "blue",
      },
      {
        name: "Labour Agreement Stream",
        description:
          "For workers under a labour agreement between employer and government.",
        requirements: [
          "Employer has labour agreement",
          "Meet agreement requirements",
          "Skills and experience as specified",
          "Health and character requirements",
        ],
        benefits: [
          "Flexible conditions per agreement",
          "Industry-specific arrangements",
          "Long-term planning",
          "Specialized worker access",
        ],
        color: "purple",
      },
    ],
    eligibilityRequirements: [
      "Employer sponsorship required",
      "Relevant work experience",
      "Skills assessment (for some streams)",
      "English language proficiency",
      "Health and character requirements",
    ],
  },
  "general-skilled-migration": {
    name: "General Skilled Migration",
    category: "Points-based System",
    badges: ["INDEPENDENT", "POINTS TESTED"],
    description:
      "A points-based system for skilled workers who want to live and work in Australia permanently without employer sponsorship.",
    processingTime: "6-12 months",
    cost: "$4,640",
    streams: [
      {
        name: "Independent Assessment",
        description:
          "Self-assessment based on skills, qualifications, and experience points.",
        requirements: [
          "Occupation on skilled occupation list",
          "Skills assessment completed",
          "Age under 45 years",
          "Competent English or higher",
        ],
        benefits: [
          "No employer sponsorship required",
          "Freedom to work anywhere in Australia",
          "Include family members",
          "Permanent residency pathway",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Skilled occupation on relevant list",
      "Positive skills assessment",
      "Age under 45 years",
      "Competent English minimum",
      "Meet points requirement",
    ],
  },
  "subclass-190-visa": {
    name: "Skilled Nominated Visa (Subclass 190)",
    category: "Permanent Visa",
    badges: ["STATE NOMINATED", "PERMANENT"],
    description:
      "A permanent visa for skilled workers nominated by an Australian state or territory government.",
    processingTime: "8-11 months",
    cost: "$4,640",
    streams: [
      {
        name: "State Nomination Stream",
        description:
          "Skilled workers nominated by state or territory government based on their skills and regional needs.",
        requirements: [
          "State or territory nomination",
          "Occupation on relevant skilled list",
          "Skills assessment completed",
          "Competent English or higher",
        ],
        benefits: [
          "Permanent residency immediately",
          "Live and work in nominating state",
          "Include family members",
          "Access to Medicare and social services",
        ],
        color: "green",
      },
    ],
    eligibilityRequirements: [
      "State or territory nomination",
      "Skilled occupation on list",
      "Skills assessment",
      "Age under 45 years",
      "Competent English minimum",
    ],
  },
  "subclass-491-visa": {
    name: "Skilled Work Regional (Provisional) Visa (Subclass 491)",
    category: "Provisional Visa",
    badges: ["REGIONAL", "5 YEAR VISA"],
    description:
      "A 5-year provisional visa for skilled workers nominated by a state or territory government or sponsored by an eligible relative.",
    processingTime: "8-11 months",
    cost: "$4,640",
    streams: [
      {
        name: "State or Territory Nominated",
        description:
          "For skilled workers nominated by a state or territory government for regional areas.",
        requirements: [
          "State or territory nomination for regional area",
          "Skilled occupation on relevant list",
          "Skills assessment",
          "Competent English or higher",
        ],
        benefits: [
          "5 years live, work, study in regional Australia",
          "Include family members",
          "Pathway to permanent residence (subclass 191)",
          "Regional area development",
        ],
        color: "blue",
      },
      {
        name: "Family Sponsored",
        description:
          "For skilled workers sponsored by an eligible relative living in designated regional Australia.",
        requirements: [
          "Eligible relative sponsorship",
          "Relative living in designated regional area",
          "Skills assessment completed",
          "Meet points requirements",
        ],
        benefits: [
          "Family connection support",
          "Regional community integration",
          "5-year visa validity",
          "Permanent residency pathway",
        ],
        color: "purple",
      },
    ],
    eligibilityRequirements: [
      "State nomination or family sponsorship",
      "Skilled occupation on list",
      "Skills assessment",
      "Age under 45 years",
      "Competent English minimum",
    ],
  },
  "subclass-189-visa": {
    name: "Skilled Independent Visa (Subclass 189)",
    category: "Permanent Visa",
    badges: ["INDEPENDENT", "POINTS TESTED"],
    description:
      "A permanent visa for skilled workers who are not sponsored by an employer, state or territory, or family member.",
    processingTime: "8-11 months",
    cost: "$4,640",
    streams: [
      {
        name: "Points-tested Stream",
        description:
          "Based on a points test measuring factors like age, English language, work experience, and education.",
        requirements: [
          "Occupation on Medium and Long-term Strategic Skills List",
          "Skills assessment completed",
          "Age under 45 years",
          "Competent English or higher",
          "Meet minimum points requirement",
        ],
        benefits: [
          "Permanent residency immediately",
          "Live and work anywhere in Australia",
          "No sponsorship required",
          "Include family members",
        ],
        color: "blue",
      },
    ],
    eligibilityRequirements: [
      "Skilled occupation on MLTSSL",
      "Positive skills assessment",
      "Age under 45 years",
      "Competent English minimum",
      "Meet points threshold (65+ points)",
    ],
  },
};

export default function MigrationServiceDetails() {
  const { serviceType } = useParams();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    serviceType: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const service =
    migrationDetails[serviceType as keyof typeof migrationDetails];

  if (!service) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 pt-16 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Service Not Found
            </h1>
            <Link href="/migration-service">
              <Button>Back to Migration Services</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Consultation Request Submitted",
      description: `Your ${service.name} consultation request has been submitted. We'll contact you within 24 hours.`,
    });
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      serviceType: "",
      preferredDate: "",
      preferredTime: "",
      message: "",
    });
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 pt-16">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-2 text-sm">
              <Link
                href="/migration-service"
                className="text-teal-600 hover:text-teal-700"
              >
                Migration Services
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900">{service.name}</span>
            </div>
          </div>
        </div>

        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  {service.badges.map((badge, index) => (
                    <Badge
                      key={index}
                      className={`${index === 0 ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}
                    >
                      {badge}
                    </Badge>
                  ))}
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  {service.name}
                </h1>
                <p className="text-lg text-gray-600 max-w-3xl">
                  {service.description}
                </p>
              </div>
              <Link href="/migration-service">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Services
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - Left Side */}
            <div className="lg:col-span-2 space-y-6">
              {/* Service Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <BookOpen className="h-5 w-5 mr-2" />
                    Service Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <div>
                        <span className="font-medium">Processing Time:</span>
                        <span className="text-gray-600 ml-2">
                          {service.processingTime}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <div>
                        <span className="font-medium">Cost:</span>
                        <span className="text-gray-600 ml-2">
                          {service.cost}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-purple-600" />
                      <div>
                        <span className="font-medium">Category:</span>
                        <span className="text-gray-600 ml-2">
                          {service.category}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Service Streams/Options */}
              {service.streams &&
                service.streams.map((stream, index) => (
                  <Card key={index} className={`border-${stream.color}-200`}>
                    <CardHeader className={`bg-${stream.color}-50`}>
                      <CardTitle
                        className={`text-xl font-bold text-${stream.color}-600 flex items-center`}
                      >
                        <span
                          className={`bg-${stream.color}-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3`}
                        >
                          {index + 1}
                        </span>
                        {stream.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="py-6">
                      <p className="text-gray-700 mb-6">{stream.description}</p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Requirements */}
                        <div>
                          <h4
                            className={`font-semibold text-${stream.color}-600 mb-3 flex items-center`}
                          >
                            <FileText className="h-4 w-4 mr-2" />
                            Requirements
                          </h4>
                          <ul className="space-y-2">
                            {stream.requirements.map((req, reqIndex) => (
                              <li
                                key={reqIndex}
                                className="flex items-start space-x-2"
                              >
                                <CheckCircle
                                  className={`h-4 w-4 text-${stream.color}-600 mt-0.5 flex-shrink-0`}
                                />
                                <span className="text-sm text-gray-700">
                                  {req}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Benefits */}
                        <div>
                          <h4
                            className={`font-semibold text-${stream.color}-600 mb-3 flex items-center`}
                          >
                            <Users className="h-4 w-4 mr-2" />
                            Benefits
                          </h4>
                          <ul className="space-y-2">
                            {stream.benefits.map((benefit, benefitIndex) => (
                              <li
                                key={benefitIndex}
                                className="flex items-start space-x-2"
                              >
                                <CheckCircle
                                  className={`h-4 w-4 text-green-600 mt-0.5 flex-shrink-0`}
                                />
                                <span className="text-sm text-gray-700">
                                  {benefit}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

              {/* Eligibility Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <Scale className="h-5 w-5 mr-2" />
                    Eligibility Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {service.eligibilityRequirements.map(
                      (requirement, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{requirement}</span>
                        </div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Right Side */}
            <div className="lg:sticky lg:top-8 h-fit">
              <Card className="border-teal-200">
                <CardHeader className="bg-teal-50">
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Free Consultation
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label
                        htmlFor="fullName"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <User className="h-4 w-4 mr-2" />
                        Full Name *
                      </Label>
                      <Input
                        id="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) =>
                          handleInputChange("fullName", e.target.value)
                        }
                        placeholder="Enter your full name"
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="email"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        Email Address *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder="your.email@example.com"
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="phone"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Phone Number *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        placeholder="+61 400 000 000"
                        required
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="preferredDate"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <Calendar className="h-4 w-4 mr-2" />
                        Preferred Date
                      </Label>
                      <Input
                        id="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) =>
                          handleInputChange("preferredDate", e.target.value)
                        }
                        className="mt-1"
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div>
                      <Label
                        htmlFor="preferredTime"
                        className="flex items-center text-sm font-medium text-gray-700"
                      >
                        <Clock className="h-4 w-4 mr-2" />
                        Preferred Time
                      </Label>
                      <select
                        className="border border-gray-300 rounded w-full rounded-l-md px-3 py-2 bg-gray-50 text-sm"
                        value={formData.preferredTime}
                        onChange={(e) =>
                          handleInputChange("preferredTime", e.target.value)
                        }
                      >
                        <option value="morning">
                          Morning (9:00 AM - 12:00 PM)
                        </option>
                        <option value="afternoon">
                          Afternoon (1:00 PM - 5:00 PM)
                        </option>
                        <option value="evening">
                          Evening (6:00 PM - 9:00 PM)
                        </option>
                      </select>
                    </div>

                    <div>
                      <Label
                        htmlFor="message"
                        className="text-sm font-medium text-gray-700"
                      >
                        Message (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) =>
                          handleInputChange("message", e.target.value)
                        }
                        placeholder="Tell us about your migration goals..."
                        className="mt-1"
                        rows={3}
                      />
                    </div>

                    <div className="pt-4 border-t">
                      <Button
                        type="submit"
                        className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                      >
                        Submit Consultation Request
                      </Button>
                      <p className="text-xs text-gray-600 mt-2 text-center">
                        We'll contact you within 24 hours
                      </p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
