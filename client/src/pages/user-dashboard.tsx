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
      id: "Communication",
      icon: MessageSquare,
      label: "Communication",
      badge: "3",
    },
    {
      id: "Consultation",
      icon: Home,
      label: "Book Consultation",
      badge: "3",
    },
    {
      id: "DocRequests",
      icon: Home,
      label: "Document Requests",
      badge: "3",
    },
    {
      id: "Notices",
      icon: Bell,
      label: "Notices",
      badge: "3",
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
  // Chat state management
  const [userConversation, setUserConversation] =
    useState<ChatConversation | null>(null);
  const { data: conversationData, isLoading: conversationLoading } = useQuery({
    queryKey: ["/api/chat/conversation"],
    retry: false,
  });

  // Send message mutation (after conversation query)
  const sendMessageMutation = useMutation({
    mutationFn: async (messageData: {
      conversationId?: number;
      message: string;
    }) => {
      return await apiRequest("POST", "/api/chat/messages", messageData);
    },
    onSuccess: () => {
      setNewMessage("");
      refetchMessages();
      queryClient.invalidateQueries({ queryKey: ["/api/chat/conversation"] });
      queryClient.invalidateQueries({
        queryKey: ["/api/chat/messages", conversationData?.conversation?.id],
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

  // Fetch chat messages for user conversation
  const {
    data: chatMessages = [],
    isLoading: messagesLoading,
    refetch: refetchMessages,
  } = useQuery<ChatMessage[]>({
    queryKey: ["/api/chat/messages", conversationData?.conversation?.id],
    queryFn: async () => {
      if (!conversationData?.conversation?.id) return [];
      const token = localStorage.getItem("token");
      console.log(token);
      const response = await fetch(
        `/api/chat/messages/${conversationData.conversation.id}`,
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
    enabled: Boolean(isAuthenticated && conversationData?.conversation?.id),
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
      conversationId: conversationData?.conversation?.id,
      message: newMessage.trim(),
    });
  };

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
              <CardTitle>Notice Board Management</CardTitle>
              <CardDescription>
                Create and manage notices visible to all users
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Create New Notice Form */}
              <div className="border rounded-lg p-4">
                <h3 className="text-lg font-medium mb-4">Create New Notice</h3>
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
        );
      case "Communication":
        return (
          <div className="grid grid-cols-12 lg:grid-cols-1 gap-6">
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

export default UserDashboard;
