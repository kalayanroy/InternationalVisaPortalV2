import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Menu,
  X,
  Home,
  User,
  Settings,
  Bell,
  Search,
  ShoppingCart,
  Heart,
  MessageCircle,
  Grid3X3,
  ChevronDown,
  Globe,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  GraduationCap,
  BookOpen,
  Users,
  Award,
  Building,
  FileText
} from "lucide-react";

export default function DemoNavigation() {
  const [activeNav, setActiveNav] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Navigation Demo Showcase
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore 5 different navigation styles and designs for modern web applications.
              Each demo showcases unique layouts, interactions, and visual approaches.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Demo Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[
            { id: 1, name: "Classic Horizontal", color: "bg-blue-500" },
            { id: 2, name: "Modern Sidebar", color: "bg-purple-500" },
            { id: 3, name: "Mobile-First", color: "bg-green-500" },
            { id: 4, name: "Mega Menu", color: "bg-orange-500" },
            { id: 5, name: "Floating Action", color: "bg-teal-500" }
          ].map((nav) => (
            <Button
              key={nav.id}
              onClick={() => setActiveNav(nav.id)}
              variant={activeNav === nav.id ? "default" : "outline"}
              className={`${activeNav === nav.id ? nav.color + " text-white hover:" + nav.color.replace("bg-", "hover:bg-") : ""} px-6 py-2`}
            >
              {nav.name}
            </Button>
          ))}
        </div>

        {/* Demo 1: Classic Horizontal Navigation */}
        {activeNav === 1 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                Classic Horizontal Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                {/* Demo Navigation */}
                <nav className="bg-white border-b">
                  <div className="max-w-7xl mx-auto px-4">
                    <div className="flex justify-between items-center h-16">
                      {/* Logo */}
                      <div className="flex items-center">
                        <div className="flex-shrink-0">
                          <span className="text-2xl font-bold text-blue-600">EduVisa</span>
                        </div>
                      </div>

                      {/* Navigation Links */}
                      <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                          <a href="#" className="text-blue-600 px-3 py-2 text-sm font-medium border-b-2 border-blue-600">Home</a>
                          <a href="#" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">About</a>
                          <a href="#" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">Services</a>
                          <a href="#" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">Universities</a>
                          <a href="#" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">Contact</a>
                        </div>
                      </div>

                      {/* Right side */}
                      <div className="flex items-center space-x-4">
                        <Search className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" />
                        <Bell className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" />
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Login
                        </Button>
                      </div>
                    </div>
                  </div>
                </nav>

                {/* Demo Content */}
                <div className="p-8 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-4">Classic Horizontal Navigation Features:</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Clean horizontal layout with logo, menu items, and action buttons</li>
                    <li>• Active state indication with border highlighting</li>
                    <li>• Responsive design with mobile hamburger menu</li>
                    <li>• Search and notification icons for enhanced functionality</li>
                    <li>• Perfect for traditional business websites and corporate portals</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 2: Modern Sidebar Navigation */}
        {activeNav === 2 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                Modern Sidebar Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="flex h-96">
                  {/* Sidebar */}
                  <div className="w-64 bg-gray-900 text-white">
                    {/* Logo */}
                    <div className="p-6">
                      <div className="flex items-center">
                        <GraduationCap className="w-8 h-8 text-purple-400" />
                        <span className="ml-2 text-xl font-bold">EduVisa</span>
                      </div>
                    </div>

                    {/* Navigation */}
                    <nav className="mt-8">
                      <div className="px-4 space-y-2">
                        <a href="#" className="bg-purple-600 text-white group flex items-center px-4 py-3 text-sm font-medium rounded-lg">
                          <Home className="w-5 h-5 mr-3" />
                          Dashboard
                        </a>
                        <a href="#" className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-4 py-3 text-sm font-medium rounded-lg">
                          <BookOpen className="w-5 h-5 mr-3" />
                          Universities
                        </a>
                        <a href="#" className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-4 py-3 text-sm font-medium rounded-lg">
                          <FileText className="w-5 h-5 mr-3" />
                          Applications
                        </a>
                        <a href="#" className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-4 py-3 text-sm font-medium rounded-lg">
                          <Users className="w-5 h-5 mr-3" />
                          Students
                        </a>
                        <a href="#" className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-4 py-3 text-sm font-medium rounded-lg">
                          <Award className="w-5 h-5 mr-3" />
                          Achievements
                        </a>
                        <a href="#" className="text-gray-300 hover:bg-gray-700 hover:text-white group flex items-center px-4 py-3 text-sm font-medium rounded-lg">
                          <Settings className="w-5 h-5 mr-3" />
                          Settings
                        </a>
                      </div>
                    </nav>

                    {/* User Profile */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center px-4 py-3 bg-gray-800 rounded-lg">
                        <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold">JD</span>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium">John Doe</p>
                          <p className="text-xs text-gray-400">Administrator</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 bg-gray-50 p-8">
                    <h3 className="text-lg font-semibold mb-4">Modern Sidebar Navigation Features:</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Dark theme sidebar with icons and labels</li>
                      <li>• Clear visual hierarchy with active states</li>
                      <li>• User profile section at the bottom</li>
                      <li>• Perfect for admin dashboards and web applications</li>
                      <li>• Collapsible design for space optimization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 3: Mobile-First Navigation */}
        {activeNav === 3 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                Mobile-First Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                {/* Mobile Navigation */}
                <div className="bg-white">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center p-4 border-b">
                    <button 
                      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                      className="p-2 rounded-lg bg-gray-100"
                    >
                      {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                    <span className="text-xl font-bold text-green-600">EduVisa</span>
                    <div className="flex items-center space-x-2">
                      <Search className="w-6 h-6 text-gray-400" />
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Mobile Menu */}
                  {mobileMenuOpen && (
                    <div className="bg-white border-b">
                      <div className="p-4 space-y-3">
                        <a href="#" className="flex items-center space-x-3 p-3 rounded-lg bg-green-50 text-green-700">
                          <Home className="w-5 h-5" />
                          <span className="font-medium">Home</span>
                        </a>
                        <a href="#" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                          <BookOpen className="w-5 h-5 text-gray-400" />
                          <span>Universities</span>
                        </a>
                        <a href="#" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                          <FileText className="w-5 h-5 text-gray-400" />
                          <span>Applications</span>
                        </a>
                        <a href="#" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                          <Building className="w-5 h-5 text-gray-400" />
                          <span>Services</span>
                        </a>
                        <a href="#" className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50">
                          <MessageCircle className="w-5 h-5 text-gray-400" />
                          <span>Contact</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Bottom Navigation */}
                  <div className="bg-white border-t mt-8">
                    <div className="flex">
                      <a href="#" className="flex-1 flex flex-col items-center py-3 text-green-600">
                        <Home className="w-6 h-6 mb-1" />
                        <span className="text-xs font-medium">Home</span>
                      </a>
                      <a href="#" className="flex-1 flex flex-col items-center py-3 text-gray-400">
                        <Search className="w-6 h-6 mb-1" />
                        <span className="text-xs">Search</span>
                      </a>
                      <a href="#" className="flex-1 flex flex-col items-center py-3 text-gray-400">
                        <Heart className="w-6 h-6 mb-1" />
                        <span className="text-xs">Favorites</span>
                      </a>
                      <a href="#" className="flex-1 flex flex-col items-center py-3 text-gray-400">
                        <Bell className="w-6 h-6 mb-1" />
                        <span className="text-xs">Alerts</span>
                      </a>
                      <a href="#" className="flex-1 flex flex-col items-center py-3 text-gray-400">
                        <User className="w-6 h-6 mb-1" />
                        <span className="text-xs">Profile</span>
                      </a>
                    </div>
                  </div>

                  {/* Demo Content */}
                  <div className="p-6 bg-gray-50">
                    <h3 className="text-lg font-semibold mb-4">Mobile-First Navigation Features:</h3>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Hamburger menu with slide-out navigation</li>
                      <li>• Bottom tab navigation for quick access</li>
                      <li>• Touch-friendly large tap targets</li>
                      <li>• Optimized for mobile devices and tablets</li>
                      <li>• Progressive web app (PWA) ready design</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 4: Mega Menu Navigation */}
        {activeNav === 4 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                Mega Menu Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                {/* Mega Menu Navigation */}
                <nav className="bg-white border-b">
                  <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-center h-16 px-4">
                      {/* Logo */}
                      <div className="flex items-center">
                        <span className="text-2xl font-bold text-orange-600">EduVisa</span>
                      </div>

                      {/* Navigation Links */}
                      <div className="hidden lg:flex items-center space-x-8">
                        <a href="#" className="text-orange-600 font-medium">Home</a>
                        <div className="relative group">
                          <button 
                            className="flex items-center text-gray-700 hover:text-orange-600 font-medium"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                          >
                            Universities
                            <ChevronDown className="ml-1 w-4 h-4" />
                          </button>
                          
                          {/* Mega Menu Dropdown */}
                          {dropdownOpen && (
                            <div className="absolute top-full left-0 w-screen max-w-4xl bg-white shadow-lg border-t-2 border-orange-500 z-50">
                              <div className="p-8">
                                <div className="grid grid-cols-4 gap-8">
                                  <div>
                                    <h3 className="font-bold text-gray-900 mb-4">By Country</h3>
                                    <ul className="space-y-2">
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">🇺🇸 United States</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">🇬🇧 United Kingdom</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">🇨🇦 Canada</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">🇦🇺 Australia</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">🇩🇪 Germany</a></li>
                                    </ul>
                                  </div>
                                  <div>
                                    <h3 className="font-bold text-gray-900 mb-4">By Program</h3>
                                    <ul className="space-y-2">
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Business & MBA</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Engineering</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Computer Science</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Medicine</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Arts & Humanities</a></li>
                                    </ul>
                                  </div>
                                  <div>
                                    <h3 className="font-bold text-gray-900 mb-4">Top Universities</h3>
                                    <ul className="space-y-2">
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Harvard University</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Stanford University</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">MIT</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Oxford University</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">University of Toronto</a></li>
                                    </ul>
                                  </div>
                                  <div>
                                    <h3 className="font-bold text-gray-900 mb-4">Resources</h3>
                                    <ul className="space-y-2">
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">University Rankings</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Scholarship Guide</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Application Tips</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Visa Information</a></li>
                                      <li><a href="#" className="text-gray-600 hover:text-orange-600">Student Stories</a></li>
                                    </ul>
                                  </div>
                                </div>
                                
                                {/* Featured Section */}
                                <div className="mt-8 p-6 bg-orange-50 rounded-lg">
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <h4 className="font-bold text-gray-900">Free Consultation</h4>
                                      <p className="text-gray-600">Get personalized advice from our education experts</p>
                                    </div>
                                    <Button className="bg-orange-600 hover:bg-orange-700">
                                      Book Now
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                        <a href="#" className="text-gray-700 hover:text-orange-600 font-medium">Services</a>
                        <a href="#" className="text-gray-700 hover:text-orange-600 font-medium">About</a>
                        <a href="#" className="text-gray-700 hover:text-orange-600 font-medium">Contact</a>
                      </div>

                      {/* Right side */}
                      <div className="flex items-center space-x-4">
                        <Search className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" />
                        <Button className="bg-orange-600 hover:bg-orange-700">
                          Get Started
                        </Button>
                      </div>
                    </div>
                  </div>
                </nav>

                {/* Demo Content */}
                <div className="p-8 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-4">Mega Menu Navigation Features:</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Large dropdown menus with organized content sections</li>
                    <li>• Multi-column layout for extensive navigation options</li>
                    <li>• Featured content areas for promotions and highlights</li>
                    <li>• Perfect for e-commerce and content-rich websites</li>
                    <li>• Comprehensive overview of all available sections</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 5: Floating Action Navigation */}
        {activeNav === 5 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-teal-500 rounded-full"></div>
                Floating Action Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden relative">
                {/* Minimal Top Bar */}
                <div className="bg-white border-b p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-teal-600">EduVisa</span>
                    <div className="flex items-center space-x-4">
                      <Bell className="w-5 h-5 text-gray-400" />
                      <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-8 bg-gray-50 h-80 relative">
                  <h3 className="text-lg font-semibold mb-4">Floating Action Navigation Features:</h3>
                  <ul className="space-y-2 text-gray-600 mb-8">
                    <li>• Minimal top navigation with clean design</li>
                    <li>• Floating action buttons for primary actions</li>
                    <li>• Speed dial menu for quick access to tools</li>
                    <li>• Modern and intuitive user experience</li>
                    <li>• Perfect for mobile apps and progressive web apps</li>
                  </ul>

                  {/* Floating Action Buttons */}
                  <div className="absolute bottom-6 right-6 flex flex-col space-y-3">
                    {/* Speed Dial Menu */}
                    <div className="flex flex-col items-end space-y-2">
                      <div className="bg-white rounded-full shadow-lg p-3 hover:shadow-xl transition-shadow cursor-pointer">
                        <MessageCircle className="w-5 h-5 text-teal-600" />
                      </div>
                      <div className="bg-white rounded-full shadow-lg p-3 hover:shadow-xl transition-shadow cursor-pointer">
                        <Phone className="w-5 h-5 text-teal-600" />
                      </div>
                      <div className="bg-white rounded-full shadow-lg p-3 hover:shadow-xl transition-shadow cursor-pointer">
                        <Mail className="w-5 h-5 text-teal-600" />
                      </div>
                    </div>
                    
                    {/* Main FAB */}
                    <div className="bg-teal-600 rounded-full shadow-lg p-4 hover:shadow-xl hover:bg-teal-700 transition-all cursor-pointer">
                      <Grid3X3 className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Bottom Navigation Pills */}
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                    <div className="bg-white rounded-full shadow-lg p-2 flex space-x-1">
                      <div className="bg-teal-600 text-white rounded-full p-3">
                        <Home className="w-4 h-4" />
                      </div>
                      <div className="text-gray-400 hover:bg-gray-100 rounded-full p-3 cursor-pointer">
                        <Search className="w-4 h-4" />
                      </div>
                      <div className="text-gray-400 hover:bg-gray-100 rounded-full p-3 cursor-pointer">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div className="text-gray-400 hover:bg-gray-100 rounded-full p-3 cursor-pointer">
                        <Heart className="w-4 h-4" />
                      </div>
                      <div className="text-gray-400 hover:bg-gray-100 rounded-full p-3 cursor-pointer">
                        <Settings className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Summary Section */}
        <Card>
          <CardHeader>
            <CardTitle>Navigation Style Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Home className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Classic</h4>
                <p className="text-sm text-gray-600">Traditional horizontal layout, perfect for business websites</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Menu className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Sidebar</h4>
                <p className="text-sm text-gray-600">Modern vertical navigation, ideal for admin dashboards</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Grid3X3 className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Mobile-First</h4>
                <p className="text-sm text-gray-600">Touch-optimized design for mobile applications</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <ChevronDown className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Mega Menu</h4>
                <p className="text-sm text-gray-600">Comprehensive navigation for content-rich sites</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-6 h-6 text-teal-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Floating</h4>
                <p className="text-sm text-gray-600">Modern floating elements for clean interfaces</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}