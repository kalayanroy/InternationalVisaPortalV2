import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Footer from "@/components/footer";
import {
  BookOpen,
  BarChart3,
  CheckCircle,
  Star,
  Download,
  FileText,
  Award,
  Clock,
  Calendar,
  User,
  Mail,
  Phone,
  Target,
  MessageSquare,
} from "lucide-react";
import { useEffect, useState } from "react";
import Header from "@/components/header";
import { Switch, Route, useLocation } from "wouter";
import heroImage from "@assets/English-Test.jpg";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

// Form validation schema
const bookingFormSchema = z.object({
  applicantName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  preferredDate: z.string().min(1, "Please select a preferred date"),
  studyLevel: z.string().min(1, "Please select your study level"),
  targetScore: z.string().optional(),
  message: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingFormSchema>;

// IELTS Booking Form Component
function IELTSBookingForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      applicantName: "",
      email: "",
      phone: "",
      preferredDate: "",
      studyLevel: "",
      targetScore: "",
      message: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      console.log("Submitting IELTS booking data:", data);
      return await apiRequest("POST", "/api/english-book-applications", {
        ...data,
        bookTitle: "IELTS",
        testType: "IELTS",
      });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your IELTS test booking has been submitted successfully.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/english-book-applications"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    bookingMutation.mutate(data);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="applicantName">Full Name *</Label>
        <Input
          id="applicantName"
          {...form.register("applicantName")}
          placeholder="Enter your full name"
          className="w-full"
        />
        {form.formState.errors.applicantName && (
          <p className="text-sm text-red-600">
            {form.formState.errors.applicantName?.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address *</Label>
        <Input
          id="email"
          type="email"
          {...form.register("email")}
          placeholder="your.email@example.com"
          className="w-full"
        />
        {form.formState.errors.email && (
          <p className="text-sm text-red-600">
            {form.formState.errors.email?.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number *</Label>
        <Input
          id="phone"
          {...form.register("phone")}
          placeholder="+1 (555) 123-4567"
          className="w-full"
        />
        {form.formState.errors.phone && (
          <p className="text-sm text-red-600">
            {form.formState.errors.phone?.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="preferredDate">Preferred Test Date *</Label>
        <Input
          id="preferredDate"
          type="date"
          {...form.register("preferredDate")}
          className="w-full"
          min={new Date().toISOString().split('T')[0]}
        />
        {form.formState.errors.preferredDate && (
          <p className="text-sm text-red-600">
            {form.formState.errors.preferredDate?.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="studyLevel">Study Level *</Label>
        <Select onValueChange={(value) => form.setValue("studyLevel", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select your study level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="undergraduate">Undergraduate</SelectItem>
            <SelectItem value="graduate">Graduate</SelectItem>
            <SelectItem value="postgraduate">Postgraduate</SelectItem>
            <SelectItem value="immigration">Immigration</SelectItem>
            <SelectItem value="work">Work Visa</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
        {form.formState.errors.studyLevel && (
          <p className="text-sm text-red-600">
            {form.formState.errors.studyLevel?.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="targetScore">Target Band Score (Optional)</Label>
        <Select onValueChange={(value) => form.setValue("targetScore", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select target score" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="6.0">6.0</SelectItem>
            <SelectItem value="6.5">6.5</SelectItem>
            <SelectItem value="7.0">7.0</SelectItem>
            <SelectItem value="7.5">7.5</SelectItem>
            <SelectItem value="8.0">8.0</SelectItem>
            <SelectItem value="8.5">8.5</SelectItem>
            <SelectItem value="9.0">9.0</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Additional Message (Optional)</Label>
        <Textarea
          id="message"
          {...form.register("message")}
          placeholder="Any specific requirements or questions..."
          className="w-full min-h-[80px]"
        />
      </div>

      <Button
        type="submit"
        disabled={bookingMutation.isPending}
        className="w-full bg-teal-600 hover:bg-teal-700"
      >
        {bookingMutation.isPending ? "Submitting..." : "Book IELTS Test"}
      </Button>
    </form>
  );
}

export default function EnglishTestBook() {
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  // Prevent body scroll when any modal is open
  useEffect(() => {
    const isAnyModalOpen = isModalOpen;

    if (isAnyModalOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;
      //document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
    } else {
      // Restore scroll position when modal closes
      const scrollY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      window.scrollTo(0, parseInt(scrollY || "0") * -1);
    }

    return () => {
      // Cleanup on unmount
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
    };
  }, [isModalOpen]);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      applicantName: "",
      email: "",
      phone: "",
      preferredDate: "",
      studyLevel: "",
      targetScore: "",
      message: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      console.log("Submitting booking data:", data);
      return await apiRequest("POST", "/api/english-book-applications", {
        ...data,
        bookTitle: selectedTest.name,
        testType: selectedTest.name,
      });
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description:
          "Your English test book application has been submitted successfully.",
      });
      form.reset();
      setIsModalOpen(false);
      queryClient.invalidateQueries({
        queryKey: ["/api/english-book-applications"],
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description:
          error.message || "Failed to submit application. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: BookingFormData) => {
    console.log("Form data:", data);
    bookingMutation.mutate(data);
  };

  const handleBookNow = (test: any) => {
    setSelectedTest(test);
    setIsModalOpen(true);
  };
  const availableTests = [
    {
      name: "IELTS",
      description:
        "International English Language Testing System for academic and general purposes worldwide",
      icon: <BookOpen className="h-8 w-8" />,
      color: "bg-cyan-500",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/IELTS_logo.svg/1920px-IELTS_logo.svg.png",
    },
    {
      name: "PTE Academic",
      description:
        "Pearson Test of English Academic for university admissions and visa applications",
      icon: <BarChart3 className="h-8 w-8" />,
      color: "bg-cyan-500",
      logo: "https://edubenchmark.com/blog/wp-content/uploads/2018/08/pte-test-do.webp",
    },
    {
      name: "TOEFL",
      description:
        "Test of English as a Foreign Language for academic institutions worldwide",
      icon: <CheckCircle className="h-8 w-8" />,
      color: "bg-cyan-500",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/TOEFL_Logo.svg/1200px-TOEFL_Logo.svg.png?20140125030623",
    },
    {
      name: "Duolingo English Test",
      description:
        "Convenient online English proficiency test accepted by universities globally",
      icon: <Star className="h-8 w-8" />,
      color: "bg-cyan-500",
      logo: "https://www.nafsa.org/sites/default/files/styles/partner_logo/public/media/image/DET-Logo-3.png?itok=kk-mW2Ql",
    },
  ];

  const freeResources = [
    {
      title: "IELTS Prep Kit",
      description:
        "Complete practice tests, writing samples, and speaking tips for all modules",
      icon: <FileText className="h-8 w-8" />,
      sourceLink:
        "https://drive.google.com/file/d/1CBVd92xtjDv7NTCu0oWkg_ld1vw6vFvr/view",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/IELTS_logo.svg/1920px-IELTS_logo.svg.png",
    },
    {
      title: "PTE Study Guide",
      description: "Comprehensive guide with mock tests and proven strategies",
      icon: <Star className="h-8 w-8" />,
      sourceLink:
        "https://drive.google.com/drive/folders/1Wnzefahi81CCArvL5PJTSgRRgareyHPW?usp=sharing",
      logo: "https://edubenchmark.com/blog/wp-content/uploads/2018/08/pte-test-do.webp",
    },
    {
      title: "TOEFL Essentials",
      description:
        "Essential vocabulary lists and practice questions for all sections",
      icon: <BookOpen className="h-8 w-8" />,
      sourceLink:
        "https://bayanebartar.org/file-dl/library/TOFEL1/Essential-Words-for-the-TOEFL-7th/Essential-Words-For-The-TOEFL-th.pdf",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/TOEFL_Logo.svg/1200px-TOEFL_Logo.svg.png?20140125030623",
    },
    {
      title: "Duolingo Prep",
      description: "Quick preparation guide and sample tests for fast results",
      icon: <CheckCircle className="h-8 w-8" />,
      sourceLink:
        "https://drive.google.com/file/d/1u-5kQMFgkUys07iTMSttjNPxrCQuOU2r/view",
      logo: "https://www.nafsa.org/sites/default/files/styles/partner_logo/public/media/image/DET-Logo-3.png?itok=kk-mW2Ql",
    },
  ];

  const paidCourses = [
    {
      title: "IELTS Express Crash Course",
      description:
        "Intensive 2-week course covering all four skills with personalized feedback and expert guidance",
      price: "$50",
      color: "bg-cyan-50 border-cyan-200",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/IELTS_logo.svg/1920px-IELTS_logo.svg.png",
    },
    {
      title: "PTE Academic Masterclass",
      description:
        "Comprehensive course with AI-powered practice sessions and expert guidance for guaranteed results",
      price: "$45",
      color: "bg-cyan-50 border-cyan-200",
      logo: "https://edubenchmark.com/blog/wp-content/uploads/2018/08/pte-test-do.webp",
    },
    {
      title: "TOEFL iBT Intensive Prep",
      description:
        "Complete preparation with full-length practice tests and proven strategies for high scores",
      price: "$55",
      color: "bg-cyan-50 border-cyan-200",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/TOEFL_Logo.svg/1200px-TOEFL_Logo.svg.png?20140125030623",
    },
    {
      title: "Duolingo 7-Day Challenge",
      description:
        "Fast-track preparation with daily practice sessions, tips, and mock tests for quick success",
      price: "$35",
      color: "bg-cyan-50 border-cyan-200",
      logo: "https://www.nafsa.org/sites/default/files/styles/partner_logo/public/media/image/DET-Logo-3.png?itok=kk-mW2Ql",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      test: "IELTS Score: 8.5",
      initial: "S",
      color: "bg-cyan-500",
      feedback:
        "DTR Consultancy's preparation course was exceptional. The personalized feedback and comprehensive practice tests helped me achieve my target score for university admission in just 3 weeks!",
    },
    {
      name: "M Arafat",
      test: "PTE Score: 79",
      initial: "M",
      color: "bg-cyan-500",
      feedback:
        "The PTE Masterclass was incredibly comprehensive and well-structured. I improved my score by 20 points and successfully got my visa approved. The AI-powered practice was a game-changer!",
    },
    {
      name: "Aisha Patel",
      test: "TOEFL Score: 110",
      initial: "A",
      color: "bg-cyan-500",
      feedback:
        "The TOEFL intensive prep course exceeded my expectations. The strategies and practice materials were top-notch, and I achieved my dream score of 110. Highly recommended for serious students!",
    },
  ];

  const [, setLocation] = useLocation();

  const handleResourceClick = () => {
    setLocation("/resources");
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div
          className="relative h-[70vh] overflow-hidden text-white py-24 mt-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(6, 182, 212, 0.2), rgba(14, 165, 233, 0.2)), url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            imageRendering: "auto",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
              {/* Left Side Content */}
              <div className="text-left">
                <h1 className="text-4xl text-black md:text-6xl font-bold mb-6 leading-tight">
                  Master Your English Test
                </h1>

                <p className="text-xl mb-8 text-black/90 leading-relaxed max-w-lg">
                  Comprehensive preparation resources and expert guidance for
                  IELTS, TOEFL, PTE, and Duolingo English Test.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  <Button
                    onClick={() => {
                      document
                        .getElementById("available-tests")
                        ?.scrollIntoView({
                          behavior: "smooth",
                        });
                    }}
                    size="lg"
                    className="bg-white text-black hover:bg-white-100 hover:text-teal-600 px-8 py-4 text-lg font-semibold"
                  >
                    Book Test Now
                  </Button>
                  <Button
                    onClick={handleResourceClick}
                    size="lg"
                    variant="outline"
                    className="border-white text-black hover:bg-white hover:text-teal-600 px-8 py-4 text-lg font-semibold"
                  >
                    Free Resources
                  </Button>
                </div>
              </div>

              {/* Right Side - Empty space for background image */}
              <div className="hidden lg:block"></div>
            </div>
          </div>
        </div>

        {/* IELTS Split Layout Section */}
        <div
          id="available-tests"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              IELTS Test Booking
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Book your IELTS test today with comprehensive information and easy booking process
            </p>
          </div>

          {/* Split Layout for IELTS */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Left Side - IELTS Information */}
            <div className="space-y-6">
              <Card className="border-blue-200">
                <CardHeader className="bg-blue-50 py-4">
                  <CardTitle className="text-2xl text-blue-700 flex items-center">
                    <BookOpen className="h-8 w-8 mr-3" />
                    IELTS
                  </CardTitle>
                  <p className="text-blue-600">
                    International English Language Testing System
                  </p>
                </CardHeader>
                <CardContent className="py-6">
                  <div className="space-y-6">
                    {/* Test Overview */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Test Overview</h3>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        IELTS is the world's most popular English language proficiency test for higher education and global migration. 
                        It assesses your ability to listen, read, write and speak in English and is trusted by over 11,000 organizations worldwide.
                      </p>
                    </div>

                    {/* Test Details */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Test Details</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-blue-50 p-3 rounded-md">
                          <span className="text-sm text-gray-600 block">Test Fee:</span>
                          <span className="text-lg font-medium text-blue-700">$365 AUD</span>
                        </div>
                        <div className="bg-blue-50 p-3 rounded-md">
                          <span className="text-sm text-gray-600 block">Duration:</span>
                          <span className="text-lg font-medium text-blue-700">2h 45m</span>
                        </div>
                        <div className="bg-blue-50 p-3 rounded-md">
                          <span className="text-sm text-gray-600 block">Validity:</span>
                          <span className="text-lg font-medium text-blue-700">2 years</span>
                        </div>
                        <div className="bg-blue-50 p-3 rounded-md">
                          <span className="text-sm text-gray-600 block">Band Score:</span>
                          <span className="text-lg font-medium text-blue-700">0-9</span>
                        </div>
                      </div>
                    </div>

                    {/* Test Sections */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Test Sections</h3>
                      <div className="space-y-3">
                        <div className="flex items-center p-2 bg-gray-50 rounded-md">
                          <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3">L</div>
                          <div>
                            <span className="font-medium text-gray-900">Listening</span>
                            <span className="text-sm text-gray-600 ml-2">(30 minutes)</span>
                          </div>
                        </div>
                        <div className="flex items-center p-2 bg-gray-50 rounded-md">
                          <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3">R</div>
                          <div>
                            <span className="font-medium text-gray-900">Reading</span>
                            <span className="text-sm text-gray-600 ml-2">(60 minutes)</span>
                          </div>
                        </div>
                        <div className="flex items-center p-2 bg-gray-50 rounded-md">
                          <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3">W</div>
                          <div>
                            <span className="font-medium text-gray-900">Writing</span>
                            <span className="text-sm text-gray-600 ml-2">(60 minutes)</span>
                          </div>
                        </div>
                        <div className="flex items-center p-2 bg-gray-50 rounded-md">
                          <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3">S</div>
                          <div>
                            <span className="font-medium text-gray-900">Speaking</span>
                            <span className="text-sm text-gray-600 ml-2">(11-14 minutes)</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Key Benefits */}
                    <div className="bg-blue-100 p-4 rounded-md">
                      <h4 className="font-semibold text-blue-800 mb-2">Why Choose IELTS?</h4>
                      <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Accepted by 11,000+ organizations worldwide</li>
                        <li>• Required for Australian immigration</li>
                        <li>• Preferred by top universities globally</li>
                        <li>• Available in 1,600+ test centers</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Side - Booking Form */}
            <div className="lg:sticky lg:top-24 lg:h-fit">
              <Card className="border-teal-200">
                <CardHeader className="bg-teal-50 py-4">
                  <CardTitle className="text-xl text-teal-700">Book Your IELTS Test</CardTitle>
                  <p className="text-sm text-teal-600">Schedule your test today</p>
                </CardHeader>
                <CardContent className="py-6">
                  <IELTSBookingForm />
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Other Tests Section */}
          <div>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Other English Tests
              </h3>
              <p className="text-gray-600">
                Explore other English proficiency tests available
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableTests.slice(1, 4).map((test, index) => (
                <Card
                  key={index}
                  className="border-gray-200 hover:shadow-lg transition-shadow text-center"
                >
                  <CardHeader className="pb-4">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                      <img
                        src={test.logo}
                        alt={`${test.name} logo`}
                        className="w-full h-full object-contain p-1"
                      />
                    </div>
                    <CardTitle className="text-xl text-gray-900">
                      {test.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-6">
                      {test.description}
                    </p>
                    <Button
                      className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
                      onClick={() => handleBookNow(test)}
                    >
                      Book Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

          {/* Duolingo Test - Single card in second row */}
          {/*<div className="flex justify-center mt-6">
            <div className="w-full max-w-sm">
              <Card className="border-gray-200 hover:shadow-lg transition-shadow text-center">
                <CardHeader className="pb-4">
                  <div
                    className={`w-16 h-16 ${availableTests[3].color} rounded-full flex items-center justify-center mx-auto mb-4 text-white`}
                  >
                    {availableTests[3].icon}
                  </div>
                  <CardTitle className="text-xl text-gray-900">
                    {availableTests[3].name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-6">
                    {availableTests[3].description}
                  </p>
                  <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>*/}
        </div>

        {/* Free Preparation Resources Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Free Preparation Resources
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Access our comprehensive collection of free study materials,
                practice tests, and expert tips
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {freeResources.map((resource, index) => (
                <Card
                  key={index}
                  className="border-gray-200 hover:shadow-lg transition-shadow text-center flex flex-col h-full"
                >
                  <CardHeader className="pb-4">
                    <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                      <img
                        src={resource.logo}
                        alt={`${resource.title} logo`}
                        className="w-full h-full object-contain p-1 bg-white rounded-full"
                      />
                    </div>
                    <CardTitle className="text-lg text-gray-900">
                      {resource.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-sm text-gray-600 mb-6 flex-grow">
                      {resource.description}
                    </p>
                    <div className="mt-auto">
                      <a
                        href={resource.sourceLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <Button className="w-full bg-cyan-500 hover:bg-cyan-600 text-white">
                          Download
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Paid Preparation Courses Section */}
        <div className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Join a Paid Preparation Course
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Accelerate your preparation with our expert-led premium courses
                and personalized guidance
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {paidCourses.map((course, index) => (
                <Card
                  key={index}
                  className={`${course.color} hover:shadow-lg transition-shadow flex flex-col h-full`}
                >
                  <CardHeader>
                    <div className="w-16 h-16 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                      <img
                        src={course.logo}
                        alt={`${course.title} logo`}
                        className="w-full h-full object-contain p-1 bg-white rounded-full"
                      />
                    </div>
                    <CardTitle className="text-lg text-gray-900 text-center">
                      {course.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center flex-1 flex flex-col">
                    <p className="text-sm text-gray-600 mb-6 flex-grow">
                      {course.description}
                    </p>
                    <div className="text-3xl font-bold text-cyan-500 mb-4">
                      {course.price}
                    </div>
                    <div className="mt-auto">
                      <Button
                        onClick={() => handleBookNow(course)}
                        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
                      >
                        Enroll Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                What Our Students Say
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Success stories from students who achieved their goals with DTR
                Consultancy
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className="border-gray-200 hover:shadow-lg transition-shadow"
                >
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-12 h-12 ${testimonial.color} rounded-full flex items-center justify-center text-white font-bold text-lg`}
                      >
                        {testimonial.initial}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {testimonial.name}
                        </h3>
                        <p className="text-sm text-cyan-500 font-medium">
                          {testimonial.test}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      "{testimonial.feedback}"
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        {/*<div className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Your English Test Journey?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Book your test today and access our comprehensive preparation
              resources
            </p>
            <div className="space-x-4">
              <Button
                size="lg"
                className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              >
                Book a Test Now
              </Button>
              <Button
                onClick={handleResourceClick}
                size="lg"
                className="bg-white text-cyan-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
              >
                View Free Resources
              </Button>
            </div>
          </div>
        </div>*/}
      </div>
      <Footer />

      {/* Booking Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        {selectedTest && (
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <img
                    src={selectedTest.logo}
                    alt={`${selectedTest.name} logo`}
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                Book {selectedTest.name} Test
              </DialogTitle>
              <p className="text-gray-600 mt-2">
                Fill out the form below to book your {selectedTest.name} English
                proficiency test.
              </p>
            </DialogHeader>

            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6 mt-6"
            >
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <User className="w-5 h-5 text-cyan-600" />
                  Personal Information
                </h3>

                <div>
                  <Label
                    htmlFor="applicantName"
                    className="text-sm font-medium text-gray-700"
                  >
                    Full Name *
                  </Label>
                  <Input
                    id="applicantName"
                    {...form.register("applicantName")}
                    placeholder="Enter your full name"
                    className="mt-1"
                  />
                  {form.formState.errors.applicantName && (
                    <p className="text-sm text-red-600 mt-1">
                      {form.formState.errors.applicantName.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-sm font-medium text-gray-700"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      {...form.register("email")}
                      placeholder="your.email@example.com"
                      className="mt-1"
                    />
                    {form.formState.errors.email && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="phone"
                      className="text-sm font-medium text-gray-700"
                    >
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      {...form.register("phone")}
                      placeholder="+1 (555) 123-4567"
                      className="mt-1"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Test Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-cyan-600" />
                  Test Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="preferredDate"
                      className="text-sm font-medium text-gray-700"
                    >
                      Preferred Test Date *
                    </Label>
                    <Input
                      id="preferredDate"
                      type="date"
                      {...form.register("preferredDate")}
                      className="mt-1"
                      min={new Date().toISOString().split("T")[0]}
                    />
                    {form.formState.errors.preferredDate && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.preferredDate.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label
                      htmlFor="studyLevel"
                      className="text-sm font-medium text-gray-700"
                    >
                      Study Level *
                    </Label>
                    <Select
                      onValueChange={(value) =>
                        form.setValue("studyLevel", value)
                      }
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select your study level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="undergraduate">
                          Undergraduate
                        </SelectItem>
                        <SelectItem value="postgraduate">
                          Postgraduate
                        </SelectItem>
                        <SelectItem value="masters">Masters</SelectItem>
                        <SelectItem value="phd">PhD</SelectItem>
                        <SelectItem value="diploma">Diploma</SelectItem>
                        <SelectItem value="foundation">Foundation</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {form.formState.errors.studyLevel && (
                      <p className="text-sm text-red-600 mt-1">
                        {form.formState.errors.studyLevel.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <Label
                    htmlFor="targetScore"
                    className="text-sm font-medium text-gray-700"
                  >
                    Target Score (Optional)
                  </Label>
                  <Input
                    id="targetScore"
                    {...form.register("targetScore")}
                    placeholder="e.g., 7.0 for IELTS, 65 for PTE"
                    className="mt-1"
                  />
                </div>
              </div>

              {/* Additional Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-cyan-600" />
                  Additional Information
                </h3>

                <div>
                  <Label
                    htmlFor="message"
                    className="text-sm font-medium text-gray-700"
                  >
                    Special Requirements or Notes (Optional)
                  </Label>
                  <Textarea
                    id="message"
                    {...form.register("message")}
                    placeholder="Any special requirements, accessibility needs, or additional information..."
                    className="mt-1 min-h-[100px]"
                  />
                </div>
              </div>

              {/* Test Information Summary */}
              <div className="bg-cyan-50 p-4 rounded-lg border border-cyan-200">
                <h4 className="font-semibold text-cyan-900 mb-2">
                  Selected Test: {selectedTest.name}
                </h4>
                <p className="text-sm text-cyan-700">
                  {selectedTest.description}
                </p>
              </div>

              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white"
                  disabled={bookingMutation.isPending}
                >
                  {bookingMutation.isPending ? "Submitting..." : "Book Now"}
                </Button>
              </div>
            </form>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
