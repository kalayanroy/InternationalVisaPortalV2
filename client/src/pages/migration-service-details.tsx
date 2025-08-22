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
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useToast } from "@/hooks/use-toast";

const testDetails = {
  ielts: {
    name: "IELTS Academic",
    duration: "2 hours 45 minutes",
    price: "$350",
    description:
      "The International English Language Testing System (IELTS) is designed to help you work, study or migrate to a country where English is the native language.",
    sections: [
      {
        name: "Listening",
        duration: "30 minutes",
        description: "4 sections with 40 questions",
      },
      {
        name: "Reading",
        duration: "60 minutes",
        description: "3 reading passages with 40 questions",
      },
      {
        name: "Writing",
        duration: "60 minutes",
        description: "2 writing tasks",
      },
      {
        name: "Speaking",
        duration: "11-14 minutes",
        description: "Face-to-face interview with examiner",
      },
    ],
    features: [
      "Globally recognized by over 10,000 organizations",
      "Valid for 2 years from test date",
      "Available 48 times a year",
      "Results available online in 3-5 days",
    ],
    locations: [
      "Sydney CBD",
      "Melbourne Central",
      "Brisbane City",
      "Perth Central",
    ],
  },
  toefl: {
    name: "TOEFL iBT",
    duration: "3 hours",
    price: "$300",
    description:
      "The Test of English as a Foreign Language (TOEFL) iBT test measures your ability to use and understand English at the university level.",
    sections: [
      {
        name: "Reading",
        duration: "54-72 minutes",
        description: "3-4 reading passages with 30-40 questions",
      },
      {
        name: "Listening",
        duration: "41-57 minutes",
        description: "Lectures and conversations with 28-39 questions",
      },
      {
        name: "Speaking",
        duration: "17 minutes",
        description: "4 speaking tasks",
      },
      {
        name: "Writing",
        duration: "50 minutes",
        description: "2 writing tasks",
      },
    ],
    features: [
      "Accepted by 11,500+ universities worldwide",
      "Valid for 2 years from test date",
      "Computer-based test",
      "Results available online in 4-8 days",
    ],
    locations: [
      "Sydney Test Center",
      "Melbourne CBD",
      "Brisbane Centre",
      "Adelaide Center",
    ],
  },
  pte: {
    name: "PTE Academic",
    duration: "3 hours",
    price: "$380",
    description:
      "Pearson Test of English Academic is a computer-based English language proficiency test for non-native English speakers.",
    sections: [
      {
        name: "Speaking & Writing",
        duration: "77-93 minutes",
        description: "Combined section with 7 question types",
      },
      {
        name: "Reading",
        duration: "32-40 minutes",
        description: "5 question types testing reading skills",
      },
      {
        name: "Listening",
        duration: "45-57 minutes",
        description: "8 question types testing listening skills",
      },
    ],
    features: [
      "Fast results - available within 2 business days",
      "Accepted by thousands of universities globally",
      "Valid for 2 years from test date",
      "Unbiased computer scoring",
    ],
    locations: [
      "Sydney City",
      "Melbourne Southbank",
      "Brisbane CBD",
      "Perth City",
    ],
  },
};

