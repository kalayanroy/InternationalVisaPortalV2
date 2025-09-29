import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  AlertTriangle,
  Send,
} from "lucide-react";
import type { InsertContactInquiry } from "@shared/schema";

export default function Contact() {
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

  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredCountry: "",
    subject: "",
    message: "",
    agreeToReceiveComms: false,
  });

  const contactMutation = useMutation({
    mutationFn: async (data: any) => {
      // Convert form data to match backend schema
      const contactData: InsertContactInquiry = {
        firstName: data.fullName.split(" ")[0] || data.fullName,
        lastName: data.fullName.split(" ").slice(1).join(" ") || "",
        email: data.email,
        phone: data.phone,
        destination: data.preferredCountry,
        message: `Subject: ${data.subject}\n\n${data.message}`,
      };
      const response = await apiRequest("POST", "/api/contact", contactData);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Message Sent!",
        description: "We'll get back to you within 24 hours",
      });
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        preferredCountry: "",
        subject: "",
        message: "",
        agreeToReceiveComms: false,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description:
          error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreeToReceiveComms) {
      toast({
        title: "Please confirm",
        description: "You must agree to receive communications to proceed.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]  mt-[100px]">
          {/* Left Panel - Teal Contact Information */}
          <div className="bg-teal-500 text-white p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-4">Let's Connect</h2>
              <p className="text-teal-100 mb-8 text-lg">
                Ready to start your study abroad journey? Get in touch with our
                expert consultants today.
              </p>

              <div className="space-y-6">
                {/* Call Us */}
                <div className="flex items-start space-x-4">
                  <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Call Us</h4>
                    <p className="text-teal-100">+ 1300 138 867</p>
                    <p className="text-teal-100">+61 28553 0697</p>

                    <p className="text-teal-200 text-sm">
                      Mon-Fri: 9AM-6PM AEST
                    </p>
                  </div>
                </div>

                {/* Email Us */}
                <div className="flex items-start space-x-4">
                  <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Email Us</h4>
                    <p className="text-teal-100">
                      Application@dtrconsultation.com
                    </p>
                    <p className="text-teal-200 text-sm">
                      We reply within 24 hours
                    </p>
                  </div>
                </div>

                {/* Visit Our Office */}
                <div className="flex items-start space-x-4">
                  <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Visit Our Office
                    </h4>
                    <p className="text-teal-100">
                      Tower One, International Towers
                    </p>
                    <p className="text-teal-100">100 Barangaroo Ave</p>
                    <p className="text-teal-100">Barangaroo NSW 2000</p>
                    <p className="text-teal-100">Sydney, Australia</p>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="flex items-start space-x-4">
                  <div className="bg-white bg-opacity-20 p-3 rounded-lg">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Office Hours</h4>
                    <p className="text-teal-100">
                      Monday - Friday: 9:00 AM - 6:00 PM
                    </p>
                    <p className="text-teal-100">
                      Saturday: 10:00 AM - 2:00 PM
                    </p>
                    <p className="text-teal-100">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <p className="text-teal-200 text-sm mb-4">
                Follow us on social media
              </p>
              <div className="flex space-x-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-lg hover:bg-opacity-30 transition-all cursor-pointer">
                  <a
                    href="https://www.facebook.com/profile.php?id=61569619870100"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
                <div className="bg-white bg-opacity-20 p-2 rounded-lg hover:bg-opacity-30 transition-all cursor-pointer">
                  <a
                    href="https://www.instagram.com/dtr.consultation/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                </div>
                <div className="bg-white bg-opacity-20 p-2 rounded-lg hover:bg-opacity-30 transition-all cursor-pointer">
                  <a
                    href="https://www.linkedin.com/company/dtrconsultation/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - White Contact Form */}
          <div className="p-8 lg:p-12 bg-white flex flex-col justify-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Send us a Message
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll get back to you within 24
                hours
              </p>

              {/* Demo Form Notice */}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <Label
                      htmlFor="fullName"
                      className="text-gray-700 font-medium"
                    >
                      Full Name *
                    </Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) =>
                        handleInputChange("fullName", e.target.value)
                      }
                      placeholder="Enter your full name"
                      required
                      className="mt-2 border-gray-300"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-gray-700 font-medium"
                    >
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      placeholder="your@email.com"
                      required
                      className="mt-2 border-gray-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone Number */}
                  <div>
                    <Label
                      htmlFor="phone"
                      className="text-gray-700 font-medium"
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) =>
                        handleInputChange("phone", e.target.value)
                      }
                      placeholder="+61 xxx xxx xxx"
                      className="mt-2 border-gray-300"
                    />
                  </div>

                  {/* Preferred Country */}
                  <div>
                    <Label
                      htmlFor="preferredCountry"
                      className="text-gray-700 font-medium"
                    >
                      Preferred Country
                    </Label>
                    {/*<Select
                      value={formData.preferredCountry}
                      onValueChange={(value) =>
                        handleInputChange("preferredCountry", value)
                      }
                    >
                      <SelectTrigger className="mt-2 border-gray-300">
                        <SelectValue placeholder="Select a country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="australia">Australia</SelectItem>
                        <SelectItem value="canada">Canada</SelectItem>
                        <SelectItem value="uk">United Kingdom</SelectItem>
                        <SelectItem value="usa">United States</SelectItem>
                        <SelectItem value="germany">Germany</SelectItem>
                        <SelectItem value="singapore">Singapore</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>*/}
                    <select
                      className="border mt-2 border-gray-300 rounded-md px-3 py-2 w-full"
                      value={formData.preferredCountry}
                      onChange={(e) =>
                        handleInputChange("preferredCountry", e.target.value)
                      }
                    >
                      <option value="">Select a country</option>
                      <option value="australia">Australia</option>
                      <option value="canada">Canada</option>
                      <option value="uk">United Kingdom</option>
                      <option value="usa">United States</option>
                      <option value="germany">Germany</option>
                      <option value="singapore">Singapore</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <Label
                    htmlFor="subject"
                    className="text-gray-700 font-medium"
                  >
                    Subject *
                  </Label>
                  <select
                    className="border mt-2 border-gray-300 rounded-md px-3 py-2 w-full"
                    value={formData.subject}
                    onChange={(e) =>
                      handleInputChange("subject", e.target.value)
                    }
                  >
                    <option value="">Select a subject</option>
                    <option value="student-visa">Student Visa Inquiry</option>
                    <option value="university-application">
                      University Application
                    </option>
                    <option value="course-selection">Course Selection</option>
                    <option value="documentation">Documentation Help</option>
                    <option value="consultation">Consultation Booking</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <Label
                    htmlFor="message"
                    className="text-gray-700 font-medium"
                  >
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      handleInputChange("message", e.target.value)
                    }
                    placeholder="Tell us about your study abroad goals, preferred courses, or any specific questions you have..."
                    rows={4}
                    required
                    className="mt-2 border-gray-300"
                  />
                </div>

                {/* Agreement Checkbox */}
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="agree"
                    checked={formData.agreeToReceiveComms}
                    onCheckedChange={(checked) =>
                      handleInputChange("agreeToReceiveComms", checked)
                    }
                    className="mt-1"
                  />
                  <Label
                    htmlFor="agree"
                    className="text-sm text-gray-600 leading-relaxed"
                  >
                    I agree to receive communications from DTR Consultation
                    regarding my inquiry and study abroad opportunities.
                  </Label>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 text-lg font-semibold"
                >
                  <Send className="h-5 w-5 mr-2" />
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>

                <p className="text-center text-sm text-gray-500">
                  We typically respond within 24 hours during business days
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
