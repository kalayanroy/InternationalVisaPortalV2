import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import {
  User,
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle,
  Eye,
  EyeOff,
  Copy,
  Users,
  Globe,
  TrendingUp,
  Award,
} from "lucide-react";

// Form validation schema
const inquiryFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  mobile: z.string().min(10, "Please enter a valid mobile number"),
  countryOfInterest: z.string().min(1, "Please select a country"),
  message: z.string().optional(),
});

type InquiryFormData = z.infer<typeof inquiryFormSchema>;

// Country options for the select dropdown
const countries = [
  // Popular Study Destinations
  "Australia",
  "Canada", 
  "United Kingdom",
  "United States",
  "New Zealand",
  "Germany",
  "France",
  "Netherlands", 
  "Sweden",
  "Denmark",
  "Norway",
  "Singapore",
  "Hong Kong",
  "Japan",
  "South Korea",
  "Ireland",
  "Switzerland",
  "Austria",
  "Belgium",
  "Finland",
  "Italy",
  "Spain",
  "Poland",
  "Czech Republic",
  "Hungary",
  "Portugal",
  "Malta",
  "Cyprus",
  "Luxembourg",
  "Estonia",
  "Latvia",
  "Lithuania",
  "Slovenia",
  "Slovakia",
  "Croatia",
  "Bulgaria",
  "Romania",
  "Greece",
  // Asian Countries
  "China",
  "India",
  "Malaysia",
  "Thailand",
  "Philippines",
  "Indonesia",
  "Vietnam",
  "Taiwan", 
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Bahrain",
  "Oman",
  "Jordan",
  "Lebanon",
  "Israel",
  "Turkey",
  "Iran",
  "Pakistan",
  "Bangladesh",
  "Sri Lanka",
  "Nepal",
  "Myanmar",
  "Cambodia",
  "Laos",
  "Mongolia",
  "Kazakhstan",
  "Uzbekistan",
  "Kyrgyzstan",
  "Tajikistan",
  "Turkmenistan",
  // African Countries
  "South Africa",
  "Nigeria",
  "Kenya",
  "Ghana",
  "Egypt",
  "Morocco",
  "Tunisia",
  "Algeria",
  "Ethiopia",
  "Uganda",
  "Tanzania",
  "Zimbabwe",
  "Botswana",
  "Namibia",
  "Zambia",
  "Mauritius",
  "Senegal",
  "Ivory Coast",
  "Cameroon",
  "Rwanda",
  // North and South American Countries
  "Mexico",
  "Brazil",
  "Argentina",
  "Chile",
  "Colombia",
  "Peru",
  "Venezuela",
  "Ecuador",
  "Uruguay",
  "Paraguay",
  "Bolivia",
  "Guatemala",
  "Costa Rica",
  "Panama",
  "Jamaica",
  "Trinidad and Tobago",
  "Barbados",
  "Dominican Republic",
  "Haiti",
  "Cuba",
  "Nicaragua",
  "Honduras",
  "El Salvador",
  "Belize",
  "Guyana",
  "Suriname",
  // Eastern European Countries  
  "Russia",
  "Ukraine",
  "Belarus",
  "Moldova",
  "Serbia",
  "Montenegro",
  "Bosnia and Herzegovina",
  "North Macedonia",
  "Albania",
  "Kosovo",
  "Armenia",
  "Georgia",
  "Azerbaijan",
  // Pacific Countries
  "Fiji",
  "Papua New Guinea",
  "Samoa",
  "Tonga",
  "Vanuatu",
  "Solomon Islands",
  "Palau",
  "Marshall Islands",
  "Micronesia",
  "Kiribati",
  "Tuvalu",
  "Nauru",
  // Other Countries
  "Iceland",
  "Greenland",
  "Faroe Islands",
  "Andorra",
  "Monaco",
  "San Marino",
  "Vatican City",
  "Liechtenstein",
].sort();

interface CredentialsModalProps {
  isOpen: boolean;
  credentials: { username: string; password: string } | null;
  onClose: () => void;
}

