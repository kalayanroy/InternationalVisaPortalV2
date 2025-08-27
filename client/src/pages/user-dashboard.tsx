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
  EyeOff,
  Menu,
  X,
  Home,
  FolderOpen,
  Download,
  ExternalLink,
  File,
  Image,
  FileType,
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
  // Document fields
  passportDocument?: string;
  academicDocuments?: string;
  testScore?: string;
  cvDocument?: string;
  sopDocument?: string;
  experienceDocument?: string;
  nationalIdDocument?: string;
  photoDocument?: string;
  birthCertificateDocument?: string;
  financialDocuments?: string;
  additionalDocuments?: string;
  additionalDocumentsMetadata?: any;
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
import websiteLogo from "@assets/logoForWebsite.png";

export default function UserDashboard() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const { toast } = useToast();
  const { user: authUser, isAuthenticated, isLoading } = useAuthState();
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (authUser) {
      setUser(authUser as UserProfile);
    }
  }, [authUser]);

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

  // Password change state
  const [passwordFormData, setPasswordFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Password reset state
  const [resetPasswordData, setResetPasswordData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const [showResetNewPassword, setShowResetNewPassword] = useState(false);
  const [showResetConfirmPassword, setShowResetConfirmPassword] =
    useState(false);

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

  const changePasswordMutation = useMutation({
    mutationFn: async (data: {
      currentPassword: string;
      newPassword: string;
    }) => {
      return await apiRequest("PUT", "/api/user/password", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Password changed successfully!",
      });
      setPasswordFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to change password",
        variant: "destructive",
      });
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: async (data: { newPassword: string }) => {
      return await apiRequest("POST", "/api/user/reset-password", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Password reset successfully!",
      });
      setResetPasswordData({
        newPassword: "",
        confirmPassword: "",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to reset password",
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

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (
      !passwordFormData.currentPassword ||
      !passwordFormData.newPassword ||
      !passwordFormData.confirmPassword
    ) {
      toast({
        title: "Error",
        description: "Please fill in all password fields",
        variant: "destructive",
      });
      return;
    }

    if (passwordFormData.newPassword.length < 6) {
      toast({
        title: "Error",
        description: "New password must be at least 6 characters long",
        variant: "destructive",
      });
      return;
    }

    if (passwordFormData.newPassword !== passwordFormData.confirmPassword) {
      toast({
        title: "Error",
        description: "New passwords do not match",
        variant: "destructive",
      });
      return;
    }

    changePasswordMutation.mutate({
      currentPassword: passwordFormData.currentPassword,
      newPassword: passwordFormData.newPassword,
    });
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!resetPasswordData.newPassword || !resetPasswordData.confirmPassword) {
      toast({
        title: "Error",
        description: "Please fill in all password reset fields",
        variant: "destructive",
      });
      return;
    }

    if (resetPasswordData.newPassword.length < 6) {
      toast({
        title: "Error",
        description: "New password must be at least 6 characters long",
        variant: "destructive",
      });
      return;
    }

    if (resetPasswordData.newPassword !== resetPasswordData.confirmPassword) {
      toast({
        title: "Error",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    resetPasswordMutation.mutate({
      newPassword: resetPasswordData.newPassword,
    });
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

  // Helper function to get document list for an application
  const getApplicationDocuments = (application: Application) => {
    const documents: { name: string; filename: string; type: string }[] = [];

    const documentFields = [
      {
        field: "passportDocument",
        name: "Passport Document",
        type: "document",
      },
      {
        field: "academicDocuments",
        name: "Academic Documents",
        type: "document",
      },

      { field: "englishTestScore", name: "Test Score", type: "document" },
      { field: "cvResume", name: "CV/Resume", type: "document" },
      {
        field: "statementOfPurpose",
        name: "Statement of purpose(SOP)",
        type: "document",
      },
      {
        field: "experienceLetters",
        name: "Experience Documents",
        type: "document",
      },
      { field: "nationalIdDoc", name: "National ID", type: "document" },
      { field: "passportPhoto", name: "Passport Photo", type: "image" },
      {
        field: "birthCertificate",
        name: "Birth Certificate",
        type: "document",
      },
      {
        field: "financialDocuments",
        name: "Financial Documents",
        type: "document",
      },
      {
        field: "additionalDocuments",
        name: "Additional Documents",
        type: "document",
      },
    ];

    documentFields.forEach(({ field, name, type }) => {
      const fieldValue = application[field as keyof Application] as string;
      if (fieldValue) {
        // Handle comma-separated filenames for multiple files
        const filenames = fieldValue
          .split(",")
          .map((f) => f.trim())
          .filter((f) => f);
        filenames.forEach((filename, index) => {
          documents.push({
            name: filenames.length > 1 ? `${name} (${index + 1})` : name,
            filename,
            type,
          });
        });
      }
    });

    // Handle additional documents with metadata
    if (application.additionalDocumentsMetadata) {
      try {
        const metadata = application.additionalDocumentsMetadata; // no JSON.parse

        if (Array.isArray(metadata)) {
          metadata.forEach((meta: any) => {
            if (meta.files && Array.isArray(meta.files)) {
              meta.files.forEach((filename: string, index: number) => {
                documents.push({
                  name: `${meta.name || meta.documentType || "Document"} (${index + 1})`,
                  filename,
                  type: "document",
                });
              });
            }
          });
        }
      } catch (error) {
        console.error("Error handling additional documents metadata:", error);
      }
    }

    return documents;
  };

  // Helper function to get file icon
  const getFileIcon = (filename: string, type: string) => {
    if (type === "image" || /\.(jpg|jpeg|png|gif)$/i.test(filename)) {
      return <Image className="h-5 w-5 text-blue-600" />;
    }
    return <FileType className="h-5 w-5 text-gray-600" />;
  };

  // Helper function to handle file download
  const handleFileDownload = async (filename: string, documentName: string) => {
    if (!authUser?.id) {
      toast({
        title: "Error",
        description: "User not authenticated",
        variant: "destructive",
      });
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `/api/files/applications/${authUser.id}/${filename}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/octet-stream",
          },
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Create blob from response
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      // Create download link
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Clean up blob URL
      window.URL.revokeObjectURL(url);

      toast({
        title: "Download Started",
        description: `Downloading ${documentName}`,
      });
    } catch (error) {
      console.error("Download failed:", error);
      toast({
        title: "Download Failed",
        description: `Failed to download ${documentName}`,
        variant: "destructive",
      });
    }
  };

  // Helper function to handle file preview
  const handleFilePreview = async (filename: string) => {
    if (!authUser?.id) {
      toast({
        title: "Error",
        description: "User not authenticated",
        variant: "destructive",
      });
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `/api/files/applications/${authUser.id}/${filename}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Create blob from response
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      // Open in new tab
      const newTab = window.open(url, "_blank");
      if (!newTab) {
        toast({
          title: "Preview Failed",
          description: "Popup blocked! Please allow popups for this site.",
          variant: "destructive",
        });
      }

      // Clean up blob URL after a delay
      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 1000);
    } catch (error) {
      console.error("Preview failed:", error);
      toast({
        title: "Preview Failed",
        description: `Failed to preview file: ${filename}`,
        variant: "destructive",
      });
    }
  };

  // Navigation menu items
  const menuItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "consultation", label: "Book Consultation", icon: Calendar },
    { id: "applications", label: "Application Status", icon: FileText },
    { id: "file-management", label: "File Management", icon: File },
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
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-5">
        <div className="flex">
          {/* Mobile Menu Overlay */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Sidebar */}
          <div
            className={`
            fixed top-[120px] left-0 z-40
    w-72 h-[calc(100vh-120px)] 
    bg-white shadow-xl
    transform transition-transform duration-300 ease-in-out
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
            lg:translate-x-0
            border-r border-gray-200
          `}
          >
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2
                    className="text-xl font-bold text-gray-900"
                    style={{
                      fontFamily:
                        "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    Welcome back!
                  </h2>
                  <p
                    className="text-sm text-gray-600 mt-1"
                    style={{
                      fontFamily:
                        "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    {user?.firstName} {user?.lastName}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setSidebarOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-140px)]">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`
                      w-full flex items-center justify-between px-4 py-3 rounded-lg text-left
                      transition-all duration-200 hover:bg-gray-50 group
                      ${
                        activeTab === item.id
                          ? "bg-teal-50 text-teal-700 border-r-4 border-teal-600"
                          : "text-gray-700 hover:text-teal-600"
                      }
                    `}
                    style={{
                      fontFamily:
                        "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon
                        className={`h-5 w-5 ${activeTab === item.id ? "text-teal-600" : "text-gray-500 group-hover:text-teal-600"}`}
                      />
                      <span className="font-medium">{item.label}</span>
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

          {/* Main Content */}
          <div
            className={`flex-1 transition-all duration-300 ${sidebarOpen ? "lg:ml-0" : "lg:ml-72"} min-h-screen bg-cover bg-center`}
            style={{
              backgroundImage: `absolute inset-0 bg-no-repeat bg-center bg-contain opacity-20 pointer-events-none, url(${websiteLogo})`,
            }}
          >
            {/* Mobile Header */}
            <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-12 pb-4">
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

            {/* Content Area */}
            <div className="p-4 lg:p-8">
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
                          className="flex items-center justify-center space-x-2 h-12 border-teal-600 text-teal-600 hover:bg-teal-50 hover:text-black transition-colors duration-200"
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
                          className="flex items-center justify-center space-x-2 h-12 border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-black transition-colors duration-200"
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

              {/* File Management Content */}
              {activeTab === "file-management" && (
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
                        File Management
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {applicationsLoading ? (
                        <div className="text-center py-8">
                          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-4"></div>
                          <p className="text-gray-600">Loading files...</p>
                        </div>
                      ) : applications.length === 0 ? (
                        <div className="text-center py-12">
                          <File className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p
                            className="text-gray-600"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            No applications with files found
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {applications.map((application: Application) => {
                            const documents =
                              getApplicationDocuments(application);
                            if (documents.length === 0) return null;

                            return (
                              <div
                                key={application.id}
                                className="border border-gray-200 rounded-lg p-6"
                              >
                                <div className="flex items-center justify-between mb-4">
                                  <div>
                                    <h3
                                      className="text-lg font-semibold text-gray-900 mb-1"
                                      style={{
                                        fontFamily:
                                          "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                      }}
                                    >
                                      {application.preferredCourse}
                                    </h3>
                                    <p
                                      className="text-sm text-gray-600"
                                      style={{
                                        fontFamily:
                                          "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                      }}
                                    >
                                      {documents.length} document
                                      {documents.length > 1 ? "s" : ""} uploaded
                                    </p>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    {getStatusIcon(application.status)}
                                    <span
                                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}
                                      style={{
                                        fontFamily:
                                          "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                      }}
                                    >
                                      {application.status
                                        .replace("_", " ")
                                        .toUpperCase()}
                                    </span>
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                  {documents.map((document, index) => (
                                    <div
                                      key={`${application.id}-${index}`}
                                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                                    >
                                      <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-start space-x-3">
                                          {getFileIcon(
                                            document.filename,
                                            document.type,
                                          )}
                                          <div>
                                            <h4
                                              className="font-medium text-gray-900 text-sm"
                                              style={{
                                                fontFamily:
                                                  "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                              }}
                                            >
                                              {document.name}
                                            </h4>
                                            <p
                                              className="text-xs text-gray-500 mt-1"
                                              style={{
                                                fontFamily:
                                                  "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                              }}
                                            >
                                              {document.filename}
                                            </p>
                                          </div>
                                        </div>
                                      </div>

                                      <div className="flex space-x-2">
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          onClick={() =>
                                            handleFilePreview(document.filename)
                                          }
                                          className="flex-1 text-xs"
                                          style={{
                                            fontFamily:
                                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                          }}
                                        >
                                          <ExternalLink className="h-3 w-3 mr-1" />
                                          Preview
                                        </Button>
                                        <Button
                                          size="sm"
                                          variant="outline"
                                          onClick={() =>
                                            handleFileDownload(
                                              document.filename,
                                              document.name,
                                            )
                                          }
                                          className="flex-1 text-xs"
                                          style={{
                                            fontFamily:
                                              "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                          }}
                                        >
                                          <Download className="h-3 w-3 mr-1" />
                                          Download
                                        </Button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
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

                        {/* Password Change Section */}
                        <div className="border-t pt-6 mt-6">
                          <h3
                            className="text-base font-medium text-gray-900 mb-4"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            Change Password
                          </h3>
                          <form
                            onSubmit={handleChangePassword}
                            className="space-y-4"
                          >
                            <div>
                              <Label
                                htmlFor="currentPassword"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                Current Password
                              </Label>
                              <div className="relative">
                                <Input
                                  id="currentPassword"
                                  type={
                                    showCurrentPassword ? "text" : "password"
                                  }
                                  value={passwordFormData.currentPassword}
                                  onChange={(e) =>
                                    setPasswordFormData({
                                      ...passwordFormData,
                                      currentPassword: e.target.value,
                                    })
                                  }
                                  className="pr-10"
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                  onClick={() =>
                                    setShowCurrentPassword(!showCurrentPassword)
                                  }
                                >
                                  {showCurrentPassword ? (
                                    <EyeOff className="h-4 w-4 text-gray-400" />
                                  ) : (
                                    <Eye className="h-4 w-4 text-gray-400" />
                                  )}
                                </Button>
                              </div>
                            </div>
                            <div>
                              <Label
                                htmlFor="newPassword"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                New Password
                              </Label>
                              <div className="relative">
                                <Input
                                  id="newPassword"
                                  type={showNewPassword ? "text" : "password"}
                                  value={passwordFormData.newPassword}
                                  onChange={(e) =>
                                    setPasswordFormData({
                                      ...passwordFormData,
                                      newPassword: e.target.value,
                                    })
                                  }
                                  className="pr-10"
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                  onClick={() =>
                                    setShowNewPassword(!showNewPassword)
                                  }
                                >
                                  {showNewPassword ? (
                                    <EyeOff className="h-4 w-4 text-gray-400" />
                                  ) : (
                                    <Eye className="h-4 w-4 text-gray-400" />
                                  )}
                                </Button>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                Password must be at least 6 characters long
                              </p>
                            </div>
                            <div>
                              <Label
                                htmlFor="confirmPassword"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                Confirm New Password
                              </Label>
                              <div className="relative">
                                <Input
                                  id="confirmPassword"
                                  type={
                                    showConfirmPassword ? "text" : "password"
                                  }
                                  value={passwordFormData.confirmPassword}
                                  onChange={(e) =>
                                    setPasswordFormData({
                                      ...passwordFormData,
                                      confirmPassword: e.target.value,
                                    })
                                  }
                                  className="pr-10"
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                  onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                  }
                                >
                                  {showConfirmPassword ? (
                                    <EyeOff className="h-4 w-4 text-gray-400" />
                                  ) : (
                                    <Eye className="h-4 w-4 text-gray-400" />
                                  )}
                                </Button>
                              </div>
                            </div>
                            <Button
                              type="submit"
                              disabled={changePasswordMutation.isPending}
                              className="bg-orange-600 hover:bg-orange-700 text-white"
                              style={{
                                fontFamily:
                                  "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                              }}
                            >
                              {changePasswordMutation.isPending
                                ? "Changing Password..."
                                : "Change Password"}
                            </Button>
                          </form>
                        </div>

                        {/* Password Reset Section */}
                        {/*<div className="border-t pt-6 mt-6">
                          <h3
                            className="text-base font-medium text-gray-900 mb-2"
                            style={{
                              fontFamily:
                                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            Reset Password
                          </h3>
                          <p className="text-sm text-gray-600 mb-4">
                            Reset your password without needing your current password. Use this if you've forgotten your current password.
                          </p>
                          <form onSubmit={handleResetPassword} className="space-y-4">
                            <div>
                              <Label
                                htmlFor="resetNewPassword"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                New Password
                              </Label>
                              <div className="relative">
                                <Input
                                  id="resetNewPassword"
                                  type={showResetNewPassword ? "text" : "password"}
                                  value={resetPasswordData.newPassword}
                                  onChange={(e) =>
                                    setResetPasswordData({
                                      ...resetPasswordData,
                                      newPassword: e.target.value,
                                    })
                                  }
                                  className="pr-10"
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                  onClick={() => setShowResetNewPassword(!showResetNewPassword)}
                                >
                                  {showResetNewPassword ? (
                                    <EyeOff className="h-4 w-4 text-gray-400" />
                                  ) : (
                                    <Eye className="h-4 w-4 text-gray-400" />
                                  )}
                                </Button>
                              </div>
                              <p className="text-xs text-gray-500 mt-1">
                                Password must be at least 6 characters long
                              </p>
                            </div>
                            <div>
                              <Label
                                htmlFor="resetConfirmPassword"
                                style={{
                                  fontFamily:
                                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                                }}
                              >
                                Confirm New Password
                              </Label>
                              <div className="relative">
                                <Input
                                  id="resetConfirmPassword"
                                  type={showResetConfirmPassword ? "text" : "password"}
                                  value={resetPasswordData.confirmPassword}
                                  onChange={(e) =>
                                    setResetPasswordData({
                                      ...resetPasswordData,
                                      confirmPassword: e.target.value,
                                    })
                                  }
                                  className="pr-10"
                                />
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                                  onClick={() => setShowResetConfirmPassword(!showResetConfirmPassword)}
                                >
                                  {showResetConfirmPassword ? (
                                    <EyeOff className="h-4 w-4 text-gray-400" />
                                  ) : (
                                    <Eye className="h-4 w-4 text-gray-400" />
                                  )}
                                </Button>
                              </div>
                            </div>
                            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
                              <p className="text-sm text-yellow-800">
                                <strong>Warning:</strong> This will reset your password immediately without requiring your current password. Make sure you remember the new password.
                              </p>
                            </div>
                            <Button
                              type="submit"
                              disabled={resetPasswordMutation.isPending}
                              className="bg-red-600 hover:bg-red-700 text-white"
                              style={{
                                fontFamily:
                                  "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                              }}
                            >
                              {resetPasswordMutation.isPending
                                ? "Resetting Password..."
                                : "Reset Password"}
                            </Button>
                          </form>
                        </div>*/}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
