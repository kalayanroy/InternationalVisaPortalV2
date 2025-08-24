import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { useAuthState } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import Header from "@/components/header";
import {
  Calendar,
  FileText,
  Bell,
  Clock,
  CheckCircle,
  AlertCircle,
  GraduationCap,
  Settings,
  Eye,
  Menu,
  X,
  Home,
  FolderOpen,
} from "lucide-react";

interface Application {
  id: number;
  userId: number;
  fullName: string;
  email: string;
  contactNumber: string;
  preferredCountries: string;
  preferredCourse: string;
  status: string;
  createdAt: string;
  submittedDocuments?: string;
  studyLevel: string;
  preferredIntake: string;
  budget: number;
  budgetCurrency: string;
}

interface Notice {
  id: number;
  title: string;
  message: string;
  type: "info" | "warning" | "success";
  createdAt: string;
  isRead: boolean;
}

interface UserProfile {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  profileImageUrl?: string;
  role?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface DocumentRequest {
  id: number;
  userId: number;
  applicationId?: number;
  subject: string;
  message: string;
  requestedDocuments: string[];
  status: string;
  createdAt: string;
  senderId: number;
  senderType: string;
  messageType: string;
  read: boolean;
  attachments?: string[];
}

export default function UserDashboard() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const { toast } = useToast();
  const { user: authUser, isAuthenticated, isLoading } = useAuthState();
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<UserProfile | null>(null);

