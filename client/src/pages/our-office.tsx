import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import heroImage from "@assets/Global-Offices.jpg";
import {
  Building2,
  Users,
  Monitor,
  MapPin,
  Clock,
  Navigation,
  Calendar,
  Phone,
  Mail,
  Globe,
  Car,
  Train,
  Plane,
  Coffee,
  Wifi,
  Shield,
  Star,
  ExternalLink,
} from "lucide-react";

export default function OurOffice() {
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

  const officeLocations = [
    {
      name: "Australia Headquarters",
      city: "Sydney",
      country: "Australia",
      address: "Level 35, International Tower One",
      street: "100 Barangaroo Ave, Barangaroo NSW 2000",
      fullAddress:
        "Level 35, International Tower One, 100 Barangaroo Ave, Barangaroo NSW 2000, Sydney, Australia",
      phone: "+61 2 8553 0697",
      email: "application@dtrconsultation.com",
      hours: {
        weekdays: "9:00 AM - 6:00 PM",
        saturday: "10:00 AM - 3:00 PM",
        sunday: "Closed",
      },
      features: [
        "Reception Area",
        "Private Meeting Rooms",
        "Student Consultation Zones",
        "Document Processing Center",
      ],
      transport: [
        "Wynyard Station (5 min walk)",
        "Circular Quay Ferry (8 min walk)",
        "Multiple Bus Routes",
      ],
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.481!2d151.1985!3d-33.8608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b12ae3f8b8c8b8b%3A0x8c8c8b8b8c8c8b8b!2sBarangaroo!5e0!3m2!1sen!2sau!4v1627849463063!5m2!1sen!2sau",
      timezone: "AEST (UTC+10)",
      language: "English",
      services: [
        "Student Visa Applications",
        "University Applications",
        "Financial Planning",
        "Immigration Services",
      ],
      gradientColor: "from-teal-500 to-green-500",
    },
    {
      name: "Bangladesh Office",
      city: "Chittagong",
      country: "Bangladesh",
      address: "2no Gate, Chittagong",
      street: "Chittagong, Bangladesh",
      fullAddress: "2no Gate, Chittagong, Bangladesh",
      phone: "+880 1814 226688",
      email: "application@dtrconsultation.com",
      hours: {
        weekdays: "9:00 AM - 6:00 PM",
        saturday: "10:00 AM - 2:00 PM",
        sunday: "Closed",
      },
      features: [
        "Student Information Center",
        "Application Support",
        "Document Verification",
        "Pre-departure Briefing",
      ],
      transport: [
        "Shah Amanat International Airport (15 min)",
        "Chittagong Railway Station (10 min)",
        "Local Bus Services",
      ],
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58905.96!2d91.8!3d22.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30acd8a64d4151dd%3A0x5095b85e41101b60!2sChittagong%2C%20Bangladesh!5e0!3m2!1sen!2sau!4v1627849463063!5m2!1sen!2sau",
      timezone: "BST (UTC+6)",
      language: "Bengali, English",
      services: [
        "Initial Consultation",
        "Document Preparation",
        "Application Guidance",
        "Pre-departure Support",
      ],
      gradientColor: "from-green-500 to-teal-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-08">
        {/* Hero Section */}
        <div
          className={`relative overflow-hidden text-white ${
            isMobile ? "h-[40vh] pt-20 mt-[40px]" : "h-[45vh] pt-32 mt-[100px]"
          } bg-cover bg-center bg-gradient-to-br from-teal-600 via-teal-500 to-green-500`}
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(6, 182, 212, 0.0) 0%, rgba(14, 165, 233, 0.0) 100%), url(${heroImage})`,
          }}
        >
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-600/80 to-green-600/80"></div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <div className="flex items-center justify-center mb-6">
              <Users className="w-12 h-12 mr-4" />
              <h1 className="text-5xl font-bold">Our Global Offices</h1>
            </div>
            <p className="text-xl text-teal-100 max-w-4xl mx-auto leading-relaxed">
              Visit our professional offices designed to provide exceptional
              service and support for your international education journey. With
              locations in Australia and Bangladesh, we're here to help you
              every step of the way.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Globe className="w-4 h-4 mr-2" />2 Global Locations
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Users className="w-4 h-4 mr-2" />
                Professional Team
              </Badge>
              <Badge className="bg-white/20 text-white border-white/30 px-4 py-2">
                <Star className="w-4 h-4 mr-2" />
                Premium Facilities
              </Badge>
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <div className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Our Office Locations
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Professional offices equipped with modern facilities to serve
                our international students
              </p>
            </div>

            <div className="space-y-16">
              {officeLocations.map((office, index) => (
                <Card
                  key={index}
                  className="bg-white shadow-xl overflow-hidden"
                >
                  <CardContent className="p-0">
                    {/* Office Header */}
                    <div
                      className={`bg-gradient-to-br ${office.gradientColor} p-8 text-white`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-2xl font-bold mb-2">
                            {office.name}
                          </h3>
                          <div className="flex items-center text-teal-100">
                            <MapPin className="w-5 h-5 mr-2" />
                            <span className="text-lg">
                              {office.city}, {office.country}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-white/20 text-white border-white/30 mb-2">
                            {office.timezone}
                          </Badge>
                          <p className="text-teal-100">{office.language}</p>
                        </div>
                      </div>
                    </div>

                    {/* Office Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
                      {/* Office Details */}
                      <div className="space-y-6">
                        {/* Address */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <Building2 className="w-5 h-5 text-teal-500 mr-2" />
                            Office Address
                          </h4>
                          <p className="text-gray-600 mb-2">{office.address}</p>
                          <p className="text-gray-600">{office.street}</p>
                        </div>

                        {/* Contact Information */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h5 className="font-semibold text-gray-900 mb-2 flex items-center">
                              <Phone className="w-4 h-4 text-teal-500 mr-2" />
                              Phone
                            </h5>
                            <a
                              href={`tel:${office.phone}`}
                              className="text-teal-600 hover:text-teal-700"
                            >
                              {office.phone}
                            </a>
                          </div>
                          <div>
                            <h5 className="font-semibold text-gray-900 mb-2 flex items-center">
                              <Mail className="w-4 h-4 text-teal-500 mr-2" />
                              Email
                            </h5>
                            <a
                              href={`mailto:${office.email}`}
                              className="text-teal-600 hover:text-teal-700"
                            >
                              {office.email}
                            </a>
                          </div>
                        </div>

                        {/* Office Hours */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <Clock className="w-5 h-5 text-teal-500 mr-2" />
                            Office Hours
                          </h4>
                          <div className="space-y-1 text-gray-600">
                            <p>
                              <span className="font-medium">
                                Monday - Friday:
                              </span>{" "}
                              {office.hours.weekdays}
                            </p>
                            <p>
                              <span className="font-medium">Saturday:</span>{" "}
                              {office.hours.saturday}
                            </p>
                            <p>
                              <span className="font-medium">Sunday:</span>{" "}
                              {office.hours.sunday}
                            </p>
                          </div>
                        </div>

                        {/* Services */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <Star className="w-5 h-5 text-teal-500 mr-2" />
                            Services Available
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {office.services.map((service, serviceIndex) => (
                              <div
                                key={serviceIndex}
                                className="flex items-center"
                              >
                                <div className="w-2 h-2 bg-teal-500 rounded-full mr-2"></div>
                                <span className="text-sm text-gray-600">
                                  {service}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Office Features */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <Building2 className="w-5 h-5 text-teal-500 mr-2" />
                            Office Features
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {office.features.map((feature, featureIndex) => (
                              <div
                                key={featureIndex}
                                className="flex items-center"
                              >
                                <Shield className="w-4 h-4 text-green-500 mr-2" />
                                <span className="text-sm text-gray-600">
                                  {feature}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Transportation */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <Navigation className="w-5 h-5 text-teal-500 mr-2" />
                            How to Get Here
                          </h4>
                          <div className="space-y-2">
                            {office.transport.map(
                              (transport, transportIndex) => (
                                <div
                                  key={transportIndex}
                                  className="flex items-center"
                                >
                                  {transportIndex === 0 && (
                                    <Train className="w-4 h-4 text-blue-500 mr-2" />
                                  )}
                                  {transportIndex === 1 && (
                                    <Car className="w-4 h-4 text-gray-500 mr-2" />
                                  )}
                                  {transportIndex === 2 && (
                                    <Navigation className="w-4 h-4 text-purple-500 mr-2" />
                                  )}
                                  <span className="text-sm text-gray-600">
                                    {transport}
                                  </span>
                                </div>
                              ),
                            )}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        {/*<div className="flex flex-col sm:flex-row gap-3 pt-4">
                          <Button className="bg-teal-500 hover:bg-teal-600 text-white flex-1">
                            <Calendar className="w-4 h-4 mr-2" />
                            Schedule Visit
                          </Button>
                          <Button variant="outline" className="border-teal-500 text-teal-600 hover:bg-teal-50 flex-1">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Get Directions
                          </Button>
                        </div>*/}
                      </div>

                      {/* Embedded Map */}
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-900 flex items-center">
                          <MapPin className="w-5 h-5 text-teal-500 mr-2" />
                          Location Map
                        </h4>
                        <div className="rounded-lg overflow-hidden shadow-lg">
                          <iframe
                            src={office.mapEmbed}
                            width="100%"
                            height="350"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title={`${office.name} Location Map`}
                            className="w-full"
                          />
                        </div>
                        <div className="text-center">
                          <a
                            href={`https://maps.google.com/?q=${encodeURIComponent(office.fullAddress)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-teal-600 hover:text-teal-700 text-sm"
                          >
                            <ExternalLink className="w-4 h-4 mr-1" />
                            Open in Google Maps
                          </a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Office Amenities */}
        <div className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                World-Class Amenities
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our offices are equipped with modern facilities to ensure a
                comfortable and productive experience
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Wifi className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  High-Speed WiFi
                </h3>
              </div>

              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Coffee className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  Refreshments
                </h3>
              </div>

              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">Parking</h3>
              </div>

              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  Security
                </h3>
              </div>

              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  Meeting Rooms
                </h3>
              </div>

              <div className="text-center p-4 bg-gradient-to-br from-teal-50 to-green-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Monitor className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 text-sm">
                  AV Equipment
                </h3>
              </div>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        {/*<div className="py-16 bg-gradient-to-br from-teal-500 to-green-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Visit Our Office?
            </h2>
            <p className="text-xl text-teal-100 mb-8 max-w-2xl mx-auto">
              Schedule an appointment with our expert consultants and take the
              first step toward your international education journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-teal-600 hover:bg-teal-50 font-semibold px-8 py-3">
                <Calendar className="w-4 h-4 mr-2" />
                Book Consultation
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-teal-600 font-semibold px-8 py-3"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </div>
          </div>
        </div>*/}
      </main>
      <Footer />
    </div>
  );
}
