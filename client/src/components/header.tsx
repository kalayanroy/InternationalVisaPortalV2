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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      {/* Top Contact Bar */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2 text-sm text-gray-600">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+ 1300 138 867</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>application@dtrconsultation.com</span>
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
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center">
                <img
                  src={websiteLogo}
                  alt="DTRConsulation Logo"
                  className="h-20 w-auto mr-2"
                />
                <span className="text-xl font-bold text-[#0891b2]">
                  DTR Consultation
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

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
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

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            <div className="space-y-1">
              <div className="font-medium text-gray-900 px-3 py-2">
                Offers in Australia
              </div>
              <Link
                href="/migration-service"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Migration Service
              </Link>
              <Link
                href="/english-test-book"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                English Test Book
              </Link>
            </div>
            <div className="space-y-1">
              <div className="font-medium text-gray-900 px-3 py-2">
                Study Destination
              </div>
              <Link
                href="/australia-universities"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Australia
              </Link>
              <Link
                href="/uk-university"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                UK
              </Link>
              <Link
                href="/usa-university"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                USA
              </Link>
              <Link
                href="/canada-university"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Canada
              </Link>
            </div>
            <div className="space-y-1">
              <div className="font-medium text-gray-900 px-3 py-2">
                Find Course
              </div>
              <Link
                href="/courses/undergraduate"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Undergraduate
              </Link>
              <Link
                href="/courses/postgraduate"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Postgraduate
              </Link>
              <Link
                href="/courses/phd"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                PhD
              </Link>
              <Link
                href="/courses/diploma"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Diploma
              </Link>
            </div>
            <div className="space-y-1">
              <div className="font-medium text-gray-900 px-3 py-2">
                Our Services
              </div>
              <Link
                href="/consultation"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Book Consultation
              </Link>
              <Link
                href="/insurance"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Insurance
              </Link>
              <Link
                href="/e-ticketing"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                E-Ticketing
              </Link>
            </div>
            <Link
              href="/student-application"
              className="block px-3 py-2 text-gray-700 hover:text-[#0891b2] font-medium"
            >
              Apply Now
            </Link>
            <div className="space-y-1">
              <div className="font-medium text-gray-900 px-3 py-2">
                About Us
              </div>
              <Link
                href="/our-teams"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Our Team
              </Link>
              <Link
                href="/our-office"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Our Office
              </Link>
              <Link
                href="/contact-fixed"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                Contact Us
              </Link>
              <Link
                href="/faqs"
                className="block px-6 py-2 text-sm text-gray-600 hover:text-[#0891b2]"
              >
                FAQs
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