const migrationDetails = {
  ENS: {
    name: "Employer Nomination Scheme (Subclass 186) Visa",
    duration: "2 hours 45 minutes",
    price: "$350",
    description:
      "The International English Language Testing System (IELTS) is designed to help you work, study or migrate to a country where English is the native language.",
    sections: [
      {
        name: "Listening",
        duration: "30 minutes",
        description: "4 sections with 40 questions",
      },
      {
        name: "Reading",
        duration: "60 minutes",
        description: "3 reading passages with 40 questions",
      },
      {
        name: "Writing",
        duration: "60 minutes",
        description: "2 writing tasks",
      },
      {
        name: "Speaking",
        duration: "11-14 minutes",
        description: "Face-to-face interview with examiner",
      },
    ],
    features: [
      "Globally recognized by over 10,000 organizations",
      "Valid for 2 years from test date",
      "Available 48 times a year",
      "Results available online in 3-5 days",
    ],
    locations: [
      "Sydney CBD",
      "Melbourne Central",
      "Brisbane City",
      "Perth Central",
    ],
  },
  toefl: {
    name: "TOEFL iBT",
    duration: "3 hours",
    price: "$300",
    description:
      "The Test of English as a Foreign Language (TOEFL) iBT test measures your ability to use and understand English at the university level.",
    sections: [
      {
        name: "Reading",
        duration: "54-72 minutes",
        description: "3-4 reading passages with 30-40 questions",
      },
      {
        name: "Listening",
        duration: "41-57 minutes",
        description: "Lectures and conversations with 28-39 questions",
      },
      {
        name: "Speaking",
        duration: "17 minutes",
        description: "4 speaking tasks",
      },
      {
        name: "Writing",
        duration: "50 minutes",
        description: "2 writing tasks",
      },
    ],
    features: [
      "Accepted by 11,500+ universities worldwide",
      "Valid for 2 years from test date",
      "Computer-based test",
      "Results available online in 4-8 days",
    ],
    locations: [
      "Sydney Test Center",
      "Melbourne CBD",
      "Brisbane Centre",
      "Adelaide Center",
    ],
  },
  pte: {
    name: "PTE Academic",
    duration: "3 hours",
    price: "$380",
    description:
      "Pearson Test of English Academic is a computer-based English language proficiency test for non-native English speakers.",
    sections: [
      {
        name: "Speaking & Writing",
        duration: "77-93 minutes",
        description: "Combined section with 7 question types",
      },
      {
        name: "Reading",
        duration: "32-40 minutes",
        description: "5 question types testing reading skills",
      },
      {
        name: "Listening",
        duration: "45-57 minutes",
        description: "8 question types testing listening skills",
      },
    ],
    features: [
      "Fast results - available within 2 business days",
      "Accepted by thousands of universities globally",
      "Valid for 2 years from test date",
      "Unbiased computer scoring",
    ],
    locations: [
      "Sydney City",
      "Melbourne Southbank",
      "Brisbane CBD",
      "Perth City",
    ],
  },
};

