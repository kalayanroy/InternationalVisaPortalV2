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
  Loader2,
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
  const [loadingNav, setLoadingNav] = useState<string | null>(null);
  const [location, setLocation] = useLocation();
  const { user, isAuthenticated, logout } = useAuthState();

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  const handleNavigation = async (path: string, navType: string) => {
    setLoadingNav(navType);
    setIsMenuOpen(false);

    // Show loading for visual feedback
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLocation(path);
    setLoadingNav(null);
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
                <a
                  href="tel:1300138867"
                  className="hover:text-teal-600 transition-colors"
                >
                  <span className="hidden lg:inline">1300 138 867</span>
                  <span className="lg:hidden">Call Us</span>
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <a
                  href="mailto:application@dtrconsultation.com"
                  className="hover:text-teal-600 transition-colors"
                >
                  <span className="hidden xl:inline">
                    application@dtrconsultation.com
                  </span>
                  <span className="xl:hidden">Email</span>
                </a>
              </div>
            </div>
            <div className="flex items-center">
              {isAuthenticated ? (
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-600 hover:text-[#0891b2] h-8 px-2 focus:outline-none focus:ring-0 data-[state=open]:bg-transparent"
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
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16 md:h-18 lg:h-20">
            {/* Logo - Mobile Optimized */}
            <Link href="/" className="flex-shrink-0 flex items-center">
              <img
                src={websiteLogo}
                alt="DTR Consultation Logo"
                className="h-8 sm:h-10 md:h-12 lg:h-16 w-auto"
              />
              <div className="ml-2 flex flex-col">
                <span className="text-xs sm:text-sm md:text-lg lg:text-xl font-bold text-[#0891b2] leading-tight">
                  DTR Consultation
                </span>
                <span className="text-xs text-gray-500 hidden sm:block leading-tight">
                  Education & Migration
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
                    <button
                      onClick={() =>
                        handleNavigation("/skills-in-demand-visa", "Visa-482")
                      }
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2] flex items-center justify-between"
                      disabled={loadingNav === "Visa-482"}
                    >
                      <span> Visa 482</span>
                      {loadingNav === "Visa-482" && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0891b2]" />
                      )}
                    </button>
                    <button
                      onClick={() =>
                        handleNavigation("/Training-visa", "Visa-407")
                      }
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2] flex items-center justify-between"
                      disabled={loadingNav === "Visa-407"}
                    >
                      <span> Visa 407</span>
                      {loadingNav === "Visa-407" && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0891b2]" />
                      )}
                    </button>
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
                    {/*<Link
                      href="/find-courses"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2] font-medium border-b border-gray-100"
                    >
                      🎯 Explore Universities
                    </Link>*/}
                    <Link
                      href="/find-courses?level=Undergraduate"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Undergraduate
                    </Link>
                    <Link
                      href="/find-courses?level=Postgraduate"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Postgraduate
                    </Link>
                    <Link
                      href="/find-courses?level=PhD"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      PhD
                    </Link>
                    <Link
                      href="/find-courses?level=Diploma"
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
                    <button
                      onClick={() =>
                        handleNavigation(
                          "/migration-service/national-innovation-visa",
                          "visa-858",
                        )
                      }
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2] flex items-center justify-between"
                      disabled={loadingNav === "visa-858"}
                    >
                      <span>Visa 858</span>
                      {loadingNav === "visa-858" && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0891b2]" />
                      )}
                    </button>
                    <button
                      onClick={() =>
                        handleNavigation(
                          "/migration-service/subclass-190-visa",
                          "Visa-190",
                        )
                      }
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2] flex items-center justify-between"
                      disabled={loadingNav === "Visa-190"}
                    >
                      <span> Visa 190</span>
                      {loadingNav === "Visa-190" && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0891b2]" />
                      )}
                    </button>
                    <button
                      onClick={() =>
                        handleNavigation("/skills-in-demand-visa", "Visa-482")
                      }
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2] flex items-center justify-between"
                      disabled={loadingNav === "Visa-482"}
                    >
                      <span> Visa 482</span>
                      {loadingNav === "Visa-482" && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0891b2]" />
                      )}
                    </button>
                    <button
                      onClick={() =>
                        handleNavigation("/Training-visa", "Visa-407")
                      }
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2] flex items-center justify-between"
                      disabled={loadingNav === "Visa-407"}
                    >
                      <span> Visa 407</span>
                      {loadingNav === "Visa-407" && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0891b2]" />
                      )}
                    </button>
                    {/*<Link
                      href="/migration-service/subclass-190-visa"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Visa 190
                    </Link>*/}
                    <button
                      onClick={() =>
                        handleNavigation(
                          "/migration-service/subclass-189-visa",
                          "Skilled-Independent-Visa",
                        )
                      }
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2] flex items-center justify-between"
                      disabled={loadingNav === "Skilled-Independent-Visa"}
                    >
                      <span> Skilled Independent Visa</span>
                      {loadingNav === "Skilled-Independent-Visa" && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0891b2]" />
                      )}
                    </button>

                    <button
                      onClick={() =>
                        handleNavigation("/Training-visa", "Training-Visa")
                      }
                      className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2] flex items-center justify-between"
                      disabled={loadingNav === "Training-Visa"}
                    >
                      <span> Training Visa</span>
                      {loadingNav === "Training-Visa" && (
                        <Loader2 className="h-4 w-4 animate-spin text-[#0891b2]" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* About Us */}
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-[#0891b2] px-3 py-2 text-sm font-medium transition-colors">
                  <span>About Us</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-200 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="py-2">
                    <Link
                      href="/mission-vision"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Mission & Vision
                    </Link>
                    <Link
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0891b2]"
                    >
                      Career
                    </Link>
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
              {/* Apply Now */}
              <Link
                href="/student-application"
                className="bg-[#0891b2] text-white px-4 py-2 rounded-lg shadow-md hover:bg-[#067a91] transition-colors duration-300 font-medium"
              >
                Apply Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-1">
              {/* Mobile Contact Info - Only for larger mobile screens */}
              <div className="hidden sm:flex items-center space-x-3 mr-2">
                <a
                  href="tel:1300138867"
                  className="flex items-center text-xs text-gray-600 hover:text-teal-600"
                >
                  <Phone className="h-3 w-3 mr-1" />
                  <span className="hidden md:inline">Call</span>
                </a>
                <a
                  href="mailto:application@dtrconsultation.com"
                  className="flex items-center text-xs text-gray-600 hover:text-teal-600"
                >
                  <Mail className="h-3 w-3 mr-1" />
                  <span className="hidden md:inline">Email</span>
                </a>
              </div>

              {/* Mobile Login/User Menu */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-600 hover:text-black p-1.5 "
                    >
                      <User className="h-4 w-4" />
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
                  className="text-gray-600 hover:text-[#0891b2] px-2 py-1.5 text-xs"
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
                className="p-1.5 ml-1"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5 text-gray-700" />
                ) : (
                  <Menu className="h-5 w-5 text-gray-700" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Improved Layout */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-lg overflow-hidden mobile-menu-container">
          <div className="max-w-7xl mx-auto px-3 py-3">
            {/* Mobile Contact Info - Compact */}
            <div className="border-b border-gray-100 pb-3 mb-3 sm:hidden">
              <div className="grid grid-cols-1 gap-2 text-xs text-gray-600">
                <a
                  href="tel:1300138867"
                  className="flex items-center space-x-2 hover:text-teal-600 p-2 hover:bg-gray-50 rounded"
                >
                  <Phone className="h-3 w-3 text-teal-600" />
                  <span> 1300 138 867</span>
                </a>
                <a
                  href="mailto:application@dtrconsultation.com"
                  className="flex items-center space-x-2 hover:text-teal-600 p-2 hover:bg-gray-50 rounded"
                >
                  <Mail className="h-3 w-3 text-teal-600" />
                  <span className="text-xs">
                    application@dtrconsultation.com
                  </span>
                </a>
              </div>
            </div>

            <div className="space-y-2">
              {/* Study Destinations - Compact */}
              <div className="space-y-1">
                <div className="font-semibold text-sm text-teal-700 px-2 py-1.5 border-l-3 border-teal-500 bg-teal-50 rounded-r">
                  Study Destinations
                </div>
                <div className="grid grid-cols-2 gap-1 px-2">
                  <Link
                    href="/australia-universities"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Australia
                  </Link>
                  <Link
                    href="/uk-university"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    UK
                  </Link>
                  <Link
                    href="/usa-university"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    USA
                  </Link>
                  <Link
                    href="/canada-university"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Canada
                  </Link>
                  <Link
                    href="/find-courses"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                  >
                    Find Courses
                  </Link>
                </div>
              </div>

              {/* Services - Compact */}
              <div className="space-y-1">
                <div className="font-semibold text-sm text-green-700 px-2 py-1.5 border-l-3 border-green-500 bg-green-50 rounded-r">
                  Our Services
                </div>
                <div className="grid grid-cols-2 gap-1 px-2">
                  <Link
                    href="/consultation"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Consultation
                  </Link>
                  <Link
                    href="/insurance"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Insurance
                  </Link>
                  <Link
                    href="/e-ticketing"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    E-Ticketing
                  </Link>
                  <Link
                    href="/migration-service"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Migration
                  </Link>
                  <Link
                    href="/english-test-book"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    English Test
                  </Link>
                </div>
              </div>

              {/* About & Contact - Compact */}
              <div className="space-y-1">
                <div className="font-semibold text-sm text-purple-700 px-2 py-1.5 border-l-3 border-purple-500 bg-purple-50 rounded-r">
                  About & Support
                </div>
                <div className="grid grid-cols-2 gap-1 px-2">
                  <Link
                    href="/our-teams"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Our Team
                  </Link>
                  <Link
                    href="/our-office"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                  >
                    Our Office
                  </Link>
                  <Link
                    href="/contact-fixed"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Contact Us
                  </Link>
                  <Link
                    href="/faqs"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    FAQs
                  </Link>
                  <Link
                    href="/resources"
                    className="block px-2 py-1.5 text-xs text-gray-600 hover:text-[#0891b2] hover:bg-gray-50 rounded transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Resources
                  </Link>
                </div>
              </div>

              {/* Call-to-Action */}
              <div className="pt-2 mt-3 border-t border-gray-100">
                <Link
                  href="/student-application"
                  className="block w-full px-4 py-3 text-sm font-semibold text-center text-white bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-700 hover:to-green-700 rounded-lg shadow-sm transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Apply Now - Start Your Journey
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
