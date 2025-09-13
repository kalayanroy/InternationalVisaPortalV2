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
  const [activePortalTab, setActivePortalTab] = useState("user-application");

  // Get student ID from URL parameters
  const studentId = params.studentId;

  // Fetch student application details
  const { data: studentData, isLoading: studentLoading } = useQuery<StudentApplication>({
    queryKey: [`/api/student-applications/${studentId}`],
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
          <TabsList className="grid w-full grid-cols-6 bg-white border border-gray-200">
            <TabsTrigger value="user-application" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white" data-testid="tab-user-application">
              User Application
            </TabsTrigger>
            <TabsTrigger value="file-system" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white" data-testid="tab-file-system">
              File System
            </TabsTrigger>
            <TabsTrigger value="notices" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white" data-testid="tab-notices">
              Notices
            </TabsTrigger>
            <TabsTrigger value="resource" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white" data-testid="tab-resource">
              Resource
            </TabsTrigger>
            <TabsTrigger value="communication" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white" data-testid="tab-communication">
              Communication
            </TabsTrigger>
            <TabsTrigger value="request-missing-file" className="data-[state=active]:bg-orange-600 data-[state=active]:text-white" data-testid="tab-request-missing-file">
              Request Missing File
            </TabsTrigger>
          </TabsList>

          {/* User Application Tab */}
          <TabsContent value="user-application" className="space-y-6">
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

          {/* File System Tab */}
          <TabsContent value="file-system" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FolderOpen className="h-5 w-5 text-orange-600" />
                  Document Management System
                </CardTitle>
                <CardDescription>
                  File management and document tracking for {studentData.fullName}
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

          {/* Notices Tab */}
          <TabsContent value="notices" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-orange-600" />
                      Notices Management
                    </CardTitle>
                    <CardDescription>
                      Send and manage notices for {studentData.fullName}
                    </CardDescription>
                  </div>
                  <Button className="bg-orange-600 hover:bg-orange-700" data-testid="button-send-notice">
                    <Send className="h-4 w-4 mr-2" />
                    Send New Notice
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      id: 1,
                      title: "Document Verification Update",
                      message: "Your passport document has been verified successfully.",
                      type: "success",
                      date: "2024-01-15",
                      read: true
                    },
                    {
                      id: 2,
                      title: "Interview Scheduled",
                      message: "Your visa interview has been scheduled for January 25th at 2:00 PM.",
                      type: "info",
                      date: "2024-01-10",
                      read: false
                    }
                  ].map((notice) => (
                    <Card key={notice.id} className={`${notice.read ? "bg-gray-50" : "bg-blue-50 border-blue-200"}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-medium text-gray-900">{notice.title}</h4>
                              <Badge className={`text-xs ${
                                notice.type === "success" ? "bg-green-100 text-green-800" :
                                notice.type === "info" ? "bg-blue-100 text-blue-800" : "bg-red-100 text-red-800"
                              }`}>
                                {notice.type}
                              </Badge>
                              {!notice.read && (
                                <Badge className="bg-orange-100 text-orange-800 text-xs">Unread</Badge>
                              )}
                            </div>
                            <p className="text-gray-700 text-sm mb-2">{notice.message}</p>
                            <p className="text-xs text-gray-500">{notice.date}</p>
                          </div>
                          <Button size="sm" variant="ghost" data-testid={`button-notice-${notice.id}`}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resource Tab */}
          <TabsContent value="resource" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-orange-600" />
                  Student Resources
                </CardTitle>
                <CardDescription>
                  Educational resources and guides for {studentData.fullName}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      title: "Visa Application Guide",
                      description: "Complete step-by-step visa application process",
                      type: "PDF",
                      size: "2.5 MB",
                      icon: FileText,
                      color: "text-red-600"
                    },
                    {
                      title: "University Admission Timeline",
                      description: "Important dates and deadlines for applications",
                      type: "PDF",
                      size: "1.8 MB",
                      icon: Calendar,
                      color: "text-blue-600"
                    },
                    {
                      title: "Scholarship Opportunities",
                      description: "Available scholarships and funding options",
                      type: "DOCX",
                      size: "3.2 MB",
                      icon: Package,
                      color: "text-green-600"
                    },
                    {
                      title: "Study Destination Guide",
                      description: "Country-specific information and requirements",
                      type: "PDF",
                      size: "4.1 MB",
                      icon: Globe,
                      color: "text-purple-600"
                    },
                    {
                      title: "English Test Preparation",
                      description: "IELTS, TOEFL, and PTE preparation materials",
                      type: "ZIP",
                      size: "15.6 MB",
                      icon: BookOpen,
                      color: "text-orange-600"
                    },
                    {
                      title: "Financial Planning Guide",
                      description: "Budget planning and financial documentation",
                      type: "XLSX",
                      size: "1.1 MB",
                      icon: BarChart3,
                      color: "text-teal-600"
                    }
                  ].map((resource, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg bg-gray-100`}>
                            <resource.icon className={`h-5 w-5 ${resource.color}`} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 mb-1">{resource.title}</h4>
                            <p className="text-sm text-gray-600 mb-2">{resource.description}</p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <span>{resource.type}</span>
                                <span>•</span>
                                <span>{resource.size}</span>
                              </div>
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0" data-testid={`button-download-${index}`}>
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Communication Tab */}
          <TabsContent value="communication" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-orange-600" />
                      Communication History
                    </CardTitle>
                    <CardDescription>
                      Two-way communication with {studentData.fullName}
                    </CardDescription>
                  </div>
                  <Button className="bg-orange-600 hover:bg-orange-700" data-testid="button-new-message">
                    <Send className="h-4 w-4 mr-2" />
                    New Message
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {[
                    {
                      id: 1,
                      from: "admin",
                      sender: "Admin Support",
                      message: "Welcome to our student portal! We're here to help you with your application process.",
                      timestamp: "2024-01-15 10:30 AM",
                      type: "system"
                    },
                    {
                      id: 2,
                      from: "student",
                      sender: studentData.fullName,
                      message: "Thank you! I have a question about the document requirements for my visa application.",
                      timestamp: "2024-01-15 2:45 PM",
                      type: "message"
                    },
                    {
                      id: 3,
                      from: "admin",
                      sender: "Admin Support",
                      message: "I'd be happy to help! For your visa application, you'll need your passport, financial documents, and acceptance letter. Please check the File System tab for the complete list.",
                      timestamp: "2024-01-15 3:10 PM",
                      type: "message"
                    }
                  ].map((msg) => (
                    <div key={msg.id} className={`flex ${msg.from === "admin" ? "justify-start" : "justify-end"}`}>
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        msg.from === "admin" 
                          ? "bg-gray-100 text-gray-900" 
                          : "bg-orange-600 text-white"
                      }`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium">{msg.sender}</span>
                          {msg.type === "system" && (
                            <Badge className="text-xs bg-blue-100 text-blue-800">System</Badge>
                          )}
                        </div>
                        <p className="text-sm">{msg.message}</p>
                        <p className={`text-xs mt-1 ${
                          msg.from === "admin" ? "text-gray-500" : "text-orange-100"
                        }`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 mt-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type your message..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      data-testid="input-message"
                    />
                    <Button className="bg-orange-600 hover:bg-orange-700" data-testid="button-send-message">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Request Missing File Tab */}
          <TabsContent value="request-missing-file" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-orange-600" />
                      Request Missing Documents
                    </CardTitle>
                    <CardDescription>
                      Request missing or additional documents from {studentData.fullName}
                    </CardDescription>
                  </div>
                  <Button className="bg-orange-600 hover:bg-orange-700" data-testid="button-new-request">
                    <Send className="h-4 w-4 mr-2" />
                    New Request
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { name: "Birth Certificate", status: "requested", requestDate: "2024-01-10", dueDate: "2024-01-20" },
                      { name: "Financial Statement", status: "overdue", requestDate: "2024-01-05", dueDate: "2024-01-15" },
                      { name: "Updated Transcript", status: "submitted", requestDate: "2024-01-12", dueDate: "2024-01-22" },
                      { name: "Medical Certificate", status: "pending", requestDate: "2024-01-14", dueDate: "2024-01-24" }
                    ].map((request, index) => (
                      <Card key={index} className={`${
                        request.status === "overdue" ? "border-red-200 bg-red-50" :
                        request.status === "submitted" ? "border-green-200 bg-green-50" :
                        request.status === "requested" ? "border-yellow-200 bg-yellow-50" :
                        "border-gray-200 bg-gray-50"
                      }`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900 mb-1">{request.name}</h4>
                              <div className="space-y-1">
                                <Badge className={`text-xs ${
                                  request.status === "overdue" ? "bg-red-100 text-red-800" :
                                  request.status === "submitted" ? "bg-green-100 text-green-800" :
                                  request.status === "requested" ? "bg-yellow-100 text-yellow-800" :
                                  "bg-gray-100 text-gray-800"
                                }`}>
                                  {request.status}
                                </Badge>
                                <p className="text-xs text-gray-600">Requested: {request.requestDate}</p>
                                <p className="text-xs text-gray-600">Due: {request.dueDate}</p>
                              </div>
                            </div>
                            <div className="flex flex-col gap-1">
                              <Button size="sm" variant="ghost" className="h-8 w-8 p-0" data-testid={`button-view-request-${index}`}>
                                <Eye className="h-4 w-4" />
                              </Button>
                              {request.status !== "submitted" && (
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0" data-testid={`button-resend-request-${index}`}>
                                  <Send className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  
                  <Card className="mt-6">
                    <CardHeader>
                      <CardTitle className="text-lg">Create New Document Request</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <label className="text-sm font-medium text-gray-700">Document Type</label>
                          <select className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500" data-testid="select-document-type">
                            <option value="">Select document type</option>
                            <option value="passport">Passport Copy</option>
                            <option value="transcript">Academic Transcript</option>
                            <option value="financial">Financial Statement</option>
                            <option value="medical">Medical Certificate</option>
                            <option value="english-test">English Test Score</option>
                            <option value="recommendation">Recommendation Letter</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Request Message</label>
                          <textarea
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            rows={3}
                            placeholder="Please provide additional information about this document request..."
                            data-testid="textarea-request-message"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-700">Due Date</label>
                          <input
                            type="date"
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            data-testid="input-due-date"
                          />
                        </div>
                        <Button className="bg-orange-600 hover:bg-orange-700" data-testid="button-send-request">
                          <Send className="h-4 w-4 mr-2" />
                          Send Request
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}