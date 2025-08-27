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
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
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
  
  // Student portal state
  const [selectedStudent, setSelectedStudent] = useState<StudentApplication | null>(null);
  const [isStudentPortalOpen, setIsStudentPortalOpen] = useState(false);
  const [activePortalTab, setActivePortalTab] = useState("profile");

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

  // Fetch all student applications
  const { data: applications = [], isLoading: applicationsLoading } = useQuery<StudentApplication[]>({
    queryKey: ["/api/admin/applications"],
    enabled: isAuthenticated && isAdmin,
  });

  // Open student portal
  const openStudentPortal = (student: StudentApplication) => {
    setSelectedStudent(student);
    setIsStudentPortalOpen(true);
    setActivePortalTab("profile");
  };

  // Don't render anything if not authenticated or not admin
  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  // Get status badge styling
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case "rejected":
        return <Badge className="bg-red-100 text-red-800">Rejected</Badge>;
      case "under_review":
        return <Badge className="bg-yellow-100 text-yellow-800">Under Review</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-800">Pending</Badge>;
    }
  };

  // Student Portal Component
  const StudentPortalDialog = () => {
    if (!selectedStudent) return null;

    return (
      <Dialog open={isStudentPortalOpen} onOpenChange={setIsStudentPortalOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>Student Portal - {selectedStudent.fullName}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsStudentPortalOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </DialogTitle>
            <DialogDescription>
              Complete student information and management portal
            </DialogDescription>
          </DialogHeader>

          <Tabs value={activePortalTab} onValueChange={setActivePortalTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="enroll">Enroll</TabsTrigger>
              <TabsTrigger value="conversation">Conversation</TabsTrigger>
              <TabsTrigger value="notice">Notice</TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Student Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Full Name</label>
                        <p className="text-lg font-semibold">{selectedStudent.fullName}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Email</label>
                        <p className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {selectedStudent.email}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Phone</label>
                        <p className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {selectedStudent.contactNumber}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Date of Birth</label>
                        <p>{selectedStudent.dateOfBirth}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Nationality</label>
                        <p className="flex items-center gap-2">
                          <Globe className="h-4 w-4" />
                          {selectedStudent.nationality}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Passport Number</label>
                        <p className="font-medium">{selectedStudent.passportNumber}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Study Level</label>
                        <p>{selectedStudent.studyLevel}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Preferred Course</label>
                        <p>{selectedStudent.preferredCourse}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Countries</label>
                        <p className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {selectedStudent.preferredCountries}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Budget</label>
                        <p>{selectedStudent.budget} {selectedStudent.budgetCurrency}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Application Status</label>
                        <div className="mt-1">
                          {getStatusBadge(selectedStudent.status)}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Documents Tab */}
            <TabsContent value="documents" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Submitted Documents
                  </CardTitle>
                  <CardDescription>
                    All documents submitted by the student for their application
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Document list - this would be populated with actual documents */}
                    {[
                      { name: "Passport Document", status: selectedStudent.passportDocument ? "Submitted" : "Missing" },
                      { name: "Academic Documents", status: selectedStudent.academicDocuments ? "Submitted" : "Missing" },
                      { name: "CV/Resume", status: selectedStudent.cvResume ? "Submitted" : "Missing" },
                      { name: "Statement of Purpose", status: selectedStudent.statementOfPurpose ? "Submitted" : "Missing" },
                      { name: "English Test Score", status: selectedStudent.englishTestScore ? "Submitted" : "Missing" },
                      { name: "Financial Documents", status: selectedStudent.financialDocuments ? "Submitted" : "Missing" },
                    ].map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4" />
                          <span className="text-sm">{doc.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {doc.status === "Submitted" ? (
                            <>
                              <Badge className="bg-green-100 text-green-800">Submitted</Badge>
                              <Button size="sm" variant="ghost">
                                <Download className="h-4 w-4" />
                              </Button>
                            </>
                          ) : (
                            <Badge className="bg-red-100 text-red-800">Missing</Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Enroll Tab */}
            <TabsContent value="enroll" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    Available Packages
                  </CardTitle>
                  <CardDescription>
                    Available enrollment packages for the student
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Sample packages */}
                    {[
                      {
                        name: "Standard Package",
                        description: "Basic application processing and guidance",
                        price: "$1,200",
                        features: ["Document review", "Application assistance", "Basic consultation"]
                      },
                      {
                        name: "Premium Package", 
                        description: "Comprehensive support with visa guidance",
                        price: "$2,500",
                        features: ["Everything in Standard", "Visa application help", "Priority support", "Interview preparation"]
                      },
                      {
                        name: "VIP Package",
                        description: "Complete end-to-end premium service",
                        price: "$5,000", 
                        features: ["Everything in Premium", "Personal advisor", "Accommodation help", "Post-arrival support"]
                      }
                    ].map((pkg, index) => (
                      <div key={index} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold">{pkg.name}</h3>
                          <span className="text-xl font-bold text-orange-600">{pkg.price}</span>
                        </div>
                        <p className="text-gray-600 mb-3">{pkg.description}</p>
                        <div className="space-y-1">
                          {pkg.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm">
                              <CheckCircle className="h-4 w-4 text-green-600" />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                        <Button className="mt-3 w-full" variant="outline">
                          Enroll Student
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Conversation Tab */}
            <TabsContent value="conversation" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Conversation History
                  </CardTitle>
                  <CardDescription>
                    Communication history with the student
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center py-8 text-gray-500">
                      <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>No conversations yet</p>
                      <p className="text-sm">Start a conversation with this student</p>
                    </div>
                    <Button className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Start Conversation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notice Tab */}
            <TabsContent value="notice" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notices Sent
                  </CardTitle>
                  <CardDescription>
                    All notices and notifications sent to this student
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center py-8 text-gray-500">
                      <Bell className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>No notices sent yet</p>
                      <p className="text-sm">Send important notifications to this student</p>
                    </div>
                    <Button className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Send Notice
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    );
  };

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
                                <TableCell>{application.preferredCourse}</TableCell>
                                <TableCell>{application.preferredCountries}</TableCell>
                                <TableCell>
                                  {getStatusBadge(application.status)}
                                </TableCell>
                                <TableCell>
                                  {application.createdAt ? format(new Date(application.createdAt), "MMM dd, yyyy") : "N/A"}
                                </TableCell>
                                <TableCell>
                                  <Button
                                    size="sm"
                                    onClick={() => openStudentPortal(application)}
                                    className="bg-orange-600 hover:bg-orange-700"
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

      {/* Student Portal Dialog */}
      <StudentPortalDialog />
    </div>
  );
}