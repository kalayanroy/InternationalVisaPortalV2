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
import { useEffect, useState, useMemo, useCallback } from "react";
import Header from "@/components/header";
import { Switch, Route, useLocation } from "wouter";
import heroImage from "@assets/English-Test.jpg";
import heroImageMobile from "@assets/English_Test.jpg";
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

import iletsFile from "@assets/IELTS.pdf";
import pteFile from "@assets/PTE_Mastery.pdf";
import duolingoFile from "@assets/Duolingo.pdf";

export default function EnglishTestBook() {
  const [selectedTest, setSelectedTest] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const [isMobile, setIsMobile] = useState(false);
  const [backgroundStyles, setBackgroundStyles] = useState({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Set responsive background styles for optimal viewing
    const updateBackgroundStyles = () => {
      const width = window.innerWidth;
      const mobile = width <= 768;
      setIsMobile(mobile);

      if (mobile) {
        // Mobile: Use contain to show full image without cropping
        setBackgroundStyles({
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
        });
      } else {
        // Desktop: Use cover for cinematic effect
        setBackgroundStyles({
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "scroll",
        });
      }
    };

    updateBackgroundStyles();
    window.addEventListener("resize", updateBackgroundStyles);

    return () => window.removeEventListener("resize", updateBackgroundStyles);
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

  const handleBookNow = useCallback(
    (test: any) => {
      // Map test names to URL-friendly slugs
      const testSlugMap: { [key: string]: string } = {
        IELTS: "ielts",
        TOEFL: "toefl",
        "PTE Academic": "pte",
        "Duolingo English Test": "duolingo",
      };

      const slug = testSlugMap[test.name] || "ielts";
      console.log(
        "Navigating to:",
        `/english-test-book/${slug}`,
        "for test:",
        test.name,
      ); // Debug log
      setLocation(`/english-test-book/${slug}`);
    },
    [setLocation],
  );
  const availableTests = useMemo(
    () => [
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
    ],
    [],
  );

  const freeResources = useMemo(
    () => [
      {
        title: "IELTS Prep Kit",
        description:
          "Complete practice tests, writing samples, and speaking tips for all modules",
        icon: <FileText className="h-8 w-8" />,
        sourceLink: `${iletsFile}`,
        logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/IELTS_logo.svg/1920px-IELTS_logo.svg.png",
      },
      {
        title: "PTE Study Guide",
        description:
          "Comprehensive guide with mock tests and proven strategies",
        icon: <Star className="h-8 w-8" />,
        sourceLink: `${pteFile}`,
        //pteFile,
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
        description:
          "Quick preparation guide and sample tests for fast results",
        icon: <CheckCircle className="h-8 w-8" />,
        sourceLink: `${duolingoFile}`,
        //"https://drive.google.com/file/d/1u-5kQMFgkUys07iTMSttjNPxrCQuOU2r/view",
        logo: "https://www.nafsa.org/sites/default/files/styles/partner_logo/public/media/image/DET-Logo-3.png?itok=kk-mW2Ql",
      },
    ],
    [],
  );

  const paidCourses = useMemo(
    () => [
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
    ],
    [],
  );

  const testimonials = useMemo(
    () => [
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
    ],
    [],
  );

  const handleResourceClick = useCallback(() => {
    setLocation("/resources");
  }, [setLocation]);

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div
          className={`relative overflow-hidden text-white ${
            isMobile ? "h-[40vh] pt-20 mt-[40px]" : "h-[70vh] pt-32 mt-[100px]"
          } bg-cover bg-center`}
          style={{
            backgroundImage: `linear-gradient(
                  rgba(6, 182, 212, 0.3),
                  rgba(14, 165, 233, 0.3)
                ), url(${isMobile ? heroImageMobile : heroImage})`,
            ...backgroundStyles,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center h-full">
              {/* Left Side Content */}
              <div className="text-left">
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-black mb-3 leading-snug">
                  Master Your English Test
                </h1>

                <p className="hidden sm:block text-base text-black/90 mb-6 max-w-md leading-relaxed">
                  Expert guidance to prepare for IELTS, TOEFL, PTE & Duolingo.
                </p>

                <p className="hidden sm:block text-base md:text-lg text-black/90 mb-6 max-w-md leading-relaxed">
                  Comprehensive preparation resources and expert guidance for
                  IELTS, TOEFL, PTE, and Duolingo English Test.
                </p>

                <div className="flex flex-col sm:flex-row sm:gap-3 gap-2 items-start sm:items-start">
                  <Button
                    onClick={() => {
                      document
                        .getElementById("available-tests")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    size="sm"
                    className="w-1/2 sm:w-auto bg-white text-black hover:bg-gray-100 hover:text-teal-600 px-6 py-3 text-sm sm:text-base font-semibold shadow-md"
                  >
                    Book Test Now
                  </Button>

                  <Button
                    onClick={handleResourceClick}
                    size="sm"
                    variant="outline"
                    className="w-1/2 sm:w-auto border-white text-black hover:bg-white hover:text-teal-600 px-6 py-3 text-sm sm:text-base font-semibold"
                  >
                    Free Resources
                  </Button>
                </div>
              </div>

              {/* Right Side (empty for bg image) */}
              <div className="hidden lg:block"></div>
            </div>
          </div>
        </div>

        {/* Available English Tests Section */}
        <div
          id="available-tests"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Available English Tests
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose from our comprehensive range of internationally recognized
              English proficiency tests
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {availableTests.slice(0, 4).map((test, index) => (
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
