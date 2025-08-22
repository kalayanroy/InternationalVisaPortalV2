import { useEffect, useState } from "react";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Clock, MapPin, Users, Calendar, BookOpen, CheckCircle, Phone, Mail, User } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { useToast } from "@/hooks/use-toast";

const testDetails = {
  ielts: {
    name: "IELTS Academic",
    duration: "2 hours 45 minutes",
    price: "$350",
    description: "The International English Language Testing System (IELTS) is designed to help you work, study or migrate to a country where English is the native language.",
    sections: [
      { name: "Listening", duration: "30 minutes", description: "4 sections with 40 questions" },
      { name: "Reading", duration: "60 minutes", description: "3 reading passages with 40 questions" },
      { name: "Writing", duration: "60 minutes", description: "2 writing tasks" },
      { name: "Speaking", duration: "11-14 minutes", description: "Face-to-face interview with examiner" }
    ],
    features: [
      "Globally recognized by over 10,000 organizations",
      "Valid for 2 years from test date",
      "Available 48 times a year",
      "Results available online in 3-5 days"
    ],
    locations: ["Sydney CBD", "Melbourne Central", "Brisbane City", "Perth Central"]
  },
  toefl: {
    name: "TOEFL iBT",
    duration: "3 hours",
    price: "$300",
    description: "The Test of English as a Foreign Language (TOEFL) iBT test measures your ability to use and understand English at the university level.",
    sections: [
      { name: "Reading", duration: "54-72 minutes", description: "3-4 reading passages with 30-40 questions" },
      { name: "Listening", duration: "41-57 minutes", description: "Lectures and conversations with 28-39 questions" },
      { name: "Speaking", duration: "17 minutes", description: "4 speaking tasks" },
      { name: "Writing", duration: "50 minutes", description: "2 writing tasks" }
    ],
    features: [
      "Accepted by 11,500+ universities worldwide",
      "Valid for 2 years from test date",
      "Computer-based test",
      "Results available online in 4-8 days"
    ],
    locations: ["Sydney Test Center", "Melbourne CBD", "Brisbane Centre", "Adelaide Center"]
  },
  pte: {
    name: "PTE Academic",
    duration: "3 hours",
    price: "$380",
    description: "Pearson Test of English Academic is a computer-based English language proficiency test for non-native English speakers.",
    sections: [
      { name: "Speaking & Writing", duration: "77-93 minutes", description: "Combined section with 7 question types" },
      { name: "Reading", duration: "32-40 minutes", description: "5 question types testing reading skills" },
      { name: "Listening", duration: "45-57 minutes", description: "8 question types testing listening skills" }
    ],
    features: [
      "Fast results - available within 2 business days",
      "Accepted by thousands of universities globally",
      "Valid for 2 years from test date",
      "Unbiased computer scoring"
    ],
    locations: ["Sydney City", "Melbourne Southbank", "Brisbane CBD", "Perth City"]
  }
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
    specialRequirements: ""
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
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Test Not Found</h1>
            <Link href="/english-test-book">
              <Button>Back to English Tests</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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
      specialRequirements: ""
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
              <Link href="/english-test-book" className="text-teal-600 hover:text-teal-700">
                English Test Booking
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900">{test.name}</span>
            </div>
          </div>
        </div>

        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Badge className="bg-blue-100 text-blue-800">POPULAR</Badge>
                  <Badge className="bg-green-100 text-green-800">{test.price}</Badge>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  {test.name} Test Booking
                </h1>
                <p className="text-lg text-gray-600 max-w-3xl">
                  {test.description}
                </p>
              </div>
              <Link href="/english-test-book">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Tests
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Test Details - Left Side */}
            <div className="space-y-6">
              
              {/* Test Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <BookOpen className="h-5 w-5 mr-2" />
                    Test Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <div>
                      <span className="font-medium">Duration:</span>
                      <span className="text-gray-600 ml-2">{test.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Users className="h-5 w-5 text-green-600" />
                    <div>
                      <span className="font-medium">Test Fee:</span>
                      <span className="text-gray-600 ml-2">{test.price}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Test Sections */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-teal-700">Test Sections</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {test.sections.map((section, index) => (
                      <div key={index} className="border-l-4 border-teal-500 pl-4 py-2">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-semibold text-gray-900">{section.name}</h4>
                          <span className="text-sm text-gray-600">{section.duration}</span>
                        </div>
                        <p className="text-sm text-gray-600">{section.description}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Key Features */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-teal-700">Key Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {test.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Available Locations */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <MapPin className="h-5 w-5 mr-2" />
                    Test Locations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {test.locations.map((location, index) => (
                      <div key={index} className="bg-gray-50 p-3 rounded-md text-center">
                        <span className="text-sm text-gray-700">{location}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Form - Right Side */}
            <div className="lg:sticky lg:top-8 h-fit">
              <Card className="border-teal-200">
                <CardHeader className="bg-teal-50">
                  <CardTitle className="text-xl text-teal-700 flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book Your {test.name} Test
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    
                    {/* Personal Information */}
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="fullName" className="flex items-center text-sm font-medium text-gray-700">
                          <User className="h-4 w-4 mr-2" />
                          Full Name *
                        </Label>
                        <Input
                          id="fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => handleInputChange('fullName', e.target.value)}
                          placeholder="Enter your full name"
                          required
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="email" className="flex items-center text-sm font-medium text-gray-700">
                          <Mail className="h-4 w-4 mr-2" />
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          placeholder="your.email@example.com"
                          required
                          className="mt-1"
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone" className="flex items-center text-sm font-medium text-gray-700">
                          <Phone className="h-4 w-4 mr-2" />
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          placeholder="+61 400 000 000"
                          required
                          className="mt-1"
                        />
                      </div>
                    </div>

                    {/* Test Preferences */}
                    <div className="space-y-4 pt-4 border-t">
                      <div>
                        <Label htmlFor="preferredDate" className="flex items-center text-sm font-medium text-gray-700">
                          <Calendar className="h-4 w-4 mr-2" />
                          Preferred Date *
                        </Label>
                        <Input
                          id="preferredDate"
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                          required
                          className="mt-1"
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>

                      <div>
                        <Label htmlFor="preferredTime" className="flex items-center text-sm font-medium text-gray-700">
                          <Clock className="h-4 w-4 mr-2" />
                          Preferred Time *
                        </Label>
                        <Select value={formData.preferredTime} onValueChange={(value) => handleInputChange('preferredTime', value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select preferred time" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="morning">Morning (9:00 AM - 12:00 PM)</SelectItem>
                            <SelectItem value="afternoon">Afternoon (1:00 PM - 5:00 PM)</SelectItem>
                            <SelectItem value="evening">Evening (6:00 PM - 9:00 PM)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="location" className="flex items-center text-sm font-medium text-gray-700">
                          <MapPin className="h-4 w-4 mr-2" />
                          Test Location *
                        </Label>
                        <Select value={formData.location} onValueChange={(value) => handleInputChange('location', value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select test location" />
                          </SelectTrigger>
                          <SelectContent>
                            {test.locations.map((location, index) => (
                              <SelectItem key={index} value={location}>{location}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="specialRequirements" className="text-sm font-medium text-gray-700">
                          Special Requirements (Optional)
                        </Label>
                        <Textarea
                          id="specialRequirements"
                          value={formData.specialRequirements}
                          onChange={(e) => handleInputChange('specialRequirements', e.target.value)}
                          placeholder="Any special accommodations or requirements..."
                          className="mt-1"
                          rows={3}
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-4 border-t">
                      <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                        Submit Booking Request
                      </Button>
                      <p className="text-xs text-gray-600 mt-2 text-center">
                        We'll contact you within 24 hours to confirm your booking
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