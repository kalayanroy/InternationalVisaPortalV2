import { useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { FileText, Scale, Users, Shield, AlertTriangle, Globe, Lock, Clock, Mail, Phone, MapPin } from "lucide-react";

export default function TermsConditions() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const sections = [
    { id: "definitions", title: "1. Definitions", icon: FileText },
    { id: "eligibility", title: "2. Eligibility & Accounts", icon: Users },
    { id: "scope", title: "3. Scope of Services", icon: Globe },
    { id: "responsibilities", title: "4. Client Responsibilities", icon: Shield },
    { id: "fees", title: "5. Fees, Payments & Refunds", icon: FileText },
    { id: "guarantee", title: "6. No Guarantee & No Legal/Immigration Advice", icon: AlertTriangle },
    { id: "third-party", title: "7. Third-Party Services & Links", icon: Globe },
    { id: "intellectual", title: "8. Intellectual Property", icon: Lock },
    { id: "user-content", title: "9. User Content & Testimonials", icon: Users },
    { id: "confidentiality", title: "10. Confidentiality", icon: Lock },
    { id: "compliance", title: "11. Compliance, Export & Anti-Bribery", icon: Scale },
    { id: "liability", title: "12. Limitation of Liability", icon: Shield },
    { id: "indemnity", title: "13. Indemnity", icon: Scale },
    { id: "force-majeure", title: "14. Force Majeure", icon: AlertTriangle },
    { id: "termination", title: "15. Suspension & Termination", icon: AlertTriangle },
    { id: "governing-law", title: "16. Governing Law & Dispute Resolution", icon: Scale },
    { id: "changes", title: "17. Changes to these Terms", icon: Clock },
    { id: "contact", title: "18. Contact", icon: Mail },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <Header />
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-teal-500 to-green-600 text-white p-8 rounded-2xl mb-8">
            <div className="text-center">
              <Scale className="h-16 w-16 mx-auto mb-4" />
              <h1 className="text-4xl font-bold mb-4">Terms & Conditions</h1>
              <div className="text-lg mb-4">
                <p><strong>Effective Date:</strong> 14 August 2025</p>
                <p><strong>Last Updated:</strong> 14 August 2025</p>
              </div>
              <p className="text-xl max-w-4xl mx-auto">
                These Terms & Conditions govern your access to and use of DTR Consultation's services, websites, and platforms.
              </p>
            </div>
          </div>

          {/* Introduction */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-4">
              <FileText className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-xl font-bold text-gray-800">Welcome to DTR Consultation</h2>
            </div>
            <p className="text-gray-700 mb-4">
              Welcome to DTR Consultation ("DTR", "we", "us", or "our"). These Terms & Conditions ("Terms") govern your access to and use of our websites, portals, forms, and services related to international education, migration guidance, document preparation, interview coaching, university selection, e‑ticketing, and any other offerings we make available (collectively, the "Services").
            </p>
            <p className="text-gray-700 mb-4">
              <strong>By accessing or using the Services, you agree to be bound by these Terms. If you do not agree, do not use the Services.</strong>
            </p>
            <p className="text-gray-700">
              For information about how we handle personal information, please review our <a href="/privacy-policy" className="text-teal-600 hover:text-teal-700 underline">Privacy Policy</a>.
            </p>
          </div>

          {/* Table of Contents */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Table of Contents</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {sections.map((section) => {
                const IconComponent = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="flex items-center text-left p-3 rounded-lg border border-gray-200 hover:bg-teal-50 hover:border-teal-300 transition-colors"
                  >
                    <IconComponent className="h-4 w-4 text-teal-600 mr-2 flex-shrink-0" />
                    <span className="text-sm text-gray-700 hover:text-teal-700">{section.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Sections */}
          <div className="space-y-8">
            {/* 1. Definitions */}
            <div id="definitions" className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <FileText className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">1. Definitions</h2>
              </div>
              <div className="text-gray-700 space-y-2">
                <p><strong>Client</strong> means any individual or entity that engages DTR to provide Services.</p>
                <p><strong>Website</strong> means any site operated by DTR, including dtrconsultation.com and any subdomains.</p>
                <p><strong>Documents</strong> means all forms, applications, statements, and materials you or we submit to institutions or authorities on your behalf.</p>
              </div>
            </div>

            {/* 2. Eligibility & Accounts */}
            <div id="eligibility" className="bg-teal-50 border border-teal-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Users className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">2. Eligibility & Accounts</h2>
              </div>
              <div className="text-gray-700 space-y-3">
                <div className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>You must be at least 18 years old or have verifiable parental/guardian consent.</span>
                </div>
                <div className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>You must have capacity to enter a binding agreement and provide accurate, complete information.</span>
                </div>
                <div className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Where an account is created, you are responsible for safeguarding login credentials and for all activities under your account.</span>
                </div>
              </div>
            </div>

            {/* 3. Scope of Services */}
            <div id="scope" className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Globe className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">3. Scope of Services</h2>
              </div>
              <p className="text-gray-700">
                DTR provides consultancy and facilitation Services including student counselling, course and institution selection, application preparation and submission, visa guidance, interview coaching, document verification coordination, and e‑ticketing/travel coordination. We act as an intermediary and facilitator; decisions are made by the relevant third parties (universities, assessment bodies, immigration authorities, airlines, etc.).
              </p>
            </div>

            {/* 4. Client Responsibilities */}
            <div id="responsibilities" className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Shield className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">4. Client Responsibilities</h2>
              </div>
              <div className="text-gray-700 space-y-3">
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Provide true, accurate, current, and complete information and promptly update it when it changes.</span>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Supply all required documents within stated timelines and retain copies of originals.</span>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Carefully review all forms and submissions prepared with our assistance before authorising filing.</span>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Comply with all applicable laws of your home and destination countries.</span>
                </div>
              </div>
            </div>

            {/* 5. Fees, Payments & Refunds */}
            <div id="fees" className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <FileText className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">5. Fees, Payments & Refunds</h2>
              </div>
              <div className="text-gray-700 space-y-3">
                <div className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Our professional fees, payment schedule, and any applicable taxes will be communicated in writing (e.g., proposal, engagement letter, or invoice).</span>
                </div>
                <div className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Third‑party fees (e.g., application fees, visa fees, courier, medicals, translations, assessments, travel) are your responsibility and are non‑refundable.</span>
                </div>
                <div className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Unless expressly stated otherwise, DTR fees are for professional time and are non‑refundable once work has commenced.</span>
                </div>
                <div className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Late payments may attract administrative charges or suspension of Services.</span>
                </div>
              </div>
            </div>

            {/* 6. No Guarantee */}
            <div id="guarantee" className="bg-red-50 border border-red-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <AlertTriangle className="h-6 w-6 text-red-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">6. No Guarantee & No Legal/Immigration Advice</h2>
              </div>
              <div className="text-gray-700 space-y-4">
                <p>DTR does not guarantee admission, scholarship awards, visa grant, travel availability, or any specific outcome. Final decisions rest solely with the competent third parties.</p>
                <p>Unless explicitly stated in writing, DTR is not a law firm and does not provide legal or immigration advice. Any guidance provided is general in nature. You should obtain independent legal advice where required.</p>
              </div>
            </div>

            {/* 7. Third-Party Services */}
            <div id="third-party" className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Globe className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">7. Third-Party Services & Links</h2>
              </div>
              <p className="text-gray-700">
                The Services may involve third‑party platforms or links. We are not responsible for the content, policies, or practices of third parties. Your dealings with third parties are solely between you and them.
              </p>
            </div>

            {/* 8. Intellectual Property */}
            <div id="intellectual" className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Lock className="h-6 w-6 text-purple-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">8. Intellectual Property</h2>
              </div>
              <p className="text-gray-700">
                All Website and Service content, including text, graphics, logos, icons, images, and software, is owned by or licensed to DTR and protected by intellectual property laws. You may not copy, modify, create derivative works, distribute, or exploit any content without prior written consent.
              </p>
            </div>

            {/* Continue with remaining sections... */}
            
            {/* 12. Limitation of Liability */}
            <div id="liability" className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Shield className="h-6 w-6 text-yellow-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">12. Limitation of Liability</h2>
              </div>
              <p className="text-gray-700">
                To the maximum extent permitted by law, DTR will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for loss of profits, data, goodwill, or business interruption. Our aggregate liability arising from or relating to the Services shall not exceed the total fees paid to DTR for the specific engagement giving rise to the claim in the twelve (12) months preceding the event.
              </p>
            </div>

            {/* 16. Governing Law */}
            <div id="governing-law" className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Scale className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">16. Governing Law & Dispute Resolution</h2>
              </div>
              <p className="text-gray-700">
                These Terms are governed by the laws of New South Wales, Australia. The parties shall attempt good‑faith resolution of disputes within 30 days. If unresolved, the parties agree to mediation in Sydney, NSW. Subject to the foregoing, the courts of New South Wales have exclusive jurisdiction.
              </p>
            </div>
          </div>

          {/* Contact Section */}
          <div id="contact" className="bg-gradient-to-r from-teal-600 to-green-600 text-white p-8 rounded-2xl mt-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6">18. Contact Us</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/20 p-4 rounded-lg">
                  <MapPin className="h-8 w-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Address</h3>
                  <p className="text-sm">
                    Level 35, International Tower One<br />
                    100 Barangaroo Avenue<br />
                    Sydney, NSW 2000, Australia
                  </p>
                </div>
                <div className="bg-white/20 p-4 rounded-lg">
                  <Mail className="h-8 w-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Email</h3>
                  <a href="mailto:application@dtrconsultation.com" className="text-sm hover:underline">
                    application@dtrconsultation.com
                  </a>
                </div>
                <div className="bg-white/20 p-4 rounded-lg">
                  <Phone className="h-8 w-8 mx-auto mb-3" />
                  <h3 className="font-semibold mb-2">Phone</h3>
                  <p className="text-sm">+61 2 8553 0697</p>
                </div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center py-6">
            <p className="text-gray-600">© 2025 DTR Consultation. All rights reserved.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}