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
  Menu,
  Home,
  Bell,
  BookOpen,
  LogOut,
  Settings,
  BarChart3,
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
  const { data: stats = { users: 0, applications: 0, pendingApplications: 0, consultations: 0 } } = useQuery({
    queryKey: ["/api/admin/stats"],
    enabled: isAuthenticated && isAdmin,
  });

  // Don't render anything if not authenticated or not admin
  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  // Sidebar component
  const Sidebar = ({ className = "" }: { className?: string }) => (
    <div className={`${className} bg-white border-r border-gray-200 h-full flex flex-col`}
         style={{ fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif" }}>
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
            <p className="text-sm font-medium text-gray-900">{user?.username}</p>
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
              <Icon className={`h-4 w-4 ${isActive ? "text-white" : "text-gray-500"}`} />
              <div className="flex-1">
                <div className={`text-sm font-medium ${isActive ? "text-white" : "text-gray-900"}`}>
                  {item.label}
                </div>
                <div className={`text-xs ${isActive ? "text-orange-100" : "text-gray-500"}`}>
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
          <h1 className="text-lg font-semibold text-gray-900"
              style={{ fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif" }}>
            Admin Dashboard
          </h1>
          <div className="w-8" /> {/* Spacer for center alignment */}
        </div>

        {/* Content Area */}
        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="hidden lg:block mb-8">
              <h1 className="text-3xl font-bold text-gray-900"
                  style={{ fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif" }}>
                {menuItems.find(item => item.id === activeSection)?.label || "Dashboard"}
              </h1>
              <p className="mt-2 text-gray-600">
                Welcome back, {user?.username}! {menuItems.find(item => item.id === activeSection)?.description}
              </p>
            </div>

            {/* Content Sections */}
            {activeSection === "dashboard" && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                      <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.users}</div>
                      <p className="text-xs text-muted-foreground">Registered users</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.applications}</div>
                      <p className="text-xs text-muted-foreground">All submitted applications</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.pendingApplications}</div>
                      <p className="text-xs text-muted-foreground">Awaiting review</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Consultations</CardTitle>
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{stats.consultations}</div>
                      <p className="text-xs text-muted-foreground">Consultation bookings</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest system activities and updates</CardDescription>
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
                    <CardDescription>Manage and review student applications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <p className="text-gray-500">Application management content will be shown here</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Other Sections Placeholder */}
            {activeSection !== "dashboard" && activeSection !== "applications" && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>{menuItems.find(item => item.id === activeSection)?.label}</CardTitle>
                    <CardDescription>{menuItems.find(item => item.id === activeSection)?.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <p className="text-gray-500">Content for {activeSection} section will be implemented here</p>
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