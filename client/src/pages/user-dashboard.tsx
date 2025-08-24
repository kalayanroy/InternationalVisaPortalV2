import React, { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { useAuthState } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import Header from "@/components/header";
import {
  Calendar,
  FileText,
  Bell,
  Clock,
  CheckCircle,
  GraduationCap,
  Settings,
  Menu,
  X,
  Home,
  FolderOpen,
} from "lucide-react";

interface UserProfile {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  profileImageUrl?: string;
  role?: string;
}

interface Application {
  id: number;
  userId: number;
  fullName: string;
  status: string;
  createdAt: string;
}

export default function UserDashboard() {
  const { toast } = useToast();
  const { user: authUser, isAuthenticated, isLoading: authLoading } = useAuthState();
  const [, setLocation] = useLocation();
  
  // State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [user, setUser] = useState<UserProfile | null>(null);
  const [hasCheckedAuth, setHasCheckedAuth] = useState(false);

  // Auth check effect
  useEffect(() => {
    if (!authLoading && !hasCheckedAuth) {
      setHasCheckedAuth(true);
      if (!isAuthenticated) {
        toast({
          title: "Access Denied",
          description: "Please log in to access your dashboard.",
          variant: "destructive",
        });
        setLocation("/login");
        return;
      }
    }
  }, [authLoading, isAuthenticated, hasCheckedAuth, toast, setLocation]);

  // User profile query
  const { data: profileData, isLoading: profileLoading } = useQuery({
    queryKey: ["/api/auth/user"],
    enabled: isAuthenticated && !authLoading,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  // Applications query
  const { data: applications = [] } = useQuery<Application[]>({
    queryKey: ["/api/user/applications"],
    enabled: isAuthenticated && !authLoading && !!profileData,
    staleTime: 2 * 60 * 1000,
    retry: false,
  });

  // Update user data when profile loads
  useEffect(() => {
    if (profileData && !user) {
      setUser(profileData as UserProfile);
    }
  }, [profileData, user]);

  // Menu items
  const menuItems = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "applications", label: "Application Status", icon: FileText },
    { id: "consultation", label: "Book Consultation", icon: Calendar },
    { id: "documents", label: "Documents", icon: FolderOpen },
    { id: "notices", label: "Notices", icon: Bell },
    { id: "profile", label: "Profile Settings", icon: Settings },
  ];

  // Event handlers
  const handleTabChange = useCallback((tabId: string) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);

  // Loading state
  if (authLoading || profileLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-20 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
            <p 
              className="text-gray-600 font-medium"
              style={{ fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif" }}
            >
              Loading dashboard...
            </p>
          </div>
        </div>
      </>
    );
  }

  // Render sidebar
  const renderSidebar = (isMobile = false) => (
    <nav className={`${isMobile ? 'flex-1 px-4 py-4' : 'flex-1 px-6 py-4'} space-y-2 overflow-y-auto`}>
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => handleTabChange(item.id)}
          className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-colors duration-200 ${
            activeTab === item.id
              ? "bg-teal-600 text-white shadow-md"
              : "text-gray-700 hover:bg-gray-100"
          }`}
          style={{
            fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
          }}
        >
          <div className="flex items-center space-x-3">
            <item.icon className="h-4 w-4" />
            <span>{item.label}</span>
          </div>
        </button>
      ))}
    </nav>
  );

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
                  fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                }}
              >
                Dashboard
              </h2>
              <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            {renderSidebar(true)}
          </div>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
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
                      fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    Dashboard
                  </h2>
                  <p
                    className="text-sm text-gray-500"
                    style={{
                      fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    Welcome, {user?.firstName || 'User'}
                  </p>
                </div>
              </div>
            </div>
            {renderSidebar()}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Mobile Header */}
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-4 flex-shrink-0">
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="sm" onClick={toggleSidebar}>
                <Menu className="h-5 w-5" />
              </Button>
              <h1
                className="text-lg font-semibold text-gray-900"
                style={{
                  fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                }}
              >
                {menuItems.find((item) => item.id === activeTab)?.label}
              </h1>
              <div className="w-10" />
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-4 lg:p-8">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="hidden lg:block mb-8">
                  <h1
                    className="text-3xl font-bold text-gray-900 mb-2"
                    style={{
                      fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    Welcome back, {user?.firstName || 'User'}!
                  </h1>
                  <p
                    className="text-gray-600"
                    style={{
                      fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                    }}
                  >
                    Manage your applications and track your education journey.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                  <Card className="bg-white shadow-sm border-0 hover:shadow-md transition-shadow duration-200">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle
                        className="text-sm font-medium text-gray-600"
                        style={{
                          fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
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
                          fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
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
                          fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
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
                          fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        {applications.filter(app => app.status === "pending").length}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-sm border-0 hover:shadow-md transition-shadow duration-200">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle
                        className="text-sm font-medium text-gray-600"
                        style={{
                          fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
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
                          fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        {applications.filter(app => app.status === "approved").length}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white shadow-sm border-0 hover:shadow-md transition-shadow duration-200">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle
                        className="text-sm font-medium text-gray-600"
                        style={{
                          fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        Profile Complete
                      </CardTitle>
                      <Settings className="h-5 w-5 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                      <div
                        className="text-2xl font-bold text-gray-900"
                        style={{
                          fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                        }}
                      >
                        {user ? "100%" : "0%"}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="space-y-6">
                <Card className="bg-white shadow-sm border-0">
                  <CardHeader>
                    <CardTitle
                      className="text-lg font-semibold text-gray-900"
                      style={{
                        fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                      }}
                    >
                      Profile Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label
                            htmlFor="firstName"
                            style={{
                              fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            First Name
                          </Label>
                          <Input
                            id="firstName"
                            value={user?.firstName || ""}
                            readOnly
                            className="bg-gray-50"
                          />
                        </div>
                        <div>
                          <Label
                            htmlFor="lastName"
                            style={{
                              fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            Last Name
                          </Label>
                          <Input
                            id="lastName"
                            value={user?.lastName || ""}
                            readOnly
                            className="bg-gray-50"
                          />
                        </div>
                        <div>
                          <Label
                            htmlFor="email"
                            style={{
                              fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            Email
                          </Label>
                          <Input
                            id="email"
                            value={user?.email || ""}
                            readOnly
                            className="bg-gray-50"
                          />
                        </div>
                        <div>
                          <Label
                            htmlFor="username"
                            style={{
                              fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                            }}
                          >
                            Username
                          </Label>
                          <Input
                            id="username"
                            value={user?.username || ""}
                            readOnly
                            className="bg-gray-50"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Other tabs placeholder */}
            {!["overview", "profile"].includes(activeTab) && (
              <div className="space-y-6">
                <Card className="bg-white shadow-sm border-0">
                  <CardContent className="p-8 text-center">
                    <p
                      className="text-gray-500"
                      style={{
                        fontFamily: "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                      }}
                    >
                      {menuItems.find((item) => item.id === activeTab)?.label} section coming soon...
                    </p>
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