import { useState } from "react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Link } from "wouter";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  FileText,
  Calendar,
  Globe,
} from "lucide-react";

export default function StudentInformation() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      nationality: "",
      passportNumber: "",
    },
    addressInfo: {
      currentAddress: "",
      city: "",
      state: "",
      country: "",
      postalCode: "",
    },
    educationInfo: {
      highestQualification: "",
      institutionName: "",
      graduationYear: "",
      gpa: "",
      englishTest: "",
      englishScore: "",
    },
    preferredStudy: {
      preferredCountry: "",
      preferredProgram: "",
      intakeYear: "",
      budgetRange: "",
    },
    documents: {
      hasPassport: false,
      hasTranscripts: false,
      hasEnglishTest: false,
      hasRecommendations: false,
    },
    additionalInfo: {
      workExperience: "",
      specialRequirements: "",
      heardAboutUs: "",
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const updateFormData = (section: string, field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value,
      },
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/all-countries">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Countries
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Student Information Form
          </h1>
          <p className="text-lg text-gray-600">
            Please provide your details to begin your study abroad application
            process
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    value={formData.personalInfo.firstName}
                    onChange={(e) =>
                      updateFormData(
                        "personalInfo",
                        "firstName",
                        e.target.value,
                      )
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    value={formData.personalInfo.lastName}
                    onChange={(e) =>
                      updateFormData("personalInfo", "lastName", e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.personalInfo.email}
                    onChange={(e) =>
                      updateFormData("personalInfo", "email", e.target.value)
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={formData.personalInfo.phone}
                    onChange={(e) =>
                      updateFormData("personalInfo", "phone", e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.personalInfo.dateOfBirth}
                    onChange={(e) =>
                      updateFormData(
                        "personalInfo",
                        "dateOfBirth",
                        e.target.value,
                      )
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="nationality">Nationality *</Label>
                  <Select
                    onValueChange={(value) =>
                      updateFormData("personalInfo", "nationality", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select nationality" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="indian">Indian</SelectItem>
                      <SelectItem value="pakistani">Pakistani</SelectItem>
                      <SelectItem value="bangladeshi">Bangladeshi</SelectItem>
                      <SelectItem value="nepali">Nepali</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="passportNumber">Passport Number</Label>
                  <Input
                    id="passportNumber"
                    value={formData.personalInfo.passportNumber}
                    onChange={(e) =>
                      updateFormData(
                        "personalInfo",
                        "passportNumber",
                        e.target.value,
                      )
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Address Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Address Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="currentAddress">Current Address *</Label>
                <Textarea
                  id="currentAddress"
                  value={formData.addressInfo.currentAddress}
                  onChange={(e) =>
                    updateFormData(
                      "addressInfo",
                      "currentAddress",
                      e.target.value,
                    )
                  }
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">City *</Label>
                  <Input
                    id="city"
                    value={formData.addressInfo.city}
                    onChange={(e) =>
                      updateFormData("addressInfo", "city", e.target.value)
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="state">State/Province *</Label>
                  <Input
                    id="state"
                    value={formData.addressInfo.state}
                    onChange={(e) =>
                      updateFormData("addressInfo", "state", e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="country">Country *</Label>
                  <Select
                    onValueChange={(value) =>
                      updateFormData("addressInfo", "country", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="india">India</SelectItem>
                      <SelectItem value="pakistan">Pakistan</SelectItem>
                      <SelectItem value="bangladesh">Bangladesh</SelectItem>
                      <SelectItem value="nepal">Nepal</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="postalCode">Postal Code *</Label>
                  <Input
                    id="postalCode"
                    value={formData.addressInfo.postalCode}
                    onChange={(e) =>
                      updateFormData(
                        "addressInfo",
                        "postalCode",
                        e.target.value,
                      )
                    }
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Education Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Education Background
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="highestQualification">
                    Highest Qualification *
                  </Label>
                  <Select
                    onValueChange={(value) =>
                      updateFormData(
                        "educationInfo",
                        "highestQualification",
                        value,
                      )
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select qualification" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high-school">High School</SelectItem>
                      <SelectItem value="diploma">Diploma</SelectItem>
                      <SelectItem value="bachelors">
                        Bachelor's Degree
                      </SelectItem>
                      <SelectItem value="masters">Master's Degree</SelectItem>
                      <SelectItem value="phd">PhD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="institutionName">Institution Name *</Label>
                  <Input
                    id="institutionName"
                    value={formData.educationInfo.institutionName}
                    onChange={(e) =>
                      updateFormData(
                        "educationInfo",
                        "institutionName",
                        e.target.value,
                      )
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="graduationYear">Graduation Year *</Label>
                  <Input
                    id="graduationYear"
                    type="number"
                    min="1990"
                    max="2030"
                    value={formData.educationInfo.graduationYear}
                    onChange={(e) =>
                      updateFormData(
                        "educationInfo",
                        "graduationYear",
                        e.target.value,
                      )
                    }
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="gpa">GPA/Percentage *</Label>
                  <Input
                    id="gpa"
                    value={formData.educationInfo.gpa}
                    onChange={(e) =>
                      updateFormData("educationInfo", "gpa", e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="englishTest">English Proficiency Test</Label>
                  <Select
                    onValueChange={(value) =>
                      updateFormData("educationInfo", "englishTest", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select test" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ielts">IELTS</SelectItem>
                      <SelectItem value="toefl">TOEFL</SelectItem>
                      <SelectItem value="pte">PTE</SelectItem>
                      <SelectItem value="duolingo">Duolingo</SelectItem>
                      <SelectItem value="none">Not taken yet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="englishScore">Test Score</Label>
                  <Input
                    id="englishScore"
                    value={formData.educationInfo.englishScore}
                    onChange={(e) =>
                      updateFormData(
                        "educationInfo",
                        "englishScore",
                        e.target.value,
                      )
                    }
                    placeholder="e.g., 7.0 (IELTS), 100 (TOEFL)"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Preferred Study Destination */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Study Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="preferredCountry">Preferred Country *</Label>
                  <Select
                    onValueChange={(value) =>
                      updateFormData(
                        "preferredStudy",
                        "preferredCountry",
                        value,
                      )
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="australia">Australia</SelectItem>
                      <SelectItem value="canada">Canada</SelectItem>
                      <SelectItem value="uk">United Kingdom</SelectItem>
                      <SelectItem value="usa">United States</SelectItem>
                      <SelectItem value="germany">Germany</SelectItem>
                      <SelectItem value="france">France</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="preferredProgram">Preferred Program *</Label>
                  <Select
                    onValueChange={(value) =>
                      updateFormData(
                        "preferredStudy",
                        "preferredProgram",
                        value,
                      )
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select program" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="engineering">Engineering</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="computer-science">
                        Computer Science
                      </SelectItem>
                      <SelectItem value="medicine">Medicine</SelectItem>
                      <SelectItem value="arts">Arts & Humanities</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="intakeYear">Preferred Intake *</Label>
                  <Select
                    onValueChange={(value) =>
                      updateFormData("preferredStudy", "intakeYear", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select intake" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2024">2024</SelectItem>
                      <SelectItem value="2025">2025</SelectItem>
                      <SelectItem value="2026">2026</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="budgetRange">Budget Range (Annual) *</Label>
                  <Select
                    onValueChange={(value) =>
                      updateFormData("preferredStudy", "budgetRange", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-20k">Under $20,000</SelectItem>
                      <SelectItem value="20k-40k">$20,000 - $40,000</SelectItem>
                      <SelectItem value="40k-60k">$40,000 - $60,000</SelectItem>
                      <SelectItem value="above-60k">Above $60,000</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Document Checklist */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Document Availability
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600 mb-4">
                Please check the documents you currently have available:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasPassport"
                    checked={formData.documents.hasPassport}
                    onCheckedChange={(checked) =>
                      updateFormData("documents", "hasPassport", checked)
                    }
                  />
                  <Label htmlFor="hasPassport">Valid Passport</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasTranscripts"
                    checked={formData.documents.hasTranscripts}
                    onCheckedChange={(checked) =>
                      updateFormData("documents", "hasTranscripts", checked)
                    }
                  />
                  <Label htmlFor="hasTranscripts">Academic Transcripts</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasEnglishTest"
                    checked={formData.documents.hasEnglishTest}
                    onCheckedChange={(checked) =>
                      updateFormData("documents", "hasEnglishTest", checked)
                    }
                  />
                  <Label htmlFor="hasEnglishTest">English Test Results</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="hasRecommendations"
                    checked={formData.documents.hasRecommendations}
                    onCheckedChange={(checked) =>
                      updateFormData("documents", "hasRecommendations", checked)
                    }
                  />
                  <Label htmlFor="hasRecommendations">
                    Recommendation Letters
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="workExperience">Work Experience (if any)</Label>
                <Textarea
                  id="workExperience"
                  value={formData.additionalInfo.workExperience}
                  onChange={(e) =>
                    updateFormData(
                      "additionalInfo",
                      "workExperience",
                      e.target.value,
                    )
                  }
                  placeholder="Describe your work experience..."
                />
              </div>

              <div>
                <Label htmlFor="specialRequirements">
                  Special Requirements or Comments
                </Label>
                <Textarea
                  id="specialRequirements"
                  value={formData.additionalInfo.specialRequirements}
                  onChange={(e) =>
                    updateFormData(
                      "additionalInfo",
                      "specialRequirements",
                      e.target.value,
                    )
                  }
                  placeholder="Any special requirements or additional information..."
                />
              </div>

              <div>
                <Label htmlFor="heardAboutUs">How did you hear about us?</Label>
                <Select
                  onValueChange={(value) =>
                    updateFormData("additionalInfo", "heardAboutUs", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select option" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="google">Google Search</SelectItem>
                    <SelectItem value="social-media">Social Media</SelectItem>
                    <SelectItem value="friend">Friend/Family</SelectItem>
                    <SelectItem value="agent">Education Agent</SelectItem>
                    <SelectItem value="advertisement">Advertisement</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="text-center pt-8">
            <Button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-3 text-lg"
            >
              Submit Application
            </Button>
            <p className="text-sm text-gray-600 mt-4">
              By submitting this form, you agree to our terms and conditions and
              privacy policy.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
