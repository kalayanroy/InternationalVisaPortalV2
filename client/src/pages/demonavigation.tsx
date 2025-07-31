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
  User,
  Home,
  ChevronRight,
  Calendar,
  Clock,
  Award,
  Target,
  Zap
} from "lucide-react";

export default function NewNavbarDemos() {
  const [activeNav, setActiveNav] = useState(1);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              10 New Navbar Design Types
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Additional 10 innovative navbar header designs for DTR Consultation.
              Each design offers unique layouts and modern navigation approaches.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Demo Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 1, name: "Sticky Float", color: "bg-blue-500" },
            { id: 2, name: "Tab Based", color: "bg-purple-500" },
            { id: 3, name: "Search Focus", color: "bg-green-500" },
            { id: 4, name: "Card Style", color: "bg-orange-500" },
            { id: 5, name: "Breadcrumb", color: "bg-teal-500" },
            { id: 6, name: "Split Logo", color: "bg-pink-500" },
            { id: 7, name: "Rounded Pills", color: "bg-indigo-500" },
            { id: 8, name: "Vertical Split", color: "bg-red-500" },
            { id: 9, name: "Mobile First", color: "bg-cyan-500" },
            { id: 10, name: "Dark Theme", color: "bg-gray-700" }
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

        {/* Demo 1: Sticky Float Navbar */}
        {activeNav === 1 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                Sticky Float Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 h-20"></div>
                <div className="relative">
                  <nav className="bg-white/95 backdrop-blur-md shadow-lg border border-gray-200 rounded-2xl mx-4 -mt-8 relative z-10">
                    <div className="max-w-6xl mx-auto px-6">
                      <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-white" />
                          </div>
                          <span className="ml-3 text-xl font-bold text-gray-900">DTR Consultation</span>
                        </div>
                        <div className="hidden lg:flex items-center space-x-8">
                          <a href="#" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Offers in Australia</a>
                          <a href="#" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Study Destination</a>
                          <a href="#" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Find Course</a>
                          <a href="#" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Our Services</a>
                          <a href="#" className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">About Us</a>
                        </div>
                        <div className="flex items-center space-x-4">
                          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-sm rounded-xl">Apply Now</Button>
                          <Button variant="outline" className="border-gray-300 text-gray-700 px-4 py-2 text-sm rounded-xl">Login</Button>
                        </div>
                      </div>
                    </div>
                  </nav>
                  <div className="p-8 bg-white">
                    <p className="text-gray-600">Content area with floating navbar above</p>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Floating rounded navbar with backdrop blur</li>
                    <li>• Elevated appearance with shadow effects</li>
                    <li>• Semi-transparent background</li>
                    <li>• Modern sticky positioning</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 2: Tab Based Navbar */}
        {activeNav === 2 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                Tab Based Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white border-b">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="ml-3 text-xl font-bold text-gray-900">DTR Consultation</span>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2">Apply Now</Button>
                        <Button variant="outline">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                
                <div className="bg-gray-50 border-b">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center space-x-0">
                      <div className="bg-white border-t-2 border-purple-500 px-6 py-3 -mb-px">
                        <a href="#" className="text-purple-600 font-medium text-sm">Offers in Australia</a>
                      </div>
                      <div className="px-6 py-3 hover:bg-white/50 transition-colors">
                        <a href="#" className="text-gray-700 hover:text-purple-600 font-medium text-sm">Study Destination</a>
                      </div>
                      <div className="px-6 py-3 hover:bg-white/50 transition-colors">
                        <a href="#" className="text-gray-700 hover:text-purple-600 font-medium text-sm">Find Course</a>
                      </div>
                      <div className="px-6 py-3 hover:bg-white/50 transition-colors">
                        <a href="#" className="text-gray-700 hover:text-purple-600 font-medium text-sm">Our Services</a>
                      </div>
                      <div className="px-6 py-3 hover:bg-white/50 transition-colors">
                        <a href="#" className="text-gray-700 hover:text-purple-600 font-medium text-sm">About Us</a>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Tab-style navigation with active indicators</li>
                    <li>• Two-row layout separating brand and navigation</li>
                    <li>• Clear visual hierarchy with tab styling</li>
                    <li>• Perfect for content-heavy websites</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 3: Search Focus Navbar */}
        {activeNav === 3 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                Search Focus Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md border-b">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="ml-3 text-xl font-bold text-gray-900">DTR Consultation</span>
                      </div>
                      
                      <div className="flex-1 max-w-2xl mx-8">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="text"
                            placeholder="Search universities, courses, programs..."
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <Button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2">Apply Now</Button>
                        <Button variant="outline">Login</Button>
                      </div>
                    </div>
                    
                    <div className="flex justify-center pb-4">
                      <div className="flex items-center space-x-8">
                        <a href="#" className="text-gray-700 hover:text-green-600 text-sm font-medium">Offers in Australia</a>
                        <a href="#" className="text-gray-700 hover:text-green-600 text-sm font-medium">Study Destination</a>
                        <a href="#" className="text-gray-700 hover:text-green-600 text-sm font-medium">Find Course</a>
                        <a href="#" className="text-gray-700 hover:text-green-600 text-sm font-medium">Our Services</a>
                        <a href="#" className="text-gray-700 hover:text-green-600 text-sm font-medium">About Us</a>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Prominent search bar as central feature</li>
                    <li>• Navigation links below search area</li>
                    <li>• Search-first user experience design</li>
                    <li>• Ideal for educational platforms</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 4: Card Style Navbar */}
        {activeNav === 4 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                Card Style Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gray-100 p-4">
                  <nav className="bg-white rounded-2xl shadow-lg border p-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center">
                          <GraduationCap className="w-7 h-7 text-white" />
                        </div>
                        <div className="ml-4">
                          <h1 className="text-lg font-bold text-gray-900">DTR Consultation</h1>
                          <p className="text-xs text-gray-500">Education Partners</p>
                        </div>
                      </div>
                      
                      <div className="hidden lg:flex items-center space-x-2">
                        <div className="bg-orange-50 rounded-xl p-2">
                          <a href="#" className="text-orange-600 font-medium text-sm px-3 py-1">Offers in Australia</a>
                        </div>
                        <div className="hover:bg-gray-50 rounded-xl p-2 transition-colors">
                          <a href="#" className="text-gray-700 hover:text-orange-600 font-medium text-sm px-3 py-1">Study Destination</a>
                        </div>
                        <div className="hover:bg-gray-50 rounded-xl p-2 transition-colors">
                          <a href="#" className="text-gray-700 hover:text-orange-600 font-medium text-sm px-3 py-1">Find Course</a>
                        </div>
                        <div className="hover:bg-gray-50 rounded-xl p-2 transition-colors">
                          <a href="#" className="text-gray-700 hover:text-orange-600 font-medium text-sm px-3 py-1">Our Services</a>
                        </div>
                        <div className="hover:bg-gray-50 rounded-xl p-2 transition-colors">
                          <a href="#" className="text-gray-700 hover:text-orange-600 font-medium text-sm px-3 py-1">About Us</a>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-xl">Apply Now</Button>
                        <Button variant="outline" className="rounded-xl">Login</Button>
                      </div>
                    </div>
                  </nav>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Card-based navbar with rounded corners</li>
                    <li>• Individual menu items in separate containers</li>
                    <li>• Elevated appearance with shadow</li>
                    <li>• Modern component-based design</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 5: Breadcrumb Navbar */}
        {activeNav === 5 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-teal-500 rounded-full"></div>
                Breadcrumb Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="ml-3 text-xl font-bold text-gray-900">DTR Consultation</span>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <Button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2">Apply Now</Button>
                        <Button variant="outline">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                
                <div className="bg-teal-50 border-b">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center py-3">
                      <div className="flex items-center space-x-2 text-sm">
                        <Home className="w-4 h-4 text-teal-600" />
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                        <a href="#" className="text-teal-600 hover:text-teal-800 font-medium">Offers in Australia</a>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                        <a href="#" className="text-gray-700 hover:text-teal-600">Study Destination</a>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-500">Find Course</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white border-b">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center space-x-8 py-4">
                      <a href="#" className="text-teal-600 font-semibold text-sm border-b-2 border-teal-500 pb-4">Offers in Australia</a>
                      <a href="#" className="text-gray-700 hover:text-teal-600 font-medium text-sm pb-4">Study Destination</a>
                      <a href="#" className="text-gray-700 hover:text-teal-600 font-medium text-sm pb-4">Find Course</a>
                      <a href="#" className="text-gray-700 hover:text-teal-600 font-medium text-sm pb-4">Our Services</a>
                      <a href="#" className="text-gray-700 hover:text-teal-600 font-medium text-sm pb-4">About Us</a>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Breadcrumb navigation showing current location</li>
                    <li>• Three-tier navigation system</li>
                    <li>• Clear hierarchical information architecture</li>
                    <li>• Perfect for complex multi-level sites</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 6: Split Logo Navbar */}
        {activeNav === 6 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
                Split Logo Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md border-b">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-center items-center h-20">
                      <div className="hidden lg:flex items-center space-x-8 mr-8">
                        <a href="#" className="text-gray-700 hover:text-pink-600 font-medium">Offers in Australia</a>
                        <a href="#" className="text-gray-700 hover:text-pink-600 font-medium">Study Destination</a>
                      </div>
                      
                      <div className="flex items-center mx-8">
                        <div className="flex items-center">
                          <div className="w-6 h-6 bg-pink-600 rounded-lg flex items-center justify-center mr-2">
                            <GraduationCap className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-2xl font-bold text-gray-900">DTR</span>
                        </div>
                        <div className="w-1 h-8 bg-pink-600 mx-4"></div>
                        <div className="text-lg font-bold text-pink-600">CONSULTATION</div>
                      </div>
                      
                      <div className="hidden lg:flex items-center space-x-8 ml-8">
                        <a href="#" className="text-gray-700 hover:text-pink-600 font-medium">Find Course</a>
                        <a href="#" className="text-gray-700 hover:text-pink-600 font-medium">Our Services</a>
                        <a href="#" className="text-gray-700 hover:text-pink-600 font-medium">About Us</a>
                      </div>
                    </div>
                    
                    <div className="flex justify-center pb-4">
                      <div className="flex items-center space-x-4">
                        <Button className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-2">Apply Now</Button>
                        <Button variant="outline" className="border-pink-300 text-pink-700 px-6 py-2">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Split logo design with visual separator</li>
                    <li>• Centered logo with balanced navigation</li>
                    <li>• Action buttons below main navigation</li>
                    <li>• Strong brand emphasis and recognition</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 7: Rounded Pills Navbar */}
        {activeNav === 7 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-indigo-500 rounded-full"></div>
                Rounded Pills Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md border-b">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="ml-3 text-xl font-bold text-gray-900">DTR Consultation</span>
                      </div>
                      
                      <div className="hidden lg:flex items-center space-x-2">
                        <div className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">
                          Offers in Australia
                        </div>
                        <div className="hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer">
                          Study Destination
                        </div>
                        <div className="hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer">
                          Find Course
                        </div>
                        <div className="hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer">
                          Our Services
                        </div>
                        <div className="hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer">
                          About Us
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full">Apply Now</Button>
                        <Button variant="outline" className="border-gray-300 text-gray-700 px-4 py-2 rounded-full">Login</Button>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Pill-shaped navigation items and buttons</li>
                    <li>• Soft, rounded aesthetic throughout</li>
                    <li>• Active state with background color</li>
                    <li>• Modern, friendly design language</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 8: Vertical Split Navbar */}
        {activeNav === 8 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                Vertical Split Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md border-b">
                  <div className="max-w-7xl mx-auto">
                    <div className="flex">
                      <div className="w-64 bg-red-600 p-6">
                        <div className="flex items-center mb-6">
                          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-white" />
                          </div>
                          <span className="ml-3 text-lg font-bold text-white">DTR Consultation</span>
                        </div>
                        <div className="space-y-2">
                          <Button className="w-full bg-red-500 hover:bg-red-400 text-white justify-start py-3">Apply Now</Button>
                          <Button variant="outline" className="w-full border-white/50 text-white hover:bg-white/10 justify-start py-3">Login</Button>
                        </div>
                      </div>
                      
                      <div className="flex-1 p-6">
                        <div className="flex items-center justify-center space-x-12">
                          <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                            <MapPin className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                            <span className="text-sm font-medium">Offers in Australia</span>
                          </a>
                          <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                            <Globe className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                            <span className="text-sm font-medium">Study Destination</span>
                          </a>
                          <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                            <BookOpen className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                            <span className="text-sm font-medium">Find Course</span>
                          </a>
                          <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                            <Briefcase className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                            <span className="text-sm font-medium">Our Services</span>
                          </a>
                          <a href="#" className="flex flex-col items-center text-gray-700 hover:text-red-600 transition-colors group">
                            <Users className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                            <span className="text-sm font-medium">About Us</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Vertical split with brand area and navigation</li>
                    <li>• Icon-based navigation with labels</li>
                    <li>• Dedicated action button area</li>
                    <li>• Unique asymmetrical layout</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 9: Mobile First Navbar */}
        {activeNav === 9 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-cyan-500 rounded-full"></div>
                Mobile First Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-white shadow-md border-b">
                  <div className="px-4">
                    <div className="flex justify-between items-center h-14">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-cyan-600 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-5 h-5 text-white" />
                        </div>
                        <span className="ml-2 text-lg font-bold text-gray-900">DTR</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button size="sm" className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-1.5 text-xs">Apply</Button>
                        <Button variant="ghost" size="sm" className="p-2">
                          <Menu className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </nav>
                
                <div className="bg-cyan-50 border-b">
                  <div className="px-4 py-3">
                    <div className="flex items-center space-x-4 overflow-x-auto">
                      <div className="bg-cyan-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap">
                        Australia
                      </div>
                      <div className="text-gray-700 px-3 py-1.5 text-sm font-medium whitespace-nowrap">
                        Destinations
                      </div>
                      <div className="text-gray-700 px-3 py-1.5 text-sm font-medium whitespace-nowrap">
                        Courses
                      </div>
                      <div className="text-gray-700 px-3 py-1.5 text-sm font-medium whitespace-nowrap">
                        Services
                      </div>
                      <div className="text-gray-700 px-3 py-1.5 text-sm font-medium whitespace-nowrap">
                        About
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Optimized for mobile and touch devices</li>
                    <li>• Horizontal scrolling navigation tabs</li>
                    <li>• Compact design with essential elements</li>
                    <li>• Touch-friendly button sizes</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 10: Dark Theme Navbar */}
        {activeNav === 10 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-700 rounded-full"></div>
                Dark Theme Navbar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <nav className="bg-gray-900 shadow-lg border-b border-gray-800">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <span className="ml-3 text-xl font-bold text-white">DTR Consultation</span>
                      </div>
                      
                      <div className="hidden md:flex items-center space-x-8">
                        <a href="#" className="text-blue-400 hover:text-blue-300 px-3 py-2 text-sm font-medium transition-colors">Offers in Australia</a>
                        <a href="#" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Study Destination</a>
                        <a href="#" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Find Course</a>
                        <a href="#" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">Our Services</a>
                        <a href="#" className="text-gray-300 hover:text-white px-3 py-2 text-sm font-medium transition-colors">About Us</a>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-2 text-sm">Apply Now</Button>
                        <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white px-4 py-2 text-sm">Login</Button>
                      </div>
                      
                      <div className="md:hidden">
                        <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white">
                          <Menu className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </nav>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Dark theme with gradient accent colors</li>
                    <li>• High contrast for better readability</li>
                    <li>• Modern dark UI design principles</li>
                    <li>• Perfect for professional tech brands</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Summary Section */}
        <Card>
          <CardHeader>
            <CardTitle>New Navbar Designs Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { name: "Sticky Float", description: "Floating design", color: "bg-blue-100 text-blue-600" },
                { name: "Tab Based", description: "Tab navigation", color: "bg-purple-100 text-purple-600" },
                { name: "Search Focus", description: "Search-centered", color: "bg-green-100 text-green-600" },
                { name: "Card Style", description: "Card components", color: "bg-orange-100 text-orange-600" },
                { name: "Breadcrumb", description: "Hierarchical nav", color: "bg-teal-100 text-teal-600" },
                { name: "Split Logo", description: "Divided branding", color: "bg-pink-100 text-pink-600" },
                { name: "Rounded Pills", description: "Pill-shaped items", color: "bg-indigo-100 text-indigo-600" },
                { name: "Vertical Split", description: "Asymmetric layout", color: "bg-red-100 text-red-600" },
                { name: "Mobile First", description: "Touch optimized", color: "bg-cyan-100 text-cyan-600" },
                { name: "Dark Theme", description: "Dark interface", color: "bg-gray-100 text-gray-600" }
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