  // Mobile sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Access Denied",
        description: "Please log in to access your dashboard.",
        variant: "destructive",
      });
      setLocation("/login");
      return;
    }
  }, [isAuthenticated, isLoading, toast, setLocation]);

  const [consultationForm, setConsultationForm] = useState({
    preferredDate: "",
    preferredTime: "",
    consultationType: "general",
    message: "",
  });

  // Profile settings state
  const [profileFormData, setProfileFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    username: user?.username || "",
  });

  // Update profile data when user data loads
  React.useEffect(() => {
    if (user) {
      setProfileFormData({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        username: user.username || "",
      });
    }
  }, [user]);

  // API Queries
  const { data: profileData, isLoading: profileLoading } = useQuery({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  const { data: applications = [], isLoading: applicationsLoading } = useQuery<
    Application[]
  >({
    queryKey: ["/api/user/applications"],
    retry: false,
  });

  const { data: notices = [], isLoading: noticesLoading } = useQuery<Notice[]>({
    queryKey: ["/api/user/notices"],
    retry: false,
  });

  const { data: unreadNoticeData } = useQuery<{ count: number }>({
    queryKey: ["/api/user/notices/unread-count"],
    retry: false,
  });

  const { data: unreadDocumentData } = useQuery<{ count: number }>({
    queryKey: ["/api/user/document-requests/unread-count"],
    retry: false,
  });

  const { data: pendingDocumentData } = useQuery<{
    viewedPending: number;
    totalPending: number;
  }>({
    queryKey: ["/api/user/document-requests/pending-count"],
    retry: false,
  });

  const { data: documentRequests = [], isLoading: documentRequestsLoading } =
    useQuery<DocumentRequest[]>({
      queryKey: ["/api/user/document-requests"],
      retry: false,
    });

  const { data: consultations = [], isLoading: consultationsLoading } =
    useQuery<any[]>({
      queryKey: ["/api/user/consultations"],
      retry: false,
    });

  const unreadNoticeCount = unreadNoticeData?.count || 0;
  const unreadDocumentCount = unreadDocumentData?.count || 0;
  const pendingDocumentCount = pendingDocumentData?.viewedPending || 0;
  const totalPendingDocumentCount = pendingDocumentData?.totalPending || 0;

  useEffect(() => {
    if (profileData) {
      setUser(profileData as UserProfile);
    }
  }, [profileData]);

  // Mutations
  const bookConsultationMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/user/book-consultation", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Consultation booked successfully!",
      });
      setConsultationForm({
        preferredDate: "",
        preferredTime: "",
        consultationType: "general",
        message: "",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/user/consultations"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to book consultation",
        variant: "destructive",
      });
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (data: {
      firstName: string;
      lastName: string;
      username: string;
    }) => {
      return await apiRequest("PUT", "/api/user/profile", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Profile updated successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update profile",
        variant: "destructive",
      });
    },
  });

  const markNoticeAsReadMutation = useMutation({
    mutationFn: async (noticeId: number) => {
      return await apiRequest(
        "POST",
        `/api/user/notices/${noticeId}/mark-read`,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/notices"] });
      queryClient.invalidateQueries({
        queryKey: ["/api/user/notices/unread-count"],
      });
    },
  });

  // Helper functions
  const handleBookConsultation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultationForm.preferredDate || !consultationForm.preferredTime) {
      toast({
        title: "Error",
        description: "Please select preferred date and time",
        variant: "destructive",
      });
      return;
    }
    bookConsultationMutation.mutate(consultationForm);
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      case "under_review":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "rejected":
        return <AlertCircle className="h-4 w-4" />;
      case "under_review":
        return <Eye className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  // Navigation menu items
  const menuItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "consultation", label: "Book Consultation", icon: Calendar },
    { id: "applications", label: "Application Status", icon: FileText },
    {
      id: "document-requests",
      label: "Document Requests",
      icon: FolderOpen,
      badge: totalPendingDocumentCount,
    },
    {
      id: "notices",
      label: "Notice Board",
      icon: Bell,
      badge: unreadNoticeCount,
    },
    { id: "profile", label: "Profile Settings", icon: Settings },
  ];

  if (profileLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-20 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading dashboard...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="h-screen bg-gray-50 overflow-hidden flex flex-col">
      <Header />

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed left-0 top-0 bottom-0 w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
            <div className="flex items-center justify-between p-4 border-b">
              <h2
                className="text-lg font-semibold text-gray-900"
                style={{
                  fontFamily:
                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                }}
              >
                Dashboard
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
              {menuItems.map((item) => {
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      activeTab === item.id
                        ? "bg-teal-600 text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                    style={{
                      fontFamily:
                        "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && item.badge > 0 && (
                      <Badge className="bg-red-500 text-white text-xs px-2 py-0.5 min-w-[20px] h-5 rounded-full">
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar - Fixed */}
        <div className="hidden lg:flex lg:flex-shrink-0">
          <div className="flex flex-col w-80 bg-white border-r border-gray-200 shadow-sm">
            <div className="flex items-center flex-shrink-0 px-6 py-6 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2
                    className="text-xl font-semibold text-gray-900"
                    style={{
                      fontFamily:
                        "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    Dashboard
                  </h2>
                  <p
                    className="text-sm text-gray-500"
                    style={{
                      fontFamily:
                        "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    Welcome, {user?.firstName}
                  </p>
                </div>
              </div>
            </div>
            <nav className="flex-1 px-6 py-4 space-y-2 overflow-y-auto">
              {menuItems.map((item) => {
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
                      activeTab === item.id
                        ? "bg-teal-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                    style={{
                      fontFamily:
                        "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge && item.badge > 0 && (
                      <Badge className="bg-red-500 text-white text-xs px-2 py-0.5 min-w-[20px] h-5 rounded-full">
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content - Scrollable */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Mobile Header */}
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-4 flex-shrink-0">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <h1
                className="text-lg font-semibold text-gray-900"
                style={{
                  fontFamily:
                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                }}
              >
                {menuItems.find((item) => item.id === activeTab)?.label}
              </h1>
              <div className="w-10" />
            </div>
          </div>

          {/* Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-8">
              {/* Overview Content */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div className="hidden lg:block mb-8">
                    <h1
                      className="text-3xl font-bold text-gray-900 mb-2"
                      style={{
                        fontFamily:
                          "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                      }}
                    >
                      Welcome back, {user?.firstName}!
                    </h1>
                    <p
                      className="text-gray-600"
                      style={{
                        fontFamily:
                          "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                      }}
                    >
                      Manage your applications, book consultations, and stay
                      updated with your education journey.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    <Card className="bg-white shadow-sm border-0 hover:shadow-md transition-shadow duration-200">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle
                          className="text-sm font-medium text-gray-600"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          Total Applications
                        </CardTitle>
                        <FileText className="h-5 w-5 text-teal-600" />
                      </CardHeader>
                      <CardContent>
                        <div
                          className="text-2xl font-bold text-gray-900"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          {applications.length}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white shadow-sm border-0 hover:shadow-md transition-shadow duration-200">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle
                          className="text-sm font-medium text-gray-600"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          Pending Applications
                        </CardTitle>
                        <Clock className="h-5 w-5 text-yellow-600" />
                      </CardHeader>
                      <CardContent>
                        <div
                          className="text-2xl font-bold text-gray-900"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          {
                            applications.filter(
                              (app: Application) => app.status === "pending",
                            ).length
                          }
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white shadow-sm border-0 hover:shadow-md transition-shadow duration-200">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle
                          className="text-sm font-medium text-gray-600"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          Approved Applications
                        </CardTitle>
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </CardHeader>
                      <CardContent>
                        <div
                          className="text-2xl font-bold text-gray-900"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          {
                            applications.filter(
                              (app: Application) => app.status === "approved",
                            ).length
                          }
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white shadow-sm border-0 hover:shadow-md transition-shadow duration-200">
                      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle
                          className="text-sm font-medium text-gray-600"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          Consultations
                        </CardTitle>
                        <Calendar className="h-5 w-5 text-blue-600" />
                      </CardHeader>
                      <CardContent>
                        <div
                          className="text-2xl font-bold text-gray-900"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          {consultations.length}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Quick Actions */}
                  <Card className="bg-white shadow-sm border-0">
                    <CardHeader>
                      <CardTitle
                        className="text-lg font-semibold text-gray-900"
                        style={{
                          fontFamily:
                            "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        Quick Actions
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Button
                          onClick={() => setActiveTab("consultation")}
                          className="flex items-center justify-center space-x-2 h-12 bg-teal-600 hover:bg-teal-700 transition-colors duration-200"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          <Calendar className="h-4 w-4" />
                          <span>Book Consultation</span>
                        </Button>
                        <Button
                          onClick={() => setActiveTab("applications")}
                          variant="outline"
                          className="flex items-center justify-center space-x-2 h-12 border-teal-600 text-teal-600 hover:bg-teal-50 transition-colors duration-200"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          <FileText className="h-4 w-4" />
                          <span>View Applications</span>
                        </Button>
                        <Button
                          onClick={() => setActiveTab("profile")}
                          variant="outline"
                          className="flex items-center justify-center space-x-2 h-12 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors duration-200"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          <Settings className="h-4 w-4" />
                          <span>Profile Settings</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Book Consultation Content */}
              {activeTab === "consultation" && (
                <div className="space-y-6">
                  <Card className="bg-white shadow-sm border-0">
                    <CardHeader>
                      <CardTitle
                        className="flex items-center space-x-2 text-lg font-semibold text-gray-900"
                        style={{
                          fontFamily:
                            "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        <Calendar className="h-5 w-5 text-teal-600" />
                        <span>Book a Consultation</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form
                        onSubmit={handleBookConsultation}
                        className="space-y-6"
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <Label
                              htmlFor="preferredDate"
                              style={{
                                fontFamily:
                                  "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                              }}
                            >
                              Preferred Date
                            </Label>
                            <Input
                              id="preferredDate"
                              type="date"
                              value={consultationForm.preferredDate}
                              onChange={(e) =>
                                setConsultationForm({
                                  ...consultationForm,
                                  preferredDate: e.target.value,
                                })
                              }
                              min={new Date().toISOString().split("T")[0]}
                              required
                            />
                          </div>
                          <div>
                            <Label
                              htmlFor="preferredTime"
                              style={{
                                fontFamily:
                                  "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                              }}
                            >
                              Preferred Time
                            </Label>
                            <Input
                              id="preferredTime"
                              type="time"
                              value={consultationForm.preferredTime}
                              onChange={(e) =>
                                setConsultationForm({
                                  ...consultationForm,
                                  preferredTime: e.target.value,
                                })
                              }
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <Label
                            htmlFor="message"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            Message (Optional)
                          </Label>
                          <Textarea
                            id="message"
                            value={consultationForm.message}
                            onChange={(e) =>
                              setConsultationForm({
                                ...consultationForm,
                                message: e.target.value,
                              })
                            }
                            placeholder="Any specific topics you'd like to discuss..."
                            rows={4}
                          />
                        </div>
                        <Button
                          type="submit"
                          disabled={bookConsultationMutation.isPending}
                          className="w-full bg-teal-600 hover:bg-teal-700 transition-colors duration-200"
                          style={{
                            fontFamily:
                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                          }}
                        >
                          {bookConsultationMutation.isPending
                            ? "Booking..."
                            : "Book Consultation"}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Applications Content */}
              {activeTab === "applications" && (
                <div className="space-y-6">
                  <Card className="bg-white shadow-sm border-0">
                    <CardHeader>
                      <CardTitle
                        className="text-lg font-semibold text-gray-900"
                        style={{
                          fontFamily:
                            "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        Your Applications
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {applicationsLoading ? (
                        <div className="text-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-4"></div>
                          <p className="text-gray-600">
                            Loading applications...
                          </p>
                        </div>
                      ) : applications.length === 0 ? (
                        <div className="text-center py-12">
                          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p
                            className="text-gray-600 mb-4"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            No applications found
                          </p>
                          <Button
                            onClick={() => setLocation("/student-application")}
                            className="bg-teal-600 hover:bg-teal-700"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            Start New Application
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {applications.map((application: Application) => (
                            <div
                              key={application.id}
                              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow duration-200"
                            >
                              <div className="flex items-center space-x-4 mb-3 sm:mb-0">
                                <GraduationCap className="h-8 w-8 text-teal-600 flex-shrink-0" />
                                <div>
                                  <h4
                                    className="font-medium text-gray-900"
                                    style={{
                                      fontFamily:
                                        "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                    }}
                                  >
                                    {application.preferredCourse}
                                  </h4>
                                  <p
                                    className="text-sm text-gray-600"
                                    style={{
                                      fontFamily:
                                        "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                    }}
                                  >
                                    {application.preferredCountries}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Applied:{" "}
                                    {new Date(
                                      application.createdAt,
                                    ).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <Badge
                                className={getStatusColor(application.status)}
                              >
                                {getStatusIcon(application.status)}
                                <span className="ml-1 capitalize">
                                  {application.status.replace("_", " ")}
                                </span>
                              </Badge>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Document Requests Content */}
              {activeTab === "document-requests" && (
                <div className="space-y-6">
                  <Card className="bg-white shadow-sm border-0">
                    <CardHeader>
                      <CardTitle
                        className="text-lg font-semibold text-gray-900"
                        style={{
                          fontFamily:
                            "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        Document Requests
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {documentRequestsLoading ? (
                        <div className="text-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-4"></div>
                          <p className="text-gray-600">
                            Loading document requests...
                          </p>
                        </div>
                      ) : documentRequests.length === 0 ? (
                        <div className="text-center py-12">
                          <FolderOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p
                            className="text-gray-600"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            No document requests found
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {documentRequests.map((request: DocumentRequest) => (
                            <div
                              key={request.id}
                              className={`p-4 border rounded-lg ${!request.read ? "bg-blue-50 border-blue-200" : "border-gray-200"}`}
                            >
                              <div className="flex items-start justify-between mb-3">
                                <h4
                                  className="font-medium text-gray-900"
                                  style={{
                                    fontFamily:
                                      "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                  }}
                                >
                                  {request.subject}
                                </h4>
                                <Badge
                                  variant={
                                    request.status === "pending"
                                      ? "destructive"
                                      : "default"
                                  }
                                >
                                  {request.status}
                                </Badge>
                              </div>
                              <p
                                className="text-sm text-gray-600 mb-3"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                {request.message}
                              </p>
                              {request.requestedDocuments &&
                                request.requestedDocuments.length > 0 && (
                                  <div className="mb-3">
                                    <p className="text-sm font-medium text-gray-700 mb-2">
                                      Requested Documents:
                                    </p>
                                    <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                      {request.requestedDocuments.map(
                                        (doc, index) => (
                                          <li key={index}>{doc}</li>
                                        ),
                                      )}
                                    </ul>
                                  </div>
                                )}
                              <p className="text-xs text-gray-500">
                                Requested:{" "}
                                {new Date(
                                  request.createdAt,
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Notices Content */}
              {activeTab === "notices" && (
                <div className="space-y-6">
                  <Card className="bg-white shadow-sm border-0">
                    <CardHeader>
                      <CardTitle
                        className="text-lg font-semibold text-gray-900"
                        style={{
                          fontFamily:
                            "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        Notice Board
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {noticesLoading ? (
                        <div className="text-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-4"></div>
                          <p className="text-gray-600">Loading notices...</p>
                        </div>
                      ) : notices.length === 0 ? (
                        <div className="text-center py-12">
                          <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p
                            className="text-gray-600"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            No notices available
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {notices.map((notice: Notice) => (
                            <div
                              key={notice.id}
                              className={`p-4 border rounded-lg ${!notice.isRead ? "bg-blue-50 border-blue-200" : "border-gray-200"}`}
                              onClick={() =>
                                !notice.isRead &&
                                markNoticeAsReadMutation.mutate(notice.id)
                              }
                            >
                              <div className="flex items-start justify-between mb-2">
                                <h4
                                  className="font-medium text-gray-900"
                                  style={{
                                    fontFamily:
                                      "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                  }}
                                >
                                  {notice.title}
                                </h4>
                                <Badge
                                  variant={
                                    notice.type === "warning"
                                      ? "destructive"
                                      : notice.type === "success"
                                        ? "default"
                                        : "secondary"
                                  }
                                >
                                  {notice.type}
                                </Badge>
                              </div>
                              <p
                                className="text-sm text-gray-600 mb-3"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                {notice.message}
                              </p>
                              <p className="text-xs text-gray-500">
                                {new Date(
                                  notice.createdAt,
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Profile Settings Content */}
              {activeTab === "profile" && (
                <div className="space-y-6">
                  <Card className="bg-white shadow-sm border-0">
                    <CardHeader>
                      <CardTitle
                        className="text-lg font-semibold text-gray-900"
                        style={{
                          fontFamily:
                            "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        Profile Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        <div>
                          <h3
                            className="text-base font-medium text-gray-900 mb-4"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            Personal Information
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label
                                htmlFor="firstName"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                First Name
                              </Label>
                              <Input
                                id="firstName"
                                value={profileFormData.firstName}
                                onChange={(e) =>
                                  setProfileFormData({
                                    ...profileFormData,
                                    firstName: e.target.value,
                                  })
                                }
                              />
                            </div>
                            <div>
                              <Label
                                htmlFor="lastName"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                Last Name
                              </Label>
                              <Input
                                id="lastName"
                                value={profileFormData.lastName}
                                onChange={(e) =>
                                  setProfileFormData({
                                    ...profileFormData,
                                    lastName: e.target.value,
                                  })
                                }
                              />
                            </div>
                            <div>
                              <Label
                                htmlFor="username"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                Username
                              </Label>
                              <Input
                                id="username"
                                value={profileFormData.username}
                                onChange={(e) =>
                                  setProfileFormData({
                                    ...profileFormData,
                                    username: e.target.value,
                                  })
                                }
                              />
                            </div>
                            <div>
                              <Label
                                htmlFor="email"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                Email
                              </Label>
                              <Input
                                id="email"
                                type="email"
                                value={user?.email || ""}
                                disabled
                                className="bg-gray-50"
                              />
                            </div>
                          </div>
                          <Button
                            onClick={() =>
                              updateProfileMutation.mutate(profileFormData)
                            }
                            disabled={updateProfileMutation.isPending}
                            className="mt-4 bg-teal-600 hover:bg-teal-700"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            {updateProfileMutation.isPending
                              ? "Updating..."
                              : "Update Profile"}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
