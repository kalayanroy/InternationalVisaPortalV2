import { useEffect, useState } from "react";
import { useAuthState } from "@/hooks/useAuth";
import { useLocation } from "wouter";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Users,
  FileText,
  Calendar,
  GraduationCap,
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
  BarChart3,
  Bell,
  Settings,
  LogOut,
  Menu,
  X,
  Home,
  BookOpen,
  Shield,
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import type {
  StudentApplication,
  User as UserType,
  Notification,
  DocumentMessage,
  EnglishBookApplication,
} from "@shared/schema";

export default function AdminDashboard() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const { user, isAuthenticated, isAdmin, isLoading } = useAuthState();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Sidebar and Navigation States
  const [activeTab, setActiveTab] = useState("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Sidebar Navigation Items
  const sidebarItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "users", label: "User Management", icon: Users },
    { id: "applications", label: "Applications", icon: FileText },
    { id: "consultations", label: "Consultations", icon: Calendar },
    { id: "english-books", label: "English Books", icon: BookOpen },
    { id: "inquiries", label: "General Inquiries", icon: Mail },
    { id: "documents", label: "Document Messages", icon: FolderOpen },
    { id: "notices", label: "Notice Management", icon: Bell },
    { id: "notifications", label: "Notification History", icon: MessageSquare },
    { id: "security", label: "Security & Access", icon: Shield },
  ];

  const [selectedApplication, setSelectedApplication] =
    useState<StudentApplication | null>(null);
  const [statusUpdateData, setStatusUpdateData] = useState({
    status: "",
    message: "",
  });
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
  const [documentRequestData, setDocumentRequestData] = useState({
    subject: "",
    message: "",
    requestedDocuments: [] as string[],
  });
  const [userDocuments, setUserDocuments] = useState<any>(null);

  // User Management States
  const [userSearchTerm, setUserSearchTerm] = useState("");
  const [selectedUserRole, setSelectedUserRole] = useState("all");
  const [isCreateUserOpen, setIsCreateUserOpen] = useState(false);
  const [isEditUserOpen, setIsEditUserOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserType | null>(null);
  const [isPasswordResetOpen, setIsPasswordResetOpen] = useState(false);
  const [passwordResetUser, setPasswordResetUser] = useState<UserType | null>(
    null,
  );
  const [newUserData, setNewUserData] = useState({
    username: "",
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    role: "user",
  });
  const [editUserData, setEditUserData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "",
  });
  const [passwordResetData, setPasswordResetData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  // Notification History States
  const [notificationSearchTerm, setNotificationSearchTerm] = useState("");
  const [selectedNotificationType, setSelectedNotificationType] =
    useState("all");
  const [selectedNotificationStatus, setSelectedNotificationStatus] =
    useState("all");
  const [selectedDateRange, setSelectedDateRange] = useState("all");
  const [selectedNotification, setSelectedNotification] =
    useState<Notification | null>(null);
  const [isNotificationDetailsOpen, setIsNotificationDetailsOpen] =
    useState(false);

  // Fetch all student applications
  const { data: applications = [], isLoading: applicationsLoading } = useQuery<
    StudentApplication[]
  >({
    queryKey: ["/api/admin/applications"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch dashboard statistics
  const {
    data: stats = {
      users: 0,
      applications: 0,
      pendingApplications: 0,
      notifications: 0,
    },
  } = useQuery<{
    users: number;
    applications: number;
    pendingApplications: number;
    notifications: number;
  }>({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch all users for user management
  const { data: allUsers = [] } = useQuery<UserType[]>({
    queryKey: ["/api/admin/users"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch document messages
  const { data: documentMessages = [] } = useQuery<DocumentMessage[]>({
    queryKey: ["/api/admin/document-messages"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch all consultations for admin management
  const { data: consultations = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/consultations"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch all general inquiries for admin management
  const { data: generalInquiries = [], isLoading: inquiriesLoading } = useQuery<
    any[]
  >({
    queryKey: ["/api/general-inquiries"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch all notices for admin management
  const { data: notices = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/notices"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch notification history for admin management
  const { data: notificationHistory = [] } = useQuery<Notification[]>({
    queryKey: ["/api/admin/notifications"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch English book applications for admin management
  const { data: englishBookApplications = [] } = useQuery<any[]>({
    queryKey: ["/api/english-book-applications"],
    enabled: isAuthenticated && isAdmin,
  });

  const [selectedConsultation, setSelectedConsultation] = useState<any>(null);
  const [consultationUpdate, setConsultationUpdate] = useState({
    status: "",
    meetingLink: "",
    meetingNotes: "",
  });

  // Notice board state
  const [newNotice, setNewNotice] = useState({
    title: "",
    message: "",
    type: "info",
  });
  const [editingNotice, setEditingNotice] = useState<any>(null);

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
        throw new Error(errorData.message || "Failed to send document request");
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

  // Fetch user documents mutation
  const fetchUserDocumentsMutation = useMutation({
    mutationFn: async (userId: number) => {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/admin/users/${userId}/documents`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch user documents");
      }

      return response.json();
    },
    onSuccess: (data) => {
      setUserDocuments(data);
    },
    onError: (error: Error) => {
      toast({
        title: "Fetch Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update document message status mutation
  const updateMessageStatusMutation = useMutation({
    mutationFn: async ({
      messageId,
      status,
    }: {
      messageId: number;
      status: string;
    }) => {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `/api/admin/document-messages/${messageId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to update message status");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Status Updated",
        description: "Document message status updated successfully.",
      });
      queryClient.invalidateQueries({
        queryKey: ["/api/admin/document-messages"],
      });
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
      queryClient.invalidateQueries({ queryKey: ["/api/admin/consultations"] });
      setSelectedConsultation(null);
      setConsultationUpdate({ status: "", meetingLink: "", meetingNotes: "" });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // User Management Mutations
  const createUserMutation = useMutation({
    mutationFn: async (userData: any) => {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/admin/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to create user");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "User created successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      setIsCreateUserOpen(false);
      setNewUserData({
        username: "",
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        role: "user",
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

  const updateUserMutation = useMutation({
    mutationFn: async ({
      userId,
      userData,
    }: {
      userId: number;
      userData: any;
    }) => {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update user");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "User updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      setIsEditUserOpen(false);
      setEditingUser(null);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (userId: number) => {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete user");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "User deleted successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: async ({
      userId,
      password,
    }: {
      userId: number;
      password: string;
    }) => {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `/api/admin/users/${userId}/reset-password`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ password }),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to reset password");
      }

      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Password reset successfully",
      });
      setIsPasswordResetOpen(false);
      setPasswordResetUser(null);
      setPasswordResetData({ newPassword: "", confirmPassword: "" });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Mark notification as read mutation
  const markNotificationReadMutation = useMutation({
    mutationFn: async (notificationId: number) => {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `/api/admin/notifications/${notificationId}/read`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || "Failed to mark notification as read",
        );
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/notifications"] });
      toast({
        title: "Success",
        description: "Notification marked as read",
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

  // Delete notification mutation
  const deleteNotificationMutation = useMutation({
    mutationFn: async (notificationId: number) => {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `/api/admin/notifications/${notificationId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to delete notification");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/notifications"] });
      toast({
        title: "Success",
        description: "Notification deleted successfully",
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

  // Update English book application status mutation
  const updateEnglishBookStatusMutation = useMutation({
    mutationFn: async ({
      applicationId,
      status,
    }: {
      applicationId: number;
      status: string;
    }) => {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `/api/english-book-applications/${applicationId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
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
        title: "Success",
        description: "English book application status updated successfully",
      });
      queryClient.invalidateQueries({ 
        queryKey: ["/api/english-book-applications"] 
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

  // Helper function to get status badge variant
  const getStatusVariant = (status: string) => {
    switch (status) {
      case "approved":
        return "default";
      case "pending":
        return "secondary";
      case "under_review":
        return "outline";
      case "rejected":
        return "destructive";
      case "documents_required":
        return "secondary";
      default:
        return "secondary";
    }
  };

  // Helper function to get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "under_review":
        return <AlertCircle className="h-4 w-4" />;
      case "rejected":
        return <XCircle className="h-4 w-4" />;
      case "documents_required":
        return <FileText className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  // Redirect to login if not authenticated or not admin
  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !isAdmin)) {
      toast({
        title: "Access Denied",
        description: "You need admin privileges to access this page.",
        variant: "destructive",
      });
      setLocation("/login");
      return;
    }
  }, [isAuthenticated, isAdmin, isLoading, toast, setLocation]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  // User management helper functions
  const filteredUsers = allUsers.filter((user) => {
    const matchesSearch =
      userSearchTerm === "" ||
      user.firstName?.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
      user.lastName?.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(userSearchTerm.toLowerCase());

    const matchesRole =
      selectedUserRole === "all" || user.role === selectedUserRole;

    return matchesSearch && matchesRole;
  });

  const handleEditUser = (user: UserType) => {
    setEditingUser(user);
    setEditUserData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email,
      role: user.role,
    });
    setIsEditUserOpen(true);
  };

  const handlePasswordReset = (user: UserType) => {
    setPasswordResetUser(user);
    setIsPasswordResetOpen(true);
  };

  const handleDeleteUser = (user: UserType) => {
    if (user.id === 1) {
      toast({
        title: "Cannot Delete",
        description: "Cannot delete the main admin account",
        variant: "destructive",
      });
      return;
    }

    if (
      window.confirm(
        `Are you sure you want to delete user ${user.firstName} ${user.lastName}? This action cannot be undone.`,
      )
    ) {
      deleteUserMutation.mutate(user.id);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-100 text-red-800";
      case "user":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Notification history helper functions
  const getNotificationTypeColor = (type: string) => {
    switch (type) {
      case "application_status":
        return "bg-blue-100 text-blue-800";
      case "appointment":
        return "bg-green-100 text-green-800";
      case "document_request":
        return "bg-orange-100 text-orange-800";
      case "general":
        return "bg-purple-100 text-purple-800";
      case "system":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getNotificationStatusColor = (read: boolean) => {
    return read ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";
  };

  const filterNotificationsByDateRange = (
    notifications: Notification[],
    range: string,
  ) => {
    const now = new Date();
    const startOfDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );

    switch (range) {
      case "today":
        return notifications.filter(
          (notification) => new Date(notification.createdAt) >= startOfDay,
        );
      case "week":
        const weekAgo = new Date(
          startOfDay.getTime() - 7 * 24 * 60 * 60 * 1000,
        );
        return notifications.filter(
          (notification) => new Date(notification.createdAt) >= weekAgo,
        );
      case "month":
        const monthAgo = new Date(
          startOfDay.getTime() - 30 * 24 * 60 * 60 * 1000,
        );
        return notifications.filter(
          (notification) => new Date(notification.createdAt) >= monthAgo,
        );
      case "all":
      default:
        return notifications;
    }
  };

  const filteredNotifications = filterNotificationsByDateRange(
    notificationHistory,
    selectedDateRange,
  ).filter((notification) => {
    const matchesSearch =
      notificationSearchTerm === "" ||
      notification.title
        .toLowerCase()
        .includes(notificationSearchTerm.toLowerCase()) ||
      notification.message
        .toLowerCase()
        .includes(notificationSearchTerm.toLowerCase());

    const matchesType =
      selectedNotificationType === "all" ||
      notification.type === selectedNotificationType;
    const matchesStatus =
      selectedNotificationStatus === "all" ||
      (selectedNotificationStatus === "read" && notification.read) ||
      (selectedNotificationStatus === "unread" && !notification.read);

    return matchesSearch && matchesType && matchesStatus;
  });

  const handleViewNotificationDetails = (notification: Notification) => {
    setSelectedNotification(notification);
    setIsNotificationDetailsOpen(true);
  };

  // Don't render anything if not authenticated or not admin
  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <h2 
            className="text-xl font-bold text-gray-900"
            style={{
              fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
            }}
          >
            Admin Panel
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "default" : "ghost"}
              className={`
                w-full justify-start transition-all duration-200 hover:scale-[1.02]
                ${activeTab === item.id 
                  ? "bg-orange-600 text-white shadow-md" 
                  : "text-gray-700 hover:bg-gray-100"
                }
              `}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              style={{
                fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
              }}
            >
              <item.icon className="mr-3 h-4 w-4" />
              {item.label}
            </Button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <Button
            variant="ghost"
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={() => {
              localStorage.removeItem("token");
              setLocation("/");
              window.location.reload();
            }}
            style={{
              fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
            }}
          >
            <LogOut className="mr-3 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center">
                <Button
                  variant="ghost"
                  size="sm"
                  className="lg:hidden mr-3"
                  onClick={() => setIsSidebarOpen(true)}
                >
                  <Menu className="h-5 w-5" />
                </Button>
                <div>
                  <h1 
                    className="text-2xl font-bold text-gray-900"
                    style={{
                      fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    {sidebarItems.find(item => item.id === activeTab)?.label || "Dashboard"}
                  </h1>
                  <p className="text-sm text-gray-600">
                    Welcome back, {user?.username}! Manage your admin tasks efficiently.
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge variant="secondary" className="hidden sm:flex">
                  {user?.role?.toUpperCase()}
                </Badge>
                <div className="text-sm text-gray-500 hidden sm:block">
                  {user?.email}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="animate-in fade-in duration-300">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <Card className="hover:shadow-lg transition-shadow duration-200">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                      <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.users}</div>
                      <p className="text-xs text-muted-foreground">Registered users</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow duration-200">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.applications}</div>
                      <p className="text-xs text-muted-foreground">All submitted applications</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow duration-200">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.pendingApplications}</div>
                      <p className="text-xs text-muted-foreground">Awaiting review</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow duration-200">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Notifications Sent</CardTitle>
                      <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.notifications || 0}</div>
                      <p className="text-xs text-muted-foreground">User notifications</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common administrative tasks</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Button
                        variant="outline"
                        className="h-auto flex-col items-start p-4 space-y-2"
                        onClick={() => setActiveTab("applications")}
                      >
                        <FileText className="h-6 w-6 text-orange-600" />
                        <div className="text-left">
                          <div className="font-medium">Review Applications</div>
                          <div className="text-sm text-muted-foreground">
                            {stats.pendingApplications} pending
                          </div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-auto flex-col items-start p-4 space-y-2"
                        onClick={() => setActiveTab("users")}
                      >
                        <Users className="h-6 w-6 text-blue-600" />
                        <div className="text-left">
                          <div className="font-medium">Manage Users</div>
                          <div className="text-sm text-muted-foreground">
                            {stats.users} total users
                          </div>
                        </div>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-auto flex-col items-start p-4 space-y-2"
                        onClick={() => setActiveTab("notices")}
                      >
                        <Bell className="h-6 w-6 text-green-600" />
                        <div className="text-left">
                          <div className="font-medium">Send Notice</div>
                          <div className="text-sm text-muted-foreground">
                            Notify all users
                          </div>
                        </div>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Placeholder for other tabs - will be added in next iteration */}
            {activeTab !== "overview" && (
              <div className="text-center py-12">
                <div className="text-lg font-medium text-gray-500">
                  {sidebarItems.find(item => item.id === activeTab)?.label} content coming soon...
                </div>
                <p className="text-sm text-gray-400 mt-2">
                  This section is being redesigned with the new layout.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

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
            <div><strong>Full Name:</strong> {application.fullName}</div>
            <div><strong>Email:</strong> {application.email}</div>
            <div><strong>Phone:</strong> {application.contactNumber}</div>
            <div><strong>Date of Birth:</strong> {application.dateOfBirth}</div>
            <div><strong>Nationality:</strong> {application.nationality}</div>
            <div><strong>Passport Number:</strong> {application.passportNumber}</div>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-3">Study Preferences</h3>
          <div className="space-y-2 text-sm">
            <div><strong>Preferred Course:</strong> {application.preferredCourse}</div>
            <div><strong>Countries:</strong> {application.preferredCountries}</div>
            <div><strong>City:</strong> {application.preferredCity}</div>
            <div><strong>Study Level:</strong> {application.studyLevel}</div>
            <div><strong>Budget:</strong> {application.budget} {application.budgetCurrency}</div>
            <div><strong>Intake:</strong> {application.preferredIntake}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
                  <CardTitle className="text-sm font-medium">
                    Total Users
                  </CardTitle>
