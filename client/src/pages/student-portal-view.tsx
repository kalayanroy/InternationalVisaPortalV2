import { useEffect, useState } from "react";
import { useAuthState } from "@/hooks/useAuth";
import { useLocation, useParams } from "wouter";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  User as UserIcon,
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
  ArrowLeft,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import type { StudentApplication, User, Consultation } from "@shared/schema";

export default function StudentPortalView() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const { user, isAuthenticated, isAdmin, isLoading } = useAuthState();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const params = useParams();
  // Portal state
  const [activePortalTab, setActivePortalTab] = useState("user-application");
  // Sidebar and navigation state
  const [activeSection, setActiveSection] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    setLocation("/login");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out.",
    });
  };
  // Get student ID from URL parameters
  const studentId = params.studentId;
  // Fetch student application details
  const {
    data: studentData,
    isLoading: studentLoading,
    isError: studentError,
  } = useQuery<User>({
    queryKey: [`/api/users/${studentId}`],
    enabled: isAuthenticated && isAdmin && !!studentId,
  });

  const { data: studentDataApplication, isLoading: studentLoadingApplication } =
    useQuery<StudentApplication[]>({
      queryKey: [`/api/student-applications-user/${studentId}`],
      enabled: isAuthenticated && isAdmin && !!studentId,
    });

  // Fetch consultations for the student
  const {
    data: studentConsultations = [],
    isLoading: consultationsLoading,
    isError: consultationsError,
  } = useQuery<Consultation[]>({
    queryKey: [`/api/consultations-user/${studentId}`],
    enabled: isAuthenticated && isAdmin && !!studentId,
  });

  // Separate pagination state for consultations
  const [consultationsPage, setConsultationsPage] = useState(1);
  console.log(studentData);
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
  // Pagination logic
  const [applicationsPage, setApplicationsPage] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5);
  const itemsPerPage = 5;
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  // Filter users based on search term

  const currentUsers = studentData?.username;
  const totalPages = 1;

  // Pagination helpers for each tab
  const paginate = (items: any[], page: number) => {
    const startIndex = (page - 1) * itemsPerPage;
    return items.slice(startIndex, startIndex + itemsPerPage);
  };
  const statusStyles = {
    Approved: "bg-green-100 text-green-800",
    Pending: "bg-yellow-100 text-yellow-800",
    Rejected: "bg-red-100 text-red-800",
    Active: "bg-green-100 text-green-800",
    Inactive: "bg-red-100 text-red-800",
  };

  const renderPagination = (
    currentPage: number,
    totalItems: number,
    onPageChange: (page: number) => void,
  ) => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    return (
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Showing {Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)}{" "}
          to {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}{" "}
          items
        </div>
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </Button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              onClick={() => onPageChange(page)}
            >
              {page}
            </Button>
          ))}

          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      </div>
    );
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
            <p className="text-xs text-gray-500">DTR </p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
            <UserIcon className="h-5 w-5 text-orange-600" />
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
      <div className="flex-1 lg:ml-80">
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  onClick={() => setLocation("/admin-dashboard")}
                  className="text-gray-600 hover:text-gray-900"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
                <div className="h-6 w-px bg-gray-300" />
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    Student Details
                  </h1>
                  {studentError ? (
                    <p className="text-sm text-red-600">
                      Failed to load student information
                    </p>
                  ) : (
                    <p className="text-sm text-gray-600">
                      {studentData?.firstName} {studentData?.lastName}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.username}
                  </p>
                  <p className="text-xs text-gray-500">Admin</p>
                </div>
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <UserIcon className="h-4 w-4 text-orange-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* User Info Card - Left Side */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <div className="flex flex-col items-center">
                  <Avatar className="h-20 w-20">
                    <AvatarFallback className="text-2xl">Avatar</AvatarFallback>
                  </Avatar>
                  <h2 className="mt-4 text-2xl font-bold">
                    {studentData?.username}
                  </h2>
                  <p className="text-gray-500">{studentData?.email}</p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium">Contact Information</h3>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center">
                        <Mail className="mr-2 h-4 w-4 text-gray-500" />
                        <span>{studentData?.email}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="mr-2 h-4 w-4 text-gray-500" />
                        <span></span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="mr-2 h-4 w-4 text-gray-500" />
                        <span></span>
                      </div>
                      <div className="flex items-center">
                        <Globe className="mr-2 h-4 w-4 text-gray-500" />
                        <span></span>
                      </div>
                      <div className="flex items-center">
                        <BookOpen className="mr-2 h-4 w-4 text-gray-500" />
                        <span>PP Number: </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium">Study Preferences</h3>
                    <div className="mt-2 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Study Level:</span>
                        <span></span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Preferred Course:</span>
                        <span></span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">
                          Preferred Countries:
                        </span>
                        <span className="font-medium"></span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Preferred City:</span>
                        <span className="font-medium"></span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Budget:</span>
                        <span className="font-medium"></span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          {/* Tabs - Right Side */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="pt-6">
                <Tabs defaultValue="applications" className="w-full">
                  <TabsList className="grid w-full grid-cols-6">
                    <TabsTrigger value="applications">Applications</TabsTrigger>
                    <TabsTrigger value="consultations">
                      Consultation
                    </TabsTrigger>
                    <TabsTrigger value="conversations">
                      Conversations
                    </TabsTrigger>
                    <TabsTrigger value="notices">Notices</TabsTrigger>
                    <TabsTrigger value="resources">Resource</TabsTrigger>
                    <TabsTrigger value="files">File</TabsTrigger>
                  </TabsList>

                  {/* Applications Tab */}
                  <TabsContent value="applications">
                    <div className="rounded-lg border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Course</TableHead>
                            <TableHead>Country</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {paginate(
                            studentDataApplication ?? [],
                            applicationsPage,
                          ).map((app) => (
                            <TableRow key={app.id}>
                              <TableCell className="font-medium">
                                {app.title}
                              </TableCell>
                              <TableCell>{app.date}</TableCell>
                              <TableCell>
                                <span
                                  className={`rounded-full px-2 py-1 text-xs font-medium ${statusStyles[app.status as keyof typeof statusStyles]}`}
                                >
                                  {app.status}
                                </span>
                              </TableCell>
                              <TableCell className="text-right">
                                <Button variant="ghost" size="sm">
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                      {renderPagination(
                        applicationsPage,
                        2,
                        setApplicationsPage,
                      )}
                    </div>
                  </TabsContent>

                  {/* Consultations Tab */}
                  <TabsContent value="consultations">
                    <div className="rounded-lg border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Topic</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Time</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {consultationsLoading ? (
                            <TableRow>
                              <TableCell
                                colSpan={5}
                                className="text-center py-6 text-gray-500"
                              >
                                Loading consultations...
                              </TableCell>
                            </TableRow>
                          ) : consultationsError ? (
                            <TableRow>
                              <TableCell
                                colSpan={5}
                                className="text-center py-6 text-red-500"
                              >
                                Failed to load consultations. Please try again.
                              </TableCell>
                            </TableRow>
                          ) : studentConsultations &&
                            studentConsultations.length > 0 ? (
                            paginate(
                              studentConsultations,
                              consultationsPage,
                            ).map((consultation: Consultation) => (
                              <TableRow key={consultation.id}>
                                <TableCell className="font-medium">
                                  {consultation.consultationType ||
                                    "General Consultation"}
                                </TableCell>
                                <TableCell>
                                  {consultation.preferredDate}
                                </TableCell>
                                <TableCell>
                                  {consultation.preferredTime}
                                </TableCell>
                                <TableCell>
                                  <span
                                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                                      consultation.status === "completed"
                                        ? "bg-green-100 text-green-800"
                                        : consultation.status === "confirmed"
                                          ? "bg-blue-100 text-blue-800"
                                          : consultation.status === "cancelled"
                                            ? "bg-red-100 text-red-800"
                                            : "bg-yellow-100 text-yellow-800"
                                    }`}
                                  >
                                    {consultation.status || "pending"}
                                  </span>
                                </TableCell>
                                <TableCell className="text-right">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    data-testid={`button-view-consultation-${consultation.id}`}
                                  >
                                    <Eye className="h-4 w-4" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))
                          ) : (
                            <TableRow>
                              <TableCell
                                colSpan={5}
                                className="text-center py-6 text-gray-500"
                              >
                                No consultations found for this user
                              </TableCell>
                            </TableRow>
                          )}
                        </TableBody>
                      </Table>
                      {studentConsultations &&
                        studentConsultations.length > 0 &&
                        renderPagination(
                          consultationsPage,
                          studentConsultations.length,
                          setConsultationsPage,
                        )}
                    </div>
                  </TabsContent>

                  {/* Conversations Tab */}
                  <TabsContent value="conversations">
                    <div className="rounded-lg border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Subject</TableHead>
                            <TableHead>Last Message</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className="text-center py-6 text-gray-500"
                            >
                              No conversations found for this user
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>

                  {/* Notices Tab */}
                  <TabsContent value="notices">
                    <div className="rounded-lg border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Priority</TableHead>
                            <TableHead>Read Status</TableHead>
                            <TableHead className="text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className="text-center py-6 text-gray-500"
                            >
                              No notices found for this user
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>

                  {/* Resources Tab */}
                  <TabsContent value="resources">
                    <div className="rounded-lg border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Date Added</TableHead>
                            <TableHead className="text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className="text-center py-6 text-gray-500"
                            >
                              No resources found for this user
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>

                  {/* Files Tab */}
                  <TabsContent value="files">
                    <div className="rounded-lg border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Size</TableHead>
                            <TableHead>Uploaded</TableHead>
                            <TableHead className="text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className="text-center py-6 text-gray-500"
                            >
                              No files found for this user
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
