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
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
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
  X,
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

  // Sidebar and navigation state
  const [activeSection, setActiveSection] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // No longer needed - student portal is now a separate page
  // User Management States
  const [userSearchTerm, setUserSearchTerm] = useState("");
  const [selectedUserRole, setSelectedUserRole] = useState("all");
  const [isCreateUserOpen, setIsCreateUserOpen] = useState(false);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(10);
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

  // Fetch all users for user management
  const { data: allUsers = [] } = useQuery<UserType[]>({
    queryKey: ["/api/admin/users"],
    enabled: isAuthenticated && isAdmin,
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

  // Pagination calculations
  const totalUsers = filteredUsers.length;
  const totalPages = Math.ceil(totalUsers / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const endIndex = startIndex + usersPerPage;
  const currentUsers = filteredUsers.slice(startIndex, endIndex);

  // Reset to page 1 when search/filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [userSearchTerm, selectedUserRole]);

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

  // Menu items configuration
  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      description: "Overview and statistics",
    },
    {
      id: "applications",
      label: "Applications",
      icon: FileText,
      description: "Student applications",
    },
    {
      id: "users",
      label: "User Management",
      icon: Users,
      description: "Manage system users",
    },
    {
      id: "consultations",
      label: "Consultations",
      icon: Calendar,
      description: "Consultation bookings",
    },
    {
      id: "documents",
      label: "Documents",
      icon: FolderOpen,
      description: "Document requests",
    },
    {
      id: "notifications",
      label: "Notifications",
      icon: Bell,
      description: "System notifications",
    },
    {
      id: "notices",
      label: "Notice Board",
      icon: MessageSquare,
      description: "Manage notices",
    },
    {
      id: "english-books",
      label: "English Books",
      icon: BookOpen,
      description: "Book applications",
    },
  ];

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    setLocation("/login");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
  };

  // Fetch admin stats
  const {
    data: stats = {
      users: 0,
      applications: 0,
      pendingApplications: 0,
      consultations: 0,
    },
  } = useQuery({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated && isAdmin,
  });

  // Fetch all student applications
  const { data: applications = [], isLoading: applicationsLoading } = useQuery<
    StudentApplication[]
  >({
    queryKey: ["/api/admin/applications"],
    enabled: isAuthenticated && isAdmin,
  });

  // Open student portal
  const openStudentPortal = (student: StudentApplication) => {
    setLocation(`/admin/student-portal/${student.id}`);
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Clock className="h-8 w-8 animate-spin mx-auto mb-4 text-orange-600" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated or not admin
  if (!isAuthenticated || !isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 mx-auto mb-4 text-red-500" />
          <h2 className="text-xl font-semibold mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-4">
            You need admin privileges to access this page.
          </p>
          <Button onClick={() => setLocation("/login")}>Go to Login</Button>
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
        return (
          <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>
        );
      default:
        return <Badge className="bg-gray-100 text-gray-800">Pending</Badge>;
    }
  };

  // Sidebar component
  const Sidebar = ({ className = "" }: { className?: string }) => (
    <div
      className={`${className} bg-white border-r border-gray-200 h-full flex flex-col`}
      style={{
        fontFamily:
          "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
      }}
    >
      {/* Logo and brand */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
            <BarChart3 className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Admin Panel</h2>
            <p className="text-xs text-gray-500">EduVisa Global</p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
            <User className="h-5 w-5 text-orange-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">
              {user?.username}
            </p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                isActive
                  ? "bg-orange-600 text-white shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isActive ? "text-white" : "text-gray-500"}`}
              />
              <div className="flex-1">
                <div
                  className={`text-sm font-medium ${isActive ? "text-white" : "text-gray-900"}`}
                >
                  {item.label}
                </div>
                <div
                  className={`text-xs ${isActive ? "text-orange-100" : "text-gray-500"}`}
                >
                  {item.description}
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Logout button */}
      <div className="p-4 border-t border-gray-200">
        <Button
          onClick={handleLogout}
          variant="outline"
          className="w-full justify-start gap-2 text-red-600 border-red-200 hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80 fixed inset-y-0 left-0 z-30">
        <Sidebar />
      </div>

      {/* Mobile Menu */}
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetContent side="left" className="p-0 w-80">
          <Sidebar />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 lg:ml-80">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
          </Sheet>
          <h1
            className="text-lg font-semibold text-gray-900"
            style={{
              fontFamily:
                "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
            }}
          >
            Admin Dashboard
          </h1>
          <div className="w-8" /> {/* Spacer for center alignment */}
        </div>

        {/* Content Area */}
        <main className="p-0">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            {/*<div className="hidden lg:block mb-8">
              <h1
                className="text-3xl font-bold text-gray-900"
                style={{
                  fontFamily:
                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                }}
              >
                {menuItems.find((item) => item.id === activeSection)?.label ||
                  "Dashboard"}
              </h1>
              <p className="mt-2 text-gray-600">
                Welcome back, {user?.username}!{" "}
                {
                  menuItems.find((item) => item.id === activeSection)
                    ?.description
                }
              </p>
            </div> */}

            {/* Content Sections */}
            {activeSection === "dashboard" && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        Total Users
                      </CardTitle>
                      <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.users}</div>
                      <p className="text-xs text-muted-foreground">
                        Registered users
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        Total Applications
                      </CardTitle>
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {stats.applications}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        All submitted applications
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        Pending Review
                      </CardTitle>
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {stats.pendingApplications}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Awaiting review
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        Consultations
                      </CardTitle>
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">
                        {stats.consultations}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Consultation bookings
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>
                      Latest system activities and updates
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8 text-gray-500">
                      Recent activity data will be displayed here
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Applications Section */}
            {activeSection === "applications" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Student Applications</CardTitle>
                    <CardDescription>
                      Manage and review student applications
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {applicationsLoading ? (
                      <div className="text-center py-8">
                        <Clock className="h-8 w-8 animate-spin mx-auto mb-4 text-orange-600" />
                        <p>Loading applications...</p>
                      </div>
                    ) : applications.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        <FileText className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                        <p>No applications found</p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Student Name</TableHead>
                              <TableHead>Email</TableHead>
                              <TableHead>Course</TableHead>
                              <TableHead>Country</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Submitted</TableHead>
                              <TableHead>Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {applications.map((application) => (
                              <TableRow key={application.id}>
                                <TableCell className="font-medium">
                                  {application.fullName}
                                </TableCell>
                                <TableCell>{application.email}</TableCell>
                                <TableCell>
                                  {application.preferredCourse}
                                </TableCell>
                                <TableCell>
                                  {application.preferredCountries}
                                </TableCell>
                                <TableCell>
                                  {getStatusBadge(application.status)}
                                </TableCell>
                                <TableCell>
                                  {application.createdAt
                                    ? format(
                                        new Date(application.createdAt),
                                        "MMM dd, yyyy",
                                      )
                                    : "N/A"}
                                </TableCell>
                                <TableCell>
                                  <Button
                                    size="sm"
                                    onClick={() =>
                                      openStudentPortal(application)
                                    }
                                    className="bg-orange-600 hover:bg-orange-700"
                                    data-testid={`button-view-application-${application.id}`}
                                  >
                                    <Eye className="h-4 w-4 mr-2" />
                                    View
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Other Sections Placeholder */}
            {activeSection !== "dashboard" &&
              activeSection !== "applications" && (
                <div className="space-y-6">
                  {activeSection === "users" && (
                    <>
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center justify-between">
                            <span className="flex items-center gap-2">
                              <Users className="h-5 w-5" />
                              User Management
                            </span>
                            <Dialog
                              open={isCreateUserOpen}
                              onOpenChange={setIsCreateUserOpen}
                            >
                              <DialogTrigger asChild>
                                <Button>
                                  <User className="h-4 w-4 mr-2" />
                                  Create User
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md" data-testid="dialog-create-user">
                                <DialogHeader>
                                  <DialogTitle>Create New User</DialogTitle>
                                  <DialogDescription>
                                    Add a new user to the system with
                                    appropriate role and permissions.
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <Label htmlFor="firstName">
                                        First Name
                                      </Label>
                                      <Input
                                        id="firstName"
                                        value={newUserData.firstName}
                                        onChange={(e) =>
                                          setNewUserData({
                                            ...newUserData,
                                            firstName: e.target.value,
                                          })
                                        }
                                        placeholder="Enter first name"
                                      />
                                    </div>
                                    <div>
                                      <Label htmlFor="lastName">
                                        Last Name
                                      </Label>
                                      <Input
                                        id="lastName"
                                        value={newUserData.lastName}
                                        onChange={(e) =>
                                          setNewUserData({
                                            ...newUserData,
                                            lastName: e.target.value,
                                          })
                                        }
                                        placeholder="Enter last name"
                                      />
                                    </div>
                                  </div>
                                  <div>
                                    <Label htmlFor="username">Username</Label>
                                    <Input
                                      id="username"
                                      value={newUserData.username}
                                      onChange={(e) =>
                                        setNewUserData({
                                          ...newUserData,
                                          username: e.target.value,
                                        })
                                      }
                                      placeholder="Enter username"
                                    />
                                  </div>
                                  <div>
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                      id="email"
                                      type="email"
                                      value={newUserData.email}
                                      onChange={(e) =>
                                        setNewUserData({
                                          ...newUserData,
                                          email: e.target.value,
                                        })
                                      }
                                      placeholder="Enter email address"
                                    />
                                  </div>
                                  <div>
                                    <Label htmlFor="password">Password</Label>
                                    <Input
                                      id="password"
                                      type="password"
                                      value={newUserData.password}
                                      onChange={(e) =>
                                        setNewUserData({
                                          ...newUserData,
                                          password: e.target.value,
                                        })
                                      }
                                      placeholder="Enter password"
                                    />
                                  </div>
                                  <div>
                                    <Label htmlFor="role">Role</Label>
                                    <Select
                                      value={newUserData.role}
                                      onValueChange={(value) =>
                                        setNewUserData({
                                          ...newUserData,
                                          role: value,
                                        })
                                      }
                                    >
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select role" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="user">
                                          User
                                        </SelectItem>
                                        <SelectItem value="admin">
                                          Admin
                                        </SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div className="flex justify-end gap-2">
                                    <Button
                                      variant="outline"
                                      onClick={() => setIsCreateUserOpen(false)}
                                    >
                                      Cancel
                                    </Button>
                                    <Button
                                      onClick={() =>
                                        createUserMutation.mutate(newUserData)
                                      }
                                      disabled={createUserMutation.isPending}
                                    >
                                      {createUserMutation.isPending
                                        ? "Creating..."
                                        : "Create User"}
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </CardTitle>
                          <CardDescription>
                            Manage registered users, their roles, and account
                            settings
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          {/* Search and Filter Controls */}
                          <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <div className="flex-1">
                              <Input
                                placeholder="Search users by name, email, or username..."
                                value={userSearchTerm}
                                onChange={(e) =>
                                  setUserSearchTerm(e.target.value)
                                }
                                className="w-full"
                              />
                            </div>
                            <div className="w-full sm:w-48">
                              <Select
                                value={selectedUserRole}
                                onValueChange={setSelectedUserRole}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Filter by role" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="all">All Roles</SelectItem>
                                  <SelectItem value="user">Users</SelectItem>
                                  <SelectItem value="admin">Admins</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          {/* Users Table */}
                          <div className="rounded-md border">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Name</TableHead>
                                  <TableHead>Email</TableHead>
                                  <TableHead>Username</TableHead>
                                  <TableHead>Role</TableHead>
                                  <TableHead>Status</TableHead>
                                  <TableHead>Joined</TableHead>
                                  <TableHead className="text-right">
                                    Actions
                                  </TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {currentUsers.map((user) => (
                                  <TableRow key={user.id}>
                                    <TableCell className="font-medium">
                                      {user.firstName} {user.lastName}
                                    </TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.username}</TableCell>
                                    <TableCell>
                                      <Badge
                                        className={getRoleColor(user.role)}
                                      >
                                        {user.role}
                                      </Badge>
                                    </TableCell>
                                    <TableCell>
                                      <Badge
                                        className={
                                          user.isActive
                                            ? "bg-green-100 text-green-800"
                                            : "bg-gray-100 text-gray-800"
                                        }
                                      >
                                        {user.isActive ? "Active" : "Inactive"}
                                      </Badge>
                                    </TableCell>
                                    <TableCell>
                                      {user.createdAt
                                        ? format(
                                            new Date(user.createdAt),
                                            "MMM dd, yyyy",
                                          )
                                        : "Unknown"}
                                    </TableCell>
                                    <TableCell className="text-right">
                                      <div className="flex justify-end gap-2">
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={() => handleEditUser(user)}
                                        >
                                          Edit
                                        </Button>
                                        <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={() =>
                                            handlePasswordReset(user)
                                          }
                                        >
                                          Reset Password
                                        </Button>
                                        {user.id !== 1 && (
                                          <Button
                                            variant="destructive"
                                            size="sm"
                                            onClick={() =>
                                              handleDeleteUser(user)
                                            }
                                            disabled={
                                              deleteUserMutation.isPending
                                            }
                                          >
                                            Delete
                                          </Button>
                                        )}
                                      </div>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                            {filteredUsers.length === 0 && (
                              <div className="text-center py-8">
                                <Users className="mx-auto h-12 w-12 text-gray-400" />
                                <p className="mt-2 text-sm text-gray-500">
                                  {userSearchTerm || selectedUserRole !== "all"
                                    ? "No users match your search criteria"
                                    : "No users found"}
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Pagination Controls */}
                          {totalPages > 1 && (
                            <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-t">
                              <div className="flex-1 flex justify-between sm:hidden">
                                <Button
                                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                  disabled={currentPage === 1}
                                  variant="outline"
                                  size="sm"
                                  data-testid="button-previous-page-mobile"
                                >
                                  Previous
                                </Button>
                                <Button
                                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                  disabled={currentPage === totalPages}
                                  variant="outline"
                                  size="sm"
                                  data-testid="button-next-page-mobile"
                                >
                                  Next
                                </Button>
                              </div>
                              <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                                <div>
                                  <p className="text-sm text-gray-700" data-testid="text-pagination-info">
                                    Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                                    <span className="font-medium">{Math.min(endIndex, totalUsers)}</span> of{' '}
                                    <span className="font-medium">{totalUsers}</span> users
                                  </p>
                                </div>
                                <div>
                                  <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                                    <Button
                                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                      disabled={currentPage === 1}
                                      variant="outline"
                                      size="sm"
                                      className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
                                      data-testid="button-previous-page"
                                    >
                                      <span className="sr-only">Previous</span>
                                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                        <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                                      </svg>
                                    </Button>
                                    
                                    {[...Array(totalPages)].map((_, index) => {
                                      const page = index + 1;
                                      if (
                                        page === 1 ||
                                        page === totalPages ||
                                        (page >= currentPage - 2 && page <= currentPage + 2)
                                      ) {
                                        return (
                                          <Button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            variant={currentPage === page ? "default" : "outline"}
                                            size="sm"
                                            className="relative inline-flex items-center px-4 py-2 text-sm font-semibold"
                                            data-testid={`button-page-${page}`}
                                          >
                                            {page}
                                          </Button>
                                        );
                                      } else if (
                                        page === currentPage - 3 ||
                                        page === currentPage + 3
                                      ) {
                                        return (
                                          <span key={page} className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 ring-1 ring-inset ring-gray-300 focus:outline-offset-0">
                                            ...
                                          </span>
                                        );
                                      }
                                      return null;
                                    })}
                                    
                                    <Button
                                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                      disabled={currentPage === totalPages}
                                      variant="outline"
                                      size="sm"
                                      className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0"
                                      data-testid="button-next-page"
                                    >
                                      <span className="sr-only">Next</span>
                                      <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                        <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                                      </svg>
                                    </Button>
                                  </nav>
                                </div>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      <Dialog
                        open={isEditUserOpen}
                        onOpenChange={setIsEditUserOpen}
                      >
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit User</DialogTitle>
                            <DialogDescription>
                              Update user information and role settings.
                            </DialogDescription>
                          </DialogHeader>
                          {editingUser && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="editFirstName">
                                    First Name
                                  </Label>
                                  <Input
                                    id="editFirstName"
                                    value={editUserData.firstName}
                                    onChange={(e) =>
                                      setEditUserData({
                                        ...editUserData,
                                        firstName: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="editLastName">
                                    Last Name
                                  </Label>
                                  <Input
                                    id="editLastName"
                                    value={editUserData.lastName}
                                    onChange={(e) =>
                                      setEditUserData({
                                        ...editUserData,
                                        lastName: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                              </div>
                              <div>
                                <Label htmlFor="editEmail">Email</Label>
                                <Input
                                  id="editEmail"
                                  type="email"
                                  value={editUserData.email}
                                  onChange={(e) =>
                                    setEditUserData({
                                      ...editUserData,
                                      email: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div>
                                <Label htmlFor="editRole">Role</Label>
                                <Select
                                  value={editUserData.role}
                                  onValueChange={(value) =>
                                    setEditUserData({
                                      ...editUserData,
                                      role: value,
                                    })
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="user">User</SelectItem>
                                    <SelectItem value="admin">Admin</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="flex justify-end gap-2">
                                <Button
                                  variant="outline"
                                  onClick={() => setIsEditUserOpen(false)}
                                >
                                  Cancel
                                </Button>
                                <Button
                                  onClick={() =>
                                    updateUserMutation.mutate({
                                      userId: editingUser.id,
                                      userData: editUserData,
                                    })
                                  }
                                  disabled={updateUserMutation.isPending}
                                >
                                  {updateUserMutation.isPending
                                    ? "Updating..."
                                    : "Update User"}
                                </Button>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </>
                  )}
                  <Card>
                    <CardHeader>
                      <CardTitle>
                        {
                          menuItems.find((item) => item.id === activeSection)
                            ?.label
                        }
                      </CardTitle>
                      <CardDescription>
                        {
                          menuItems.find((item) => item.id === activeSection)
                            ?.description
                        }
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8">
                        <p className="text-gray-500">
                          Content for {activeSection} section will be
                          implemented here
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
          </div>
        </main>
      </div>
    </div>
  );
}
