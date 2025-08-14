import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-6">DTR Consultation</h3>
            <p className="text-gray-300 mb-6">
              Your Gateway to Global Education - Expert guidance for
              international study opportunities.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/profile.php?id=61569619870100"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/dtrconsultation/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/dtr.consultation/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <a
                  href="/study-destinations"
                  className="hover:text-white transition-colors"
                >
                  Study Destinations
                </a>
              </li>
              <li>
                <a
                  href="/migration-service"
                  className="hover:text-white transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="/english-test-book"
                  className="hover:text-white transition-colors"
                >
                  English Test
                </a>
              </li>
              <li>
                <a
                  href="/success-stories"
                  className="hover:text-white transition-colors"
                >
                  Success Stories
                </a>
              </li>
              <li>
                <a
                  href="/contact-fixed"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-3 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Student Visa
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Document Preparation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Interview Coaching
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  University Selection
                </a>
              </li>
              <li>
                <a
                  href="/e-ticketing"
                  className="hover:text-white transition-colors"
                >
                  E-Ticketing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center">
                <span className="mr-3 text-primary">✉️</span>
                <span>application@dtrconsultation.com</span>
              </div>
              <div className="flex items-center">
                <span className="mr-3 text-primary">📞</span>
                <span>+ 1300 138 867</span>
              </div>
              <div className="flex items-center">
                <span className="mr-3 text-primary">📞</span>
                <span>+61 28553 0697</span>
              </div>
            </div>
            <h4 className="text-lg font-semibold mb-6">Australia Address</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start">
                <span className="mr-3 text-primary mt-1">📍</span>
                <span>
                  Level 35, Tower One Barangaroo International Towers Sydney,
                  100 Barangaroo Ave, Sydney NSW 2000
                </span>
              </div>
            </div>
            <h4 className="text-lg font-semibold mb-6">Bangladesh Address</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-start">
                <span className="mr-3 text-primary mt-1">📍</span>
                <span>2no gate, Chittagong, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">
              &copy; 2019 DTR Consultation. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                href="/privacy-policy"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-conditions"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/cookie-policy"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
