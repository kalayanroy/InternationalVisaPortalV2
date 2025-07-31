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
  FileText,
  Briefcase,
  TrendingUp,
  Star,
  Trophy,
  Clock,
  Zap,
  Layers,
  ArrowRight,
  Play,
  Pause,
  SkipForward,
  Volume2,
  Wifi,
  Battery,
  Signal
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
              10 Revolutionary Navigation Designs
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore 10 completely different navigation approaches for DTR Consultation.
              Each design offers unique user experiences, layouts, and interaction patterns.
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Demo Selector */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: 1, name: "Circular Arc", color: "bg-blue-500" },
            { id: 2, name: "Accordion Fold", color: "bg-purple-500" },
            { id: 3, name: "3D Isometric", color: "bg-green-500" },
            { id: 4, name: "Timeline Scroll", color: "bg-orange-500" },
            { id: 5, name: "Hexagon Grid", color: "bg-teal-500" },
            { id: 6, name: "Magnetic Dock", color: "bg-pink-500" },
            { id: 7, name: "Origami Fold", color: "bg-indigo-500" },
            { id: 8, name: "Spiral Dashboard", color: "bg-red-500" },
            { id: 9, name: "Neon Cyberpunk", color: "bg-cyan-500" },
            { id: 10, name: "Holographic", color: "bg-yellow-500" }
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

        {/* Demo 1: Circular Arc Navigation */}
        {activeNav === 1 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                Circular Arc Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-8 relative overflow-hidden min-h-96">
                  {/* Animated Circles */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-96 h-96 border-4 border-blue-500/30 rounded-full animate-pulse"></div>
                    <div className="absolute w-80 h-80 border-2 border-teal-400/20 rounded-full animate-spin" style={{animationDuration: '20s'}}></div>
                  </div>
                  
                  {/* Center Logo */}
                  <div className="relative z-10 text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                      <GraduationCap className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">DTR Consultation</h1>
                    <p className="text-blue-200 text-sm">Your Global Education Partner</p>
                  </div>

                  {/* Circular Menu Items */}
                  <div className="relative z-10 flex justify-center">
                    <div className="relative w-72 h-72">
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
                        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-3 text-center hover:bg-white/20 transition-all cursor-pointer group">
                          <MapPin className="w-5 h-5 text-teal-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-white text-xs font-medium block">Offers in Australia</span>
                        </div>
                      </div>
                      <div className="absolute top-6 right-0 transform translate-x-3">
                        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-3 text-center hover:bg-white/20 transition-all cursor-pointer group">
                          <Globe className="w-5 h-5 text-blue-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-white text-xs font-medium block">Study Destination</span>
                        </div>
                      </div>
                      <div className="absolute bottom-6 right-0 transform translate-x-3">
                        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-3 text-center hover:bg-white/20 transition-all cursor-pointer group">
                          <BookOpen className="w-5 h-5 text-purple-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-white text-xs font-medium block">Find Course</span>
                        </div>
                      </div>
                      <div className="absolute bottom-6 left-0 transform -translate-x-3">
                        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-3 text-center hover:bg-white/20 transition-all cursor-pointer group">
                          <Briefcase className="w-5 h-5 text-green-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-white text-xs font-medium block">Our Services</span>
                        </div>
                      </div>
                      <div className="absolute top-6 left-0 transform -translate-x-3">
                        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-3 text-center hover:bg-white/20 transition-all cursor-pointer group">
                          <Users className="w-5 h-5 text-orange-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                          <span className="text-white text-xs font-medium block">About Us</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-center space-x-4 mt-8">
                    <Button className="bg-gradient-to-r from-teal-500 to-blue-600 text-white px-6 py-2 rounded-full font-semibold">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-4 py-2 rounded-full">
                      Login
                    </Button>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Orbital navigation with central logo placement</li>
                    <li>• Animated background circles and hover effects</li>
                    <li>• Dark theme with glassmorphism elements</li>
                    <li>• Perfect for creative and innovative brands</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 2: Accordion Fold Navigation */}
        {activeNav === 2 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                Accordion Fold Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6">
                  <div className="max-w-4xl mx-auto">
                    {/* Logo Header */}
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-3">
                        <GraduationCap className="w-8 h-8 text-white" />
                      </div>
                      <h1 className="text-2xl font-bold text-gray-900">DTR Consultation</h1>
                    </div>

                    {/* Accordion Navigation */}
                    <div className="space-y-3">
                      <div className="bg-white rounded-xl shadow-sm border border-purple-200 overflow-hidden">
                        <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white cursor-pointer hover:from-purple-600 hover:to-pink-600 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <MapPin className="w-5 h-5" />
                              <span className="font-semibold">Offers in Australia</span>
                            </div>
                            <ChevronDown className="w-5 h-5" />
                          </div>
                        </div>
                        <div className="p-4 bg-purple-50 border-t border-purple-100">
                          <p className="text-sm text-purple-700 mb-2">Special scholarships and programs available</p>
                          <div className="flex space-x-2">
                            <Badge variant="secondary" className="bg-purple-100 text-purple-700">Scholarships</Badge>
                            <Badge variant="secondary" className="bg-purple-100 text-purple-700">Universities</Badge>
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl shadow-sm border border-blue-200 overflow-hidden">
                        <div className="p-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white cursor-pointer hover:from-blue-600 hover:to-cyan-600 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Globe className="w-5 h-5" />
                              <span className="font-semibold">Study Destination</span>
                            </div>
                            <ChevronDown className="w-5 h-5" />
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl shadow-sm border border-green-200 overflow-hidden">
                        <div className="p-4 bg-gradient-to-r from-green-500 to-teal-500 text-white cursor-pointer hover:from-green-600 hover:to-teal-600 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <BookOpen className="w-5 h-5" />
                              <span className="font-semibold">Find Course</span>
                            </div>
                            <ChevronDown className="w-5 h-5" />
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl shadow-sm border border-orange-200 overflow-hidden">
                        <div className="p-4 bg-gradient-to-r from-orange-500 to-red-500 text-white cursor-pointer hover:from-orange-600 hover:to-red-600 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Briefcase className="w-5 h-5" />
                              <span className="font-semibold">Our Services</span>
                            </div>
                            <ChevronDown className="w-5 h-5" />
                          </div>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl shadow-sm border border-indigo-200 overflow-hidden">
                        <div className="p-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white cursor-pointer hover:from-indigo-600 hover:to-purple-600 transition-all">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Users className="w-5 h-5" />
                              <span className="font-semibold">About Us</span>
                            </div>
                            <ChevronDown className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center space-x-4 mt-6">
                      <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-full">
                        Apply Now
                      </Button>
                      <Button variant="outline" className="border-purple-300 text-purple-700 px-6 py-3 rounded-full">
                        Login
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Expandable accordion-style navigation sections</li>
                    <li>• Each section has its own gradient color scheme</li>
                    <li>• Collapsible content areas with additional information</li>
                    <li>• Great for organizing complex navigation hierarchies</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 3: 3D Isometric Navigation */}
        {activeNav === 3 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                3D Isometric Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 relative min-h-96">
                  {/* 3D Grid Background */}
                  <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 400 400">
                      <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#10b981" strokeWidth="1"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>

                  {/* 3D Navigation Blocks */}
                  <div className="relative z-10 flex justify-center items-center min-h-80">
                    <div className="grid grid-cols-3 gap-6">
                      {/* Logo Block - Center */}
                      <div className="col-span-3 flex justify-center mb-6">
                        <div 
                          className="bg-gradient-to-br from-green-400 to-teal-500 rounded-lg p-6 shadow-2xl transform hover:scale-105 transition-all cursor-pointer"
                          style={{
                            transform: 'perspective(600px) rotateX(15deg) rotateY(-15deg)',
                            boxShadow: '10px 10px 30px rgba(0,0,0,0.3)'
                          }}
                        >
                          <div className="flex flex-col items-center">
                            <GraduationCap className="w-12 h-12 text-white mb-2" />
                            <h2 className="text-xl font-bold text-white">DTR Consultation</h2>
                            <p className="text-green-100 text-sm">3D Navigation Hub</p>
                          </div>
                        </div>
                      </div>

                      {/* Navigation Blocks */}
                      <div 
                        className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 shadow-xl transform hover:scale-105 hover:-translate-y-2 transition-all cursor-pointer"
                        style={{
                          transform: 'perspective(600px) rotateX(15deg) rotateY(-15deg)',
                          boxShadow: '8px 8px 20px rgba(0,0,0,0.3)'
                        }}
                      >
                        <MapPin className="w-8 h-8 text-white mb-2" />
                        <h3 className="text-white font-semibold text-sm">Offers in</h3>
                        <p className="text-blue-100 text-xs">Australia</p>
                      </div>

                      <div 
                        className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 shadow-xl transform hover:scale-105 hover:-translate-y-2 transition-all cursor-pointer"
                        style={{
                          transform: 'perspective(600px) rotateX(15deg) rotateY(-15deg)',
                          boxShadow: '8px 8px 20px rgba(0,0,0,0.3)'
                        }}
                      >
                        <Globe className="w-8 h-8 text-white mb-2" />
                        <h3 className="text-white font-semibold text-sm">Study</h3>
                        <p className="text-purple-100 text-xs">Destination</p>
                      </div>

                      <div 
                        className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-4 shadow-xl transform hover:scale-105 hover:-translate-y-2 transition-all cursor-pointer"
                        style={{
                          transform: 'perspective(600px) rotateX(15deg) rotateY(-15deg)',
                          boxShadow: '8px 8px 20px rgba(0,0,0,0.3)'
                        }}
                      >
                        <BookOpen className="w-8 h-8 text-white mb-2" />
                        <h3 className="text-white font-semibold text-sm">Find</h3>
                        <p className="text-orange-100 text-xs">Course</p>
                      </div>

                      <div 
                        className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg p-4 shadow-xl transform hover:scale-105 hover:-translate-y-2 transition-all cursor-pointer"
                        style={{
                          transform: 'perspective(600px) rotateX(15deg) rotateY(-15deg)',
                          boxShadow: '8px 8px 20px rgba(0,0,0,0.3)'
                        }}
                      >
                        <Briefcase className="w-8 h-8 text-white mb-2" />
                        <h3 className="text-white font-semibold text-sm">Our</h3>
                        <p className="text-red-100 text-xs">Services</p>
                      </div>

                      <div 
                        className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg p-4 shadow-xl transform hover:scale-105 hover:-translate-y-2 transition-all cursor-pointer"
                        style={{
                          transform: 'perspective(600px) rotateX(15deg) rotateY(-15deg)',
                          boxShadow: '8px 8px 20px rgba(0,0,0,0.3)'
                        }}
                      >
                        <Users className="w-8 h-8 text-white mb-2" />
                        <h3 className="text-white font-semibold text-sm">About</h3>
                        <p className="text-teal-100 text-xs">Us</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-center space-x-4 mt-8">
                    <Button 
                      className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-lg shadow-xl transform hover:scale-105 transition-all"
                      style={{
                        transform: 'perspective(600px) rotateX(10deg)',
                        boxShadow: '5px 5px 15px rgba(0,0,0,0.3)'
                      }}
                    >
                      Apply Now
                    </Button>
                    <Button 
                      variant="outline" 
                      className="border-green-400 text-green-400 hover:bg-green-400 hover:text-white px-6 py-3 rounded-lg shadow-xl transform hover:scale-105 transition-all"
                      style={{
                        transform: 'perspective(600px) rotateX(10deg)',
                        boxShadow: '5px 5px 15px rgba(0,0,0,0.3)'
                      }}
                    >
                      Login
                    </Button>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• 3D isometric perspective with depth shadows</li>
                    <li>• Interactive hover animations with scale and translate effects</li>
                    <li>• Grid background pattern for technical aesthetic</li>
                    <li>• Perfect for tech companies and innovative platforms</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 4: Timeline Scroll Navigation */}
        {activeNav === 4 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                Timeline Scroll Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">DTR Consultation</h1>
                    <p className="text-orange-700">Your Educational Journey Timeline</p>
                  </div>

                  {/* Timeline Navigation */}
                  <div className="relative max-w-4xl mx-auto">
                    {/* Timeline Line */}
                    <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 to-red-500"></div>

                    {/* Timeline Items */}
                    <div className="space-y-8">
                      <div className="relative flex items-center">
                        <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center shadow-lg z-10 ring-4 ring-orange-100">
                          <MapPin className="w-8 h-8 text-white" />
                        </div>
                        <div className="ml-6 flex-1">
                          <div className="bg-white rounded-2xl p-6 shadow-lg border border-orange-200 hover:shadow-xl transition-shadow cursor-pointer">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Step 1: Offers in Australia</h3>
                            <p className="text-gray-600 mb-3">Discover exclusive scholarship opportunities and special programs</p>
                            <div className="flex items-center text-orange-600">
                              <Clock className="w-4 h-4 mr-2" />
                              <span className="text-sm">Duration: 1-2 weeks</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="relative flex items-center">
                        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center shadow-lg z-10 ring-4 ring-blue-100">
                          <Globe className="w-8 h-8 text-white" />
                        </div>
                        <div className="ml-6 flex-1">
                          <div className="bg-white rounded-2xl p-6 shadow-lg border border-blue-200 hover:shadow-xl transition-shadow cursor-pointer">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Step 2: Study Destination</h3>
                            <p className="text-gray-600 mb-3">Choose from global university options and countries</p>
                            <div className="flex items-center text-blue-600">
                              <Clock className="w-4 h-4 mr-2" />
                              <span className="text-sm">Duration: 2-3 weeks</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="relative flex items-center">
                        <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center shadow-lg z-10 ring-4 ring-purple-100">
                          <BookOpen className="w-8 h-8 text-white" />
                        </div>
                        <div className="ml-6 flex-1">
                          <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-200 hover:shadow-xl transition-shadow cursor-pointer">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Step 3: Find Course</h3>
                            <p className="text-gray-600 mb-3">Browse and select from thousands of academic programs</p>
                            <div className="flex items-center text-purple-600">
                              <Clock className="w-4 h-4 mr-2" />
                              <span className="text-sm">Duration: 1-2 weeks</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="relative flex items-center">
                        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg z-10 ring-4 ring-green-100">
                          <Briefcase className="w-8 h-8 text-white" />
                        </div>
                        <div className="ml-6 flex-1">
                          <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-200 hover:shadow-xl transition-shadow cursor-pointer">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Step 4: Our Services</h3>
                            <p className="text-gray-600 mb-3">Complete education solutions and support services</p>
                            <div className="flex items-center text-green-600">
                              <Clock className="w-4 h-4 mr-2" />
                              <span className="text-sm">Duration: 3-4 weeks</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="relative flex items-center">
                        <div className="w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center shadow-lg z-10 ring-4 ring-teal-100">
                          <Users className="w-8 h-8 text-white" />
                        </div>
                        <div className="ml-6 flex-1">
                          <div className="bg-white rounded-2xl p-6 shadow-lg border border-teal-200 hover:shadow-xl transition-shadow cursor-pointer">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Step 5: About Us</h3>
                            <p className="text-gray-600 mb-3">Learn about our expertise and success stories</p>
                            <div className="flex items-center text-teal-600">
                              <Trophy className="w-4 h-4 mr-2" />
                              <span className="text-sm">Final step</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center space-x-4 mt-8">
                    <Button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-full">
                      Start Journey
                    </Button>
                    <Button variant="outline" className="border-orange-300 text-orange-700 px-6 py-3 rounded-full">
                      Login
                    </Button>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Vertical timeline showing step-by-step process</li>
                    <li>• Each step has time duration and detailed information</li>
                    <li>• Progressive disclosure with expandable content</li>
                    <li>• Perfect for process-oriented services</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 5: Hexagon Grid Navigation */}
        {activeNav === 5 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-teal-500 rounded-full"></div>
                Hexagon Grid Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-br from-teal-900 to-blue-900 p-8 relative min-h-96">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                      <GraduationCap className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">DTR Consultation</h1>
                    <p className="text-cyan-200">Hexagonal Navigation System</p>
                  </div>

                  {/* Hexagon Grid */}
                  <div className="flex justify-center">
                    <div className="relative">
                      {/* Center Hexagon */}
                      <div className="flex justify-center mb-4">
                        <div 
                          className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center shadow-2xl cursor-pointer hover:scale-110 transition-transform"
                          style={{
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                          }}
                        >
                          <Home className="w-8 h-8 text-white" />
                        </div>
                      </div>

                      {/* Top Row */}
                      <div className="flex justify-center space-x-2 mb-2">
                        <div 
                          className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform"
                          style={{
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                          }}
                        >
                          <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <div 
                          className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform"
                          style={{
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                          }}
                        >
                          <Globe className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      {/* Middle Row */}
                      <div className="flex justify-center space-x-2 mb-2">
                        <div 
                          className="w-20 h-20 bg-gradient-to-br from-green-500 to-teal-500 flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform"
                          style={{
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                          }}
                        >
                          <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-20 h-20"></div>
                        <div 
                          className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform"
                          style={{
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                          }}
                        >
                          <Briefcase className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      {/* Bottom Row */}
                      <div className="flex justify-center">
                        <div 
                          className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform"
                          style={{
                            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'
                          }}
                        >
                          <Users className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Labels */}
                  <div className="mt-8 grid grid-cols-5 gap-4 text-center text-white text-sm">
                    <div>
                      <div className="w-3 h-3 bg-blue-500 rounded-full mx-auto mb-1"></div>
                      <span>Offers in Australia</span>
                    </div>
                    <div>
                      <div className="w-3 h-3 bg-purple-500 rounded-full mx-auto mb-1"></div>
                      <span>Study Destination</span>
                    </div>
                    <div>
                      <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-1"></div>
                      <span>Find Course</span>
                    </div>
                    <div>
                      <div className="w-3 h-3 bg-orange-500 rounded-full mx-auto mb-1"></div>
                      <span>Our Services</span>
                    </div>
                    <div>
                      <div className="w-3 h-3 bg-indigo-500 rounded-full mx-auto mb-1"></div>
                      <span>About Us</span>
                    </div>
                  </div>

                  <div className="flex justify-center space-x-4 mt-8">
                    <Button className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-3 rounded-full">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-white px-6 py-3 rounded-full">
                      Login
                    </Button>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Unique hexagonal grid layout with geometric shapes</li>
                    <li>• CSS clip-path for custom hexagon shapes</li>
                    <li>• Color-coded navigation with hover scale effects</li>
                    <li>• Perfect for tech and gaming industries</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 6: Magnetic Dock Navigation */}
        {activeNav === 6 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
                Magnetic Dock Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-br from-gray-900 to-black p-8 relative min-h-96">
                  {/* Header */}
                  <div className="text-center mb-12">
                    <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                      <GraduationCap className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">DTR Consultation</h1>
                    <p className="text-gray-400">Magnetic Dock Interface</p>
                  </div>

                  {/* Dock */}
                  <div className="flex justify-center">
                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-2xl">
                      <div className="flex items-center space-x-3">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center cursor-pointer transform hover:scale-125 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-blue-500/50">
                          <MapPin className="w-8 h-8 text-white" />
                        </div>
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center cursor-pointer transform hover:scale-125 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-purple-500/50">
                          <Globe className="w-8 h-8 text-white" />
                        </div>
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center cursor-pointer transform hover:scale-125 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-green-500/50">
                          <BookOpen className="w-8 h-8 text-white" />
                        </div>
                        <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center cursor-pointer transform hover:scale-125 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-orange-500/50">
                          <Briefcase className="w-8 h-8 text-white" />
                        </div>
                        <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center cursor-pointer transform hover:scale-125 hover:-translate-y-2 transition-all duration-300 shadow-lg hover:shadow-teal-500/50">
                          <Users className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Labels */}
                  <div className="mt-8 flex justify-center">
                    <div className="grid grid-cols-5 gap-8 text-center text-white text-sm">
                      <span>Offers in Australia</span>
                      <span>Study Destination</span>
                      <span>Find Course</span>
                      <span>Our Services</span>
                      <span>About Us</span>
                    </div>
                  </div>

                  <div className="flex justify-center space-x-4 mt-12">
                    <Button className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg transform hover:scale-105 transition-all">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-white px-6 py-3 rounded-2xl backdrop-blur-sm">
                      Login
                    </Button>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• MacOS-inspired dock with magnetic hover effects</li>
                    <li>• Items scale and lift on hover with smooth animations</li>
                    <li>• Glassmorphism design with backdrop blur effects</li>
                    <li>• Perfect for modern desktop-style applications</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 7: Origami Fold Navigation */}
        {activeNav === 7 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-indigo-500 rounded-full"></div>
                Origami Fold Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-br from-indigo-100 to-purple-100 p-8">
                  {/* Header */}
                  <div className="text-center mb-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-none transform rotate-45 flex items-center justify-center mx-auto mb-4 shadow-xl">
                      <GraduationCap className="w-10 h-10 text-white transform -rotate-45" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">DTR Consultation</h1>
                    <p className="text-indigo-700">Paper Fold Navigation</p>
                  </div>

                  {/* Origami Navigation */}
                  <div className="flex justify-center">
                    <div className="relative">
                      {/* Folded Paper Effect */}
                      <div className="grid grid-cols-3 gap-2">
                        <div 
                          className="w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-500 transform hover:rotate-12 hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg flex items-center justify-center"
                          style={{
                            clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0 85%)'
                          }}
                        >
                          <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <div 
                          className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-500 transform hover:rotate-12 hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg flex items-center justify-center"
                          style={{
                            clipPath: 'polygon(15% 0, 100% 0, 100% 85%, 0 100%)'
                          }}
                        >
                          <Globe className="w-6 h-6 text-white" />
                        </div>
                        <div 
                          className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 transform hover:rotate-12 hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg flex items-center justify-center"
                          style={{
                            clipPath: 'polygon(0 0, 85% 0, 100% 15%, 15% 100%, 0 85%)'
                          }}
                        >
                          <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <div 
                          className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-500 transform hover:rotate-12 hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg flex items-center justify-center"
                          style={{
                            clipPath: 'polygon(0 15%, 85% 0, 100% 100%, 15% 100%)'
                          }}
                        >
                          <Briefcase className="w-6 h-6 text-white" />
                        </div>
                        <div 
                          className="w-24 h-24 bg-gradient-to-br from-teal-400 to-teal-500 transform hover:rotate-12 hover:scale-110 transition-all duration-300 cursor-pointer shadow-lg flex items-center justify-center"
                          style={{
                            clipPath: 'polygon(15% 0, 100% 15%, 85% 100%, 0 85%)'
                          }}
                        >
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <div className="w-24 h-24"></div>
                      </div>
                    </div>
                  </div>

                  {/* Labels */}
                  <div className="mt-8 grid grid-cols-5 gap-4 text-center text-sm text-gray-700">
                    <span>Offers in Australia</span>
                    <span>Study Destination</span>
                    <span>Find Course</span>
                    <span>Our Services</span>
                    <span>About Us</span>
                  </div>

                  <div className="flex justify-center space-x-4 mt-8">
                    <Button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-3 rounded-none transform hover:rotate-3 transition-all shadow-lg">
                      Apply Now
                    </Button>
                    <Button variant="outline" className="border-indigo-400 text-indigo-700 px-6 py-3 rounded-none transform hover:-rotate-3 transition-all">
                      Login
                    </Button>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Paper-fold inspired geometric shapes with clip-path</li>
                    <li>• Rotation and scale animations on hover</li>
                    <li>• Angular design with creative layouts</li>
                    <li>• Perfect for creative agencies and design studios</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 8: Spiral Dashboard Navigation */}
        {activeNav === 8 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                Spiral Dashboard Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-br from-red-900 to-orange-900 p-8 relative min-h-96 overflow-hidden">
                  {/* Spiral Background */}
                  <div className="absolute inset-0">
                    <svg className="w-full h-full" viewBox="0 0 400 400">
                      <defs>
                        <radialGradient id="spiral" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="rgba(239, 68, 68, 0.3)" />
                          <stop offset="100%" stopColor="rgba(239, 68, 68, 0.1)" />
                        </radialGradient>
                      </defs>
                      <path 
                        d="M200,200 m-50,0 a50,50 0 1,1 100,0 a60,60 0 1,1 -120,0 a70,70 0 1,1 140,0 a80,80 0 1,1 -160,0 a90,90 0 1,1 180,0"
                        fill="none" 
                        stroke="url(#spiral)" 
                        strokeWidth="2"
                        className="animate-spin" 
                        style={{animationDuration: '30s'}}
                      />
                    </svg>
                  </div>

                  {/* Center Hub */}
                  <div className="relative z-10 flex items-center justify-center min-h-80">
                    <div className="relative">
                      {/* Central Logo */}
                      <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center shadow-2xl z-20 relative">
                        <GraduationCap className="w-12 h-12 text-white" />
                      </div>

                      {/* Spiral Navigation Items */}
                      <div 
                        className="absolute top-0 left-0 w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-all"
                        style={{
                          transform: 'translate(-40px, -40px)'
                        }}
                      >
                        <MapPin className="w-6 h-6 text-white" />
                      </div>

                      <div 
                        className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-all"
                        style={{
                          transform: 'translate(40px, -60px)'
                        }}
                      >
                        <Globe className="w-6 h-6 text-white" />
                      </div>

                      <div 
                        className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-all"
                        style={{
                          transform: 'translate(60px, 40px)'
                        }}
                      >
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>

                      <div 
                        className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-all"
                        style={{
                          transform: 'translate(-60px, 60px)'
                        }}
                      >
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>

                      <div 
                        className="absolute left-0 top-1/2 w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-all"
                        style={{
                          transform: 'translate(-80px, -8px)'
                        }}
                      >
                        <Users className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Center Text */}
                  <div className="relative z-10 text-center">
                    <h1 className="text-2xl font-bold text-white mb-2">DTR Consultation</h1>
                    <p className="text-red-200 mb-6">Spiral Navigation Dashboard</p>
                    
                    <div className="flex justify-center space-x-4">
                      <Button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg transform hover:rotate-3 transition-all">
                        Apply Now
                      </Button>
                      <Button variant="outline" className="border-red-400 text-red-200 hover:bg-red-400 hover:text-white px-6 py-3 rounded-full backdrop-blur-sm">
                        Login
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Spiral layout with rotating SVG background animation</li>
                    <li>• Central hub with orbiting navigation elements</li>
                    <li>• Dynamic positioning with custom transforms</li>
                    <li>• Perfect for dashboards and control interfaces</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 9: Neon Cyberpunk Navigation */}
        {activeNav === 9 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-cyan-500 rounded-full animate-pulse"></div>
                Neon Cyberpunk Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-black p-8 relative min-h-96">
                  {/* Cyberpunk Grid */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
                      {Array.from({length: 400}).map((_, i) => (
                        <div key={i} className="border border-cyan-500/20"></div>
                      ))}
                    </div>
                  </div>

                  {/* Neon Header */}
                  <div className="relative z-10 text-center mb-12">
                    <div className="w-20 h-20 bg-cyan-500 rounded-none flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-cyan-500/50 border-2 border-cyan-400 animate-pulse">
                      <GraduationCap className="w-10 h-10 text-black" />
                    </div>
                    <h1 className="text-3xl font-bold text-cyan-400 mb-2 font-mono tracking-wider" style={{textShadow: '0 0 10px #00ffff'}}>
                      DTR CONSULTATION
                    </h1>
                    <p className="text-green-400 font-mono text-sm" style={{textShadow: '0 0 5px #00ff00'}}>
                      &gt; CYBERPUNK_INTERFACE.EXE
                    </p>
                  </div>

                  {/* Neon Navigation */}
                  <div className="relative z-10 flex flex-wrap justify-center gap-4">
                    <div className="bg-black border-2 border-cyan-400 p-4 relative cursor-pointer hover:shadow-lg hover:shadow-cyan-400/50 transition-all group">
                      <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative z-10 flex items-center space-x-3">
                        <MapPin className="w-6 h-6 text-cyan-400" />
                        <div>
                          <span className="text-cyan-400 font-mono text-sm block" style={{textShadow: '0 0 5px #00ffff'}}>
                            OFFERS_IN
                          </span>
                          <span className="text-white font-mono text-xs">AUSTRALIA</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black border-2 border-green-400 p-4 relative cursor-pointer hover:shadow-lg hover:shadow-green-400/50 transition-all group">
                      <div className="absolute inset-0 bg-green-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative z-10 flex items-center space-x-3">
                        <Globe className="w-6 h-6 text-green-400" />
                        <div>
                          <span className="text-green-400 font-mono text-sm block" style={{textShadow: '0 0 5px #00ff00'}}>
                            STUDY_DEST
                          </span>
                          <span className="text-white font-mono text-xs">GLOBAL</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black border-2 border-purple-400 p-4 relative cursor-pointer hover:shadow-lg hover:shadow-purple-400/50 transition-all group">
                      <div className="absolute inset-0 bg-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative z-10 flex items-center space-x-3">
                        <BookOpen className="w-6 h-6 text-purple-400" />
                        <div>
                          <span className="text-purple-400 font-mono text-sm block" style={{textShadow: '0 0 5px #a855f7'}}>
                            FIND_COURSE
                          </span>
                          <span className="text-white font-mono text-xs">SEARCH</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black border-2 border-yellow-400 p-4 relative cursor-pointer hover:shadow-lg hover:shadow-yellow-400/50 transition-all group">
                      <div className="absolute inset-0 bg-yellow-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative z-10 flex items-center space-x-3">
                        <Briefcase className="w-6 h-6 text-yellow-400" />
                        <div>
                          <span className="text-yellow-400 font-mono text-sm block" style={{textShadow: '0 0 5px #eab308'}}>
                            SERVICES
                          </span>
                          <span className="text-white font-mono text-xs">SOLUTIONS</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-black border-2 border-red-400 p-4 relative cursor-pointer hover:shadow-lg hover:shadow-red-400/50 transition-all group">
                      <div className="absolute inset-0 bg-red-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      <div className="relative z-10 flex items-center space-x-3">
                        <Users className="w-6 h-6 text-red-400" />
                        <div>
                          <span className="text-red-400 font-mono text-sm block" style={{textShadow: '0 0 5px #ef4444'}}>
                            ABOUT_US
                          </span>
                          <span className="text-white font-mono text-xs">INFO</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Command Line */}
                  <div className="relative z-10 mt-12">
                    <div className="bg-black border border-green-400 p-4 font-mono text-sm">
                      <div className="text-green-400 mb-2">
                        <span className="animate-pulse">█</span> SYSTEM_STATUS: ONLINE
                      </div>
                      <div className="text-cyan-400 mb-4">
                        &gt; READY_FOR_INPUT_
                      </div>
                      <div className="flex justify-center space-x-4">
                        <Button className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-2 font-mono font-bold shadow-lg shadow-cyan-500/50 border border-cyan-400">
                          &gt; APPLY_NOW
                        </Button>
                        <Button variant="outline" className="border-green-400 text-green-400 hover:bg-green-400 hover:text-black px-6 py-2 font-mono font-bold shadow-lg shadow-green-400/30">
                          &gt; LOGIN
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Cyberpunk theme with neon colors and glowing effects</li>
                    <li>• Monospace typography and terminal-style interface</li>
                    <li>• Grid background and animated elements</li>
                    <li>• Perfect for tech startups and gaming platforms</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 10: Holographic Navigation */}
        {activeNav === 10 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded-full animate-pulse"></div>
                Holographic Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                <div className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8 relative min-h-96 overflow-hidden">
                  {/* Holographic Background Effects */}
                  <div className="absolute inset-0">
                    <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent animate-pulse"></div>
                    <div className="absolute top-1/4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-400/30 to-transparent animate-pulse" style={{animationDelay: '1s'}}></div>
                    <div className="absolute top-3/4 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent animate-pulse" style={{animationDelay: '2s'}}></div>
                  </div>

                  {/* Header */}
                  <div className="relative z-10 text-center mb-12">
                    <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 via-purple-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl animate-pulse relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400 via-purple-500 to-cyan-500 blur-md opacity-50"></div>
                      <GraduationCap className="w-12 h-12 text-white relative z-10" />
                    </div>
                    <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-purple-400 to-cyan-400 mb-2">
                      DTR Consultation
                    </h1>
                    <p className="text-purple-300">Holographic Interface</p>
                  </div>

                  {/* Holographic Navigation Grid */}
                  <div className="relative z-10 flex justify-center">
                    <div className="grid grid-cols-3 gap-6">
                      <div className="col-span-3 flex justify-center">
                        <div className="w-32 h-20 bg-gradient-to-r from-cyan-400/20 to-purple-400/20 backdrop-blur-sm border border-cyan-400/30 flex items-center justify-center cursor-pointer hover:border-cyan-400/60 hover:bg-cyan-400/30 transition-all relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 animate-pulse"></div>
                          <MapPin className="w-8 h-8 text-cyan-400 relative z-10" />
                          <span className="ml-3 text-cyan-300 font-semibold relative z-10">Offers in Australia</span>
                        </div>
                      </div>

                      <div className="w-32 h-20 bg-gradient-to-r from-purple-400/20 to-pink-400/20 backdrop-blur-sm border border-purple-400/30 flex items-center justify-center cursor-pointer hover:border-purple-400/60 hover:bg-purple-400/30 transition-all relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-pink-400/10 animate-pulse" style={{animationDelay: '0.5s'}}></div>
                        <Globe className="w-8 h-8 text-purple-400 relative z-10" />
                        <span className="ml-3 text-purple-300 font-semibold relative z-10 text-sm">Study Destination</span>
                      </div>

                      <div className="w-32 h-20 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 backdrop-blur-sm border border-yellow-400/30 flex items-center justify-center cursor-pointer hover:border-yellow-400/60 hover:bg-yellow-400/30 transition-all relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 animate-pulse" style={{animationDelay: '1s'}}></div>
                        <BookOpen className="w-8 h-8 text-yellow-400 relative z-10" />
                        <span className="ml-3 text-yellow-300 font-semibold relative z-10 text-sm">Find Course</span>
                      </div>

                      <div className="w-32 h-20 bg-gradient-to-r from-green-400/20 to-teal-400/20 backdrop-blur-sm border border-green-400/30 flex items-center justify-center cursor-pointer hover:border-green-400/60 hover:bg-green-400/30 transition-all relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-teal-400/10 animate-pulse" style={{animationDelay: '1.5s'}}></div>
                        <Briefcase className="w-8 h-8 text-green-400 relative z-10" />
                        <span className="ml-3 text-green-300 font-semibold relative z-10 text-sm">Our Services</span>
                      </div>

                      <div className="col-span-2 flex justify-center">
                        <div className="w-32 h-20 bg-gradient-to-r from-blue-400/20 to-indigo-400/20 backdrop-blur-sm border border-blue-400/30 flex items-center justify-center cursor-pointer hover:border-blue-400/60 hover:bg-blue-400/30 transition-all relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-indigo-400/10 animate-pulse" style={{animationDelay: '2s'}}></div>
                          <Users className="w-8 h-8 text-blue-400 relative z-10" />
                          <span className="ml-3 text-blue-300 font-semibold relative z-10">About Us</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-center space-x-4 mt-12">
                    <Button className="bg-gradient-to-r from-yellow-500 via-purple-500 to-cyan-500 text-white px-8 py-3 rounded-lg font-semibold shadow-2xl relative overflow-hidden">
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      <span className="relative z-10">Apply Now</span>
                    </Button>
                    <Button variant="outline" className="border-purple-400 text-purple-300 hover:bg-purple-400/20 px-6 py-3 rounded-lg backdrop-blur-sm relative">
                      <div className="absolute inset-0 bg-purple-400/10 animate-pulse" style={{animationDelay: '1s'}}></div>
                      <span className="relative z-10">Login</span>
                    </Button>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-3">Features:</h3>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Holographic effects with transparent overlays and glowing borders</li>
                    <li>• Animated gradient backgrounds and pulsing elements</li>
                    <li>• Futuristic sci-fi interface with depth effects</li>
                    <li>• Perfect for technology and innovation companies</li>
                  </ul>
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
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { name: "Circular Arc", icon: Star, color: "bg-blue-100 text-blue-600" },
                { name: "Accordion", icon: Layers, color: "bg-purple-100 text-purple-600" },
                { name: "3D Isometric", icon: Grid3X3, color: "bg-green-100 text-green-600" },
                { name: "Timeline", icon: Clock, color: "bg-orange-100 text-orange-600" },
                { name: "Hexagon Grid", icon: Zap, color: "bg-teal-100 text-teal-600" },
                { name: "Magnetic Dock", icon: Heart, color: "bg-pink-100 text-pink-600" },
                { name: "Origami Fold", icon: FileText, color: "bg-indigo-100 text-indigo-600" },
                { name: "Spiral", icon: TrendingUp, color: "bg-red-100 text-red-600" },
                { name: "Cyberpunk", icon: Wifi, color: "bg-cyan-100 text-cyan-600" },
                { name: "Holographic", icon: Trophy, color: "bg-yellow-100 text-yellow-600" }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${item.color}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">{item.name}</h4>
                  <p className="text-xs text-gray-600">Unique design approach</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}