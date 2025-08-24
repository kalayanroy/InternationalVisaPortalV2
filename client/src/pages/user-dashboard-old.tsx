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
  const { toast } = useToast();
  const { user: authUser, isAuthenticated, isLoading } = useAuthState();
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [hasRedirected, setHasRedirected] = useState(false);

  // Mobile sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  // Scroll to top only once on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Redirect to login if not authenticated - prevent multiple redirects
  useEffect(() => {
    if (!isLoading && !isAuthenticated && !hasRedirected) {
      setHasRedirected(true);
      toast({
        title: "Access Denied",
        description: "Please log in to access your dashboard.",
        variant: "destructive",
      });
      setLocation("/login");
    }
  }, [isAuthenticated, isLoading, hasRedirected, toast, setLocation]);

  const [consultationForm, setConsultationForm] = useState({
    preferredDate: "",
    preferredTime: "",
    consultationType: "general",
    message: "",
  });

  // Profile settings state
  const [profileFormData, setProfileFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
  });

  // API Queries - Only run when authenticated
  const { data: profileData, isLoading: profileLoading } = useQuery({
    queryKey: ["/api/auth/user"],
    enabled: isAuthenticated && !isLoading,
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const { data: applications = [], isLoading: applicationsLoading } = useQuery<
    Application[]
  >({
    queryKey: ["/api/user/applications"],
    enabled: isAuthenticated && !isLoading,
    retry: false,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  const { data: notices = [], isLoading: noticesLoading } = useQuery<Notice[]>({
    queryKey: ["/api/user/notices"],
    enabled: isAuthenticated && !isLoading,
    retry: false,
    staleTime: 1 * 60 * 1000, // 1 minute
  });

  const { data: unreadNoticeData } = useQuery<{ count: number }>({
    queryKey: ["/api/user/notices/unread-count"],
    enabled: isAuthenticated && !isLoading,
    retry: false,
    refetchInterval: 30000, // Refetch every 30 seconds for notifications
  });

  const { data: unreadDocumentData } = useQuery<{ count: number }>({
    queryKey: ["/api/user/document-requests/unread-count"],
    enabled: isAuthenticated && !isLoading,
    retry: false,
    refetchInterval: 30000, // Refetch every 30 seconds for notifications
  });

  const { data: pendingDocumentData } = useQuery<{
    viewedPending: number;
    totalPending: number;
  }>({
    queryKey: ["/api/user/document-requests/pending-count"],
    enabled: isAuthenticated && !isLoading,
    retry: false,
    refetchInterval: 30000, // Refetch every 30 seconds for notifications
  });

  const { data: documentRequests = [], isLoading: documentRequestsLoading } =
    useQuery<DocumentRequest[]>({
      queryKey: ["/api/user/document-requests"],
      enabled: isAuthenticated && !isLoading,
      retry: false,
      staleTime: 2 * 60 * 1000, // 2 minutes
    });

  const { data: consultations = [], isLoading: consultationsLoading } =
    useQuery<any[]>({
      queryKey: ["/api/user/consultations"],
      enabled: isAuthenticated && !isLoading,
      retry: false,
      staleTime: 2 * 60 * 1000, // 2 minutes
    });

  const unreadNoticeCount = unreadNoticeData?.count || 0;
  const unreadDocumentCount = unreadDocumentData?.count || 0;
  const pendingDocumentCount = pendingDocumentData?.viewedPending || 0;
  const totalPendingDocumentCount = pendingDocumentData?.totalPending || 0;

  useEffect(() => {
    if (profileData) {
      const userData = profileData as UserProfile;
      setUser(userData);
      // Update profile form data once when user data loads
      setProfileFormData({
        firstName: userData.firstName || "",
        lastName: userData.lastName || "",
        username: userData.username || "",
      });
    }
  }, [profileData]);

  // Navigation menu items - memoized to prevent re-renders
  const menuItems = React.useMemo(() => [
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
  ], [totalPendingDocumentCount, unreadNoticeCount]);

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
              </div>
            )}

            {/* Other tab content would go here */}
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
                        </div>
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
  );
}