function CredentialsModal({
  isOpen,
  credentials,
  onClose,
}: CredentialsModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${type} copied to clipboard`,
    });
  };

  if (!isOpen || !credentials) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-xl text-green-600">
            Inquiry Submitted Successfully!
          </CardTitle>
          <CardDescription>
            Your auto-generated login credentials are below. Please save them
            securely.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  Username
                </label>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    copyToClipboard(credentials.username, "Username")
                  }
                  className="h-6 w-6 p-0"
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
              <p className="font-mono text-sm bg-white p-2 rounded border">
                {credentials.username}
              </p>
            </div>

            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  Password
                </label>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPassword(!showPassword)}
                    className="h-6 w-6 p-0"
                  >
                    {showPassword ? (
                      <EyeOff className="h-3 w-3" />
                    ) : (
                      <Eye className="h-3 w-3" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      copyToClipboard(credentials.password, "Password")
                    }
                    className="h-6 w-6 p-0"
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <p className="font-mono text-sm bg-white p-2 rounded border">
                {showPassword
                  ? credentials.password
                  : "•".repeat(credentials.password.length)}
              </p>
            </div>
          </div>

          <div className="bg-teal-50 p-3 rounded-lg text-sm text-teal-800">
            <p className="font-medium mb-1">Important:</p>
            <ul className="text-xs space-y-1">
              <li>• Save these credentials securely</li>
              <li>• Use them to track your application progress</li>
              <li>• Our team will contact you within 24 hours</li>
            </ul>
          </div>

          <Button
            onClick={onClose}
            className="w-full bg-teal-600 hover:bg-teal-700"
          >
            Continue
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function InquiryForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [credentials, setCredentials] = useState<{
    username: string;
    password: string;
  } | null>(null);
  const { toast } = useToast();

  const form = useForm<InquiryFormData>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      mobile: "",
      countryOfInterest: "",
      message: "",
    },
  });

  const submitInquiry = useMutation({
    mutationFn: async (data: InquiryFormData) => {
      const response = await fetch("/api/general-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to submit inquiry");
      }

      return response.json();
    },
    onSuccess: (data) => {
      setCredentials(data.credentials);
      setIsSubmitted(true);
      form.reset();
      toast({
        title: "Success!",
        description: "Your inquiry has been submitted successfully!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description:
          error.message || "Failed to submit inquiry. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InquiryFormData) => {
    submitInquiry.mutate(data);
  };

  return (
    <>
      <section className="min-h-[70vh] flex items-center py-6 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Left side - Form */}
            <div className="order-2 lg:order-1">
              <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                    Get Started Today
                  </CardTitle>
                  <CardDescription className="text-base text-gray-600">
                    Ready to begin your study abroad journey? Let's connect!
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-6">
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-4"
                    >
                      <div className="text-left">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                          General Inquiry Form
                        </h3>
                      </div>

                      {/* Two column layout for form fields */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="fullName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700 font-medium">
                                Full Name{" "}
                                <span className="text-red-500">*</span>
                              </FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                  <Input
                                    placeholder="Enter your full name"
                                    className="pl-10 py-2 border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700 font-medium">
                                Email Address{" "}
                                <span className="text-red-500">*</span>
                              </FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                  <Input
                                    type="email"
                                    placeholder="your.email@example.com"
                                    className="pl-10 py-2 border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="mobile"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700 font-medium">
                                Mobile Number{" "}
                                <span className="text-red-500">*</span>
                              </FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                  <Input
                                    placeholder="+1 (555) 123-4567"
                                    className="pl-10 py-2 border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                                    {...field}
                                  />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="countryOfInterest"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-gray-700 font-medium">
                                Country of Interest{" "}
                                <span className="text-red-500">*</span>
                              </FormLabel>

                              <FormControl>
                                <div className="relative">
                                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 z-10" />
                                  <Select value={field.value} onValueChange={field.onChange}>
                                    <SelectTrigger className="pl-10 py-2 border-gray-300 focus:border-teal-500 focus:ring-teal-500">
                                      <SelectValue placeholder="Select a country" />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-60 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 hover:scrollbar-thumb-gray-400 scrollbar-track-transparent">
                                      {countries.map((country) => (
                                        <SelectItem key={country} value={country}>
                                          {country}
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </div>
                              </FormControl>

                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-gray-700 font-medium">
                              Message (Optional)
                            </FormLabel>
                            <FormControl>
                              <div className="relative">
                                <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                <Textarea
                                  placeholder="Tell us about your study goals, preferred programs, or any questions you have..."
                                  className="pl-10 pt-3 min-h-[100px] border-gray-300 focus:border-teal-500 focus:ring-teal-500 resize-none"
                                  {...field}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="pt-2">
                        <Button
                          type="submit"
                          disabled={submitInquiry.isPending}
                          className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 text-base font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                          {submitInquiry.isPending ? (
                            <div className="flex items-center justify-center">
                              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                              Submitting...
                            </div>
                          ) : (
                            <div className="flex items-center justify-center">
                              <Send className="h-5 w-5 mr-2" />
                              Send Inquiry
                            </div>
                          )}
                        </Button>
                      </div>

                      <div className="text-center pt-2">
                        <p className="text-sm text-gray-500 flex items-center justify-center">
                          <span className="inline-block w-3 h-3 bg-teal-500 rounded-full mr-2"></span>
                          Your information is secure and will only be used to
                          contact you about study opportunities.
                        </p>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Right side - Image and Statistics */}
            <div className="order-1 lg:order-2">
              <div className="relative flex flex-col items-center space-y-4">
                <img
                  src="https://plus.unsplash.com/premium_photo-1753715478180-07bde85ac083?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90oy1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="International Education Journey"
                  className="w-full max-w-md mx-auto rounded-xl shadow-lg object-cover h-96"
                />

                {/* Statistics */}
                <div className="grid grid-cols-3 gap-4 max-w-md mx-auto w-full">
                  <div className="text-center bg-white rounded-lg p-3 shadow-md">
                    <div className="text-2xl font-bold text-teal-600">
                      5000+
                    </div>
                    <div className="text-sm text-gray-600">Students Placed</div>
                  </div>
                  <div className="text-center bg-white rounded-lg p-3 shadow-md">
                    <div className="text-2xl font-bold text-cyan-600">95%</div>
                    <div className="text-sm text-gray-600">Visa Success</div>
                  </div>
                  <div className="text-center bg-white rounded-lg p-3 shadow-md">
                    <div className="text-2xl font-bold text-teal-500">18</div>
                    <div className="text-sm text-gray-600">Countries</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Modal */}
      <CredentialsModal
        isOpen={isSubmitted}
        credentials={credentials}
        onClose={() => {
          setIsSubmitted(false);
          setCredentials(null);
        }}
      />
    </>
  );
}