export default function EnglishTestBookingDetails() {
  const { testType } = useParams();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTime: "",
    location: "",
    specialRequirements: "",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const test = testDetails[testType as keyof typeof testDetails];

  if (!test) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Migration Not Found
            </h1>
            <Link href="/english-test-book">
              <Button>Back to Migration Service</Button>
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
      title: "Booking Request Submitted",
      description: `Your ${test.name} booking request has been submitted. We'll contact you within 24 hours to confirm your test date.`,
    });
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTime: "",
      location: "",
      specialRequirements: "",
    });
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 pt-20 sm:pt-24 lg:pt-28">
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
              <span className="text-gray-900">Employer Nomination Scheme</span>
            </div>
          </div>
        </div>

        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Badge className="bg-blue-100 text-blue-800">POPULAR</Badge>
                  <Badge className="bg-green-100 text-green-800">
                    PERMANENT VISA
                  </Badge>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Employer Nomination Scheme (Subclass 186) Visa
                </h1>
                <p className="text-lg text-gray-600 max-w-3xl">
                  The Employer Nomination Scheme (ENS) is a permanent visa for
                  skilled workers who have an Australian employer sponsor them
                  for a specific position.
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Stream 1: Direct Entry Stream */}
              <Card className="border-blue-200">
                <CardHeader className="bg-blue-50">
                  <CardTitle className="text-xl font-bold text-blue-600 flex items-center">
                    <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3">
                      1
                    </span>
                    Direct Entry Stream
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <p className="text-gray-700 mb-6">
                    This stream is designed for skilled workers whose
                    occupations are on the eligible skilled occupation list.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-blue-600 mb-2 flex items-center">
                        <Users className="h-4 w-4 mr-2" />
                        Eligibility
                      </h4>
                      <p className="text-sm text-gray-600">
                        Applicants need at least three years of relevant work
                        experience and a positive skills assessment unless
                        exempt.
                      </p>
                    </div>
                    <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-blue-600 mb-2 flex items-center">
                        <Clock className="h-4 w-4 mr-2" />
                        Stay Duration
                      </h4>
                      <p className="text-sm text-gray-600">
                        Permanent residency with no time limit.
                      </p>
                    </div>
                    <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-blue-600 mb-2 flex items-center">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Benefits
                      </h4>
                      <p className="text-sm text-gray-600">
                        Pathway to permanent residency, work and study
                        indefinitely, sponsor family members.
                      </p>
                    </div>
                  </div>

                  <div className="bg-blue-100 p-4 rounded-md">
                    <p className="text-sm italic text-blue-800">
                      This is ideal for skilled professionals ready to make
                      Australia their long-term home.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Stream 2: Labour Agreement Stream */}
              <Card className="border-green-200">
                <CardHeader className="bg-green-50">
                  <CardTitle className="text-xl font-bold text-green-600 flex items-center">
                    <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3">
                      2
                    </span>
                    Labour Agreement Stream
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <p className="text-gray-700 mb-6">
                    This stream supports workers employed under a labour
                    agreement tailored to specific workforce shortages.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-green-600 mb-2">
                        Eligibility
                      </h4>
                      <p className="text-sm text-gray-600">
                        Workers must meet the age, skills, and English language
                        requirements specified in the agreement.
                      </p>
                    </div>
                    <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-green-600 mb-2">
                        Stay Duration
                      </h4>
                      <p className="text-sm text-gray-600">
                        Permanent residency.
                      </p>
                    </div>
                    <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-green-600 mb-2">
                        Benefits
                      </h4>
                      <p className="text-sm text-gray-600">
                        Offers flexibility for niche industries or roles where
                        local talent is unavailable.
                      </p>
                    </div>
                  </div>

                  <div className="bg-green-100 p-4 rounded-md">
                    <p className="text-sm italic text-green-800">
                      Perfect for specialized roles in industries with specific
                      workforce needs.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Stream 3: Transition Stream */}
              <Card className="border-purple-200">
                <CardHeader className="bg-purple-50">
                  <CardTitle className="text-xl font-bold text-purple-600 flex items-center">
                    <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3">
                      3
                    </span>
                    Transition Stream
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <p className="text-gray-700 mb-6">
                    For temporary skilled workers already in Australia who want
                    to transition to permanent residency.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-purple-600 mb-2">
                        Eligibility
                      </h4>
                      <p className="text-sm text-gray-600">
                        Must have worked for sponsoring employer for at least
                        three years on a temporary visa.
                      </p>
                    </div>
                    <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-purple-600 mb-2">
                        Stay Duration
                      </h4>
                      <p className="text-sm text-gray-600">
                        Permanent residency.
                      </p>
                    </div>
                    <div className="bg-white shadow-md rounded-xl p-4 border border-gray-200">
                      <h4 className="font-semibold text-purple-600 mb-2">
                        Benefits
                      </h4>
                      <p className="text-sm text-gray-600">
                        Smooth transition from temporary to permanent status for
                        existing workers.
                      </p>
                    </div>
                  </div>

                  <div className="bg-purple-100 p-4 rounded-md">
                    <p className="text-sm italic text-purple-800">
                      Ideal for workers already established in Australia seeking
                      permanent residency.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Contact */}
              <Card className="border-teal-200">
                <CardHeader className="bg-teal-50">
                  <CardTitle className="text-lg text-teal-700">
                    Need Expert Guidance?
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <p className="text-sm text-gray-600 mb-4">
                    Our migration experts can help you navigate the ENS visa
                    process.
                  </p>
                  <Link href="/consultation">
                    <Button className="w-full bg-teal-600 hover:bg-teal-700">
                      Book Consultation
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Key Requirements */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-blue-600" />
                    Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      Australian employer sponsorship
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      Relevant skills and qualifications
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      Meet health and character requirements
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      Age requirements (under 45 for most streams)
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      English language proficiency
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Processing Time */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-orange-600" />
                    Processing Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        Direct Entry Stream
                      </span>
                      <span className="text-sm font-medium">8-12 months</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        Labour Agreement
                      </span>
                      <span className="text-sm font-medium">6-10 months</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">
                        Transition Stream
                      </span>
                      <span className="text-sm font-medium">6-8 months</span>
                    </div>
                  </div>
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
