import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  ChevronDown,
  User,
  LogOut,
  Settings,
  Phone,
  Mail,
  Globe,
  Star,
  BookOpen,
  Laptop,
  Heart,
  Plane,
  FileText,
  CreditCard,
  Languages,
  DollarSign,
  GraduationCap,
  CheckCircle,
  Trophy,
  Briefcase,
  Clock,
  Users,
  MapPin,
  Award,
  Camera,
  TrendingUp,
} from "lucide-react";
import { useAuthState } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import websiteLogo from "@assets/logoForWebsite.png";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated, logout } = useAuthState();

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (isMenuOpen && !target.closest("header")) {
        setIsMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      {/* Top Contact Bar - Hidden on mobile, shown on desktop */}
      <div className="hidden md:block bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2 text-sm text-gray-600">
            <div className="flex items-center space-x-4 lg:space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span className="hidden lg:inline">+ 1300 138 867</span>
                <span className="lg:hidden">Call Us</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span className="hidden xl:inline">
                  application@dtrconsultation.com
                </span>
                <span className="xl:hidden">Email</span>
              </div>
            </div>
            <div className="flex items-center">
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-600 hover:text-[#0891b2]"
                    >
                      <User className="h-4 w-4 mr-1" />
                      <span>{user?.firstName || user?.username}</span>
                      <ChevronDown className="h-3 w-3 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem>
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    {user?.role === "admin" && (
                      <DropdownMenuItem>
                        <Link
                          href="/admin-dashboard"
                          className="flex items-center w-full"
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}
                    {user?.role === "user" && (
                      <DropdownMenuItem>
                        <Link
                          href="/user-dashboard"
                          className="flex items-center w-full"
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-600 bg-gray-50 hover:text-black hover:bg-gray-50"
                  asChild
                >
                  <Link href="/login">Login</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white border-b relative z-40 overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 w-full overflow-x-hidden">
          <div className="flex justify-between items-center h-16 md:h-18 lg:h-20 flex-nowrap">
            {/* Logo - Mobile Optimized */}
            <Link href="/" className="flex-shrink-0 flex items-center min-w-0">
              <img
                src={websiteLogo}
                alt="DTRConsulation Logo"
                className="h-10 md:h-14 lg:h-16 w-auto mr-2 flex-shrink-0"
              />
              <div className="min-w-0 flex-1">
                <span className="text-base md:text-lg lg:text-xl font-bold text-[#0891b2] hidden xs:block truncate">
                  DTR Consultation
                </span>
                <span className="text-xs font-bold text-[#0891b2] xs:hidden">
                  DTR
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {/* Offers in Australia */}
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-[#0891b2] px-3 py-2 text-sm font-medium transition-colors">
                  <span>Offers in Australia</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    <Link
                      href="/migration-service"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Migration Service
                    </Link>
                    <Link
                      href="/english-test-book"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      English Test Book
                    </Link>
                  </div>
                </div>
              </div>

              {/* Study Destination */}
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-[#0891b2] px-3 py-2 text-sm font-medium transition-colors">
                  <span>Study Destination</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    <Link
                      href="/australia-universities"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Australia
                    </Link>
                    <Link
                      href="/uk-university"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      UK
                    </Link>
                    <Link
                      href="/usa-university"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      USA
                    </Link>
                    <Link
                      href="/canada-university"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Canada
                    </Link>
                    <div className="border-t border-gray-200 my-2"></div>
                    <Link
                      href="/study-destinations"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      All Destinations
                    </Link>
                  </div>
                </div>
              </div>

              {/* Find Course */}
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-[#0891b2] px-3 py-2 text-sm font-medium transition-colors">
                  <span>Find Course</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    <Link
                      href="/courses/undergraduate"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Undergraduate
                    </Link>
                    <Link
                      href="/courses/postgraduate"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Postgraduate
                    </Link>
                    <Link
                      href="/courses/phd"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      PhD
                    </Link>
                    <Link
                      href="/courses/diploma"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Diploma
                    </Link>
                  </div>
                </div>
              </div>

              {/* Our Services */}
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-[#0891b2] px-3 py-2 text-sm font-medium transition-colors">
                  <span>Our Services</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    <Link
                      href="/consultation"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Book Consultation
                    </Link>
                    <Link
                      href="/english-test-book"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      English Test
                    </Link>
                    <Link
                      href="/insurance"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Insurance
                    </Link>
                    <Link
                      href="/e-ticketing"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      E-Ticketing
                    </Link>
                    <Link
                      href="/migration-service"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      182 Visa
                    </Link>
                    <Link
                      href="/migration-service"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      186 Visa
                    </Link>
                    <Link
                      href="/migration-service"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Skilled Migration
                    </Link>
                    <Link
                      href="/migration-service"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Family Migration
                    </Link>
                  </div>
                </div>
              </div>

              {/* Apply Now */}
              <Link
                href="/student-application"
                className="text-gray-700 hover:text-[#0891b2] px-3 py-2 text-sm font-medium transition-colors"
              >
                Apply Now
              </Link>

              {/* About Us */}
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-[#0891b2] px-3 py-2 text-sm font-medium transition-colors">
                  <span>About Us</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    <Link
                      href="/our-teams"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Our Team
                    </Link>
                    <Link
                      href="/our-office"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Our Office
                    </Link>
                    <Link
                      href="/contact-fixed"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Contact Us
                    </Link>
                    <Link
                      href="/faqs"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      FAQs
                    </Link>
                    <Link
                      href="/resources"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Resources
                    </Link>
                    <Link
                      href="/events"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Events
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Controls */}
            <div className="lg:hidden flex items-center space-x-1">
              {/* Mobile Login Button - Compact */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-600 hover:text-[#0891b2] p-2 h-8 w-8"
                    >
                      <User className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 z-50">
                    <DropdownMenuItem>
                      <User className="h-4 w-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    {user?.role === "admin" && (
                      <DropdownMenuItem>
                        <Link
                          href="/admin-dashboard"
                          className="flex items-center w-full"
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Admin Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}
                    {user?.role === "user" && (
                      <DropdownMenuItem>
                        <Link
                          href="/user-dashboard"
                          className="flex items-center w-full"
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Dashboard
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-600 hover:text-[#0891b2] px-2 py-1 text-xs h-8 min-w-0"
                  asChild
                >
                  <Link href="/login">Login</Link>
                </Button>
              )}

              {/* Hamburger Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 h-8 w-8 flex items-center justify-center"
                aria-label="Toggle mobile menu"
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Enhanced Mobile Menu */}
      {isMenuOpen && (
        <>
          {/* Mobile Overlay */}
          <div
            className="lg:hidden fixed inset-0 bg-black/20 z-40 transition-opacity"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Mobile Menu Panel */}
          <div className="lg:hidden fixed top-[96px] left-0 right-0 bg-white border-b border-gray-200 shadow-xl z-50 mobile-menu-container">
            <div className="px-3 py-4">
              {/* Quick Contact Bar - Mobile */}
              <div className="bg-gradient-to-r from-teal-500 to-green-600 text-white p-3 rounded-lg mb-4">
                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-3 w-3" />
                    <a href="tel:+1300138867" className="hover:underline">
                      1300 138 867
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-3 w-3" />
                    <a
                      href="mailto:application@dtrconsultation.com"
                      className="hover:underline text-xs break-all"
                    >
                      application@dtrconsultation.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Compact Navigation Sections */}
              <div className="space-y-3">
                {/* Study Destinations - Compact */}
                <div className="bg-teal-50 border border-teal-200 rounded-lg p-3">
                  <h3 className="font-semibold text-teal-700 text-sm mb-2 flex items-center">
                    <Globe className="h-4 w-4 mr-2" />
                    Study Destinations
                  </h3>
                  <div className="grid grid-cols-2 gap-1 text-xs">
                    {[
                      { name: "Australia", href: "/australia-universities" },
                      { name: "UK", href: "/uk-university" },
                      { name: "USA", href: "/usa-university" },
                      { name: "Canada", href: "/canada-university" },
                    ].map((dest) => (
                      <Link
                        key={dest.name}
                        href={dest.href}
                        className="block p-2 text-gray-700 hover:bg-teal-100 hover:text-teal-700 rounded transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {dest.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Services - Compact */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <h3 className="font-semibold text-green-700 text-sm mb-2 flex items-center">
                    <Star className="h-4 w-4 mr-2" />
                    Our Services
                  </h3>
                  <div className="space-y-1 text-xs">
                    {[
                      { name: "Book Consultation", href: "/consultation" },
                      { name: "Insurance", href: "/insurance" },
                      { name: "E-Ticketing", href: "/e-ticketing" },
                      { name: "Migration Service", href: "/migration-service" },
                    ].map((service) => (
                      <Link
                        key={service.name}
                        href={service.href}
                        className="block p-2 text-gray-700 hover:bg-green-100 hover:text-green-700 rounded transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Courses - Compact */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h3 className="font-semibold text-blue-700 text-sm mb-2 flex items-center">
                    <GraduationCap className="h-4 w-4 mr-2" />
                    Find Courses
                  </h3>
                  <div className="grid grid-cols-2 gap-1 text-xs">
                    {[
                      { name: "Undergraduate", href: "/courses/undergraduate" },
                      { name: "Postgraduate", href: "/courses/postgraduate" },
                      { name: "PhD", href: "/courses/phd" },
                      { name: "Diploma", href: "/courses/diploma" },
                    ].map((course) => (
                      <Link
                        key={course.name}
                        href={course.href}
                        className="block p-2 text-gray-700 hover:bg-blue-100 hover:text-blue-700 rounded transition-colors"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {course.name}
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Quick Actions - Prominent */}
                <div className="space-y-2">
                  <Link
                    href="/student-application"
                    className="block w-full p-3 text-center font-medium text-white bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-700 hover:to-green-700 rounded-lg transition-all shadow-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Apply Now
                  </Link>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <Link
                      href="/our-teams"
                      className="block p-2 text-center text-gray-700 bg-gray-100 hover:bg-gray-200 rounded"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Our Team
                    </Link>
                    <Link
                      href="/contact-fixed"
                      className="block p-2 text-center text-gray-700 bg-gray-100 hover:bg-gray-200 rounded"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
