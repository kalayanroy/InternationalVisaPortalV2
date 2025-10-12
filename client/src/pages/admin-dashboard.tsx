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
} from "lucide-react";
import type {
  StudentApplication,
  User as UserType,
  Notification,
  DocumentMessage,
  EnglishBookApplication,
  ChatConversation,
  ChatMessage,
} from "@shared/schema";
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

const AdminDashboard = () => {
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

  // Chat Communication States
  const [selectedConversation, setSelectedConversation] =
    useState<ChatConversation | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [chatSearchTerm, setChatSearchTerm] = useState("");

  // Fetch all users for user management
  const { data: allUsers = [] } = useQuery<UserType[]>({
    queryKey: ["/api/admin/users"],
    enabled: isAuthenticated && isAdmin,
  });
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

  // Fetch all notices for admin management
  const { data: notices = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/notices"],
    enabled: isAuthenticated && isAdmin,
  });

  // Notice board state
  const [newNotice, setNewNotice] = useState({
    title: "",
    message: "",
    type: "info",
  });
  const [editingNotice, setEditingNotice] = useState<any>(null);

  // Create notice mutation
  const createNoticeMutation = useMutation({
    mutationFn: async (noticeData: {
      title: string;
      message: string;
      type: string;
    }) => {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/admin/notices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(noticeData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create notice");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Notice created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/notices"] });
      setNewNotice({ title: "", message: "", type: "info" });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update notice mutation
  const updateNoticeMutation = useMutation({
    mutationFn: async ({
      noticeId,
      updates,
    }: {
      noticeId: number;
      updates: any;
    }) => {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/admin/notices/${noticeId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update notice");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Notice updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/notices"] });
      setEditingNotice(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Delete notice mutation
  const deleteNoticeMutation = useMutation({
    mutationFn: async (noticeId: number) => {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/admin/notices/${noticeId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete notice");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Notice deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/notices"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Fetch 482 visa applications for the user
  const { data: visa482Response, isLoading: visa482Loading } = useQuery<{
    success: boolean;
    applications: any[];
  }>({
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
    ? adminVisa482Response?.applications || []
    : visa482Response?.applications || [];

  // Update 482 visa application status (admin only)
  const updateVisa482StatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      return await apiRequest("PATCH", `/api/visa482/applications/${id}`, {
        status,
      });
    },
    onSuccess: () => {
      toast({
        title: "Status Updated",
        description: "Application status has been updated successfully",
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/admin/visa482/applications"],
      });
    },
    onError: (error: any) => {
      toast({
        title: "Update Failed",
        description: error.message || "Failed to update application status",
        variant: "destructive",
      });
    },
  });

  // Fetch all student applications
  const { data: applications = [], isLoading: applicationsLoading } = useQuery<
    StudentApplication[]
  >({
    queryKey: ["/api/admin/applications"],
    enabled: isAuthenticated && isAdmin,
  });

  // Send chat message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async ({
      conversationId,
      message,
    }: {
      conversationId: number;
      message: string;
    }) => {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/chat/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          conversationId,
          message,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to send message");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Your message has been sent successfully.",
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/chat/messages", selectedConversation?.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/admin/chat/conversations"],
      });
      setNewMessage("");
    },
    onError: (error: Error) => {
      toast({
        title: "Send Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Fetch chat conversations for admin management
  const { data: chatConversations = [], isLoading: conversationsLoading } =
    useQuery<ChatConversation[]>({
      queryKey: ["/api/admin/chat/conversations"],
      enabled: isAuthenticated && isAdmin,
    });
  console.log("Chat Conversations:", chatConversations);
  // Fetch chat messages for selected conversation
  const {
    data: chatMessages = [],
    isLoading: messagesLoading,
    refetch: refetchMessages,
  } = useQuery<ChatMessage[]>({
    queryKey: ["/api/chat/messages", selectedConversation?.id],
    queryFn: async () => {
      if (!selectedConversation?.id) return [];
      const token = localStorage.getItem("token");
      const response = await fetch(
        `/api/chat/messages/${selectedConversation.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (!response.ok) {
        throw new Error("Failed to fetch messages");
      }
      const data = await response.json();
      return data.success ? data.messages : [];
    },
    enabled: Boolean(isAuthenticated && isAdmin && selectedConversation?.id),
    refetchInterval: 3000, // Poll every 3 seconds for basic real-time updates
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { logout } = useAuthState();

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  // Update application status mutation
  const updateStatusMutation = useMutation({
    mutationFn: async ({
      applicationId,
      status,
      message,
    }: {
      applicationId: number;
      status: string;
      message: string;
    }) => {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `/api/admin/applications/${applicationId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status, message }),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update status");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Status Updated",
        description:
          "Application status updated and user notified successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/applications"] });
      setSelectedApplication(null);
      setStatusUpdateData({ status: "", message: "" });
    },
    onError: (error: Error) => {
      toast({
        title: "Update Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // User Details View Component
  const UserDetailsView = ({ userId, onBack }) => {
    const [activeTab, setActiveTab] = useState("applications");
    const [open, setOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
    const [documentRequestData, setDocumentRequestData] = useState({
      subject: "",
      message: "",
      requestedDocuments: [] as string[],
    });
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [userDocuments, setUserDocuments] = useState<any>(null);

    const user = allUsers.find((u) => u.id === userId);
    if (!user) return null;

    const resourceRequests = userResourceRequests[userId] || [];

    const handleStatusChange = (resourceId, newStatus) => {
      if (newStatus === "Completed") {
        setSelectedResourceId(resourceId);
        setShowUploadModal(true);
      } else {
        setUserResourceRequests((prev) => {
          const updated = { ...prev };
          updated[userId] = updated[userId].map((resource) =>
            resource.id === resourceId
              ? { ...resource, status: newStatus }
              : resource,
          );
          return updated;
        });
      }
    };

    const user482Applications = visa482Applications?.filter(
      (application) => application.userId === userId,
    );
    console.log(user482Applications);
    // Fetch all consultations by UserId for admin management
    const { data: consultationsUser = [] } = useQuery<any[]>({
      queryKey: ["/api/admin/consultations", userId],
      queryFn: async () => {
        const token = localStorage.getItem("token");
        const res = await fetch(`/api/admin/consultations/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch consultations");
        return res.json();
      },
      enabled: isAuthenticated && isAdmin && !!userId, // userId না থাকলে query চলবে না
    });

    // Open student Application
    const {
      data: studentDataApplication,
      isLoading: studentLoadingApplication,
    } = useQuery<StudentApplication[]>({
      queryKey: [`/api/student-applications-user/${userId}`],
      enabled: isAuthenticated && isAdmin && !!userId,
    });

    const [selectedApplication, setSelectedApplication] =
      useState<StudentApplication | null>(null);
    const [statusUpdateData, setStatusUpdateData] = useState({
      status: "",
      message: "",
    });

    // Update application status mutation
    const updateStatusMutation = useMutation({
      mutationFn: async ({
        applicationId,
        status,
        message,
      }: {
        applicationId: number;
        status: string;
        message: string;
      }) => {
        const token = localStorage.getItem("token");
        const response = await fetch(
          `/api/admin/applications/${applicationId}/status`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ status, message }),
          },
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Failed to update status");
        }

        return response.json();
      },
      onSuccess: () => {
        toast({
          title: "Status Updated",
          description:
            "Application status updated and user notified successfully.",
        });
        queryClient.invalidateQueries({
          queryKey: [`/api/student-applications-user/${userId}`],
        });
        setSelectedApplication(null);
        setStatusUpdateData({ status: "", message: "" });
      },
      onError: (error: Error) => {
        toast({
          title: "Update Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    });

    // Update consultation mutation
    const updateConsultationMutation = useMutation({
      mutationFn: async ({
        consultationId,
        status,
        meetingLink,
        meetingNotes,
      }: {
        consultationId: number;
        status: string;
        meetingLink: string;
        meetingNotes: string;
      }) => {
        console.log(
          "Updating consultation:",
          consultationId,
          status,
          meetingLink,
        );
        const token = localStorage.getItem("token");
        const response = await fetch(
          `/api/admin/consultations/${consultationId}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              status,
              meetingLink,
              meetingNotes,
            }),
          },
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Failed to update consultation");
        }

        return response.json();
      },
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Consultation updated successfully",
        });
        queryClient.invalidateQueries({
          queryKey: ["/api/admin/consultations", userId],
        });
        setSelectedConsultation(null);
        setConsultationUpdate({
          status: "",
          meetingLink: "",
          meetingNotes: "",
        });
      },
      onError: (error: Error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    });

    const [selectedConsultation, setSelectedConsultation] = useState<any>(null);
    const [consultationUpdate, setConsultationUpdate] = useState({
      status: "",
      meetingLink: "",
      meetingNotes: "",
    });
    const [summaryOpen, setSummaryOpen] = useState(false);
    const [selectedSummary, setSelectedSummary] = useState<any>(null);

    // Send document request mutation
    const sendDocumentRequestMutation = useMutation({
      mutationFn: async ({
        userId,
        applicationId,
        subject,
        message,
        requestedDocuments,
      }: {
        userId: number;
        applicationId?: number;
        subject: string;
        message: string;
        requestedDocuments: string[];
      }) => {
        const token = localStorage.getItem("token");
        const response = await fetch("/api/admin/document-messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            userId,
            applicationId,
            subject,
            message,
            requestedDocuments,
            messageType: "document_request",
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(
            errorData.message || "Failed to send document request",
          );
        }

        return response.json();
      },
      onSuccess: () => {
        toast({
          title: "Document Request Sent",
          description: "Document request sent successfully and user notified.",
        });
        queryClient.invalidateQueries({
          queryKey: ["/api/admin/document-messages"],
        });
        setSelectedUser(null);
        setDocumentRequestData({
          subject: "",
          message: "",
          requestedDocuments: [],
        });
      },
      onError: (error: Error) => {
        toast({
          title: "Request Failed",
          description: error.message,
          variant: "destructive",
        });
      },
    });

    // Fetch document messages
    const { data: documentMessages = [] } = useQuery<DocumentMessage[]>({
      queryKey: [`/api/admin/document-messages/${userId}`],
      enabled: isAuthenticated && isAdmin,
    });
    ///api/admin/consultations/${userId}
    //console.log(documentMessages);

    const tabs = [
      {
        id: "applications",
        label: "Applications",
        icon: FileText,
        count: studentDataApplication?.length,
      },
      {
        id: "visa482",
        label: "Visa 482",
        icon: FileText,
        count: user482Applications?.length,
      },
      {
        id: "consultations",
        label: "Consultations",
        icon: MessageSquare,
        count: consultationsUser?.length,
      },
      { id: "resources", label: "Resources", icon: Home, count: 0 },
      {
        id: "files",
        label: "Files",
        icon: FileText,
        count: studentDataApplication?.length,
      },
      { id: "notices", label: "Notices", icon: Bell, count: 0 },
      {
        id: "conversations",
        label: "Conversations",
        icon: MessageSquare,
        count: 0,
      },
    ];

    const renderTabContent = () => {
      switch (activeTab) {
        case "applications":
          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Applications
                </h3>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {studentDataApplication?.length} Total
                </span>
              </div>
              {studentDataApplication?.map((app) => (
                <div
                  key={app.id}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">
                        {app.preferredCourse}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        {app.preferredCourse}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          app.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : app.status === "approved"
                              ? "bg-green-100 text-green-800"
                              : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {app.status}
                      </span>
                      <p className="text-xs text-gray-500 mt-2">
                        {app.createdAt &&
                          new Date(app.createdAt).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    {/*<span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        app.priority === "High"
                          ? "bg-red-50 text-red-700"
                          : app.priority === "Medium"
                            ? "bg-orange-50 text-orange-700"
                            : "bg-gray-50 text-gray-700"
                      }`}
                    >
                      Priority
                    </span>*/}
                    <div className="flex space-x-2">
                      <Dialog open={open} onOpenChange={setOpen} modal={false}>
                        <DialogTrigger asChild>
                          <Button
                            className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedApplication(app);
                              setOpen(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                            View Details
                          </Button>
                        </DialogTrigger>
                        {/* custom backdrop */}
                        {open && (
                          <div
                            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
                            onClick={() => setOpen(false)}
                          />
                        )}
                        <DialogContent
                          className="max-w-4xl max-h-[80vh] overflow-y-auto z-50"
                          onInteractOutside={(e) => e.preventDefault()}
                        >
                          <DialogHeader>
                            <DialogTitle>
                              Application Details - {app.fullName}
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
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => {
                              setSelectedApplication(app);
                              setStatusUpdateData({
                                status: app.status || "",
                                message: "",
                              });
                            }}
                          >
                            <MessageSquare className="h-4 w-4" />
                            Update
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Update Application Status</DialogTitle>
                            <DialogDescription>
                              Update the status and send a notification to{" "}
                              {app.fullName}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="status">Status</Label>
                              <Select
                                value={statusUpdateData.status}
                                onValueChange={(value) =>
                                  setStatusUpdateData((prev) => ({
                                    ...prev,
                                    status: value,
                                  }))
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="pending">
                                    Pending
                                  </SelectItem>
                                  <SelectItem value="under_review">
                                    Under Review
                                  </SelectItem>
                                  <SelectItem value="documents_required">
                                    Documents Required
                                  </SelectItem>
                                  <SelectItem value="approved">
                                    Approved
                                  </SelectItem>
                                  <SelectItem value="rejected">
                                    Rejected
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="message">
                                Notification Message
                              </Label>
                              <Textarea
                                id="message"
                                placeholder="Enter a message to send to the student..."
                                value={statusUpdateData.message}
                                onChange={(e) =>
                                  setStatusUpdateData((prev) => ({
                                    ...prev,
                                    message: e.target.value,
                                  }))
                                }
                                rows={4}
                              />
                            </div>
                            <div className="flex justify-end gap-2">
                              <Button
                                onClick={() =>
                                  updateStatusMutation.mutate({
                                    applicationId: app.id,
                                    status: statusUpdateData.status,
                                    message: statusUpdateData.message,
                                  })
                                }
                                disabled={
                                  updateStatusMutation.isPending ||
                                  !statusUpdateData.status
                                }
                              >
                                {updateStatusMutation.isPending
                                  ? "Updating..."
                                  : "Update & Notify"}
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        case "consultations":
          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  Consultations
                </h3>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  {consultationsUser.length} Sessions
                </span>
              </div>
              {consultationsUser.map((session: any) => (
                <div
                  key={session.id}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mr-4">
                        <MessageSquare className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 text-lg">
                          {session.consultationType}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {session.preferredDate} at {session.preferredTime}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        session.status === "Completed"
                          ? "bg-green-100 text-green-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {session.status.charAt(0).toUpperCase() +
                        session.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      {session.meetingLink ? (
                        <a
                          href={session.meetingLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Meeting Link
                        </a>
                      ) : (
                        <span className="text-gray-400 text-sm">No link</span>
                      )}
                      <span className="text-sm text-gray-600">
                        Duration: {session.duration}
                      </span>
                      {session.rating && (
                        <div className="flex items-center">
                          {[...Array(session.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 text-yellow-400 fill-current"
                            />
                          ))}
                          <span className="text-sm text-gray-600 ml-1">
                            ({session.rating}/5)
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedConsultation(session);
                              setConsultationUpdate({
                                status: session.status,
                                meetingLink: session.meetingLink || "",
                                meetingNotes: session.meetingNotes || "",
                              });
                            }}
                          >
                            <Calendar className="h-4 w-4 mr-1" />
                            Manage
                          </Button>
                        </DialogTrigger>

                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Manage Consultation</DialogTitle>
                            <DialogDescription>
                              Update consultation status and provide meeting
                              details
                            </DialogDescription>
                          </DialogHeader>

                          <div className="space-y-4">
                            {/* Status */}
                            <div>
                              <Label htmlFor="status">Status</Label>
                              <Select
                                value={consultationUpdate.status}
                                onValueChange={(value) =>
                                  setConsultationUpdate((prev) => ({
                                    ...prev,
                                    status: value,
                                  }))
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="pending">
                                    Pending
                                  </SelectItem>
                                  <SelectItem value="confirmed">
                                    Confirmed
                                  </SelectItem>
                                  <SelectItem value="completed">
                                    Completed
                                  </SelectItem>
                                  <SelectItem value="cancelled">
                                    Cancelled
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            {/* Meeting Link */}
                            <div>
                              <Label htmlFor="meetingLink">Meeting Link</Label>
                              <Input
                                id="meetingLink"
                                placeholder="https://zoom.us/j/... or https://meet.google.com/..."
                                value={consultationUpdate.meetingLink}
                                onChange={(e) =>
                                  setConsultationUpdate((prev) => ({
                                    ...prev,
                                    meetingLink: e.target.value,
                                  }))
                                }
                              />
                            </div>

                            {/* Meeting Notes */}
                            <div>
                              <Label htmlFor="meetingNotes">
                                Meeting Notes
                              </Label>
                              <Textarea
                                id="meetingNotes"
                                placeholder="Add any notes or instructions for the student..."
                                value={consultationUpdate.meetingNotes}
                                onChange={(e) =>
                                  setConsultationUpdate((prev) => ({
                                    ...prev,
                                    meetingNotes: e.target.value,
                                  }))
                                }
                                rows={4}
                              />
                            </div>

                            <div className="flex justify-end gap-2">
                              <Button
                                onClick={() =>
                                  updateConsultationMutation.mutate({
                                    consultationId: selectedConsultation.id,
                                    ...consultationUpdate,
                                  })
                                }
                                disabled={
                                  updateConsultationMutation.isPending ||
                                  !consultationUpdate.status
                                }
                              >
                                {updateConsultationMutation.isPending
                                  ? "Updating..."
                                  : "Update Consultation"}
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Dialog open={summaryOpen} onOpenChange={setSummaryOpen}>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Consultation Summary</DialogTitle>
                            <DialogDescription>
                              Here is the summary for this consultation session.
                            </DialogDescription>
                          </DialogHeader>

                          {selectedSummary && (
                            <div className="space-y-3">
                              <p>
                                <strong>Type:</strong>{" "}
                                {selectedSummary.consultationType}
                              </p>
                              <p>
                                <strong>Date:</strong>{" "}
                                {selectedSummary.preferredDate} at{" "}
                                {selectedSummary.preferredTime}
                              </p>
                              <p>
                                <strong>Duration:</strong>{" "}
                                {selectedSummary.duration}
                              </p>
                              {selectedSummary.meetingNotes && (
                                <div>
                                  <strong>Notes:</strong>
                                  <p className="text-gray-700 mt-1">
                                    {selectedSummary.meetingNotes}
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          <div className="flex justify-end mt-4">
                            <Button onClick={() => setSummaryOpen(false)}>
                              Close
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <button
                        onClick={() => {
                          if (session.status === "completed") {
                            setSelectedSummary(session);
                            setSummaryOpen(true);
                          } else if (session.meetingLink) {
                            window.open(session.meetingLink, "_blank");
                          }
                        }}
                        className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                          session.status === "completed"
                            ? "text-gray-600 hover:bg-gray-50"
                            : "bg-green-600 text-white hover:bg-green-700"
                        }`}
                      >
                        {session.status === "completed"
                          ? "View Summary"
                          : "Join Session"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        case "visa482":
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isAdmin
                  ? "All 482 Visa Applications (Admin View)"
                  : "482 Visa Applications (Skills in Demand)"}
              </h2>
              {visa482Loading ? (
                <div className="text-center py-8">Loading applications...</div>
              ) : user482Applications.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg">No 482 visa applications yet</p>
                  <p className="text-sm mt-2">
                    Visit the Skills in Demand Visa page to start your
                    application
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {user482Applications.map((application: any) => (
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
                          <span>
                            {application.visaStream || "Not specified"}
                          </span>
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>
                            Applied on{" "}
                            {new Date(
                              application.createdAt,
                            ).toLocaleDateString()}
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
                            <Button
                              variant="outline"
                              size="sm"
                              data-testid={`button-view-482-${application.id}`}
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>
                                482 Visa Application - {application.firstName}{" "}
                                {application.lastName}
                              </DialogTitle>
                              <DialogDescription>
                                Complete application information
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-6 mt-4">
                              {/* Personal Information */}
                              <div>
                                <h3 className="text-lg font-semibold mb-3">
                                  Personal Information
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-gray-600">
                                      Full Name
                                    </Label>
                                    <p className="font-medium">
                                      {application.firstName}{" "}
                                      {application.lastName}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Email
                                    </Label>
                                    <p className="font-medium">
                                      {application.email}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Phone
                                    </Label>
                                    <p className="font-medium">
                                      {application.phone}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Date of Birth
                                    </Label>
                                    <p className="font-medium">
                                      {application.dateOfBirth
                                        ? new Date(
                                            application.dateOfBirth,
                                          ).toLocaleDateString()
                                        : "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Nationality
                                    </Label>
                                    <p className="font-medium">
                                      {application.nationality}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Passport Number
                                    </Label>
                                    <p className="font-medium">
                                      {application.passportNumber}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Passport Expiry
                                    </Label>
                                    <p className="font-medium">
                                      {application.passportExpiry
                                        ? new Date(
                                            application.passportExpiry,
                                          ).toLocaleDateString()
                                        : "N/A"}
                                    </p>
                                  </div>
                                  <div className="col-span-2">
                                    <Label className="text-gray-600">
                                      Current Address
                                    </Label>
                                    <p className="font-medium">
                                      {application.currentAddress}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              {/* Employment Information */}
                              <div>
                                <h3 className="text-lg font-semibold mb-3">
                                  Employment Information
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-gray-600">
                                      Visa Stream
                                    </Label>
                                    <p className="font-medium">
                                      {application.visaStream || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Employer Name
                                    </Label>
                                    <p className="font-medium">
                                      {application.employerName || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Employer ABN
                                    </Label>
                                    <p className="font-medium">
                                      {application.employerAbn || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Job Title
                                    </Label>
                                    <p className="font-medium">
                                      {application.jobTitle || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Occupation Code
                                    </Label>
                                    <p className="font-medium">
                                      {application.occupationCode || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Annual Salary
                                    </Label>
                                    <p className="font-medium">
                                      {application.annualSalary
                                        ? `$${application.annualSalary}`
                                        : "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Employment Start Date
                                    </Label>
                                    <p className="font-medium">
                                      {application.employmentStartDate
                                        ? new Date(
                                            application.employmentStartDate,
                                          ).toLocaleDateString()
                                        : "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Job Location
                                    </Label>
                                    <p className="font-medium">
                                      {application.jobLocation || "N/A"}
                                    </p>
                                  </div>
                                </div>
                              </div>

                              {/* English Language Test */}
                              {application.hasEnglishTest && (
                                <div>
                                  <h3 className="text-lg font-semibold mb-3">
                                    English Language Test
                                  </h3>
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <Label className="text-gray-600">
                                        Test Type
                                      </Label>
                                      <p className="font-medium">
                                        {application.testType || "N/A"}
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-gray-600">
                                        Test Date
                                      </Label>
                                      <p className="font-medium">
                                        {application.testDate
                                          ? new Date(
                                              application.testDate,
                                            ).toLocaleDateString()
                                          : "N/A"}
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-gray-600">
                                        Overall Score
                                      </Label>
                                      <p className="font-medium">
                                        {application.overallScore || "N/A"}
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-gray-600">
                                        Listening
                                      </Label>
                                      <p className="font-medium">
                                        {application.listeningScore || "N/A"}
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-gray-600">
                                        Reading
                                      </Label>
                                      <p className="font-medium">
                                        {application.readingScore || "N/A"}
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-gray-600">
                                        Writing
                                      </Label>
                                      <p className="font-medium">
                                        {application.writingScore || "N/A"}
                                      </p>
                                    </div>
                                    <div>
                                      <Label className="text-gray-600">
                                        Speaking
                                      </Label>
                                      <p className="font-medium">
                                        {application.speakingScore || "N/A"}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Additional Information */}
                              {application.additionalInfo && (
                                <div>
                                  <h3 className="text-lg font-semibold mb-3">
                                    Additional Information
                                  </h3>
                                  <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-gray-700">
                                      {application.additionalInfo}
                                    </p>
                                  </div>
                                </div>
                              )}

                              {/* Application Status */}
                              <div>
                                <h3 className="text-lg font-semibold mb-3">
                                  Application Status
                                </h3>
                                <div className="flex items-center gap-4">
                                  <Badge
                                    className={getStatusColor(
                                      application.status,
                                    )}
                                  >
                                    {getStatusIcon(application.status)}
                                    <span className="ml-1 capitalize">
                                      {application.status}
                                    </span>
                                  </Badge>
                                  {isAdmin && (
                                    <div className="flex items-center gap-2">
                                      <Select
                                        value={application.status}
                                        onValueChange={(value) => {
                                          updateVisa482StatusMutation.mutate({
                                            id: application.id,
                                            status: value,
                                          });
                                        }}
                                      >
                                        <SelectTrigger
                                          className="w-[180px]"
                                          data-testid={`select-status-${application.id}`}
                                        >
                                          <SelectValue placeholder="Update status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="pending">
                                            Pending
                                          </SelectItem>
                                          <SelectItem value="under_review">
                                            Under Review
                                          </SelectItem>
                                          <SelectItem value="approved">
                                            Approved
                                          </SelectItem>
                                          <SelectItem value="rejected">
                                            Rejected
                                          </SelectItem>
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
        case "resources":
          return (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <FileText className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Coming Soon
              </h3>
              <p className="text-gray-600">
                This section is under development.
              </p>
            </div>
          );
        case "files":
          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  User Applications Files
                </h3>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {studentDataApplication?.length} Total
                </span>
              </div>
              {studentDataApplication?.map((app) =>
                (() => {
                  // 👉 Calculation
                  const totalFiles = documentFields.length;
                  const submittedFiles = documentFields.filter(
                    (field) => app[field.key as keyof StudentApplication],
                  ).length;
                  const missingFiles = totalFiles - submittedFiles;

                  // 👉 JSX
                  return (
                    <div
                      key={app.id}
                      className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-blue-300"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 text-lg">
                            {app.preferredCourse}
                          </h4>
                          <div className="flex space-x-4 mt-1">
                            <p className="text-sm text-gray-600">
                              Total Files:
                              <span className="ml-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                                {totalFiles}
                              </span>
                            </p>
                            <p className="text-sm text-gray-600">
                              Missing Files:
                              <span className="ml-1 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                                {missingFiles}
                              </span>
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              app.status === "pending"
                                ? "bg-yellow-100 text-yellow-800"
                                : app.status === "approved"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {app.status}
                          </span>
                          <p className="text-xs text-gray-500 mt-2">
                            {app.createdAt &&
                              new Date(app.createdAt).toLocaleDateString(
                                "en-GB",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                },
                              )}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          {/* View Details Dialog */}
                          <Dialog
                            open={open}
                            onOpenChange={setOpen}
                            modal={false}
                          >
                            <DialogTrigger asChild>
                              <Button
                                className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium"
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedApplication(app);
                                  setOpen(true);
                                }}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                            </DialogTrigger>

                            {/* custom backdrop */}
                            {open && (
                              <div
                                className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
                                onClick={() => setOpen(false)}
                              />
                            )}

                            <DialogContent
                              className="max-w-4xl max-h-[80vh] overflow-y-auto z-50"
                              onInteractOutside={(e) => e.preventDefault()}
                            >
                              <DialogHeader>
                                <DialogTitle>
                                  Application Details - {app.fullName}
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

                          {/* Update Status Dialog */}
                          {missingFiles > 0 && (
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="destructive"
                                  size="sm"
                                  onClick={() => {
                                    setSelectedApplication(app);
                                    setStatusUpdateData({
                                      status: "documents_required",
                                      message: "",
                                    });
                                  }}
                                >
                                  <MessageSquare className="h-4 w-4 mr-1" />
                                  Request
                                </Button>
                              </DialogTrigger>

                              <DialogContent className="w-[95vw] max-w-lg md:max-w-2xl lg:max-w-3xl max-h-[85vh] overflow-y-auto rounded-xl">
                                <DialogHeader>
                                  <DialogTitle>Missing Documents</DialogTitle>
                                  <DialogDescription>
                                    The following documents are missing for{" "}
                                    <span className="font-semibold">
                                      {app.fullName}
                                    </span>
                                    .
                                  </DialogDescription>
                                </DialogHeader>

                                {/* Missing Files List */}
                                <div>
                                  <h3 className="font-semibold text-lg mb-3">
                                    Missing Documents
                                  </h3>
                                  <div className="grid grid-cols-1 md:grid-cols-1 gap-3">
                                    {documentFields
                                      .filter(
                                        (field) =>
                                          !app[
                                            field.key as keyof StudentApplication
                                          ],
                                      )
                                      .map((field) => (
                                        <div
                                          key={field.key}
                                          className="flex items-center justify-between p-3 border rounded-lg"
                                        >
                                          <div className="flex items-center gap-2">
                                            <FileText className="h-4 w-4" />
                                            <span className="text-sm">
                                              {field.label}
                                            </span>
                                          </div>
                                          <div className="flex items-center gap-2">
                                            <Badge
                                              variant="secondary"
                                              className="text-xs"
                                            >
                                              <XCircle className="h-3 w-3 mr-1" />
                                              Missing
                                            </Badge>
                                            <Button
                                              variant="outline"
                                              size="sm"
                                              className="text-xs h-6"
                                              onClick={() => {
                                                sendDocumentRequestMutation.mutate(
                                                  {
                                                    userId: app.userId,
                                                    applicationId: app.id,
                                                    subject: `Missing Document Request: ${field.label}`,
                                                    message: `We noticed that your ${field.label} is missing from your application. Please upload this document at your earliest convenience to proceed with your application.`,
                                                    requestedDocuments: [
                                                      field.label,
                                                    ],
                                                  },
                                                );
                                              }}
                                              disabled={
                                                sendDocumentRequestMutation.isPending
                                              }
                                            >
                                              {sendDocumentRequestMutation.isPending
                                                ? "..."
                                                : "Request"}
                                            </Button>
                                          </div>
                                        </div>
                                      ))}
                                  </div>
                                </div>

                                {/* Custom Message */}
                                <div className="mt-4">
                                  <Label htmlFor="message">
                                    Notification Message
                                  </Label>
                                  <Textarea
                                    id="message"
                                    placeholder="Please upload the missing documents to proceed with your application."
                                    value={statusUpdateData.message}
                                    onChange={(e) =>
                                      setStatusUpdateData((prev) => ({
                                        ...prev,
                                        message: e.target.value,
                                      }))
                                    }
                                    rows={4}
                                  />
                                </div>

                                {/* Request Button */}
                                <div className="flex justify-end mt-4">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      const missingDocs: string[] = [];
                                      documentFields.forEach((field) => {
                                        const hasDocument =
                                          app[
                                            field.key as keyof StudentApplication
                                          ];
                                        if (!hasDocument) {
                                          missingDocs.push(field.label);
                                        }
                                      });

                                      sendDocumentRequestMutation.mutate({
                                        userId: app.userId,
                                        applicationId: app.id,
                                        subject: `Missing Documents Required - ${missingDocs.length} documents`,
                                        message: `We have reviewed your application and found that the following documents are missing: ${missingDocs.join(", ")}. Please upload these documents to proceed with your application process.`,
                                        requestedDocuments: missingDocs,
                                      });
                                    }}
                                    className="flex items-center gap-2"
                                    disabled={
                                      sendDocumentRequestMutation.isPending
                                    }
                                  >
                                    <Send className="h-3 w-3" />
                                    {sendDocumentRequestMutation.isPending
                                      ? "Sending..."
                                      : "Request Missing Documents"}
                                  </Button>
                                </div>
                              </DialogContent>
                            </Dialog>
                          )}
                        </div>
                      </div>

                      {/* Messages */}
                      <div className="space-y-3 max-h-96 overflow-y-auto pt-2">
                        {documentMessages
                          .filter(
                            (message) =>
                              message.senderType === "user" &&
                              message.applicationId === app.id,
                          )
                          .sort(
                            (a, b) =>
                              new Date(b.createdAt).getTime() -
                              new Date(a.createdAt).getTime(),
                          )
                          .slice(0, 10)
                          .map((message) => (
                            <div
                              key={message.id}
                              className="border rounded-lg p-3 bg-blue-50 border-blue-200"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <h5 className="font-medium text-sm">
                                  {message.subject}
                                </h5>
                                <div className="flex items-center gap-1">
                                  <Badge variant="outline" className="text-xs">
                                    Response
                                  </Badge>
                                  <span className="text-xs text-gray-500">
                                    {format(
                                      new Date(message.createdAt),
                                      "MMM dd",
                                    )}
                                  </span>
                                </div>
                              </div>
                              <p className="text-xs text-gray-700 mb-2">
                                {message.message}
                              </p>

                              {/* Uploaded files */}
                              {message.attachments &&
                                message.attachments.length > 0 && (
                                  <div className="text-xs text-green-700 bg-green-50 p-2 rounded mt-2">
                                    <strong>
                                      Uploaded Files (
                                      {message.attachments.length}):
                                    </strong>
                                    <div className="mt-1 space-y-1">
                                      {message.attachments.map(
                                        (file, index) => (
                                          <div
                                            key={index}
                                            className="flex items-center gap-2"
                                          >
                                            <FileText className="h-3 w-3" />
                                            <span className="text-xs">
                                              {file}
                                            </span>
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              className="h-4 w-4 p-0"
                                              onClick={() => {
                                                const token =
                                                  localStorage.getItem("token");
                                                const fileUrl = `/api/files/applications/${message.userId}/${encodeURIComponent(file)}`;
                                                window.open(
                                                  `${fileUrl}?token=${token}`,
                                                  "_blank",
                                                );
                                              }}
                                            >
                                              <Download className="h-3 w-3" />
                                            </Button>
                                          </div>
                                        ),
                                      )}
                                    </div>
                                  </div>
                                )}

                              {/* Action buttons */}
                              <div className="flex justify-end gap-2 mt-2">
                                {message.status !== "completed" && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="text-xs h-6"
                                    onClick={() =>
                                      updateMessageStatusMutation.mutate({
                                        messageId: message.id,
                                        status: "viewed",
                                      })
                                    }
                                  >
                                    <Eye className="h-3 w-3 mr-1" />
                                    Mark as Viewed
                                  </Button>
                                )}
                                {message.status === "viewed" && (
                                  <Button
                                    variant="default"
                                    size="sm"
                                    className="text-xs h-6"
                                    onClick={() =>
                                      updateMessageStatusMutation.mutate({
                                        messageId: message.id,
                                        status: "completed",
                                      })
                                    }
                                  >
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Mark as Complete
                                  </Button>
                                )}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  );
                })(),
              )}
            </div>
          );

        default:
          return (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <FileText className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Coming Soon
              </h3>
              <p className="text-gray-600">
                This section is under development.
              </p>
            </div>
          );
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="flex-1 flex flex-col lg:flex-row p-1 gap-6">
          <div className="w-full lg:w-1/3 xl:w-96">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden sticky top-24">
              <div className="h-24 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 relative">
                <div className="absolute -bottom-12 left-6">
                  <div className="w-24 h-24 bg-white rounded-full p-1 shadow-lg">
                    <div className="w-full h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-2xl">
                        {user.avatar}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div
                    className={`w-3 h-3 rounded-full ${user.status === "Active" ? "bg-green-400" : "bg-gray-400"} shadow-lg`}
                  ></div>
                </div>
              </div>

              <div className="pt-16 pb-6 px-6">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {user.username}
                  </h2>
                  <p className="text-gray-600 mb-2">{user.email}</p>
                  <div className="flex items-center justify-center text-sm text-gray-500 mb-2">
                    <MapPin className="w-4 h-4 mr-1" />
                    {user.location}
                  </div>
                  <div className="flex items-center justify-center text-xs text-gray-400">
                    <Clock className="w-4 h-4 mr-1" />
                    Last active: {user.lastActive}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-3 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        user.isActive === true
                          ? "bg-green-500 text-white"
                          : "bg-gray-500 text-white"
                      }`}
                    >
                      {user.isActive ? "Active" : "Inactive"}
                    </span>
                    <p className="text-xs text-green-700 mt-2">
                      Account Status
                    </p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-3 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        user.role === "Admin"
                          ? "bg-purple-500 text-white"
                          : "bg-blue-500 text-white"
                      }`}
                    >
                      {user.role}
                    </span>
                    <p className="text-xs text-purple-700 mt-2">User Role</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-700">
                      Phone
                    </span>
                    <span className="text-sm text-gray-900">{user.phone}</span>
                  </div>

                  <div className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-sm font-medium text-gray-700">
                      Join Date
                    </span>
                    <span className="text-sm text-gray-900">
                      {user.createdAt &&
                        new Date(user.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2">
                    <span className="text-sm font-medium text-gray-700">
                      User ID
                    </span>
                    <span className="text-sm font-mono text-gray-900 bg-gray-100 px-2 py-1 rounded">
                      #{user.id.toString().padStart(4, "0")}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg text-sm font-medium">
                    Send Message
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                      Edit Profile
                    </button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                      View Logs
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="border-b border-gray-200 bg-gray-50">
              <div className="flex overflow-x-auto">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-all duration-200 ${
                        activeTab === tab.id
                          ? "border-blue-500 text-blue-600 bg-white"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-white/50"
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {tab.label}
                      {tab.count > 0 && (
                        <span
                          className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                            activeTab === tab.id
                              ? "bg-blue-100 text-blue-800"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Users Management Component
  const UsersManagement = () => {
    const [showModal, setShowModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [users, setUsers] = useState([
      {
        id: 1,
        name: "John Doe",
        email: "john.doe@email.com",
        phone: "+880 1234 567890",
        status: "Active",
        role: "Admin",
        joinDate: "2024-01-15",
      },
      {
        id: 2,
        name: "Sarah Khan",
        email: "sarah.khan@email.com",
        phone: "+880 1234 567891",
        status: "Active",
        role: "User",
        joinDate: "2024-01-20",
      },
      {
        id: 3,
        name: "Ahmed Ali",
        email: "ahmed.ali@email.com",
        phone: "+880 1234 567892",
        status: "Inactive",
        role: "User",
        joinDate: "2024-02-01",
      },
      {
        id: 4,
        name: "Maria Garcia",
        email: "maria.garcia@email.com",
        phone: "+880 1234 567893",
        status: "Active",
        role: "User",
        joinDate: "2024-02-05",
      },
      {
        id: 5,
        name: "David Wilson",
        email: "david.wilson@email.com",
        phone: "+880 1234 567894",
        status: "Active",
        role: "Admin",
        joinDate: "2024-02-10",
      },
      {
        id: 6,
        name: "Lisa Chen",
        email: "lisa.chen@email.com",
        phone: "+880 1234 567895",
        status: "Inactive",
        role: "User",
        joinDate: "2024-02-15",
      },
    ]);
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
      role: "User",
      status: "Active",
    });

    const usersPerPage = 5;
    const totalPages = Math.ceil(allUsers.length / usersPerPage);
    const startIndex = (currentPage - 1) * usersPerPage;
    const endIndex = startIndex + usersPerPage;
    //const currentUsers = users.slice(startIndex, endIndex);
    const currentUsers = allUsers.slice(startIndex, endIndex);

    const handleCreateUser = () => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        role: "User",
        status: "Active",
      });
      setShowModal(true);
    };

    const handleViewUser = (user) => {
      setSelectedUserId(user.id);
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newUser = {
        id: users.length + 1,
        ...formData,
        joinDate: new Date().toISOString().split("T")[0],
      };
      setUsers([...users, newUser]);
      setShowModal(false);
    };

    const handlePageChange = (page) => {
      if (page >= 1 && page <= totalPages) {
        setCurrentPage(page);
      }
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">Users Management</h2>
          {/*<button
            onClick={handleCreateUser}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create User
          </button>*/}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Email
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Role
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Join Date
                  </th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center mr-3">
                          <span className="text-white font-semibold text-sm">
                            {user.username.charAt(0)}
                          </span>
                        </div>
                        <span className="text-gray-900 font-medium">
                          {user.username}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600">{user.email}</td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.role === "Admin"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          user.isActive === true
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {user.isActive === true ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-gray-600">
                      {user.createdAt &&
                        new Date(user.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                    </td>
                    <td className="py-4 px-6">
                      <button
                        onClick={() => handleViewUser(user)}
                        className="flex items-center px-3 py-1 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors text-sm"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t border-gray-100">
            <div className="text-sm text-gray-700">
              Showing {startIndex + 1} to {Math.min(endIndex, users.length)} of{" "}
              {users.length} entries
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {[...Array(totalPages)].map((_, index) => {
                const page = index + 1;
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-1 rounded-md text-sm ${
                      currentPage === page
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">
                    Create New User
                  </h3>
                  <button
                    onClick={() => setShowModal(false)}
                    className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    required
                    placeholder="Enter full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                    required
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({ ...formData, role: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium shadow-md hover:shadow-lg"
                  >
                    Create User
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  };

  const menuItems = [
    { id: "home", icon: Home, label: "Home", badge: null },
    { id: "users", icon: Users, label: "Users", badge: allUsers.length },
    {
      id: "applications",
      icon: FileText,
      label: "Applications",
      badge: applications?.length,
    },
    {
      id: "visa482",
      icon: FileText,
      label: "Visa 482",
      badge: visa482Applications?.length,
    },
    {
      id: "Communication",
      icon: MessageSquare,
      label: "Communication",
      badge: chatConversations?.length,
    },
    {
      id: "Inquiries",
      icon: Home,
      label: "General Inquiries",
      badge: generalInquiries?.length,
    },
    {
      id: "Notices",
      icon: Bell,
      label: "Notices",
      badge: null,
    },
    { id: "profile", icon: User, label: "Profile", badge: null },
  ];

  const stats = [
    {
      title: "Total Users",
      value: "2,847",
      change: "+12%",
      color: "bg-blue-500",
    },
    {
      title: "Applications",
      value: "1,248",
      change: "+8%",
      color: "bg-green-500",
    },
    {
      title: "Consultations",
      value: "847",
      change: "+23%",
      color: "bg-purple-500",
    },
    {
      title: "Revenue",
      value: "$12,847",
      change: "+15%",
      color: "bg-orange-500",
    },
  ];

  const recentActivity = [
    {
      user: "John Doe",
      action: "Applied for consultation",
      time: "2 mins ago",
    },
    { user: "Sarah Khan", action: "Updated profile", time: "5 mins ago" },
    { user: "Ahmed Ali", action: "Submitted application", time: "10 mins ago" },
    {
      user: "Maria Garcia",
      action: "Scheduled consultation",
      time: "15 mins ago",
    },
  ];

  const renderContent = () => {
    if (selectedUserId && activeMenu === "users") {
      return (
        <UserDetailsView
          userId={selectedUserId}
          onBack={() => setSelectedUserId(null)}
        />
      );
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
                  <div className="mt-4 flex items-center">
                    <span className="text-sm font-medium text-green-600">
                      {stat.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">
                      from last month
                    </span>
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
      case "users":
        return <UsersManagement />;
      case "applications":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Applications
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {applications.map((application: StudentApplication) => (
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
                            onClick={() => setSelectedApplication(application)}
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

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="default"
                            size="sm"
                            onClick={() => {
                              setSelectedApplication(application);
                              setStatusUpdateData({
                                status: application.status || "",
                                message: "",
                              });
                            }}
                          >
                            <MessageSquare className="h-4 w-4" />
                            Update
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Update Application Status</DialogTitle>
                            <DialogDescription>
                              Update the status and send a notification to{" "}
                              {application.fullName}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="status">Status</Label>
                              <Select
                                value={statusUpdateData.status}
                                onValueChange={(value) =>
                                  setStatusUpdateData((prev) => ({
                                    ...prev,
                                    status: value,
                                  }))
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="pending">
                                    Pending
                                  </SelectItem>
                                  <SelectItem value="under_review">
                                    Under Review
                                  </SelectItem>
                                  <SelectItem value="documents_required">
                                    Documents Required
                                  </SelectItem>
                                  <SelectItem value="approved">
                                    Approved
                                  </SelectItem>
                                  <SelectItem value="rejected">
                                    Rejected
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label htmlFor="message">
                                Notification Message
                              </Label>
                              <Textarea
                                id="message"
                                placeholder="Enter a message to send to the student..."
                                value={statusUpdateData.message}
                                onChange={(e) =>
                                  setStatusUpdateData((prev) => ({
                                    ...prev,
                                    message: e.target.value,
                                  }))
                                }
                                rows={4}
                              />
                            </div>
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="outline"
                                onClick={() => setSelectedApplication(null)}
                              >
                                Cancel
                              </Button>
                              <Button
                                onClick={() =>
                                  updateStatusMutation.mutate({
                                    applicationId: application.id,
                                    status: statusUpdateData.status,
                                    message: statusUpdateData.message,
                                  })
                                }
                                disabled={
                                  updateStatusMutation.isPending ||
                                  !statusUpdateData.status
                                }
                              >
                                {updateStatusMutation.isPending
                                  ? "Updating..."
                                  : "Update & Notify"}
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "visa482":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {isAdmin
                ? "All 482 Visa Applications (Admin View)"
                : "482 Visa Applications (Skills in Demand)"}
            </h2>
            {visa482Loading || adminVisa482Loading ? (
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
                        <span>{application.visaStream || "Not specified"}</span>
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
                          <Button
                            variant="outline"
                            size="sm"
                            data-testid={`button-view-482-${application.id}`}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>
                              482 Visa Application - {application.firstName}{" "}
                              {application.lastName}
                            </DialogTitle>
                            <DialogDescription>
                              Complete application information
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-6 mt-4">
                            {/* Personal Information */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">
                                Personal Information
                              </h3>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-gray-600">
                                    Full Name
                                  </Label>
                                  <p className="font-medium">
                                    {application.firstName}{" "}
                                    {application.lastName}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Email</Label>
                                  <p className="font-medium">
                                    {application.email}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">Phone</Label>
                                  <p className="font-medium">
                                    {application.phone}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Date of Birth
                                  </Label>
                                  <p className="font-medium">
                                    {application.dateOfBirth
                                      ? new Date(
                                          application.dateOfBirth,
                                        ).toLocaleDateString()
                                      : "N/A"}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Nationality
                                  </Label>
                                  <p className="font-medium">
                                    {application.nationality}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Passport Number
                                  </Label>
                                  <p className="font-medium">
                                    {application.passportNumber}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Passport Expiry
                                  </Label>
                                  <p className="font-medium">
                                    {application.passportExpiry
                                      ? new Date(
                                          application.passportExpiry,
                                        ).toLocaleDateString()
                                      : "N/A"}
                                  </p>
                                </div>
                                <div className="col-span-2">
                                  <Label className="text-gray-600">
                                    Current Address
                                  </Label>
                                  <p className="font-medium">
                                    {application.currentAddress}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Employment Information */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">
                                Employment Information
                              </h3>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-gray-600">
                                    Visa Stream
                                  </Label>
                                  <p className="font-medium">
                                    {application.visaStream || "N/A"}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Employer Name
                                  </Label>
                                  <p className="font-medium">
                                    {application.employerName || "N/A"}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Employer ABN
                                  </Label>
                                  <p className="font-medium">
                                    {application.employerAbn || "N/A"}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Job Title
                                  </Label>
                                  <p className="font-medium">
                                    {application.jobTitle || "N/A"}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Occupation Code
                                  </Label>
                                  <p className="font-medium">
                                    {application.occupationCode || "N/A"}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Annual Salary
                                  </Label>
                                  <p className="font-medium">
                                    {application.annualSalary
                                      ? `$${application.annualSalary}`
                                      : "N/A"}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Employment Start Date
                                  </Label>
                                  <p className="font-medium">
                                    {application.employmentStartDate
                                      ? new Date(
                                          application.employmentStartDate,
                                        ).toLocaleDateString()
                                      : "N/A"}
                                  </p>
                                </div>
                                <div>
                                  <Label className="text-gray-600">
                                    Job Location
                                  </Label>
                                  <p className="font-medium">
                                    {application.jobLocation || "N/A"}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* English Language Test */}
                            {application.hasEnglishTest && (
                              <div>
                                <h3 className="text-lg font-semibold mb-3">
                                  English Language Test
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <Label className="text-gray-600">
                                      Test Type
                                    </Label>
                                    <p className="font-medium">
                                      {application.testType || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Test Date
                                    </Label>
                                    <p className="font-medium">
                                      {application.testDate
                                        ? new Date(
                                            application.testDate,
                                          ).toLocaleDateString()
                                        : "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Overall Score
                                    </Label>
                                    <p className="font-medium">
                                      {application.overallScore || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Listening
                                    </Label>
                                    <p className="font-medium">
                                      {application.listeningScore || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Reading
                                    </Label>
                                    <p className="font-medium">
                                      {application.readingScore || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Writing
                                    </Label>
                                    <p className="font-medium">
                                      {application.writingScore || "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <Label className="text-gray-600">
                                      Speaking
                                    </Label>
                                    <p className="font-medium">
                                      {application.speakingScore || "N/A"}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Additional Information */}
                            {application.additionalInfo && (
                              <div>
                                <h3 className="text-lg font-semibold mb-3">
                                  Additional Information
                                </h3>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                  <p className="text-gray-700">
                                    {application.additionalInfo}
                                  </p>
                                </div>
                              </div>
                            )}

                            {/* Application Status */}
                            <div>
                              <h3 className="text-lg font-semibold mb-3">
                                Application Status
                              </h3>
                              <div className="flex items-center gap-4">
                                <Badge
                                  className={getStatusColor(application.status)}
                                >
                                  {getStatusIcon(application.status)}
                                  <span className="ml-1 capitalize">
                                    {application.status}
                                  </span>
                                </Badge>
                                {isAdmin && (
                                  <div className="flex items-center gap-2">
                                    <Select
                                      value={application.status}
                                      onValueChange={(value) => {
                                        updateVisa482StatusMutation.mutate({
                                          id: application.id,
                                          status: value,
                                        });
                                      }}
                                    >
                                      <SelectTrigger
                                        className="w-[180px]"
                                        data-testid={`select-status-${application.id}`}
                                      >
                                        <SelectValue placeholder="Update status" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="pending">
                                          Pending
                                        </SelectItem>
                                        <SelectItem value="under_review">
                                          Under Review
                                        </SelectItem>
                                        <SelectItem value="approved">
                                          Approved
                                        </SelectItem>
                                        <SelectItem value="rejected">
                                          Rejected
                                        </SelectItem>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Notice Board Management</CardTitle>
                <CardDescription>
                  Create and manage notices visible to all users
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Create New Notice Form */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-medium mb-4">
                    Create New Notice
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="notice-title">Title</Label>
                      <Input
                        id="notice-title"
                        value={newNotice.title}
                        onChange={(e) =>
                          setNewNotice({
                            ...newNotice,
                            title: e.target.value,
                          })
                        }
                        placeholder="Enter notice title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="notice-message">Message</Label>
                      <Textarea
                        id="notice-message"
                        value={newNotice.message}
                        onChange={(e) =>
                          setNewNotice({
                            ...newNotice,
                            message: e.target.value,
                          })
                        }
                        placeholder="Enter notice message"
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label htmlFor="notice-type">Type</Label>
                      <Select
                        value={newNotice.type}
                        onValueChange={(value) =>
                          setNewNotice({ ...newNotice, type: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select notice type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="info">Info</SelectItem>
                          <SelectItem value="warning">Warning</SelectItem>
                          <SelectItem value="success">Success</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      onClick={() => createNoticeMutation.mutate(newNotice)}
                      disabled={
                        !newNotice.title ||
                        !newNotice.message ||
                        createNoticeMutation.isPending
                      }
                      className="w-full"
                    >
                      {createNoticeMutation.isPending
                        ? "Creating..."
                        : "Create Notice"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Active Notices</CardTitle>
                <CardDescription>
                  List of currently active notices
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Existing Notices */}
                <div>
                  <h3 className="text-lg font-medium mb-4">Existing Notices</h3>
                  {notices.length === 0 ? (
                    <div className="text-center py-8">
                      <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                      <p className="mt-1 text-sm text-gray-500">
                        No notices created yet
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {notices.map((notice: any) => (
                        <Card key={notice.id} className="relative">
                          <CardContent className="pt-4">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <h4 className="font-semibold">
                                    {notice.title}
                                  </h4>
                                  <Badge
                                    variant={
                                      notice.type === "urgent"
                                        ? "destructive"
                                        : notice.type === "warning"
                                          ? "secondary"
                                          : notice.type === "success"
                                            ? "default"
                                            : "outline"
                                    }
                                  >
                                    {notice.type}
                                  </Badge>
                                  {notice.isActive && (
                                    <Badge
                                      variant="outline"
                                      className="text-green-600"
                                    >
                                      Active
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-gray-600 mb-2">
                                  {notice.message}
                                </p>
                                <p className="text-xs text-gray-500">
                                  Created:{" "}
                                  {new Date(
                                    notice.createdAt,
                                  ).toLocaleDateString()}
                                </p>
                              </div>
                              <div className="flex space-x-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setEditingNotice(notice)}
                                >
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    updateNoticeMutation.mutate({
                                      noticeId: notice.id,
                                      updates: {
                                        isActive: !notice.isActive,
                                      },
                                    })
                                  }
                                  disabled={updateNoticeMutation.isPending}
                                >
                                  {notice.isActive ? "Hide" : "Show"}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => {
                                    if (
                                      confirm(
                                        "Are you sure you want to delete this notice?",
                                      )
                                    ) {
                                      deleteNoticeMutation.mutate(notice.id);
                                    }
                                  }}
                                  disabled={deleteNoticeMutation.isPending}
                                >
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                  {/* Edit Notice Dialog */}
                  {editingNotice && (
                    <Dialog
                      open={!!editingNotice}
                      onOpenChange={() => setEditingNotice(null)}
                    >
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit Notice</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="edit-title">Title</Label>
                            <Input
                              id="edit-title"
                              value={editingNotice.title}
                              onChange={(e) =>
                                setEditingNotice({
                                  ...editingNotice,
                                  title: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div>
                            <Label htmlFor="edit-message">Message</Label>
                            <Textarea
                              id="edit-message"
                              value={editingNotice.message}
                              onChange={(e) =>
                                setEditingNotice({
                                  ...editingNotice,
                                  message: e.target.value,
                                })
                              }
                              rows={4}
                            />
                          </div>
                          <div>
                            <Label htmlFor="edit-type">Type</Label>
                            <Select
                              value={editingNotice.type}
                              onValueChange={(value) =>
                                setEditingNotice({
                                  ...editingNotice,
                                  type: value,
                                })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="info">Info</SelectItem>
                                <SelectItem value="warning">Warning</SelectItem>
                                <SelectItem value="success">Success</SelectItem>
                                <SelectItem value="urgent">Urgent</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              onClick={() =>
                                updateNoticeMutation.mutate({
                                  noticeId: editingNotice.id,
                                  updates: {
                                    title: editingNotice.title,
                                    message: editingNotice.message,
                                    type: editingNotice.type,
                                  },
                                })
                              }
                              disabled={updateNoticeMutation.isPending}
                              className="flex-1"
                            >
                              {updateNoticeMutation.isPending
                                ? "Updating..."
                                : "Update Notice"}
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => setEditingNotice(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case "Communication":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Conversations List */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  User Conversations
                </CardTitle>
                <CardDescription>
                  Active chat conversations with users
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search conversations */}
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search conversations..."
                    value={chatSearchTerm}
                    onChange={(e) => setChatSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {conversationsLoading ? (
                  <div className="text-center py-4">
                    <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2" />
                    <p className="text-sm text-gray-500">
                      Loading conversations...
                    </p>
                  </div>
                ) : chatConversations.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-sm text-gray-500">
                      No conversations yet
                    </p>
                  </div>
                ) : (
                  <ScrollArea className="h-[600px]">
                    <div className="space-y-2">
                      {Array.isArray(chatConversations) &&
                        chatConversations
                          .filter((conv) => {
                            if (!chatSearchTerm) return true;
                            const user = allUsers.find(
                              (u) => u.id === conv.userId,
                            );
                            return (
                              user &&
                              (user.firstName
                                ?.toLowerCase()
                                .includes(chatSearchTerm.toLowerCase()) ||
                                user.lastName
                                  ?.toLowerCase()
                                  .includes(chatSearchTerm.toLowerCase()) ||
                                user.email
                                  ?.toLowerCase()
                                  .includes(chatSearchTerm.toLowerCase()))
                            );
                          })
                          .map((conversation) => {
                            const user = allUsers.find(
                              (u) => u.id === conversation.userId,
                            );
                            const isSelected =
                              selectedConversation?.id === conversation.id;

                            return (
                              <div
                                key={conversation.id}
                                onClick={() =>
                                  setSelectedConversation(conversation)
                                }
                                className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                                  isSelected
                                    ? "bg-blue-50 border-blue-200"
                                    : "hover:bg-gray-50 border-gray-200"
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <div className="flex-shrink-0">
                                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                      <User className="h-5 w-5 text-blue-600" />
                                    </div>
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                      <p className="font-medium text-sm">
                                        {user
                                          ? `${user.firstName} ${user.lastName}`
                                          : `User #${conversation.userId}`}
                                      </p>
                                      <Badge
                                        variant={
                                          conversation.status === "active"
                                            ? "default"
                                            : "secondary"
                                        }
                                        className="text-xs"
                                      >
                                        {conversation.status}
                                      </Badge>
                                    </div>
                                    <p className="text-sm text-gray-500 truncate">
                                      {user?.email || "No email"}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1">
                                      Last message:{" "}
                                      {format(
                                        new Date(conversation.lastMessageAt),
                                        "MMM dd, HH:mm",
                                      )}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>

            {/* Chat Messages */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  {selectedConversation
                    ? (() => {
                        const user = allUsers.find(
                          (u) => u.id === selectedConversation.userId,
                        );
                        return user
                          ? `Chat with ${user.firstName} ${user.lastName}`
                          : "Chat";
                      })()
                    : "Select a conversation"}
                </CardTitle>
                <CardDescription>
                  {selectedConversation
                    ? (() => {
                        const user = allUsers.find(
                          (u) => u.id === selectedConversation.userId,
                        );
                        return user
                          ? `${user.email} • ID: ${user.id}`
                          : `User ID: ${selectedConversation.userId}`;
                      })()
                    : "Choose a conversation from the list to start chatting"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!selectedConversation ? (
                  <div className="h-[500px] flex items-center justify-center">
                    <div className="text-center">
                      <MessageSquare className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        No conversation selected
                      </h3>
                      <p className="text-gray-500">
                        Choose a conversation from the list to view messages and
                        reply
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Messages Display */}
                    <ScrollArea className="h-[400px] border rounded-lg p-4">
                      {messagesLoading ? (
                        <div className="text-center py-4">
                          <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2" />
                          <p className="text-sm text-gray-500">
                            Loading messages...
                          </p>
                        </div>
                      ) : chatMessages.length === 0 ? (
                        <div className="text-center py-8">
                          <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                          <p className="text-sm text-gray-500">
                            No messages yet. Start the conversation!
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {chatMessages.map((message) => {
                            const isAdmin = message.senderType === "admin";
                            const sender = allUsers.find(
                              (u) => u.id === message.senderId,
                            );

                            return (
                              <div
                                key={message.id}
                                className={`flex ${isAdmin ? "justify-end" : "justify-start"}`}
                              >
                                <div
                                  className={`max-w-[70%] ${isAdmin ? "order-2" : "order-1"}`}
                                >
                                  <div
                                    className={`rounded-lg p-3 ${
                                      isAdmin
                                        ? "bg-blue-500 text-white ml-auto"
                                        : "bg-gray-100 text-gray-900"
                                    }`}
                                  >
                                    <p className="text-sm whitespace-pre-wrap">
                                      {message.message}
                                    </p>
                                  </div>
                                  <div
                                    className={`flex items-center gap-2 mt-1 text-xs text-gray-500 ${
                                      isAdmin ? "justify-end" : "justify-start"
                                    }`}
                                  >
                                    <span>
                                      {sender
                                        ? isAdmin
                                          ? "Admin"
                                          : `${sender.firstName} ${sender.lastName}`
                                        : "Unknown"}
                                    </span>
                                    <span>•</span>
                                    <span>
                                      {format(
                                        new Date(message.createdAt),
                                        "MMM dd, HH:mm",
                                      )}
                                    </span>
                                    {!message.read && !isAdmin && (
                                      <>
                                        <span>•</span>
                                        <Badge
                                          variant="secondary"
                                          className="text-xs"
                                        >
                                          Unread
                                        </Badge>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </ScrollArea>

                    {/* Message Input */}
                    <div className="space-y-3">
                      <Textarea
                        placeholder="Type your reply..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        className="min-h-[80px]"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && e.ctrlKey) {
                            e.preventDefault();
                            if (newMessage.trim() && selectedConversation) {
                              sendMessageMutation.mutate({
                                conversationId: selectedConversation.id,
                                message: newMessage.trim(),
                              });
                            }
                          }
                        }}
                      />
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                          Press Ctrl + Enter to send quickly
                        </p>
                        <Button
                          onClick={() => {
                            if (newMessage.trim() && selectedConversation) {
                              sendMessageMutation.mutate({
                                conversationId: selectedConversation.id,
                                message: newMessage.trim(),
                              });
                            }
                          }}
                          disabled={
                            !newMessage.trim() || sendMessageMutation.isPending
                          }
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          {sendMessageMutation.isPending ? (
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          ) : (
                            <Send className="h-4 w-4 mr-2" />
                          )}
                          Send Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        );
      case "consultation":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Consultations
            </h2>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        Consultation #{item}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Scheduled for today 2:00 PM
                      </p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    Join
                  </button>
                </div>
              ))}
            </div>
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
                <h3 className="text-xl font-semibold text-gray-900">
                  Admin User
                </h3>
                <p className="text-gray-600">admin@company.com</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  defaultValue="Admin User"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  defaultValue="admin@company.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  defaultValue="+880 1234 567890"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Department
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Administration</option>
                  <option>HR</option>
                  <option>IT</option>
                </select>
              </div>
            </div>
            <div className="mt-6">
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Save Changes
              </button>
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
            AdminPanel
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
                  3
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

export default AdminDashboard;
