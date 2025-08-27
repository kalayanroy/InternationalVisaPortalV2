import { useEffect, useState } from "react";
import { useAuthState } from "@/hooks/useAuth";
import { useLocation, useParams } from "wouter";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Users,
  FileText,
  Calendar,
  Eye,
  Download,
  MessageSquare,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  Send,
  FolderOpen,
  User,
  Mail,
  Menu,
  Home,
  Bell,
  BookOpen,
  LogOut,
  BarChart3,
  Package,
  Phone,
  MapPin,
  Globe,
  ArrowLeft,
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import type {
  StudentApplication,
} from "@shared/schema";

export default function StudentPortal() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const { user, isAuthenticated, isAdmin, isLoading } = useAuthState();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const params = useParams();

  // Portal state
  const [activePortalTab, setActivePortalTab] = useState("profile");

  // Get student ID from URL parameters
  const studentId = params.studentId;

  // Fetch student application details
  const { data: studentData, isLoading: studentLoading } = useQuery<StudentApplication>({
    queryKey: [`/api/admin/applications/${studentId}`],
    enabled: isAuthenticated && isAdmin && !!studentId,
  });

  // Don't render anything if not authenticated or not admin
  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  if (studentLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Clock className="h-8 w-8 animate-spin mx-auto mb-4 text-orange-600" />
          <p>Loading student information...</p>
        </div>
      </div>
    );
  }

  if (!studentData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 mx-auto mb-4 text-red-500" />
          <h2 className="text-xl font-semibold mb-2">Student Not Found</h2>
          <p className="text-gray-600 mb-4">The student you're looking for could not be found.</p>
          <Button onClick={() => setLocation("/admin-dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  // Get status badge styling
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case "rejected":
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>;
      case "under_review":
        return <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Pending</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50"
         style={{ fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif" }}>
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => setLocation("/admin-dashboard")}
                className="text-gray-600 hover:text-gray-900"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Student Portal</h1>
                <p className="text-sm text-gray-600">{studentData.fullName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user?.username}</p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-orange-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activePortalTab} onValueChange={setActivePortalTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white border border-gray-200">
            <TabsTrigger value="profile" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white">
              Profile
            </TabsTrigger>
            <TabsTrigger value="documents" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white">
              Documents
            </TabsTrigger>
            <TabsTrigger value="enroll" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white">
              Enroll
            </TabsTrigger>
            <TabsTrigger value="conversation" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white">
              Conversation
            </TabsTrigger>
            <TabsTrigger value="notice" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white">
              Notice
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-orange-600" />
                  Student Information
                </CardTitle>
                <CardDescription>
                  Complete profile and personal details for {studentData.fullName}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Personal Details</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Full Name</label>
                        <p className="text-lg font-semibold text-gray-900">{studentData.fullName}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Email</label>
                        <p className="flex items-center gap-2 text-gray-900">
                          <Mail className="h-4 w-4 text-gray-500" />
                          {studentData.email}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Phone</label>
                        <p className="flex items-center gap-2 text-gray-900">
                          <Phone className="h-4 w-4 text-gray-500" />
                          {studentData.contactNumber}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                        <p className="text-gray-900">{studentData.dateOfBirth}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Nationality</label>
                        <p className="flex items-center gap-2 text-gray-900">
                          <Globe className="h-4 w-4 text-gray-500" />
                          {studentData.nationality}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Passport Number</label>
                        <p className="font-medium text-gray-900">{studentData.passportNumber}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Study Preferences</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Study Level</label>
                        <p className="text-gray-900">{studentData.studyLevel}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Preferred Course</label>
                        <p className="text-gray-900">{studentData.preferredCourse}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Preferred Countries</label>
                        <p className="flex items-center gap-2 text-gray-900">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          {studentData.preferredCountries}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Preferred City</label>
                        <p className="text-gray-900">{studentData.preferredCity}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Budget</label>
                        <p className="text-gray-900 font-medium">{studentData.budget} {studentData.budgetCurrency}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Preferred Intake</label>
                        <p className="text-gray-900">{studentData.preferredIntake}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Application Status</label>
                        <div className="mt-1">
                          {getStatusBadge(studentData.status)}
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Application Date</label>
                        <p className="text-gray-900">
                          {studentData.createdAt ? format(new Date(studentData.createdAt), "MMM dd, yyyy 'at' hh:mm a") : "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-orange-600" />
                  Submitted Documents
                </CardTitle>
                <CardDescription>
                  All documents submitted by {studentData.fullName} for their application
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { key: "passportDocument", name: "Passport Document", status: studentData.passportDocument ? "Submitted" : "Missing" },
                    { key: "academicDocuments", name: "Academic Documents", status: studentData.academicDocuments ? "Submitted" : "Missing" },
                    { key: "cvResume", name: "CV/Resume", status: studentData.cvResume ? "Submitted" : "Missing" },
                    { key: "statementOfPurpose", name: "Statement of Purpose", status: studentData.statementOfPurpose ? "Submitted" : "Missing" },
                    { key: "experienceLetters", name: "Experience Letters", status: studentData.experienceLetters ? "Submitted" : "Missing" },
                    { key: "englishTestScore", name: "English Test Score", status: studentData.englishTestScore ? "Submitted" : "Missing" },
                    { key: "nationalIdDoc", name: "National ID Document", status: studentData.nationalIdDoc ? "Submitted" : "Missing" },
                    { key: "passportPhoto", name: "Passport Photo", status: studentData.passportPhoto ? "Submitted" : "Missing" },
                    { key: "birthCertificate", name: "Birth Certificate", status: studentData.birthCertificate ? "Submitted" : "Missing" },
                    { key: "financialDocuments", name: "Financial Documents", status: studentData.financialDocuments ? "Submitted" : "Missing" },
                    { key: "additionalDocuments", name: "Additional Documents", status: studentData.additionalDocuments ? "Submitted" : "Missing" },
                  ].map((doc, index) => (
                    <Card key={index} className={`${doc.status === "Submitted" ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className={`h-4 w-4 ${doc.status === "Submitted" ? "text-green-600" : "text-red-600"}`} />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                              {doc.status === "Submitted" ? (
                                <Badge className="mt-1 bg-green-100 text-green-800 text-xs">Submitted</Badge>
                              ) : (
                                <Badge className="mt-1 bg-red-100 text-red-800 text-xs">Missing</Badge>
                              )}
                            </div>
                          </div>
                          {doc.status === "Submitted" && (
                            <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                              <Download className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enroll Tab */}
          <TabsContent value="enroll" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5 text-orange-600" />
                  Available Packages
                </CardTitle>
                <CardDescription>
                  Enrollment packages available for {studentData.fullName}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {[
                    {
                      name: "Standard Package",
                      description: "Basic application processing and guidance",
                      price: "$1,200",
                      popular: false,
                      features: [
                        "Document review and verification",
                        "Application assistance",
                        "Basic consultation sessions",
                        "Email support",
                        "University selection guidance"
                      ]
                    },
                    {
                      name: "Premium Package", 
                      description: "Comprehensive support with visa guidance",
                      price: "$2,500",
                      popular: true,
                      features: [
                        "Everything in Standard package",
                        "Visa application assistance",
                        "Priority support",
                        "Interview preparation",
                        "Scholarship guidance",
                        "Document preparation assistance"
                      ]
                    },
                    {
                      name: "VIP Package",
                      description: "Complete end-to-end premium service",
                      price: "$5,000",
                      popular: false,
                      features: [
                        "Everything in Premium package",
                        "Dedicated personal advisor",
                        "Accommodation assistance",
                        "Post-arrival support",
                        "Travel arrangement help",
                        "24/7 priority support",
                        "Parent/guardian consultation"
                      ]
                    }
                  ].map((pkg, index) => (
                    <Card key={index} className={`relative ${pkg.popular ? "border-orange-200 bg-orange-50" : ""}`}>
                      {pkg.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <Badge className="bg-orange-600 text-white">Most Popular</Badge>
                        </div>
                      )}
                      <CardContent className="p-6">
                        <div className="text-center mb-6">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                          <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>
                          <div className="text-3xl font-bold text-orange-600 mb-4">{pkg.price}</div>
                        </div>
                        
                        <div className="space-y-3 mb-6">
                          {pkg.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span className="text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                        
                        <Button 
                          className={`w-full ${pkg.popular ? "bg-orange-600 hover:bg-orange-700" : ""}`} 
                          variant={pkg.popular ? "default" : "outline"}
                        >
                          Enroll Student
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Conversation Tab */}
          <TabsContent value="conversation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-orange-600" />
                  Conversation History
                </CardTitle>
                <CardDescription>
                  Communication history with {studentData.fullName}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <MessageSquare className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No conversations yet</h3>
                  <p className="text-gray-600 mb-6">Start a conversation with this student to provide guidance and support</p>
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    <Send className="h-4 w-4 mr-2" />
                    Start Conversation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notice Tab */}
          <TabsContent value="notice" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-orange-600" />
                  Notices Sent
                </CardTitle>
                <CardDescription>
                  All notices and notifications sent to {studentData.fullName}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Bell className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No notices sent yet</h3>
                  <p className="text-gray-600 mb-6">Send important notifications and updates to this student</p>
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    <Send className="h-4 w-4 mr-2" />
                    Send Notice
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}