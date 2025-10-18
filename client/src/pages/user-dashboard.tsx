import React, { useState } from "react";
import { useAuthState } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { apiRequest } from "@/lib/queryClient";
import {
  Home,
  Users,
  FileText,
  MessageSquare,
  User,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  Settings,
  BarChart3,
  TrendingUp,
  Plus,
  Eye,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  Download,
  XCircle,
  Calendar,
  Send,
  Upload,
  File,
  Check,
  Mail,
  MessageCircle,
  RefreshCw,
  AlertCircle,
  Book,
  ExternalLink,
  Server,
  Save,
} from "lucide-react";
import type {
  StudentApplication,
  User as UserType,
  Notification,
  DocumentMessage,
  EnglishBookApplication,
  ChatConversation,
  ChatMessage,
  DocumentRequest,
} from "@shared/schema";
interface Notice {
  id: number;
  title: string;
  message: string;
  type: "info" | "warning" | "success";
  createdAt: string;
  isRead: boolean;
}

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const UserDashboard = () => {
  const [activeMenu, setActiveMenu] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [selectedResourceId, setSelectedResourceId] = useState(null);
  const { user, isAuthenticated, isAdmin, isLoading } = useAuthState();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedApplication, setSelectedApplication] =
    useState<StudentApplication | null>(null);
  const [statusUpdateData, setStatusUpdateData] = useState({
    status: "",
    message: "",
  });

  const [documentRequestFiles, setDocumentRequestFiles] = useState<{
    [key: number]: File[];
  }>({});
  const [documentRequestMessages, setDocumentRequestMessages] = useState<{
    [key: number]: string;
  }>({});

  // Profile settings state
  const [profileFormData, setProfileFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    username: user?.username || "",
  });

  const [passwordFormData, setPasswordFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [emailFormData, setEmailFormData] = useState({
    newEmail: user?.email || "",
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
  // Chat Communication States
  const [selectedConversation, setSelectedConversation] =
    useState<ChatConversation | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [chatSearchTerm, setChatSearchTerm] = useState("");

  const documentFields = [
    { key: "passportDocument", label: "Passport Document" },
    { key: "academicDocuments", label: "Academic Documents" },
    { key: "cvResume", label: "CV/Resume" },
    { key: "statementOfPurpose", label: "Statement of Purpose" },
    { key: "experienceLetters", label: "Experience Letters" },
    { key: "englishTestScore", label: "English Test Score" },
    { key: "nationalIdDoc", label: "National ID Document" },
    { key: "passportPhoto", label: "Passport Photo" },
    { key: "birthCertificate", label: "Birth Certificate" },
    { key: "financialDocuments", label: "Financial Documents" },
    { key: "additionalDocuments", label: "Additional Documents" },
  ];

  // Get user consultations
  const { data: consultations = [], isLoading: consultationsLoading } =
    useQuery<any[]>({
      queryKey: ["/api/user/consultations"],
      retry: false,
    });
  console.log("Consultations:", consultations);
  // User resource requests data
  const [userResourceRequests, setUserResourceRequests] = useState({
    1: [
      {
        id: 1,
        title: "User Manual Guide",
        category: "Documentation",
        requestDate: "2024-03-15",
        status: "Pending",
        priority: "High",
        description: "Complete user guide for system navigation",
      },
      {
        id: 2,
        title: "API Documentation",
        category: "Technical",
        requestDate: "2024-03-14",
        status: "Approved",
        priority: "Medium",
        description: "REST API documentation with examples",
      },
      {
        id: 3,
        title: "Training Materials",
        category: "Training",
        requestDate: "2024-03-13",
        status: "Completed",
        priority: "Low",
        description: "Video tutorials and exercises",
      },
    ],
    4: [
      {
        id: 4,
        title: "Quick Start Guide",
        category: "Documentation",
        requestDate: "2024-03-16",
        status: "Pending",
        priority: "High",
        description: "Getting started guide for new users",
      },
      {
        id: 5,
        title: "Privacy Policy Update",
        category: "Legal",
        requestDate: "2024-03-15",
        status: "Approved",
        priority: "Medium",
        description: "Updated privacy policy document",
      },
      {
        id: 6,
        title: "Best Practices Manual",
        category: "Training",
        requestDate: "2024-03-12",
        status: "Completed",
        priority: "Medium",
        description: "Industry best practices guide",
      },
    ],
  });
  // Fetch all general inquiries for admin management
  const { data: generalInquiries = [], isLoading: inquiriesLoading } = useQuery<
    any[]
  >({
    queryKey: ["/api/general-inquiries"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch English book applications for admin management
  const { data: englishBookApplications = [] } = useQuery<any[]>({
    queryKey: ["/api/english-book-applications"],
    enabled: isAuthenticated && isAdmin,
  });

  // Get notices
  const { data: notices = [], isLoading: noticesLoading } = useQuery<Notice[]>({
    queryKey: ["/api/user/notices"],
    retry: false,
  });

  // Fetch all student applications
  const { data: applications = [], isLoading: applicationsLoading } = useQuery<
    StudentApplication[]
  >({
    queryKey: ["/api/admin/applications"],
    enabled: isAuthenticated && isAdmin,
  });

  const { data: studentDataApplication, isLoading: studentLoadingApplication } =
    useQuery<StudentApplication[]>({
      queryKey: [`/api/student-applications-user/${user?.id}`],
      //enabled:user?.id,
    });
  //console.log("Student Applications:", studentDataApplication);

  // Fetch 482 visa applications for the user
  const { data: visa482Response, isLoading: visa482Loading } =
    useQuery<{ success: boolean; applications: any[] }>({
      queryKey: ["/api/visa482/applications"],
      enabled: !!user?.id && !isAdmin,
    });
  
  // Fetch all 482 visa applications for admin
  const { data: adminVisa482Response, isLoading: adminVisa482Loading } =
    useQuery<{ success: boolean; applications: any[] }>({
      queryKey: ["/api/admin/visa482/applications"],
      enabled: isAuthenticated && isAdmin,
    });
  
  const visa482Applications = isAdmin 
    ? (adminVisa482Response?.applications || [])
    : (visa482Response?.applications || []);

  // Fetch 407 visa applications for the user
  const { data: visa407Response, isLoading: visa407Loading } =
    useQuery<{ success: boolean; applications: any[] }>({
      queryKey: ["/api/visa407/applications"],
      enabled: !!user?.id && !isAdmin,
    });
  
  // Fetch all 407 visa applications for admin
  const { data: adminVisa407Response, isLoading: adminVisa407Loading } =
    useQuery<{ success: boolean; applications: any[] }>({
      queryKey: ["/api/admin/visa407/applications"],
      enabled: isAuthenticated && isAdmin,
    });
  
  const visa407Applications = isAdmin 
    ? (adminVisa407Response?.applications || [])
    : (visa407Response?.applications || []);

  //id

  // Fetch chat conversations for admin management
  const { data: chatConversations = [], isLoading: conversationsLoading } =
    useQuery<ChatConversation[]>({
      queryKey: ["/api/admin/chat/conversations"],
      //enabled: user?.id,
    });
  //console.log("Chat Conversations:", chatConversations);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { logout } = useAuthState();

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  // Admin Dashboard Sidebar Menu Items
  const menuItems = [
    { id: "home", icon: Home, label: "Home", badge: null },
    {
      id: "applications",
      icon: FileText,
      label: "Applications",
      badge: studentDataApplication?.length,
    },
    {
      id: "visa482",
      icon: FileText,
      label: "482 Visa Applications",
      badge: visa482Applications?.length,
    },
    {
      id: "visa407",
      icon: FileText,
      label: "407 Visa Applications",
      badge: visa407Applications?.length,
    },
    {
      id: "Communication",
      icon: MessageSquare,
      label: "Communication",
      badge: null,
    },
    {
      id: "Consultation",
      icon: Book,
      label: "Book Consultation",
      badge: null,
    },
    {
      id: "Document Requests",
      icon: File,
      label: "Document Requests",
      badge: null,
    },
    {
      id: "Notices",
      icon: Bell,
      label: "Notices",
      badge: notices.filter((notice: Notice) => !notice.isRead).length,
    },
    { id: "Resources", icon: Server, label: "Resources", badge: null },
    { id: "profile", icon: User, label: "Profile", badge: null },
  ];

  const stats = [
    {
      title: "Total Applications",
      value: studentDataApplication?.length,
      color: "bg-blue-500",
    },
    {
      title: "Pending Applications",
      value: studentDataApplication?.filter(
        (app: StudentApplication) => app.status === "pending",
      ).length,
      color: "bg-green-500",
    },
    {
      title: "Approved Applications",
      value: studentDataApplication?.filter(
        (app: StudentApplication) => app.status === "approved",
      ).length,
      color: "bg-purple-500",
    },
    {
      title: "Unread Notices",
      value: notices.filter((notice: Notice) => !notice.isRead).length,
      color: "bg-orange-500",
    },
  ];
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

  const recentActivity = [
    //{
    //  user: "John Doe",
    //  action: "Applied for consultation",
    //  time: "2 mins ago",
    //},
    //{ user: "Sarah Khan", action: "Updated profile", time: "5 mins ago" },
    //{ user: "Ahmed Ali", action: "Submitted application", time: "10 mins ago" },
    //{
    //  user: "Maria Garcia",
    //  action: "Scheduled consultation",
    //  time: "15 mins ago",
    //},
  ];
  // Chat state management
  const { data: conversationData, isLoading: conversationLoading } = useQuery<{
    success: boolean;
    conversation: ChatConversation | null;
  }>({
    queryKey: ["/api/chat/conversation"],
    retry: false,
  });
  const conversationId = conversationData?.conversation?.id;

  // Send message mutation (after conversation query)
  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: {
      conversationId?: number;
      message: string;
    }) => {
      return await apiRequest("POST", "/api/chat/messages", messageData);
    },
    onSuccess: (_, variables) => {
      setNewMessage("");
      refetchMessages();
      queryClient.invalidateQueries({ queryKey: ["/api/chat/conversation"] });
      queryClient.invalidateQueries({
        queryKey: ["/api/chat/messages", variables.conversationId],
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
    },
  });
  // Book consultation mutation
  const [consultationForm, setConsultationForm] = useState({
    preferredDate: "",
    preferredTime: "",
    consultationType: "general",
    message: "",
  });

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

  // Book consultation mutation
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

  // Fetch chat messages for user conversation
  const {
    data: chatMessages = [],
    isLoading: messagesLoading,
    refetch: refetchMessages,
  } = useQuery<ChatMessage[]>({
    queryKey: ["/api/chat/messages", conversationId],
    queryFn: async () => {
      if (!conversationId) return [];
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/chat/messages/${conversationId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to fetch messages");
      }
      const data = await response.json();
      return data.success ? data.messages : [];
    },
    enabled: Boolean(isAuthenticated && conversationId),
    refetchInterval: 3000, // Poll every 3 seconds for basic real-time updates
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) {
      toast({
        title: "Error",
        description: "Please enter a message",
        variant: "destructive",
      });
      return;
    }

    sendMessageMutation.mutate({
      conversationId: conversationId,
      message: newMessage.trim(),
    });
  };

  // Get unread notice count
  const { data: unreadNoticeData } = useQuery<{ count: number }>({
    queryKey: ["/api/user/notices/unread-count"],
    retry: false,
  });

  const unreadNoticeCount = unreadNoticeData?.count || 0;

  // Get unread document requests count
  const { data: unreadDocumentData } = useQuery<{ count: number }>({
    queryKey: ["/api/user/document-requests/unread-count"],
    retry: false,
  });

  const unreadDocumentCount = unreadDocumentData?.count || 0;

  // Get pending document requests count (viewed but not uploaded)
  const { data: pendingDocumentData } = useQuery<{
    viewedPending: number;
    totalPending: number;
  }>({
    queryKey: ["/api/user/document-requests/pending-count"],
    retry: false,
  });

  const pendingDocumentCount = pendingDocumentData?.viewedPending || 0;
  const totalPendingDocumentCount = pendingDocumentData?.totalPending || 0;

  // Get document requests
  const { data: documentRequests = [], isLoading: documentRequestsLoading } =
    useQuery<DocumentRequest[]>({
      queryKey: ["/api/user/document-requests"],
      retry: false,
    });

  // Mark document request as read mutation
  const markDocumentAsReadMutation = useMutation({
    mutationFn: async (messageId: number) => {
      return await apiRequest(
        "POST",
        `/api/user/document-requests/${messageId}/mark-read`,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["/api/user/document-requests"],
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/user/document-requests/unread-count"],
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/user/document-requests/pending-count"],
      });
    },
  });

  // Mark all document requests as read mutation
  const markAllDocumentRequestsAsReadMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest(
        "POST",
        "/api/user/document-requests/mark-all-read",
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["/api/user/document-requests"],
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/user/document-requests/unread-count"],
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/user/document-requests/pending-count"],
      });
      toast({
        title: "Success",
        description: "All document requests marked as read",
      });
    },
  });

  // Upload documents for document request mutation
  const uploadDocumentRequestMutation = useMutation({
    mutationFn: async ({
      requestId,
      files,
      message,
    }: {
      requestId: number;
      files: File[];
      message: string;
    }) => {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      files.forEach((file) => {
        formData.append("documents", file);
      });
      formData.append("message", message);

      const response = await fetch(
        `/api/user/document-requests/${requestId}/upload`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to upload documents");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Documents uploaded successfully!",
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/user/document-requests"],
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/user/document-requests/pending-count"],
      });
      setDocumentRequestFiles({});
      setDocumentRequestMessages({});
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to upload documents",
        variant: "destructive",
      });
    },
  });

  // Mark all notices as read mutation
  const markAllNoticesAsReadMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/user/notices/mark-all-read");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user/notices"] });
      queryClient.invalidateQueries({
        queryKey: ["/api/user/notices/unread-count"],
      });
      toast({
        title: "Success",
        description: "All notices marked as read",
      });
    },
  });

  // Mark notice as read mutation
  const markNoticeAsReadMutation = useMutation({
    mutationFn: async (noticeId: number) => {
      console.log("Calling API to mark notice as read:", noticeId);
      return await apiRequest(
        "POST",
        `/api/user/notices/${noticeId}/mark-read`,
      );
    },
    onSuccess: (data, noticeId) => {
      console.log("Successfully marked notice as read:", noticeId);
      queryClient.invalidateQueries({ queryKey: ["/api/user/notices"] });
      queryClient.invalidateQueries({
        queryKey: ["/api/user/notices/unread-count"],
      });
    },
    onError: (error, noticeId) => {
      console.error("Error marking notice as read:", error, noticeId);
      toast({
        title: "Error",
        description: "Failed to mark notice as read",
        variant: "destructive",
      });
    },
  });

  // Enhanced profile management mutations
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

  const updateEmailMutation = useMutation({
    mutationFn: async (data: { newEmail: string }) => {
      return await apiRequest("PUT", "/api/user/email", data);
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Email updated successfully!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update email",
        variant: "destructive",
      });
    },
  });

  // Update 482 visa application status (admin only)
  const updateVisa482StatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      return await apiRequest("PATCH", `/api/visa482/applications/${id}`, { status });
    },
    onSuccess: () => {
      toast({
        title: "Status Updated",
        description: "Application status has been updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/visa482/applications"] });
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update application status",
        variant: "destructive",
      });
    },
  });

  // Update 407 visa application status (admin only)
  const updateVisa407StatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      return await apiRequest("PATCH", `/api/visa407/applications/${id}`, { status });
    },
    onSuccess: () => {
      toast({
        title: "Status Updated",
        description: "Application status has been updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/visa407/applications"] });
      queryClient.invalidateQueries({ queryKey: ["/api/visa407/applications"] });
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update application status",
        variant: "destructive",
      });
    },
  });

  const renderContent = () => {
    if (selectedUserId && activeMenu === "users") {
    }

    switch (activeMenu) {
      case "home":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        {stat.title}
                      </p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">
                        {stat.value}
                      </p>
                    </div>
                    <div
                      className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}
                    >
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Analytics Overview
              </h3>
              <div className="h-64 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">
                    Chart visualization would go here
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {activity.user.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.user}
                      </p>
                      <p className="text-sm text-gray-500">{activity.action}</p>
                    </div>
                    <span className="text-xs text-gray-400">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "applications":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Applications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {studentDataApplication?.map(
                (application: StudentApplication) => (
                  <div
                    key={application.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {application.preferredCourse}
                    </h3>
                    <div className="flex items-center text-sm text-gray-600 space-x-4">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{application.preferredCountries}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>
                          Applied on{" "}
                          {new Date(application.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <Badge className={getStatusColor(application.status)}>
                        {getStatusIcon(application.status)}
                        <span className="ml-1 capitalize">
                          {application.status}
                        </span>
                      </Badge>
                      <div className="flex items-center gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setSelectedApplication(application)
                              }
                            >
                              <Eye className="h-4 w-4" />
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>
                                Application Details - {application.fullName}
                              </DialogTitle>
                              <DialogDescription>
                                Complete application information and uploaded
                                documents
                              </DialogDescription>
                            </DialogHeader>
                            {selectedApplication && (
                              <ApplicationDetailsView
                                application={selectedApplication}
                              />
                            )}
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                ),
              )}
            </div>
          </div>
        );
      case "visa482":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {isAdmin ? "All 482 Visa Applications (Admin View)" : "482 Visa Applications (Skills in Demand)"}
            </h2>
            {(visa482Loading || adminVisa482Loading) ? (
              <div className="text-center py-8">Loading applications...</div>
            ) : visa482Applications.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg">No 482 visa applications yet</p>
                <p className="text-sm mt-2">
                  Visit the Skills in Demand Visa page to start your application
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visa482Applications.map((application: any) => (
                  <div
                    key={application.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {application.firstName} {application.lastName}
                    </h3>
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <FileText className="h-4 w-4 mr-2" />
                        <span>{application.visaStream || 'Not specified'}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>
                          Applied on{" "}
                          {new Date(application.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <Badge className={getStatusColor(application.status)}>
                        {getStatusIcon(application.status)}
                        <span className="ml-1 capitalize">
                          {application.status}
                        </span>
                      </Badge>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" data-testid={`button-view-482-${application.id}`}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>
                              482 Visa Application - {application.firstName} {application.lastName}
                            </DialogTitle>
                            <DialogDescription>
                              Complete application information
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-6 mt-4">
                            {/* Personal Information */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-gray-600">Full Name</Label>
                                  <p className="font-medium">{application.firstName} {application.lastName}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Email</Label>
                                  <p className="font-medium">{application.email}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Phone</Label>
                                  <p className="font-medium">{application.phone}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Date of Birth</Label>
                                  <p className="font-medium">{application.dateOfBirth ? new Date(application.dateOfBirth).toLocaleDateString() : 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Nationality</Label>
                                  <p className="font-medium">{application.nationality}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Passport Number</Label>
                                  <p className="font-medium">{application.passportNumber}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Passport Expiry</Label>
                                  <p className="font-medium">{application.passportExpiry ? new Date(application.passportExpiry).toLocaleDateString() : 'N/A'}</p>
                                </div>
                                <div className="col-span-2">
                                  <Label className="text-gray-600">Current Address</Label>
                                  <p className="font-medium">{application.currentAddress}</p>
                                </div>
                              </div>
                            </div>

                            {/* Employment Information */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">Employment Information</h3>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-gray-600">Visa Stream</Label>
                                  <p className="font-medium">{application.visaStream || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Employer Name</Label>
                                  <p className="font-medium">{application.employerName || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Employer ABN</Label>
                                  <p className="font-medium">{application.employerAbn || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Job Title</Label>
                                  <p className="font-medium">{application.jobTitle || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Occupation Code</Label>
                                  <p className="font-medium">{application.occupationCode || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Annual Salary</Label>
                                  <p className="font-medium">{application.annualSalary ? `$${application.annualSalary}` : 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Employment Start Date</Label>
                                  <p className="font-medium">{application.employmentStartDate ? new Date(application.employmentStartDate).toLocaleDateString() : 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Job Location</Label>
                                  <p className="font-medium">{application.jobLocation || 'N/A'}</p>
                                </div>
                              </div>
                            </div>

                            {/* English Language Test */}
                            {application.hasEnglishTest && (
                              <div>
                                <h3 className="text-lg font-semibold mb-3">English Language Test</h3>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-gray-600">Test Type</Label>
                                    <p className="font-medium">{application.testType || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Test Date</Label>
                                    <p className="font-medium">{application.testDate ? new Date(application.testDate).toLocaleDateString() : 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Overall Score</Label>
                                    <p className="font-medium">{application.overallScore || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Listening</Label>
                                    <p className="font-medium">{application.listeningScore || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Reading</Label>
                                    <p className="font-medium">{application.readingScore || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Writing</Label>
                                    <p className="font-medium">{application.writingScore || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Speaking</Label>
                                    <p className="font-medium">{application.speakingScore || 'N/A'}</p>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Additional Information */}
                            {application.additionalInfo && (
                              <div>
                                <h3 className="text-lg font-semibold mb-3">Additional Information</h3>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                  <p className="text-gray-700">{application.additionalInfo}</p>
                                </div>
                              </div>
                            )}

                            {/* Application Status */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">Application Status</h3>
                              <div className="flex items-center gap-4">
                                <Badge className={getStatusColor(application.status)}>
                                  {getStatusIcon(application.status)}
                                  <span className="ml-1 capitalize">{application.status}</span>
                                </Badge>
                                {isAdmin && (
                                  <div className="flex items-center gap-2">
                                    <Select
                                      value={application.status}
                                      onValueChange={(value) => {
                                        updateVisa482StatusMutation.mutate({ id: application.id, status: value });
                                      }}
                                    >
                                      <SelectTrigger className="w-[180px]" data-testid={`select-status-${application.id}`}>
                                        <SelectValue placeholder="Update status" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="under_review">Under Review</SelectItem>
                                        <SelectItem value="approved">Approved</SelectItem>
                                        <SelectItem value="rejected">Rejected</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case "visa407":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {isAdmin ? "All 407 Visa Applications (Admin View)" : "407 Visa Applications (Training Visa)"}
            </h2>
            {(visa407Loading || adminVisa407Loading) ? (
              <div className="text-center py-8">Loading applications...</div>
            ) : visa407Applications.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg">No 407 visa applications yet</p>
                <p className="text-sm mt-2">
                  Visit the Training Visa page to start your application
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visa407Applications.map((application: any) => (
                  <div
                    key={application.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {application.firstName} {application.lastName}
                    </h3>
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <FileText className="h-4 w-4 mr-2" />
                        <span>{application.trainingProgramName || 'Not specified'}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2" />
                        <span>
                          Applied on{" "}
                          {new Date(application.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <Badge className={getStatusColor(application.status)}>
                        {getStatusIcon(application.status)}
                        <span className="ml-1 capitalize">
                          {application.status}
                        </span>
                      </Badge>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" data-testid={`button-view-407-${application.id}`}>
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>
                              407 Training Visa Application - {application.firstName} {application.lastName}
                            </DialogTitle>
                            <DialogDescription>
                              Complete application information
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-6 mt-4">
                            {/* Personal Information */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-gray-600">Full Name</Label>
                                  <p className="font-medium">{application.firstName} {application.lastName}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Email</Label>
                                  <p className="font-medium">{application.email}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Phone</Label>
                                  <p className="font-medium">{application.phone}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Date of Birth</Label>
                                  <p className="font-medium">{application.dateOfBirth ? new Date(application.dateOfBirth).toLocaleDateString() : 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Nationality</Label>
                                  <p className="font-medium">{application.nationality}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Passport Number</Label>
                                  <p className="font-medium">{application.passportNumber}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Passport Expiry</Label>
                                  <p className="font-medium">{application.passportExpiry ? new Date(application.passportExpiry).toLocaleDateString() : 'N/A'}</p>
                                </div>
                                <div className="col-span-2">
                                  <Label className="text-gray-600">Current Address</Label>
                                  <p className="font-medium">{application.currentAddress}</p>
                                </div>
                              </div>
                            </div>

                            {/* Training Program Information */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">Training Program Information</h3>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="col-span-2">
                                  <Label className="text-gray-600">Training Program Name</Label>
                                  <p className="font-medium">{application.trainingProgramName || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Training Field</Label>
                                  <p className="font-medium">{application.trainingField || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Duration (months)</Label>
                                  <p className="font-medium">{application.trainingDuration || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Start Date</Label>
                                  <p className="font-medium">{application.trainingStartDate ? new Date(application.trainingStartDate).toLocaleDateString() : 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">End Date</Label>
                                  <p className="font-medium">{application.trainingEndDate ? new Date(application.trainingEndDate).toLocaleDateString() : 'N/A'}</p>
                                </div>
                                {application.programObjectives && (
                                  <div className="col-span-2">
                                    <Label className="text-gray-600">Program Objectives</Label>
                                    <p className="font-medium">{application.programObjectives}</p>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Sponsor Information */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">Sponsor/Host Organization Information</h3>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-gray-600">Sponsor Name</Label>
                                  <p className="font-medium">{application.sponsorName || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Sponsor ABN</Label>
                                  <p className="font-medium">{application.sponsorABN || 'N/A'}</p>
                                </div>
                                <div className="col-span-2">
                                  <Label className="text-gray-600">Sponsor Address</Label>
                                  <p className="font-medium">{application.sponsorAddress || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Contact Person</Label>
                                  <p className="font-medium">{application.sponsorContactPerson || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Contact Email</Label>
                                  <p className="font-medium">{application.sponsorContactEmail || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Contact Phone</Label>
                                  <p className="font-medium">{application.sponsorContactPhone || 'N/A'}</p>
                                </div>
                              </div>
                            </div>

                            {/* Current Background */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">Current Background</h3>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-gray-600">Current Occupation</Label>
                                  <p className="font-medium">{application.currentOccupation || 'N/A'}</p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Current Employer</Label>
                                  <p className="font-medium">{application.currentEmployer || 'N/A'}</p>
                                </div>
                                <div className="col-span-2">
                                  <Label className="text-gray-600">Highest Qualification</Label>
                                  <p className="font-medium">{application.highestQualification || 'N/A'}</p>
                                </div>
                              </div>
                            </div>

                            {/* English Language Test */}
                            {application.hasEnglishTest && (
                              <div>
                                <h3 className="text-lg font-semibold mb-3">English Language Test</h3>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-gray-600">Test Type</Label>
                                    <p className="font-medium">{application.testType || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Test Date</Label>
                                    <p className="font-medium">{application.testDate ? new Date(application.testDate).toLocaleDateString() : 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Overall Score</Label>
                                    <p className="font-medium">{application.overallScore || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Listening</Label>
                                    <p className="font-medium">{application.listeningScore || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Reading</Label>
                                    <p className="font-medium">{application.readingScore || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Writing</Label>
                                    <p className="font-medium">{application.writingScore || 'N/A'}</p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">Speaking</Label>
                                    <p className="font-medium">{application.speakingScore || 'N/A'}</p>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Additional Information */}
                            {application.additionalInfo && (
                              <div>
                                <h3 className="text-lg font-semibold mb-3">Additional Information</h3>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                  <p className="text-gray-700">{application.additionalInfo}</p>
                                </div>
                              </div>
                            )}

                            {/* Application Status */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">Application Status</h3>
                              <div className="flex items-center gap-4">
                                <Badge className={getStatusColor(application.status)}>
                                  {getStatusIcon(application.status)}
                                  <span className="ml-1 capitalize">{application.status}</span>
                                </Badge>
                                {isAdmin && (
                                  <div className="flex items-center gap-2">
                                    <Select
                                      value={application.status}
                                      onValueChange={(value) => {
                                        updateVisa407StatusMutation.mutate({ id: application.id, status: value });
                                      }}
                                    >
                                      <SelectTrigger className="w-[180px]" data-testid={`select-status-407-${application.id}`}>
                                        <SelectValue placeholder="Update status" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="pending">Pending</SelectItem>
                                        <SelectItem value="under_review">Under Review</SelectItem>
                                        <SelectItem value="approved">Approved</SelectItem>
                                        <SelectItem value="rejected">Rejected</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      case "Inquiries":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              General Inquiries
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {generalInquiries.map((inquiry: any) => (
                <div
                  key={inquiry}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Interest #{inquiry.countryOfInterest}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Submitted by #{inquiry.fullName}
                  </p>
                  <p className="text-sm text-gray-600 mb-3">
                    Contact NO: {inquiry.mobile}
                  </p>
                  <div className="flex justify-between items-center">
                    <Badge
                      variant={
                        inquiry.status === "new"
                          ? "default"
                          : inquiry.status === "contacted"
                            ? "secondary"
                            : inquiry.status === "in_progress"
                              ? "outline"
                              : "destructive"
                      }
                    >
                      {inquiry.status}
                    </Badge>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Inquiry Details</DialogTitle>
                            <DialogDescription>
                              View and manage this general inquiry
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label className="text-sm font-medium text-gray-700">
                                  Full Name
                                </Label>
                                <p className="text-sm text-gray-900">
                                  {inquiry.fullName}
                                </p>
                              </div>
                              <div>
                                <Label className="text-sm font-medium text-gray-700">
                                  Email
                                </Label>
                                <p className="text-sm text-gray-900">
                                  {inquiry.email}
                                </p>
                              </div>
                              <div>
                                <Label className="text-sm font-medium text-gray-700">
                                  Mobile
                                </Label>
                                <p className="text-sm text-gray-900">
                                  {inquiry.mobile}
                                </p>
                              </div>
                              <div>
                                <Label className="text-sm font-medium text-gray-700">
                                  Country of Interest
                                </Label>
                                <p className="text-sm text-gray-900">
                                  {inquiry.countryOfInterest}
                                </p>
                              </div>
                            </div>

                            {inquiry.message && (
                              <div>
                                <Label className="text-sm font-medium text-gray-700">
                                  Message
                                </Label>
                                <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                                  {inquiry.message}
                                </p>
                              </div>
                            )}

                            <div className="bg-blue-50 p-4 rounded-lg">
                              <Label className="text-sm font-medium text-blue-800">
                                Auto-generated Credentials
                              </Label>
                              <div className="mt-2 space-y-2">
                                <div>
                                  <span className="text-xs text-blue-600">
                                    Username:
                                  </span>
                                  <p className="font-mono text-sm text-blue-800">
                                    {inquiry.generatedUsername}
                                  </p>
                                </div>
                                <div>
                                  <span className="text-xs text-blue-600">
                                    Password:
                                  </span>
                                  <p className="font-mono text-sm text-blue-800">
                                    {inquiry.generatedPassword}
                                  </p>
                                </div>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label className="text-sm font-medium text-gray-700">
                                  Current Status
                                </Label>
                                <p className="text-sm text-gray-900 capitalize">
                                  {inquiry.status}
                                </p>
                              </div>
                              <div>
                                <Label className="text-sm font-medium text-gray-700">
                                  Submitted
                                </Label>
                                <p className="text-sm text-gray-900">
                                  {format(
                                    new Date(inquiry.createdAt),
                                    "MMMM dd, yyyy 'at' h:mm a",
                                  )}
                                </p>
                              </div>
                            </div>

                            {inquiry.notes && (
                              <div>
                                <Label className="text-sm font-medium text-gray-700">
                                  Internal Notes
                                </Label>
                                <p className="text-sm text-gray-900 bg-yellow-50 p-3 rounded-lg">
                                  {inquiry.notes}
                                </p>
                              </div>
                            )}

                            <div className="flex justify-end gap-2 pt-4 border-t">
                              <Button
                                variant="outline"
                                className="text-blue-600 border-blue-600 hover:bg-blue-50"
                              >
                                <Mail className="h-4 w-4 mr-1" />
                                Contact Student
                              </Button>
                              <Select defaultValue={inquiry.status}>
                                <SelectTrigger className="w-40">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="new">New</SelectItem>
                                  <SelectItem value="contacted">
                                    Contacted
                                  </SelectItem>
                                  <SelectItem value="in_progress">
                                    In Progress
                                  </SelectItem>
                                  <SelectItem value="completed">
                                    Completed
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              ))}
              ;
            </div>
          </div>
        );
      case "Notices":
        return (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="h-5 w-5" />
                  <span>Notice Board</span>
                  {unreadNoticeCount > 0 && (
                    <Badge className="bg-red-500 text-white">
                      {unreadNoticeCount} unread
                    </Badge>
                  )}
                </CardTitle>
                {unreadNoticeCount > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => markAllNoticesAsReadMutation.mutate()}
                    disabled={markAllNoticesAsReadMutation.isPending}
                  >
                    Mark All as Read
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {noticesLoading ? (
                <div className="text-center py-8">Loading notices...</div>
              ) : notices.length === 0 ? (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No notices available</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {unreadNoticeCount > 0 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <p className="text-sm text-blue-700">
                        💡 <strong>Tip:</strong> Click on unread notices
                        (highlighted in blue) to mark them as read.
                      </p>
                    </div>
                  )}
                  {notices.map((notice: Notice) => (
                    <Card
                      key={notice.id}
                      className={`cursor-pointer transition-colors hover:bg-gray-50 ${
                        !notice.isRead
                          ? "border-l-4 border-l-blue-500 bg-blue-50/30"
                          : ""
                      }`}
                      onClick={() => {
                        console.log(
                          "Notice clicked:",
                          notice.id,
                          "isRead:",
                          notice.isRead,
                        );
                        if (!notice.isRead) {
                          console.log("Marking notice as read:", notice.id);
                          markNoticeAsReadMutation.mutate(notice.id);
                        }
                      }}
                    >
                      <CardContent className="pt-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h4
                                className={`font-semibold ${!notice.isRead ? "text-blue-800" : ""}`}
                              >
                                {notice.title}
                              </h4>
                              {!notice.isRead && (
                                <Badge className="bg-blue-500 text-white text-xs">
                                  New
                                </Badge>
                              )}
                            </div>
                            <p className="text-gray-600 mb-2">
                              {notice.message}
                            </p>
                            <p className="text-xs text-gray-500">
                              {new Date(notice.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          {notice.type === "warning" && (
                            <AlertCircle className="h-5 w-5 text-yellow-500 mt-1" />
                          )}
                          {notice.type === "success" && (
                            <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                          )}
                          {notice.type === "info" && (
                            <Bell className="h-5 w-5 text-blue-500 mt-1" />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        );
      case "Communication":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="h-5 w-5" />
                  <span>Communication with Admin</span>
                </CardTitle>
                <p className="text-sm text-gray-600">
                  Send messages to our admin team and get help with your
                  applications.
                </p>
              </CardHeader>
              <CardContent>
                {conversationLoading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading conversation...</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Chat Messages */}
                    <div className="border rounded-lg">
                      <div className="bg-gray-50 px-4 py-3 border-b">
                        <h3 className="font-medium text-gray-900">
                          Message History
                        </h3>
                      </div>
                      <div
                        className="h-80 overflow-y-auto p-4 space-y-4"
                        data-testid="chat-messages"
                      >
                        {messagesLoading ? (
                          <div className="text-center py-4">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-teal-600 mx-auto mb-2"></div>
                            <p className="text-sm text-gray-600">
                              Loading messages...
                            </p>
                          </div>
                        ) : chatMessages.length === 0 ? (
                          <div className="text-center py-8">
                            <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-600">No messages yet</p>
                            <p className="text-sm text-gray-500">
                              Start a conversation by sending a message below.
                            </p>
                          </div>
                        ) : (
                          chatMessages.map((message: ChatMessage) => (
                            <div
                              key={message.id}
                              className={`flex ${message.senderType === "user" ? "justify-end" : "justify-start"}`}
                            >
                              <div
                                className={`max-w-[70%] rounded-lg px-4 py-2 ${
                                  message.senderType === "user"
                                    ? "bg-teal-600 text-white"
                                    : "bg-gray-100 text-gray-900"
                                }`}
                                data-testid={`message-${message.id}`}
                              >
                                <p className="text-sm">{message.message}</p>
                                <p
                                  className={`text-xs mt-1 ${
                                    message.senderType === "user"
                                      ? "text-teal-100"
                                      : "text-gray-500"
                                  }`}
                                >
                                  {message.senderType === "user"
                                    ? "You"
                                    : "Admin"}{" "}
                                  •{" "}
                                  {new Date(message.createdAt).toLocaleString()}
                                </p>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Send Message Form */}
                    <form onSubmit={handleSendMessage} className="space-y-4">
                      <div>
                        <Label htmlFor="message">Send a Message</Label>
                        <Textarea
                          id="message"
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Type your message here..."
                          className="mt-1"
                          data-testid="input-message"
                          disabled={sendMessageMutation.isPending}
                        />
                      </div>
                      <Button
                        type="submit"
                        className="bg-teal-600 hover:bg-teal-700"
                        disabled={
                          sendMessageMutation.isPending || !newMessage.trim()
                        }
                        data-testid="button-send-message"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        {sendMessageMutation.isPending
                          ? "Sending..."
                          : "Send Message"}
                      </Button>
                    </form>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
      case "Consultation":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* My Consultations List */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>My Consultations</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="max-h-[500px] overflow-y-auto">
                  {consultationsLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
                    </div>
                  ) : consultations.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No consultations booked yet.</p>
                      <p className="text-sm">
                        Book your first consultation above!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {consultations.map((consultation: any) => (
                        <div
                          key={consultation.id}
                          className="border rounded-lg p-4"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <span
                                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    consultation.status === "confirmed"
                                      ? "bg-green-100 text-green-800"
                                      : consultation.status === "completed"
                                        ? "bg-blue-100 text-blue-800"
                                        : consultation.status === "cancelled"
                                          ? "bg-red-100 text-red-800"
                                          : "bg-yellow-100 text-yellow-800"
                                  }`}
                                >
                                  {consultation.status.charAt(0).toUpperCase() +
                                    consultation.status.slice(1)}
                                </span>
                                <span className="text-sm text-gray-500">
                                  {consultation.consultationType
                                    .charAt(0)
                                    .toUpperCase() +
                                    consultation.consultationType.slice(1)}
                                </span>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                                <div className="flex items-center space-x-2">
                                  <Calendar className="h-4 w-4 text-gray-400" />
                                  <span className="text-sm">
                                    {consultation.preferredDate}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Clock className="h-4 w-4 text-gray-400" />
                                  <span className="text-sm">
                                    {consultation.preferredTime}
                                  </span>
                                </div>
                              </div>

                              {consultation.message && (
                                <p className="text-sm text-gray-600 mb-3">
                                  <strong>Message:</strong>{" "}
                                  {consultation.message}
                                </p>
                              )}

                              {consultation.meetingNotes && (
                                <p className="text-sm text-gray-600 mb-3">
                                  <strong>Admin Notes:</strong>{" "}
                                  {consultation.meetingNotes}
                                </p>
                              )}

                              {consultation.meetingLink && (
                                <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <p className="text-sm font-medium text-green-800 mb-1">
                                        Meeting Link Available
                                      </p>
                                      <p className="text-xs text-green-600">
                                        Click to join your consultation meeting
                                      </p>
                                    </div>
                                    <a
                                      href={consultation.meetingLink}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors"
                                    >
                                      Join Meeting
                                      <ExternalLink className="ml-2 h-4 w-4" />
                                    </a>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="mt-3 pt-3 border-t border-gray-100">
                            <p className="text-xs text-gray-500">
                              Booked on{" "}
                              {new Date(
                                consultation.createdAt,
                              ).toLocaleDateString()}
                              {consultation.confirmedAt && (
                                <span>
                                  {" "}
                                  • Confirmed on{" "}
                                  {new Date(
                                    consultation.confirmedAt,
                                  ).toLocaleDateString()}
                                </span>
                              )}
                              {consultation.completedAt && (
                                <span>
                                  {" "}
                                  • Completed on{" "}
                                  {new Date(
                                    consultation.completedAt,
                                  ).toLocaleDateString()}
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
              {/* Book New Consultation */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>Book a Consultation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleBookConsultation} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="preferredDate">Preferred Date</Label>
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
                        <Label htmlFor="preferredTime">Preferred Time</Label>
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
                      <Label htmlFor="consultationType">
                        Consultation Type
                      </Label>
                      <select
                        id="consultationType"
                        value={consultationForm.consultationType}
                        onChange={(e) =>
                          setConsultationForm({
                            ...consultationForm,
                            consultationType: e.target.value,
                          })
                        }
                        className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                      >
                        <option value="general">General Consultation</option>
                        <option value="university">University Selection</option>
                        <option value="visa">Visa Guidance</option>
                        <option value="application">Application Review</option>
                        <option value="document">Document Preparation</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message">
                        Additional Message (Optional)
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your specific needs or questions..."
                        value={consultationForm.message}
                        onChange={(e) =>
                          setConsultationForm({
                            ...consultationForm,
                            message: e.target.value,
                          })
                        }
                        rows={4}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-teal-600 hover:bg-teal-700"
                      disabled={bookConsultationMutation.isPending}
                    >
                      {bookConsultationMutation.isPending
                        ? "Booking..."
                        : "Book Consultation"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      case "Document Requests":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Document Requests from Admin</span>
                    <div className="flex space-x-2">
                      {unreadDocumentCount > 0 && (
                        <Badge className="bg-red-500 text-white">
                          {unreadDocumentCount} new
                        </Badge>
                      )}
                      {pendingDocumentCount > 0 && (
                        <Badge className="bg-orange-500 text-white">
                          {pendingDocumentCount} pending upload
                        </Badge>
                      )}
                    </div>
                  </CardTitle>
                  <div className="flex space-x-2">
                    {unreadDocumentCount > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          markAllDocumentRequestsAsReadMutation.mutate()
                        }
                        disabled={
                          markAllDocumentRequestsAsReadMutation.isPending
                        }
                      >
                        Mark All as Read
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {documentRequestsLoading ? (
                  <div className="text-center py-4">
                    Loading document requests...
                  </div>
                ) : documentRequests.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No document requests</p>
                    <p className="text-sm text-gray-500">
                      When admin requests additional documents, they will appear
                      here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {(unreadDocumentCount > 0 || pendingDocumentCount > 0) && (
                      <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-lg p-3 mb-4">
                        <p className="text-sm text-gray-700">
                          💡 <strong>Status Guide:</strong>
                          <span className="ml-2 text-red-700">
                            Red = New requests (click to mark as read)
                          </span>
                          <span className="mx-2">•</span>
                          <span className="text-orange-700">
                            Orange = Viewed but need document upload
                          </span>
                          <span className="mx-2">•</span>
                          <span className="text-green-700">
                            Green = Completed
                          </span>
                        </p>
                      </div>
                    )}
                    {documentRequests.map((request: DocumentRequest) => (
                      <div
                        key={request.id}
                        className={`cursor-pointer transition-colors hover:bg-gray-50 border rounded-lg p-6 ${
                          !request.read &&
                          request.messageType === "document_request"
                            ? "border-l-4 border-l-red-500 bg-red-50/20"
                            : request.read &&
                                request.status !== "completed" &&
                                request.messageType === "document_request"
                              ? "border-l-4 border-l-orange-500 bg-orange-50/20"
                              : ""
                        }`}
                        onClick={() => {
                          if (
                            !request.read &&
                            request.messageType === "document_request"
                          ) {
                            markDocumentAsReadMutation.mutate(request.id);
                          }
                        }}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3
                              className={`font-semibold text-lg ${
                                !request.read &&
                                request.messageType === "document_request"
                                  ? "text-red-800"
                                  : request.read &&
                                      request.status !== "completed" &&
                                      request.messageType === "document_request"
                                    ? "text-orange-800"
                                    : ""
                              }`}
                            >
                              {request.subject}
                            </h3>
                            <p className="text-sm text-gray-500">
                              Requested on{" "}
                              {new Date(request.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge
                            className={
                              request.status === "completed"
                                ? "bg-green-100 text-green-800"
                                : !request.read &&
                                    request.messageType === "document_request"
                                  ? "bg-red-500 text-white"
                                  : request.read &&
                                      request.status !== "completed" &&
                                      request.messageType === "document_request"
                                    ? "bg-orange-500 text-white"
                                    : "bg-blue-100 text-blue-800"
                            }
                          >
                            {request.status === "completed"
                              ? "Completed"
                              : !request.read &&
                                  request.messageType === "document_request"
                                ? "New"
                                : request.read &&
                                    request.status !== "completed" &&
                                    request.messageType === "document_request"
                                  ? "Pending Upload"
                                  : "Viewed"}
                          </Badge>
                        </div>

                        <div className="mb-4">
                          <p className="text-gray-700 mb-3">
                            {request.message}
                          </p>

                          {request.requestedDocuments &&
                            request.requestedDocuments.length > 0 && (
                              <div>
                                <h4 className="font-medium mb-2">
                                  Requested Documents:
                                </h4>
                                <ul className="list-disc list-inside text-sm text-gray-600">
                                  {request.requestedDocuments.map(
                                    (doc, index) => (
                                      <li key={index}>{doc}</li>
                                    ),
                                  )}
                                </ul>
                              </div>
                            )}
                        </div>

                        {request.status !== "completed" &&
                          request.messageType === "document_request" && (
                            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                              <h4 className="font-medium mb-3">
                                Upload Documents
                              </h4>

                              <div className="space-y-4">
                                <div>
                                  <Label htmlFor={`files-${request.id}`}>
                                    Select Documents
                                  </Label>
                                  <Input
                                    id={`files-${request.id}`}
                                    type="file"
                                    multiple
                                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.txt"
                                    onChange={(e) => {
                                      if (e.target.files) {
                                        setDocumentRequestFiles((prev) => ({
                                          ...prev,
                                          [request.id]: Array.from(
                                            e.target.files!,
                                          ),
                                        }));
                                      }
                                    }}
                                    className="mt-1"
                                  />
                                  <p className="text-xs text-gray-500 mt-1">
                                    Supported formats: PDF, JPG, PNG, DOC, DOCX,
                                    TXT (Max 10MB each)
                                  </p>
                                </div>

                                <div>
                                  <Label htmlFor={`message-${request.id}`}>
                                    Additional Message (Optional)
                                  </Label>
                                  <Textarea
                                    id={`message-${request.id}`}
                                    placeholder="Any additional information about the uploaded documents..."
                                    value={
                                      documentRequestMessages[request.id] || ""
                                    }
                                    onChange={(e) => {
                                      setDocumentRequestMessages((prev) => ({
                                        ...prev,
                                        [request.id]: e.target.value,
                                      }));
                                    }}
                                    className="mt-1"
                                  />
                                </div>

                                <Button
                                  onClick={() => {
                                    const files =
                                      documentRequestFiles[request.id];
                                    const message =
                                      documentRequestMessages[request.id] || "";

                                    if (!files || files.length === 0) {
                                      toast({
                                        title: "Error",
                                        description:
                                          "Please select at least one document to upload",
                                        variant: "destructive",
                                      });
                                      return;
                                    }

                                    uploadDocumentRequestMutation.mutate({
                                      requestId: request.id,
                                      files,
                                      message,
                                    });
                                  }}
                                  disabled={
                                    uploadDocumentRequestMutation.isPending
                                  }
                                  className="bg-teal-600 hover:bg-teal-700"
                                >
                                  {uploadDocumentRequestMutation.isPending
                                    ? "Uploading..."
                                    : "Upload Documents"}
                                </Button>

                                {documentRequestFiles[request.id] &&
                                  documentRequestFiles[request.id].length >
                                    0 && (
                                    <div className="mt-2">
                                      <p className="text-sm text-gray-600">
                                        Selected files:{" "}
                                        {documentRequestFiles[request.id]
                                          .map((f) => f.name)
                                          .join(", ")}
                                      </p>
                                    </div>
                                  )}
                              </div>
                            </div>
                          )}

                        {request.attachments &&
                          request.attachments.length > 0 && (
                            <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400">
                              <p className="text-sm text-blue-700">
                                <strong>Uploaded Documents:</strong>{" "}
                                {request.attachments.length} file(s) uploaded
                              </p>
                            </div>
                          )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
      case "profile":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Profile Settings
            </h2>
            <div className="flex items-center space-x-6 mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">User</h3>
                <p className="text-gray-600">{user?.email}</p>
              </div>
            </div>
            <div className="grid gap-6">
              {/* Personal Information Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>Personal Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {user && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        updateProfileMutation.mutate(profileFormData);
                      }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            value={profileFormData.firstName}
                            onChange={(e) =>
                              setProfileFormData({
                                ...profileFormData,
                                firstName: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            value={profileFormData.lastName}
                            onChange={(e) =>
                              setProfileFormData({
                                ...profileFormData,
                                lastName: e.target.value,
                              })
                            }
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="username">Username</Label>
                        <Input
                          id="username"
                          value={profileFormData.username}
                          onChange={(e) =>
                            setProfileFormData({
                              ...profileFormData,
                              username: e.target.value,
                            })
                          }
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        className="bg-teal-600 hover:bg-teal-700"
                        disabled={updateProfileMutation.isPending}
                      >
                        <Save className="h-4 w-4 mr-2" />
                        {updateProfileMutation.isPending
                          ? "Updating..."
                          : "Update Profile"}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

              {/* Email Update Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Mail className="h-5 w-5" />
                    <span>Email Address</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      updateEmailMutation.mutate(emailFormData);
                    }}
                    className="space-y-6"
                  >
                    <div>
                      <Label htmlFor="currentEmail">Current Email</Label>
                      <Input
                        id="currentEmail"
                        type="email"
                        value={user?.email || ""}
                        disabled
                        className="bg-gray-100"
                      />
                    </div>

                    <div>
                      <Label htmlFor="newEmail">New Email Address</Label>
                      <Input
                        id="newEmail"
                        type="email"
                        value={emailFormData.newEmail}
                        onChange={(e) =>
                          setEmailFormData({
                            ...emailFormData,
                            newEmail: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700"
                      disabled={
                        updateEmailMutation.isPending ||
                        emailFormData.newEmail === user?.email
                      }
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      {updateEmailMutation.isPending
                        ? "Updating..."
                        : "Update Email"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Password Change Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="h-5 w-5" />
                    <span>Change Password</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (
                        passwordFormData.newPassword !==
                        passwordFormData.confirmPassword
                      ) {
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
                    }}
                    className="space-y-6"
                  >
                    <div>
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        value={passwordFormData.currentPassword}
                        onChange={(e) =>
                          setPasswordFormData({
                            ...passwordFormData,
                            currentPassword: e.target.value,
                          })
                        }
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="newPassword">New Password</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        value={passwordFormData.newPassword}
                        onChange={(e) =>
                          setPasswordFormData({
                            ...passwordFormData,
                            newPassword: e.target.value,
                          })
                        }
                        required
                        minLength={6}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Password must be at least 6 characters long
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="confirmPassword">
                        Confirm New Password
                      </Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={passwordFormData.confirmPassword}
                        onChange={(e) =>
                          setPasswordFormData({
                            ...passwordFormData,
                            confirmPassword: e.target.value,
                          })
                        }
                        required
                        minLength={6}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="bg-red-600 hover:bg-red-700"
                      disabled={
                        changePasswordMutation.isPending ||
                        !passwordFormData.currentPassword ||
                        !passwordFormData.newPassword ||
                        !passwordFormData.confirmPassword
                      }
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      {changePasswordMutation.isPending
                        ? "Changing..."
                        : "Change Password"}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Account Information Display */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>Account Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label>Account Type</Label>
                      <p className="text-sm text-gray-600 mt-1 capitalize">
                        {user?.role || "Student"}
                      </p>
                    </div>
                    <div>
                      <Label>Member Since</Label>
                      <p className="text-sm text-gray-600 mt-1">
                        {user?.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "Unknown"}
                      </p>
                    </div>
                    <div>
                      <Label>Last Updated</Label>
                      <p className="text-sm text-gray-600 mt-1">
                        {user?.updatedAt
                          ? new Date(user.updatedAt).toLocaleDateString()
                          : "Unknown"}
                      </p>
                    </div>
                    <div>
                      <Label>User ID</Label>
                      <p className="text-sm text-gray-600 mt-1">#{user?.id}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            User Panel
          </h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="mt-8 px-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveMenu(item.id);
                  setSidebarOpen(false);
                  setSelectedUserId(null);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 mb-2 text-left rounded-xl transition-all duration-200 ${
                  activeMenu === item.id
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center">
                  <Icon className="w-5 h-5 mr-3" />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${
                      activeMenu === item.id
                        ? "bg-white/20 text-white"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 mt-8 text-left text-red-600 hover:bg-red-50 rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5 mr-3" />
            <span className="font-medium">Logout</span>
          </button>
        </nav>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-600 mr-2"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h2 className="text-2xl font-bold text-gray-900 capitalize">
                {selectedUserId ? "User Details" : activeMenu}
              </h2>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button className="relative p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  0
                </span>
              </button>

              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <Settings className="w-6 h-6" />
              </button>

              <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">{renderContent()}</main>
      </div>
    </div>
  );
};
// Component to display detailed application information
function ApplicationDetailsView({
  application,
}: {
  application: StudentApplication;
}) {
  const documentFields = [
    { key: "passportDocument", label: "Passport Document" },
    { key: "academicDocuments", label: "Academic Documents" },
    { key: "cvResume", label: "CV/Resume" },
    { key: "statementOfPurpose", label: "Statement of Purpose" },
    { key: "experienceLetters", label: "Experience Letters" },
    { key: "englishTestScore", label: "English Test Score" },
    { key: "nationalIdDoc", label: "National ID Document" },
    { key: "passportPhoto", label: "Passport Photo" },
    { key: "birthCertificate", label: "Birth Certificate" },
    { key: "financialDocuments", label: "Financial Documents" },
    { key: "additionalDocuments", label: "Additional Documents" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-semibold text-lg mb-3">Personal Information</h3>
          <div className="space-y-2 text-sm">
            <div>
              <strong>Full Name:</strong> {application.fullName}
            </div>
            <div>
              <strong>Email:</strong> {application.email}
            </div>
            <div>
              <strong>Phone:</strong> {application.contactNumber}
            </div>
            <div>
              <strong>Date of Birth:</strong> {application.dateOfBirth}
            </div>
            <div>
              <strong>Nationality:</strong> {application.nationality}
            </div>
            <div>
              <strong>Passport Number:</strong> {application.passportNumber}
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-3">Study Preferences</h3>
          <div className="space-y-2 text-sm">
            <div>
              <strong>Preferred Course:</strong> {application.preferredCourse}
            </div>
            <div>
              <strong>Countries:</strong> {application.preferredCountries}
            </div>
            <div>
              <strong>City:</strong> {application.preferredCity}
            </div>
            <div>
              <strong>Study Level:</strong> {application.studyLevel}
            </div>
            <div>
              <strong>Budget:</strong> {application.budget}{" "}
              {application.budgetCurrency}
            </div>
            <div>
              <strong>Intake:</strong> {application.preferredIntake}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-lg mb-3">Uploaded Documents</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {documentFields.map((field) => {
            const hasDocument =
              application[field.key as keyof StudentApplication];

            // Special handling for additional documents
            if (field.key === "additionalDocuments") {
              const metadata = application.additionalDocumentsMetadata;

              return (
                <div
                  key={field.key}
                  className="col-span-full border rounded-lg p-3"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="h-4 w-4" />
                    <span className="text-sm font-medium">{field.label}</span>
                  </div>
                  {metadata &&
                  Array.isArray(metadata) &&
                  metadata.length > 0 ? (
                    <div className="space-y-2">
                      {metadata.map((doc: any, index: number) => (
                        <div
                          key={index}
                          className="bg-gray-50 p-2 rounded text-sm"
                        >
                          <div className="font-medium">{doc.name}</div>
                          {doc.notes && (
                            <div className="text-gray-600 text-xs mt-1">
                              {doc.notes}
                            </div>
                          )}
                          <div className="text-xs text-gray-500 mt-1">
                            {doc.files?.length || 0} file(s) uploaded
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : hasDocument ? (
                    <div className="text-sm text-gray-600">
                      Files uploaded but metadata unavailable
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">
                      No additional documents
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div
                key={field.key}
                className="flex items-center justify-between p-3 border rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm">{field.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {hasDocument ? (
                    <>
                      <Badge variant="default">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Uploaded
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const token = localStorage.getItem("token");
                          // Handle comma-separated filenames for multiple files
                          const filenames = hasDocument.toString().split(",");
                          const fileUrl = `/api/files/applications/${application.userId}/${encodeURIComponent(filenames[0])}`;
                          window.open(`${fileUrl}?token=${token}`, "_blank");
                        }}
                      >
                        <Download className="h-3 w-3" />
                      </Button>
                    </>
                  ) : (
                    <Badge variant="secondary">
                      <XCircle className="h-3 w-3 mr-1" />
                      Not Uploaded
                    </Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {application.additionalInfo && (
        <div>
          <h3 className="font-semibold text-lg mb-3">Additional Information</h3>
          <div className="p-3 bg-gray-50 rounded-lg text-sm">
            {application.additionalInfo}
          </div>
        </div>
      )}
    </div>
  );
}

export default UserDashboard;
