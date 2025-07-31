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
  Clock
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
            { id: 1, name: "Glassmorphism Floating", color: "bg-blue-500" },
            { id: 2, name: "Minimalist Card-Based", color: "bg-purple-500" },
            { id: 3, name: "Split-Screen Command", color: "bg-green-500" },
            { id: 4, name: "Luxury Boutique", color: "bg-orange-500" },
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

        {/* Demo 1: Glassmorphism Floating Navigation */}
        {activeNav === 1 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                Glassmorphism Floating Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                {/* Background with gradient */}
                <div className="bg-gradient-to-r from-cyan-500 via-teal-500 to-blue-500 px-4 py-8">
                  {/* Demo Navigation */}
                  <nav className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl shadow-xl mx-auto max-w-6xl">
                    <div className="px-6 py-4">
                      <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex items-center">
                          <div className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-white/30 backdrop-blur-sm rounded-xl flex items-center justify-center">
                              <GraduationCap className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-white">DTR Consultation</span>
                          </div>
                        </div>

                        {/* Navigation Links */}
                        <div className="hidden lg:flex items-center space-x-1">
                          <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full p-1 space-x-1">
                            <a href="#" className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition-all">
                              Offers in Australia <ChevronDown className="w-3 h-3 inline ml-1" />
                            </a>
                            <a href="#" className="text-white/80 hover:text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-all">
                              Study Destination <ChevronDown className="w-3 h-3 inline ml-1" />
                            </a>
                            <a href="#" className="text-white/80 hover:text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-all">
                              Find Course <ChevronDown className="w-3 h-3 inline ml-1" />
                            </a>
                            <a href="#" className="text-white/80 hover:text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-all">
                              Our Services <ChevronDown className="w-3 h-3 inline ml-1" />
                            </a>
                            <a href="#" className="text-white/80 hover:text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-all">
                              About Us <ChevronDown className="w-3 h-3 inline ml-1" />
                            </a>
                          </div>
                        </div>

                        {/* Right side */}
                        <div className="flex items-center space-x-3">
                          <Button className="bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 text-white px-6 py-2 rounded-full font-medium shadow-lg">
                            Apply Now
                          </Button>
                          <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-4 py-2 rounded-full">
                            Login
                          </Button>
                        </div>
                      </div>
                    </div>
                  </nav>
                </div>

                {/* Demo Content */}
                <div className="p-8 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-4">Glassmorphism Floating Navigation Features:</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Modern glassmorphism effect with backdrop blur and transparency</li>
                    <li>• Floating rounded design that stands out from background</li>
                    <li>• Gradient backgrounds and hover animations</li>
                    <li>• Pills-style navigation grouping for better visual hierarchy</li>
                    <li>• Perfect for modern, premium educational services</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 2: Minimalist Card-Based Navigation */}
        {activeNav === 2 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                Minimalist Card-Based Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                {/* Demo Navigation */}
                <div className="bg-gray-50 p-8">
                  <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-3xl shadow-2xl p-6">
                      <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
                        {/* Logo */}
                        <div className="flex items-center">
                          <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-cyan-600 rounded-2xl flex items-center justify-center mr-4">
                            <GraduationCap className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <h1 className="text-2xl font-bold text-gray-900">DTR Consultation</h1>
                            <p className="text-sm text-gray-500">Education & Migration Services</p>
                          </div>
                        </div>

                        {/* Navigation Cards */}
                        <div className="flex flex-wrap justify-center gap-3">
                          <div className="bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-2xl px-4 py-3 cursor-pointer transition-all group">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
                                <MapPin className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-teal-900">Offers in Australia</p>
                                <p className="text-xs text-teal-600">Special Programs</p>
                              </div>
                              <ChevronDown className="w-4 h-4 text-teal-600 group-hover:rotate-180 transition-transform" />
                            </div>
                          </div>

                          <div className="bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-2xl px-4 py-3 cursor-pointer transition-all group">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                                <Globe className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-blue-900">Study Destination</p>
                                <p className="text-xs text-blue-600">Countries</p>
                              </div>
                              <ChevronDown className="w-4 h-4 text-blue-600 group-hover:rotate-180 transition-transform" />
                            </div>
                          </div>

                          <div className="bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-2xl px-4 py-3 cursor-pointer transition-all group">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                                <BookOpen className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-purple-900">Find Course</p>
                                <p className="text-xs text-purple-600">Programs</p>
                              </div>
                              <ChevronDown className="w-4 h-4 text-purple-600 group-hover:rotate-180 transition-transform" />
                            </div>
                          </div>

                          <div className="bg-green-50 hover:bg-green-100 border border-green-200 rounded-2xl px-4 py-3 cursor-pointer transition-all group">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                                <Briefcase className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-green-900">Our Services</p>
                                <p className="text-xs text-green-600">Solutions</p>
                              </div>
                              <ChevronDown className="w-4 h-4 text-green-600 group-hover:rotate-180 transition-transform" />
                            </div>
                          </div>

                          <div className="bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-2xl px-4 py-3 cursor-pointer transition-all group">
                            <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                                <Users className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-orange-900">About Us</p>
                                <p className="text-xs text-orange-600">Company</p>
                              </div>
                              <ChevronDown className="w-4 h-4 text-orange-600 group-hover:rotate-180 transition-transform" />
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center space-x-3">
                          <Button className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg">
                            Apply Now
                          </Button>
                          <Button variant="outline" className="border-2 border-gray-200 hover:border-teal-300 text-gray-700 hover:text-teal-700 px-6 py-3 rounded-2xl font-semibold">
                            Login
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Demo Content */}
                <div className="p-8 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-4">Minimalist Card-Based Navigation Features:</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Card-based navigation items with individual color themes</li>
                    <li>• Clean rounded design with subtle shadows and hover effects</li>
                    <li>• Descriptive icons and sub-labels for better clarity</li>
                    <li>• Flexible responsive layout that adapts to content</li>
                    <li>• Perfect for service-based businesses and educational platforms</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 3: Split-Screen Command Navigation */}
        {activeNav === 3 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                Split-Screen Command Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                {/* Demo Navigation */}
                <div className="bg-slate-900 text-white">
                  <div className="flex">
                    {/* Left Side - Logo & Brand */}
                    <div className="w-80 bg-gradient-to-br from-slate-800 to-slate-900 p-8 flex flex-col justify-center border-r border-slate-700">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-3xl flex items-center justify-center mx-auto mb-4">
                          <GraduationCap className="w-9 h-9 text-white" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">DTR Consultation</h2>
                        <p className="text-slate-400 text-sm">Your Gateway to Global Education</p>
                        <div className="mt-6 flex justify-center space-x-2">
                          <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
                          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-100"></div>
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-200"></div>
                        </div>
                      </div>
                    </div>

                    {/* Right Side - Navigation Menu */}
                    <div className="flex-1 p-8">
                      <div className="max-w-4xl">
                        {/* Search Command Bar */}
                        <div className="mb-8">
                          <div className="bg-slate-800 border border-slate-600 rounded-2xl p-4 flex items-center space-x-3">
                            <Search className="w-5 h-5 text-slate-400" />
                            <input 
                              type="text" 
                              placeholder="Type a command or search..." 
                              className="bg-transparent text-white placeholder-slate-400 flex-1 outline-none"
                            />
                            <kbd className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded">⌘K</kbd>
                          </div>
                        </div>

                        {/* Navigation Grid */}
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                          <div className="bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-teal-500 rounded-2xl p-6 cursor-pointer transition-all group">
                            <div className="flex items-center justify-between mb-4">
                              <div className="w-12 h-12 bg-teal-500/20 rounded-xl flex items-center justify-center group-hover:bg-teal-500/30">
                                <MapPin className="w-6 h-6 text-teal-400" />
                              </div>
                              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-teal-400" />
                            </div>
                            <h3 className="text-white font-semibold mb-1">Offers in Australia</h3>
                            <p className="text-slate-400 text-sm">Special programs and scholarships</p>
                          </div>

                          <div className="bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-blue-500 rounded-2xl p-6 cursor-pointer transition-all group">
                            <div className="flex items-center justify-between mb-4">
                              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center group-hover:bg-blue-500/30">
                                <Globe className="w-6 h-6 text-blue-400" />
                              </div>
                              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
                            </div>
                            <h3 className="text-white font-semibold mb-1">Study Destination</h3>
                            <p className="text-slate-400 text-sm">Global university options</p>
                          </div>

                          <div className="bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-purple-500 rounded-2xl p-6 cursor-pointer transition-all group">
                            <div className="flex items-center justify-between mb-4">
                              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center group-hover:bg-purple-500/30">
                                <BookOpen className="w-6 h-6 text-purple-400" />
                              </div>
                              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-purple-400" />
                            </div>
                            <h3 className="text-white font-semibold mb-1">Find Course</h3>
                            <p className="text-slate-400 text-sm">Browse academic programs</p>
                          </div>

                          <div className="bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-green-500 rounded-2xl p-6 cursor-pointer transition-all group">
                            <div className="flex items-center justify-between mb-4">
                              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center group-hover:bg-green-500/30">
                                <Briefcase className="w-6 h-6 text-green-400" />
                              </div>
                              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-green-400" />
                            </div>
                            <h3 className="text-white font-semibold mb-1">Our Services</h3>
                            <p className="text-slate-400 text-sm">Complete education solutions</p>
                          </div>

                          <div className="bg-slate-800 hover:bg-slate-700 border border-slate-600 hover:border-orange-500 rounded-2xl p-6 cursor-pointer transition-all group">
                            <div className="flex items-center justify-between mb-4">
                              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center group-hover:bg-orange-500/30">
                                <Users className="w-6 h-6 text-orange-400" />
                              </div>
                              <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-orange-400" />
                            </div>
                            <h3 className="text-white font-semibold mb-1">About Us</h3>
                            <p className="text-slate-400 text-sm">Our story and expertise</p>
                          </div>

                          {/* Action Cards */}
                          <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl p-6 cursor-pointer transition-all hover:shadow-2xl hover:shadow-teal-500/20">
                            <div className="flex items-center justify-between mb-4">
                              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                <TrendingUp className="w-6 h-6 text-white" />
                              </div>
                              <div className="text-white">
                                <span className="text-xs bg-white/20 px-2 py-1 rounded-full">HOT</span>
                              </div>
                            </div>
                            <h3 className="text-white font-semibold mb-1">Apply Now</h3>
                            <p className="text-white/80 text-sm">Start your journey today</p>
                          </div>
                        </div>

                        {/* Bottom Actions */}
                        <div className="mt-8 flex justify-between items-center">
                          <div className="flex items-center space-x-2 text-slate-400 text-sm">
                            <span>Need help?</span>
                            <kbd className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded">?</kbd>
                          </div>
                          <Button variant="outline" className="border-slate-600 text-slate-300 hover:text-white hover:border-slate-500">
                            Login
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Demo Content */}
                <div className="p-8 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-4">Split-Screen Command Navigation Features:</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Dark theme with split-screen brand presentation</li>
                    <li>• Command palette-style search with keyboard shortcuts</li>
                    <li>• Card-based navigation grid with hover animations</li>
                    <li>• Color-coded sections for different service categories</li>
                    <li>• Perfect for tech-savvy users and modern applications</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Demo 4: Luxury Boutique Navigation */}
        {activeNav === 4 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                Luxury Boutique Navigation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border rounded-lg overflow-hidden">
                {/* Demo Navigation */}
                <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-b-4 border-gold-300">
                  <div className="max-w-7xl mx-auto px-8 py-6">
                    <div className="flex flex-col space-y-6">
                      {/* Top Bar */}
                      <div className="flex justify-between items-center text-sm">
                        <div className="flex items-center space-x-6 text-gray-600">
                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4" />
                            <span>+61 2 1234 5678</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Mail className="w-4 h-4" />
                            <span>hello@dtrconsultation.com</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="flex space-x-2">
                            <Facebook className="w-4 h-4 text-gray-400 hover:text-blue-600 cursor-pointer" />
                            <Instagram className="w-4 h-4 text-gray-400 hover:text-pink-600 cursor-pointer" />
                            <Linkedin className="w-4 h-4 text-gray-400 hover:text-blue-700 cursor-pointer" />
                          </div>
                          <div className="h-4 w-px bg-gray-300"></div>
                          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                            Login
                          </Button>
                        </div>
                      </div>

                      {/* Main Navigation */}
                      <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex items-center">
                          <div className="relative">
                            <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 via-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
                              <GraduationCap className="w-8 h-8 text-white" />
                            </div>
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-teal-500 rounded-full flex items-center justify-center">
                              <Star className="w-2 h-2 text-white" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <h1 className="text-3xl font-serif font-bold text-gray-900">DTR Consultation</h1>
                            <p className="text-sm text-amber-600 font-medium italic">Premium Education Services</p>
                          </div>
                        </div>

                        {/* Navigation Menu */}
                        <div className="hidden lg:flex items-center space-x-2">
                          <div className="bg-white/60 backdrop-blur-sm rounded-full px-2 py-2 shadow-sm">
                            <div className="flex items-center space-x-1">
                              <div className="relative group">
                                <Button variant="ghost" className="text-gray-700 hover:text-amber-700 font-medium px-4 py-2 rounded-full hover:bg-amber-100/80">
                                  <MapPin className="w-4 h-4 mr-2" />
                                  Offers in Australia
                                  <ChevronDown className="w-3 h-3 ml-2 group-hover:rotate-180 transition-transform" />
                                </Button>
                              </div>
                              
                              <div className="relative group">
                                <Button variant="ghost" className="text-gray-700 hover:text-amber-700 font-medium px-4 py-2 rounded-full hover:bg-amber-100/80">
                                  <Globe className="w-4 h-4 mr-2" />
                                  Study Destination
                                  <ChevronDown className="w-3 h-3 ml-2 group-hover:rotate-180 transition-transform" />
                                </Button>
                              </div>
                              
                              <div className="relative group">
                                <Button variant="ghost" className="text-gray-700 hover:text-amber-700 font-medium px-4 py-2 rounded-full hover:bg-amber-100/80">
                                  <BookOpen className="w-4 h-4 mr-2" />
                                  Find Course
                                  <ChevronDown className="w-3 h-3 ml-2 group-hover:rotate-180 transition-transform" />
                                </Button>
                              </div>
                              
                              <div className="relative group">
                                <Button variant="ghost" className="text-gray-700 hover:text-amber-700 font-medium px-4 py-2 rounded-full hover:bg-amber-100/80">
                                  <Award className="w-4 h-4 mr-2" />
                                  Our Services
                                  <ChevronDown className="w-3 h-3 ml-2 group-hover:rotate-180 transition-transform" />
                                </Button>
                              </div>
                              
                              <div className="relative group">
                                <Button variant="ghost" className="text-gray-700 hover:text-amber-700 font-medium px-4 py-2 rounded-full hover:bg-amber-100/80">
                                  <Users className="w-4 h-4 mr-2" />
                                  About Us
                                  <ChevronDown className="w-3 h-3 ml-2 group-hover:rotate-180 transition-transform" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Action Button */}
                        <div className="flex items-center space-x-4">
                          <Button className="bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 hover:from-amber-600 hover:via-yellow-600 hover:to-orange-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all">
                            <Trophy className="w-4 h-4 mr-2" />
                            Apply Now
                          </Button>
                        </div>
                      </div>

                      {/* Breadcrumb/Status Bar */}
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center space-x-2 text-gray-500">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <span>Expert consultants available</span>
                          <div className="w-px h-3 bg-gray-300"></div>
                          <span>🏆 5-star rated service</span>
                          <div className="w-px h-3 bg-gray-300"></div>
                          <span>📞 Free consultation</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>Open: Mon-Fri 9AM-6PM AEST</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Demo Content */}
                <div className="p-8 bg-gray-50">
                  <h3 className="text-lg font-semibold mb-4">Luxury Boutique Navigation Features:</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Premium design with golden gradients and elegant typography</li>
                    <li>• Multi-layered header with contact info, social links, and status indicators</li>
                    <li>• Frosted glass navigation pills with smooth hover animations</li>
                    <li>• Professional badges and trust signals throughout</li>
                    <li>• Perfect for high-end service providers and luxury brands</li>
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
                  <Star className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Glassmorphism</h4>
                <p className="text-sm text-gray-600">Modern transparent design with floating elements</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Card-Based</h4>
                <p className="text-sm text-gray-600">Clean card layout with color-coded navigation</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Search className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Command</h4>
                <p className="text-sm text-gray-600">Dark theme with command palette navigation</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Trophy className="w-6 h-6 text-orange-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Luxury</h4>
                <p className="text-sm text-gray-600">Premium boutique design with golden accents</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Globe className="w-6 h-6 text-teal-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Floating</h4>
                <p className="text-sm text-gray-600">Modern floating buttons and minimal interface</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}