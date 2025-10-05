import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  ArrowLeft, 
  CheckCircle, 
  Clock, 
  Users, 
  FileText, 
  DollarSign, 
  Globe,
  TrendingUp,
  Briefcase,
  AlertCircle,
  Calendar,
  Shield,
  Award,
  Zap,
  Heart,
  Target
} from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function SkillsInDemandVisa() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 pt-16">
        {/* Breadcrumb */}
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center space-x-2 text-sm">
              <Link href="/migration-service" className="text-teal-600 hover:text-teal-700 transition-colors" data-testid="link-migration-service">
                Migration Services
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-900 font-medium">Skills in Demand Visa (Subclass 482)</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div className="flex-1 min-w-[300px]">
                <div className="flex items-center space-x-3 mb-4 flex-wrap gap-2">
                  <Badge className="bg-yellow-400 text-yellow-900 hover:bg-yellow-500" data-testid="badge-updated">
                    UPDATED DEC 2024
                  </Badge>
                  <Badge className="bg-green-400 text-green-900 hover:bg-green-500" data-testid="badge-temporary">
                    TEMPORARY VISA
                  </Badge>
                  <Badge className="bg-blue-400 text-blue-900 hover:bg-blue-500" data-testid="badge-pathway">
                    PR PATHWAY
                  </Badge>
                </div>
                <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                  Skills in Demand Visa
                </h1>
                <p className="text-xl mb-2 text-blue-100">(Subclass 482)</p>
                <p className="text-lg text-blue-50 max-w-3xl leading-relaxed">
                  A temporary work visa allowing Australian employers to sponsor overseas skilled workers when no suitably skilled Australian worker is available. Formerly known as the Temporary Skill Shortage (TSS) visa, rebranded December 7, 2024.
                </p>
              </div>
              <Link href="/migration-service">
                <Button variant="outline" size="lg" className="bg-white text-blue-600 hover:bg-blue-50 border-2 border-white" data-testid="button-back">
                  <ArrowLeft className="h-5 w-5 mr-2" />
                  Back to Services
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Key Features Banner */}
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 rounded-lg p-3">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Up to 4-5 Years</h3>
                  <p className="text-sm text-gray-600">Stay duration for all streams</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 rounded-lg p-3">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">PR After 2 Years</h3>
                  <p className="text-sm text-gray-600">Faster pathway to permanency</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-purple-100 rounded-lg p-3">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Include Family</h3>
                  <p className="text-sm text-gray-600">Spouse & children eligible</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-orange-100 rounded-lg p-3">
                  <Award className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">456 Occupations</h3>
                  <p className="text-sm text-gray-600">Core Skills Occupation List</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Costs & Details Section */}
              <Card className="border-2 border-blue-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
                  <CardTitle className="text-2xl font-bold text-blue-900 flex items-center">
                    <DollarSign className="h-7 w-7 mr-3 text-blue-600" />
                    Costs & Processing Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-200">
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Visa Stream</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Stay Duration</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-700">Cost (AUD)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr className="hover:bg-blue-50 transition-colors">
                          <td className="py-3 px-4 font-medium text-gray-900" data-testid="text-core-stream">Core Skills Stream</td>
                          <td className="py-3 px-4 text-gray-600">Up to 4 years (5 for HK)</td>
                          <td className="py-3 px-4 text-gray-900 font-semibold">From $3,115</td>
                        </tr>
                        <tr className="hover:bg-purple-50 transition-colors">
                          <td className="py-3 px-4 font-medium text-gray-900" data-testid="text-specialist-stream">Specialist Skills Stream</td>
                          <td className="py-3 px-4 text-gray-600">Up to 4 years (5 for HK)</td>
                          <td className="py-3 px-4 text-gray-900 font-semibold">From $3,115</td>
                        </tr>
                        <tr className="hover:bg-green-50 transition-colors">
                          <td className="py-3 px-4 font-medium text-gray-900" data-testid="text-labour-stream">Labour Agreement Stream</td>
                          <td className="py-3 px-4 text-gray-600">Up to 4 years (5 for HK)</td>
                          <td className="py-3 px-4 text-gray-900 font-semibold">From $3,115</td>
                        </tr>
                        <tr className="hover:bg-indigo-50 transition-colors">
                          <td className="py-3 px-4 font-medium text-gray-900" data-testid="text-subsequent-stream">Subsequent Entrant</td>
                          <td className="py-3 px-4 text-gray-600">Same as primary holder</td>
                          <td className="py-3 px-4 text-gray-900 font-semibold">From $3,115</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                    <div className="flex items-start">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-yellow-800">
                        <p className="font-semibold mb-1">Important Notes:</p>
                        <ul className="list-disc list-inside space-y-1">
                          <li>Processing times vary - check visa processing time guide for latest info</li>
                          <li>Fees are indicative and may fluctuate</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Visa Streams Tabs */}
              <Card className="border-2 border-indigo-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
                  <CardTitle className="text-2xl font-bold text-indigo-900 flex items-center">
                    <Briefcase className="h-7 w-7 mr-3 text-indigo-600" />
                    Four Visa Streams
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-2">Choose the stream that best fits your situation and qualifications</p>
                </CardHeader>
                <CardContent className="py-6">
                  <Tabs defaultValue="core" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 gap-2 bg-gray-100 p-1" data-testid="tabs-streams">
                      <TabsTrigger value="core" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white" data-testid="tab-core">
                        Core Skills
                      </TabsTrigger>
                      <TabsTrigger value="specialist" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white" data-testid="tab-specialist">
                        Specialist
                      </TabsTrigger>
                      <TabsTrigger value="labour" className="data-[state=active]:bg-green-600 data-[state=active]:text-white" data-testid="tab-labour">
                        Labour Agreement
                      </TabsTrigger>
                      <TabsTrigger value="subsequent" className="data-[state=active]:bg-indigo-600 data-[state=active]:text-white" data-testid="tab-subsequent">
                        Subsequent Entrant
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="core" className="mt-6 space-y-4">
                      <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <Badge className="bg-blue-600 text-white mr-3" data-testid="badge-mainstream">MAINSTREAM</Badge>
                          <h3 className="text-xl font-bold text-blue-900">Core Skills Stream</h3>
                        </div>
                        <p className="text-gray-700 mb-4">
                          The mainstream route for most 482 applicants. Designed for standard skilled roles across healthcare, engineering, IT, education, trades, and services where Australia has identified national labor shortages.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-blue-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                              <CheckCircle className="h-5 w-5 mr-2 text-blue-600" />
                              Core Requirements
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                CSOL occupation (456 eligible roles)
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                $73,150+ annual salary
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Labour Market Testing required
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Market salary rate compliance
                              </li>
                            </ul>
                          </CardContent>
                        </Card>

                        <Card className="border-blue-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                              <Award className="h-5 w-5 mr-2 text-blue-600" />
                              Key Benefits
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Up to 4 years (5 for HK passport holders)
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                PR pathway after 2 years
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Employer flexibility during 2-year period
                              </li>
                              <li className="flex items-start">
                                <span className="text-blue-600 mr-2">•</span>
                                Direct ENS option if occupation remains on CSOL
                              </li>
                            </ul>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-lg">
                        <h4 className="font-semibold mb-2 flex items-center">
                          <Target className="h-5 w-5 mr-2" />
                          Example CSOL Occupations:
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <span>• Registered Nurse</span>
                          <span>• ICT Business Analyst</span>
                          <span>• Civil Engineer</span>
                          <span>• Electrician</span>
                          <span>• Chef</span>
                          <span>• Marketing Specialist</span>
                          <span>• Software Developer</span>
                          <span>• Physiotherapist</span>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="specialist" className="mt-6 space-y-4">
                      <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <Badge className="bg-purple-600 text-white mr-3" data-testid="badge-high-salary">HIGH SALARY</Badge>
                          <h3 className="text-xl font-bold text-purple-900">Specialist Skills Stream</h3>
                        </div>
                        <p className="text-gray-700 mb-4">
                          The premium stream for highly skilled, highly paid professionals. Targets top-tier talent with exceptional expertise and offers the fastest processing times.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-purple-900 mb-3 flex items-center">
                              <Zap className="h-5 w-5 mr-2 text-purple-600" />
                              Premium Features
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-purple-600" />
                                7-day processing target
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-purple-600" />
                                No occupation list restrictions
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-purple-600" />
                                Priority processing guaranteed
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-purple-600" />
                                $135,000+ salary threshold
                              </li>
                            </ul>
                          </CardContent>
                        </Card>

                        <Card className="border-purple-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-purple-900 mb-3 flex items-center">
                              <Briefcase className="h-5 w-5 mr-2 text-purple-600" />
                              Ideal For These Roles
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li>• Chief Technology Officers</li>
                              <li>• Lead Software Architects</li>
                              <li>• Specialist Medical Consultants</li>
                              <li>• Finance Directors</li>
                              <li>• Research Scientists</li>
                              <li>• AI/ML Engineers</li>
                            </ul>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="bg-purple-100 border border-purple-300 p-6 rounded-lg">
                        <h4 className="font-bold text-purple-900 mb-2">Why Choose This Stream?</h4>
                        <p className="text-gray-700 text-sm">
                          Perfect for top-tier professionals earning $135k+ who want the fastest pathway to Australia. The high salary threshold (90th percentile of Australian earnings) ensures you're recognized as truly specialist talent. Get approved in just 7 days and bring unique expertise that drives innovation and economic growth.
                        </p>
                      </div>
                    </TabsContent>

                    <TabsContent value="labour" className="mt-6 space-y-4">
                      <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <Badge className="bg-green-600 text-white mr-3" data-testid="badge-flexible">FLEXIBLE</Badge>
                          <h3 className="text-xl font-bold text-green-900">Labour Agreement Stream</h3>
                        </div>
                        <p className="text-gray-700 mb-4">
                          The flexible avenue for cases outside standard parameters. Formal agreements between employers/industry bodies and the Australian Government to sponsor workers in situations the standard program doesn't cover.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="border-green-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-green-900 mb-3 flex items-center">
                              <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                              Flexible Features
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                Non-CSOL occupations allowed
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                Lower salary roles possible
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                Relaxed requirements (age, English, skills)
                              </li>
                              <li className="flex items-center">
                                <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                                Regional agreements (DAMA)
                              </li>
                            </ul>
                          </CardContent>
                        </Card>

                        <Card className="border-green-200">
                          <CardContent className="pt-6">
                            <h4 className="font-semibold text-green-900 mb-3 flex items-center">
                              <Users className="h-5 w-5 mr-2 text-green-600" />
                              Example Use Cases
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-700">
                              <li>• Meat processing workers in regional abattoirs</li>
                              <li>• Aged care workers in regional towns</li>
                              <li>• Language-specific roles not on CSOL</li>
                              <li>• Lower-skilled roles in critical industries</li>
                            </ul>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                        <div className="flex items-start">
                          <AlertCircle className="h-5 w-5 text-yellow-600 mr-3 mt-0.5" />
                          <div className="text-sm text-yellow-800">
                            <p className="font-semibold mb-1">Coming Soon: Essential Skills Stream (Tier 3)</p>
                            <p>Expected mid-2025 for essential low-paid roles, especially in care sectors. Until then, use Labour Agreement stream.</p>
                          </div>
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="subsequent" className="mt-6 space-y-4">
                      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-r-lg">
                        <div className="flex items-start mb-4">
                          <h3 className="text-xl font-bold text-indigo-900 flex items-center">
                            <Heart className="h-6 w-6 mr-3 text-indigo-600" />
                            Subsequent Entrant Stream
                          </h3>
                        </div>
                        <p className="text-gray-700 mb-4">
                          For family members of Subclass 482 visa holders. This stream allows you to join your loved ones in Australia and enjoy the same work, study, and lifestyle benefits.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <Card className="border-indigo-200">
                          <CardContent className="pt-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div>
                                <h4 className="font-semibold text-indigo-900 mb-2 flex items-center">
                                  <Calendar className="h-5 w-5 mr-2 text-indigo-600" />
                                  Duration
                                </h4>
                                <p className="text-sm text-gray-700">As long as the primary visa holder's visa is valid</p>
                              </div>
                              <div>
                                <h4 className="font-semibold text-indigo-900 mb-2 flex items-center">
                                  <Users className="h-5 w-5 mr-2 text-indigo-600" />
                                  Eligibility
                                </h4>
                                <p className="text-sm text-gray-700">Family member (spouse, child, etc.) of a Subclass 482 or 457 visa holder</p>
                              </div>
                              <div>
                                <h4 className="font-semibold text-indigo-900 mb-2 flex items-center">
                                  <CheckCircle className="h-5 w-5 mr-2 text-indigo-600" />
                                  Benefits
                                </h4>
                                <p className="text-sm text-gray-700">Live, work, and study together in Australia</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <div className="bg-indigo-100 border border-indigo-300 p-6 rounded-lg">
                          <h4 className="font-bold text-indigo-900 mb-2">Why Choose This Stream?</h4>
                          <p className="text-gray-700 text-sm">
                            This stream is perfect if you're looking to reunite with your family in Australia. It ensures that you can live, work, and study together in a dynamic and supportive environment.
                          </p>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* December 2024 Improvements */}
              <Card className="border-2 border-emerald-200 shadow-lg bg-gradient-to-br from-emerald-50 to-green-50">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-emerald-900 flex items-center">
                    <TrendingUp className="h-7 w-7 mr-3 text-emerald-600" />
                    Major December 2024 Improvements
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-white rounded-lg shadow-md border-2 border-emerald-200">
                      <div className="text-4xl font-bold text-emerald-600 mb-2">4 Years</div>
                      <p className="text-sm text-gray-700">All streams now offer up to 4 years (5 for HK passport holders)</p>
                    </div>
                    <div className="text-center p-6 bg-white rounded-lg shadow-md border-2 border-blue-200">
                      <div className="text-4xl font-bold text-blue-600 mb-2">1 Year</div>
                      <p className="text-sm text-gray-700">Minimum work experience reduced from 2 years to just 1 year</p>
                    </div>
                    <div className="text-center p-6 bg-white rounded-lg shadow-md border-2 border-purple-200">
                      <div className="text-4xl font-bold text-purple-600 mb-2">456</div>
                      <p className="text-sm text-gray-700">New Core Skills Occupation List with 456 in-demand occupations</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-6 border-2 border-emerald-200">
                    <h4 className="font-bold text-emerald-900 mb-4 flex items-center">
                      <CheckCircle className="h-5 w-5 mr-2 text-emerald-600" />
                      Additional Key Improvements
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div className="flex items-start">
                        <span className="text-emerald-600 mr-2 mt-1">•</span>
                        <span className="text-gray-700"><strong>Faster PR pathway:</strong> Apply after just 2 years (down from 3)</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-emerald-600 mr-2 mt-1">•</span>
                        <span className="text-gray-700"><strong>Enhanced job mobility:</strong> 180 days (6 months) to find new sponsor</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-emerald-600 mr-2 mt-1">•</span>
                        <span className="text-gray-700"><strong>Casual work counts:</strong> Part-time and casual work count toward experience</span>
                      </div>
                      <div className="flex items-start">
                        <span className="text-emerald-600 mr-2 mt-1">•</span>
                        <span className="text-gray-700"><strong>No age limit:</strong> You can be over 45 and still qualify</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Eligibility FAQs */}
              <Card className="border-2 border-gray-200 shadow-lg">
                <CardHeader className="bg-gradient-to-r from-gray-50 to-slate-50">
                  <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                    <FileText className="h-7 w-7 mr-3 text-gray-600" />
                    Eligibility & Requirements
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-6">
                  <Accordion type="single" collapsible className="w-full" data-testid="accordion-eligibility">
                    <AccordionItem value="item-1">
                      <AccordionTrigger className="text-left hover:text-blue-600" data-testid="accordion-trigger-nomination">
                        <span className="font-semibold">1. Employer Nomination</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <p>Must be nominated by an Australian employer who is approved (or has applied to be approved) as a Standard Business Sponsor.</p>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>Job offer required - you generally cannot apply independently</li>
                          <li>Tied to specific position, company, and visa stream</li>
                          <li>This is an employer-driven visa - you need a sponsor before applying</li>
                        </ul>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-2">
                      <AccordionTrigger className="text-left hover:text-blue-600" data-testid="accordion-trigger-occupation">
                        <span className="font-semibold">2. Occupation Match</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li><strong>Core Skills Stream:</strong> Occupation must be on the CSOL (456 eligible roles)</li>
                          <li><strong>Specialist Skills Stream:</strong> Any skilled occupation (ANZSCO level 1-2) except trades/manual roles</li>
                          <li><strong>Labour Agreement:</strong> Occupation specified in the agreement</li>
                          <li>Skills match crucial - your experience must align with the nominated occupation</li>
                        </ul>
                        <div className="bg-red-50 border-l-4 border-red-500 p-3 mt-3 rounded-r">
                          <p className="text-sm text-red-800"><strong>Warning:</strong> Mismatched skills/occupation is a common refusal reason</p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3">
                      <AccordionTrigger className="text-left hover:text-blue-600" data-testid="accordion-trigger-experience">
                        <span className="font-semibold">3. Work Experience</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>Minimum 1 year full-time (or equivalent) work experience in nominated occupation</li>
                          <li>Within last 5 years - recent and relevant experience</li>
                          <li>All work counts: Full-time, part-time, and casual work can contribute</li>
                          <li>Unpaid work: Internships/volunteer work typically don't count</li>
                        </ul>
                        <div className="bg-green-50 border-l-4 border-green-500 p-3 mt-3 rounded-r">
                          <p className="text-sm text-green-800"><strong>2024 Improvement:</strong> Reduced from 2 years to 1 year minimum</p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-4">
                      <AccordionTrigger className="text-left hover:text-blue-600" data-testid="accordion-trigger-english">
                        <span className="font-semibold">4. English Language & Skills Assessment</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <p className="font-semibold mb-2">English Requirements:</p>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>IELTS 5.0 overall (no band below 5.0) or equivalent</li>
                          <li>Exemptions available for English-speaking country citizens</li>
                        </ul>
                        <p className="font-semibold mb-2 mt-4">Skills Assessment:</p>
                        <ul className="list-disc list-inside space-y-1 ml-4">
                          <li>Mandatory for most occupations from recognized assessing authorities</li>
                          <li>Must demonstrate qualifications match nominated occupation</li>
                          <li>Some occupations exempt if salary is high enough</li>
                        </ul>
                      </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-5">
                      <AccordionTrigger className="text-left hover:text-blue-600" data-testid="accordion-trigger-salary">
                        <span className="font-semibold">5. Salary Thresholds</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 space-y-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-blue-50 p-4 rounded-lg">
                            <h4 className="font-bold text-blue-900 mb-2">Core Skills Stream</h4>
                            <p className="text-2xl font-bold text-blue-600">$73,150</p>
                            <p className="text-sm text-gray-600">Minimum annual salary (AUD)</p>
                            <p className="text-xs text-gray-500 mt-1">*Expected to rise to ~$76k by mid-2025</p>
                          </div>
                          <div className="bg-purple-50 p-4 rounded-lg">
                            <h4 className="font-bold text-purple-900 mb-2">Specialist Skills Stream</h4>
                            <p className="text-2xl font-bold text-purple-600">$135,000</p>
                            <p className="text-sm text-gray-600">Minimum annual salary (AUD)</p>
                            <p className="text-xs text-gray-500 mt-1">*Increasing to ~$141,210 on July 1, 2025</p>
                          </div>
                        </div>
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mt-3 rounded-r">
                          <p className="text-sm text-yellow-800">
                            <strong>Market Rate Protection:</strong> Employers must pay the local market rate for your occupation AND meet minimum thresholds. This prevents underpayment and safeguards market wage standards.
                          </p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              
              {/* Quick Contact */}
              <Card className="border-2 border-teal-200 shadow-lg sticky top-24">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                  <CardTitle className="text-lg text-teal-800 flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-teal-600" />
                    Need Expert Guidance?
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4 space-y-4">
                  <p className="text-sm text-gray-600">
                    Our migration experts can help you navigate the Skills in Demand visa process and choose the right stream.
                  </p>
                  <Link href="/consultation">
                    <Button className="w-full bg-teal-600 hover:bg-teal-700 shadow-md" data-testid="button-consultation">
                      Book Consultation
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Quick Stream Guide */}
              <Card className="border-2 border-blue-200 shadow-lg">
                <CardHeader className="bg-blue-50">
                  <CardTitle className="text-lg text-blue-800 flex items-center">
                    <Target className="h-5 w-5 mr-2 text-blue-600" />
                    Quick Stream Selection Guide
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <div className="space-y-4">
                    <div className="border-l-4 border-purple-500 pl-4 py-2">
                      <h4 className="font-bold text-purple-900 text-sm mb-1">Specialist Skills</h4>
                      <p className="text-xs text-gray-600">If your job offers ≥$135,000 and isn't a trade/manual role</p>
                    </div>
                    <div className="border-l-4 border-blue-500 pl-4 py-2">
                      <h4 className="font-bold text-blue-900 text-sm mb-1">Core Skills</h4>
                      <p className="text-xs text-gray-600">If your job is on the CSOL and pays ≥$73,150</p>
                    </div>
                    <div className="border-l-4 border-green-500 pl-4 py-2">
                      <h4 className="font-bold text-green-900 text-sm mb-1">Labour Agreement</h4>
                      <p className="text-xs text-gray-600">If neither fits or you need special concessions</p>
                    </div>
                  </div>
                  <div className="mt-4 bg-orange-50 border border-orange-200 p-3 rounded-lg">
                    <p className="text-xs text-orange-800">
                      <strong>⚠️ Important:</strong> Choosing the wrong stream is a common cause of visa refusal. Get professional advice if unsure!
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Key Benefits */}
              <Card className="border-2 border-green-200 shadow-lg">
                <CardHeader className="bg-green-50">
                  <CardTitle className="text-lg text-green-800 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                    Key Benefits
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Up to 4-5 years duration with multiple entries</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Include family members (spouse and children)</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Pathway to PR after just 2 years</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">180 days grace period if you lose your job</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Full work and study rights for dependents</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">No age limit (can be over 45)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* Common Refusal Reasons */}
              <Card className="border-2 border-red-200 shadow-lg">
                <CardHeader className="bg-red-50">
                  <CardTitle className="text-lg text-red-800 flex items-center">
                    <AlertCircle className="h-5 w-5 mr-2 text-red-600" />
                    Common Refusal Reasons
                  </CardTitle>
                </CardHeader>
                <CardContent className="py-4">
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Wrong stream selection
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Occupation mismatch
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Insufficient experience
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      English requirements not met
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Below minimum salary threshold
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      Documentation gaps
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey to Australia?</h2>
            <p className="text-xl text-teal-50 mb-8 max-w-3xl mx-auto">
              The December 2024 reforms have made the Skills in Demand visa more accessible than ever. Let our experts guide you through the process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation">
                <Button size="lg" className="bg-white text-teal-600 hover:bg-teal-50 shadow-lg" data-testid="button-book-now">
                  Book Consultation Now
                  <ArrowLeft className="h-5 w-5 ml-2 rotate-180" />
                </Button>
              </Link>
              <Link href="/migration-service">
                <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10" data-testid="button-explore-services">
                  Explore All Migration Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
