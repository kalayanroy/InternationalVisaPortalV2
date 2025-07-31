import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
  Bell,
  MessageCircle,
  ChevronDown,
  Globe,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  BookOpen,
  Users,
  Briefcase,
  Star,
  Settings,
  User
} from "lucide-react";

export default function NavbarDemos() {
  const [activeNav, setActiveNav] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              10 Navbar Design Types
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore 10 different navbar header designs for DTR Consultation.
              Each navbar type offers unique layouts and professional navigation approaches.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Demo Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 1, name: "Classic Top", color: "bg-blue-500" },
            { id: 2, name: "Split Header", color: "bg-purple-500" },
            { id: 3, name: "Centered Logo", color: "bg-green-500" },
            { id: 4, name: "Mega Menu", color: "bg-orange-500" },
            { id: 5, name: "Sidebar Toggle", color: "bg-teal-500" },
            { id: 6, name: "Transparent", color: "bg-pink-500" },
            { id: 7, name: "Double Row", color: "bg-indigo-500" },
            { id: 8, name: "Icon Based", color: "bg-red-500" },
            { id: 9, name: "Minimal Clean", color: "bg-cyan-500" },
            { id: 10, name: "Gradient Bar", color: "bg-yellow-500" }
          ].map((nav) => (
            <Button
              key={nav.id}
              onClick={() => setActiveNav(nav.id)}
              variant={activeNav === nav.id ? "default" : "outline"}
              className={`${activeNav === nav.id ? nav.color + " text-white hover:" + nav.color.replace("bg-", "hover:bg-") : ""} px-4 py-2 text-sm`}
            >
              {nav.name}
            </Button>
          ))}
        </div>

        {/* Demo 1: Classic Top Navbar */}
        {activeNav === 1 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                Classic Top Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md border-b">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="ml-3 text-xl font-bold text-gray-900">DTR Consultation</span>
                      </div>
                      <div className="hidden md:flex items-center space-x-8">
                        <a href="#" className="text-gray-900 hover:text-teal-600 px-3 py-2 text-sm font-medium">Offers in Australia</a>
                        <a href="#" className="text-gray-700 hover:text-teal-600 px-3 py-2 text-sm font-medium">Study Destination</a>
                        <a href="#" className="text-gray-700 hover:text-teal-600 px-3 py-2 text-sm font-medium">Find Course</a>
                        <a href="#" className="text-gray-700 hover:text-teal-600 px-3 py-2 text-sm font-medium">Our Services</a>
                        <a href="#" className="text-gray-700 hover:text-teal-600 px-3 py-2 text-sm font-medium">About Us</a>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 text-sm">Apply Now</Button>
                        <Button variant="outline" className="border-gray-300 text-gray-700 px-4 py-2 text-sm">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Traditional horizontal layout with logo on left</li>
                    <li>• Center navigation links with hover effects</li>
                    <li>• Right-aligned action buttons</li>
                    <li>• Mobile-responsive design</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 2: Split Header Navbar */}
        {activeNav === 2 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                Split Header Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-100 border-b px-4 py-2">
                  <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-4 text-gray-600">
                      <span className="flex items-center"><Phone className="w-4 h-4 mr-1" /> +61 123 456 789</span>
                      <span className="flex items-center"><Mail className="w-4 h-4 mr-1" /> info@dtrconsultation.com</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <Button variant="ghost" size="sm">Login</Button>
                      <Button variant="ghost" size="sm">Register</Button>
                    </div>
                  </div>
                </div>
                <nav className="bg-white shadow-md">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center">
                          <GraduationCap className="w-7 h-7 text-white" />
                        </div>
                        <div className="ml-4">
                          <h1 className="text-2xl font-bold text-gray-900">DTR Consultation</h1>
                          <p className="text-sm text-gray-500">Global Education Partners</p>
                        </div>
                      </div>
                      <div className="hidden lg:flex items-center space-x-8">
                        <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Offers in Australia</a>
                        <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Study Destination</a>
                        <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Find Course</a>
                        <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">Our Services</a>
                        <a href="#" className="text-gray-700 hover:text-purple-600 font-medium">About Us</a>
                      </div>
                      <Button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3">Apply Now</Button>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Two-tier header with contact info and main navigation</li>
                    <li>• Larger logo area with company tagline</li>
                    <li>• Increased height for better presence</li>
                    <li>• Professional business appearance</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 3: Centered Logo Navbar */}
        {activeNav === 3 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                Centered Logo Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                      <div className="hidden lg:flex items-center space-x-8">
                        <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Offers in Australia</a>
                        <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Study Destination</a>
                      </div>
                      
                      <div className="flex items-center">
                        <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center">
                          <GraduationCap className="w-8 h-8 text-white" />
                        </div>
                        <div className="ml-3">
                          <h1 className="text-2xl font-bold text-gray-900">DTR Consultation</h1>
                          <p className="text-sm text-green-600">Education Excellence</p>
                        </div>
                      </div>
                      
                      <div className="hidden lg:flex items-center space-x-8">
                        <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Find Course</a>
                        <a href="#" className="text-gray-700 hover:text-green-600 font-medium">Our Services</a>
                        <a href="#" className="text-gray-700 hover:text-green-600 font-medium">About Us</a>
                      </div>
                    </div>
                    
                    <div className="flex justify-center pb-4">
                      <div className="flex items-center space-x-4">
                        <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2">Apply Now</Button>
                        <Button variant="outline" className="border-green-300 text-green-700 px-4 py-2">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Logo centered with balanced navigation on sides</li>
                    <li>• Action buttons centered below main navigation</li>
                    <li>• Symmetrical layout for visual balance</li>
                    <li>• Perfect for brand-focused websites</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 4: Mega Menu Navbar */}
        {activeNav === 4 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                Mega Menu Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="ml-3 text-xl font-bold text-gray-900">DTR Consultation</span>
                      </div>
                      
                      <div className="hidden lg:flex items-center space-x-1">
                        <div className="relative group">
                          <button className="flex items-center px-4 py-2 text-gray-700 hover:text-orange-600 font-medium">
                            Offers in Australia <ChevronDown className="w-4 h-4 ml-1" />
                          </button>
                          <div className="absolute top-full left-0 w-80 bg-white shadow-xl border rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                            <div className="p-6">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-semibold text-gray-900 mb-2">Universities</h4>
                                  <ul className="space-y-1 text-sm text-gray-600">
                                    <li><a href="#" className="hover:text-orange-600">Melbourne University</a></li>
                                    <li><a href="#" className="hover:text-orange-600">Sydney University</a></li>
                                    <li><a href="#" className="hover:text-orange-600">Monash University</a></li>
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-semibold text-gray-900 mb-2">Programs</h4>
                                  <ul className="space-y-1 text-sm text-gray-600">
                                    <li><a href="#" className="hover:text-orange-600">Scholarships</a></li>
                                    <li><a href="#" className="hover:text-orange-600">Foundation</a></li>
                                    <li><a href="#" className="hover:text-orange-600">Graduate</a></li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <a href="#" className="px-4 py-2 text-gray-700 hover:text-orange-600 font-medium">Study Destination</a>
                        <a href="#" className="px-4 py-2 text-gray-700 hover:text-orange-600 font-medium">Find Course</a>
                        <a href="#" className="px-4 py-2 text-gray-700 hover:text-orange-600 font-medium">Our Services</a>
                        <a href="#" className="px-4 py-2 text-gray-700 hover:text-orange-600 font-medium">About Us</a>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <Button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2">Apply Now</Button>
                        <Button variant="outline" className="border-gray-300 text-gray-700 px-4 py-2">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Dropdown mega menu with organized content sections</li>
                    <li>• Hover-activated with smooth transitions</li>
                    <li>• Grid layout for better content organization</li>
                    <li>• Ideal for sites with complex navigation needs</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 5: Sidebar Toggle Navbar */}
        {activeNav === 5 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-teal-500 rounded-full"></div>
                Sidebar Toggle Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="flex">
                  <div className="w-64 bg-teal-900 h-96">
                    <div className="p-6">
                      <div className="flex items-center mb-8">
                        <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="ml-3 text-lg font-bold text-white">DTR Consultation</span>
                      </div>
                      
                      <nav className="space-y-2">
                        <a href="#" className="flex items-center px-4 py-3 text-white bg-teal-800 rounded-lg">
                          <MapPin className="w-5 h-5 mr-3" />
                          Offers in Australia
                        </a>
                        <a href="#" className="flex items-center px-4 py-3 text-teal-200 hover:text-white hover:bg-teal-800 rounded-lg transition-colors">
                          <Globe className="w-5 h-5 mr-3" />
                          Study Destination
                        </a>
                        <a href="#" className="flex items-center px-4 py-3 text-teal-200 hover:text-white hover:bg-teal-800 rounded-lg transition-colors">
                          <BookOpen className="w-5 h-5 mr-3" />
                          Find Course
                        </a>
                        <a href="#" className="flex items-center px-4 py-3 text-teal-200 hover:text-white hover:bg-teal-800 rounded-lg transition-colors">
                          <Briefcase className="w-5 h-5 mr-3" />
                          Our Services
                        </a>
                        <a href="#" className="flex items-center px-4 py-3 text-teal-200 hover:text-white hover:bg-teal-800 rounded-lg transition-colors">
                          <Users className="w-5 h-5 mr-3" />
                          About Us
                        </a>
                      </nav>
                      
                      <div className="mt-8 space-y-3">
                        <Button className="w-full bg-teal-500 hover:bg-teal-400 text-white">Apply Now</Button>
                        <Button variant="outline" className="w-full border-teal-400 text-teal-400 hover:bg-teal-50">Login</Button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 bg-white">
                    <div className="p-6 border-b">
                      <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
                        <div className="flex items-center space-x-4">
                          <Bell className="w-5 h-5 text-gray-400" />
                          <MessageCircle className="w-5 h-5 text-gray-400" />
                          <User className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-gray-600">Main content area with sidebar navigation</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Fixed sidebar with vertical navigation</li>
                    <li>• Icon-based menu items with labels</li>
                    <li>• Perfect for admin panels and dashboards</li>
                    <li>• Persistent navigation visibility</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 6: Transparent Navbar */}
        {activeNav === 6 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
                Transparent Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="relative bg-gradient-to-r from-pink-500 to-purple-600 h-96">
                  <nav className="absolute top-0 left-0 right-0 bg-white/10 backdrop-blur-md border-b border-white/20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-white" />
                          </div>
                          <span className="ml-3 text-xl font-bold text-white">DTR Consultation</span>
                        </div>
                        
                        <div className="hidden md:flex items-center space-x-8">
                          <a href="#" className="text-white/90 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Offers in Australia</a>
                          <a href="#" className="text-white/80 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Study Destination</a>
                          <a href="#" className="text-white/80 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Find Course</a>
                          <a href="#" className="text-white/80 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Our Services</a>
                          <a href="#" className="text-white/80 hover:text-white px-3 py-2 text-sm font-medium transition-colors">About Us</a>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <Button className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm px-6 py-2 text-sm border border-white/30">Apply Now</Button>
                          <Button variant="outline" className="border-white/50 text-white hover:bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">Login</Button>
                        </div>
                      </div>
                    </div>
                  </nav>
                  
                  <div className="pt-32 px-8 text-center text-white">
                    <h1 className="text-4xl font-bold mb-4">Welcome to DTR Consultation</h1>
                    <p className="text-xl text-white/90">Your Global Education Journey Starts Here</p>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Transparent background with backdrop blur</li>
                    <li>• Overlays hero content seamlessly</li>
                    <li>• Glassmorphism design with subtle borders</li>
                    <li>• Perfect for landing pages and portfolios</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 7: Double Row Navbar */}
        {activeNav === 7 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-indigo-500 rounded-full"></div>
                Double Row Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md">
                  <div className="bg-indigo-600 text-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="flex justify-between items-center h-12">
                        <div className="flex items-center space-x-6 text-sm">
                          <span className="flex items-center"><Phone className="w-4 h-4 mr-2" /> +61 123 456 789</span>
                          <span className="flex items-center"><Mail className="w-4 h-4 mr-2" /> info@dtrconsultation.com</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm">
                          <a href="#" className="hover:text-indigo-200">Login</a>
                          <span>|</span>
                          <a href="#" className="hover:text-indigo-200">Register</a>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white border-b">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
                            <GraduationCap className="w-7 h-7 text-white" />
                          </div>
                          <div className="ml-4">
                            <h1 className="text-xl font-bold text-gray-900">DTR Consultation</h1>
                            <p className="text-xs text-gray-500">Global Education Excellence</p>
                          </div>
                        </div>
                        
                        <div className="hidden lg:flex items-center space-x-8">
                          <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium">Offers in Australia</a>
                          <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium">Study Destination</a>
                          <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium">Find Course</a>
                          <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium">Our Services</a>
                          <a href="#" className="text-gray-700 hover:text-indigo-600 font-medium">About Us</a>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2">Apply Now</Button>
                          <Search className="w-5 h-5 text-gray-400 cursor-pointer hover:text-indigo-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Two distinct rows for different information types</li>
                    <li>• Top bar for contact info and user actions</li>
                    <li>• Main navigation in dedicated space</li>
                    <li>• Professional corporate appearance</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 8: Icon Based Navbar */}
        {activeNav === 8 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                Icon Based Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md border-b">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center">
                          <GraduationCap className="w-7 h-7 text-white" />
                        </div>
                        <span className="ml-3 text-2xl font-bold text-gray-900">DTR Consultation</span>
                      </div>
                      
                      <div className="hidden lg:flex items-center space-x-12">
                        <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                          <MapPin className="w-8 h-8 mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-medium">Offers in Australia</span>
                        </a>
                        <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                          <Globe className="w-8 h-8 mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-medium">Study Destination</span>
                        </a>
                        <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                          <BookOpen className="w-8 h-8 mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-medium">Find Course</span>
                        </a>
                        <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                          <Briefcase className="w-8 h-8 mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-medium">Our Services</span>
                        </a>
                        <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                          <Users className="w-8 h-8 mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-medium">About Us</span>
                        </a>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg">Apply Now</Button>
                        <Button variant="outline" className="border-gray-300 text-gray-700 px-6 py-3">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Large icons above each navigation label</li>
                    <li>• Vertical alignment for icon and text</li>
                    <li>• Hover animations and scaling effects</li>
                    <li>• Great for visual learners and modern designs</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 9: Minimal Clean Navbar */}
        {activeNav === 9 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-cyan-500 rounded-full"></div>
                Minimal Clean Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white border-b border-gray-100">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-14">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cyan-600 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-5 h-5 text-white" />
                        </div>
                        <span className="ml-2 text-lg font-semibold text-gray-900">DTR</span>
                      </div>
                      
                      <div className="hidden md:flex items-center space-x-10">
                        <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">Australia</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">Destinations</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">Courses</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">Services</a>
                        <a href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors">About</a>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <Button className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-1.5 text-sm">Apply</Button>
                        <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Ultra-clean design with minimal elements</li>
                    <li>• Reduced height and simplified logo</li>
                    <li>• Subtle borders and muted colors</li>
                    <li>• Perfect for modern, minimalist brands</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 10: Gradient Bar Navbar */}
        {activeNav === 10 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                Gradient Bar Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 shadow-lg">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="ml-3 text-xl font-bold text-white">DTR Consultation</span>
                      </div>
                      
                      <div className="hidden md:flex items-center space-x-1">
                        <a href="#" className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all backdrop-blur-sm">Offers in Australia</a>
                        <a href="#" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 rounded-lg text-sm font-medium transition-all">Study Destination</a>
                        <a href="#" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 rounded-lg text-sm font-medium transition-all">Find Course</a>
                        <a href="#" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 rounded-lg text-sm font-medium transition-all">Our Services</a>
                        <a href="#" className="text-white/90 hover:text-white hover:bg-white/10 px-4 py-2 rounded-lg text-sm font-medium transition-all">About Us</a>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <Button className="bg-white text-orange-600 hover:bg-gray-100 px-6 py-2 text-sm font-semibold shadow-lg">Apply Now</Button>
                        <Button variant="outline" className="border-white/50 text-white hover:bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Vibrant gradient background with multiple colors</li>
                    <li>• Semi-transparent elements with backdrop blur</li>
                    <li>• High contrast white text and buttons</li>
                    <li>• Eye-catching design for bold brands</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Summary Section */}
        <Card>
          <CardHeader>
            <CardTitle>Navbar Comparison Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { name: "Classic Top", description: "Traditional layout", color: "bg-blue-100 text-blue-600" },
                { name: "Split Header", description: "Two-tier design", color: "bg-purple-100 text-purple-600" },
                { name: "Centered Logo", description: "Balanced layout", color: "bg-green-100 text-green-600" },
                { name: "Mega Menu", description: "Complex navigation", color: "bg-orange-100 text-orange-600" },
                { name: "Sidebar Toggle", description: "Vertical navigation", color: "bg-teal-100 text-teal-600" },
                { name: "Transparent", description: "Overlay design", color: "bg-pink-100 text-pink-600" },
                { name: "Double Row", description: "Two-row layout", color: "bg-indigo-100 text-indigo-600" },
                { name: "Icon Based", description: "Visual navigation", color: "bg-red-100 text-red-600" },
                { name: "Minimal Clean", description: "Simplified design", color: "bg-cyan-100 text-cyan-600" },
                { name: "Gradient Bar", description: "Colorful design", color: "bg-yellow-100 text-yellow-600" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${item.color}`}>
                    <div className="w-6 h-6 bg-current rounded opacity-80"></div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1 text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}