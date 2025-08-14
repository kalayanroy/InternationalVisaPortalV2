import { useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Shield, Mail, Phone, MapPin, FileText, Clock, Users, Globe, Lock, Eye, AlertCircle } from "lucide-react";

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <>
      <Header />
      <div className="py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-teal-500 to-green-600 text-white p-8 rounded-2xl mb-8">
            <div className="text-center">
              <Shield className="h-16 w-16 mx-auto mb-4" />
              <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
              <div className="text-lg mb-4">
                <p><strong>Effective Date:</strong> 18 December 2019</p>
                <p><strong>Last Updated:</strong> 10 July 2025</p>
              </div>
              <p className="text-xl max-w-3xl mx-auto">
                DTR Consultation is committed to protecting and respecting your privacy in accordance with global privacy laws and regulations.
              </p>
            </div>
          </div>

          {/* Introduction Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-4">
              <FileText className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-800">1. Introduction</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>
                DTR Consultation ("DTR," "we," "us," or "our") is committed to protecting and respecting your privacy. This Privacy Policy describes how we collect, use, disclose, store, and protect your personal information in accordance with:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Australian Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>General Data Protection Regulation (EU) 2016/679 (GDPR) and the UK GDPR</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>California Consumer Privacy Act (CCPA), as amended by the California Privacy Rights Act (CPRA)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Personal Information Protection and Electronic Documents Act (PIPEDA) (Canada)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Personal Data Protection Act (PDPA) (Singapore)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Act on the Protection of Personal Information (APPI) (Japan)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-teal-600 mr-2">•</span>
                  <span>Other applicable global privacy laws in jurisdictions where we operate or serve clients</span>
                </li>
              </ul>
              <p>
                This Privacy Policy applies to all individuals whose personal information we handle, including clients, prospective clients, website visitors, and application users. By engaging with our services or visiting our websites, you consent to the practices outlined in this Privacy Policy.
              </p>
            </div>
          </div>

          {/* Scope Section */}
          <div className="bg-teal-50 border border-teal-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-4">
              <Globe className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-800">3. Scope of this Policy</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>This Privacy Policy applies to:</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <div className="flex items-center mb-2">
                    <Users className="h-5 w-5 text-teal-600 mr-2" />
                    <span className="font-semibold">Website & App Users</span>
                  </div>
                  <p className="text-sm">Visitors to our websites and mobile applications</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <div className="flex items-center mb-2">
                    <FileText className="h-5 w-5 text-teal-600 mr-2" />
                    <span className="font-semibold">Service Recipients</span>
                  </div>
                  <p className="text-sm">Individuals engaging our consultancy services for education, migration, and related opportunities</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <div className="flex items-center mb-2">
                    <Mail className="h-5 w-5 text-teal-600 mr-2" />
                    <span className="font-semibold">Marketing Recipients</span>
                  </div>
                  <p className="text-sm">Recipients of our marketing communications, newsletters, and event invitations</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <div className="flex items-center mb-2">
                    <Users className="h-5 w-5 text-teal-600 mr-2" />
                    <span className="font-semibold">Job Applicants</span>
                  </div>
                  <p className="text-sm">Applicants for employment with DTR Consultation</p>
                </div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> This policy does not apply to third-party websites, services, or applications, even if accessed via links from our platforms.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Data Categories Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-6">
              <FileText className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-800">4. Categories of Data We Collect</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Direct Information */}
              <div className="border-l-4 border-blue-500 pl-6 bg-blue-50 p-4 rounded-r-lg">
                <h3 className="text-lg font-semibold text-blue-700 mb-4">4.1 Information You Provide Directly</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div>• Full name, date of birth, nationality, and gender</div>
                  <div>• Contact details (email, phone number, postal address)</div>
                  <div>• Passport, visa, and identification documents</div>
                  <div>• Academic transcripts, qualifications, and test results</div>
                  <div>• Employment history and CVs</div>
                  <div>• Financial documents for tuition or visa processing</div>
                  <div>• Correspondence records, including email and chat transcripts</div>
                </div>
              </div>

              {/* Automatic Information */}
              <div className="border-l-4 border-green-500 pl-6 bg-green-50 p-4 rounded-r-lg">
                <h3 className="text-lg font-semibold text-green-700 mb-4">4.2 Information We Collect Automatically</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div>• IP address and approximate geolocation</div>
                  <div>• Browser type, version, and device information</div>
                  <div>• Operating system and platform details</div>
                  <div>• Clickstream data and browsing behaviour</div>
                  <div>• Cookie identifiers and session information</div>
                  <div>• Log files and system event data</div>
                </div>
              </div>

              {/* Third Party Information */}
              <div className="border-l-4 border-purple-500 pl-6 bg-purple-50 p-4 rounded-r-lg">
                <h3 className="text-lg font-semibold text-purple-700 mb-4">4.3 Information from Third Parties</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div>• Educational institutions and migration agents</div>
                  <div>• Government authorities and immigration offices</div>
                  <div>• Public records and databases</div>
                  <div>• Social media profiles, where publicly available</div>
                </div>
              </div>
            </div>
          </div>

          {/* Purpose of Processing */}
          <div className="bg-gradient-to-br from-teal-50 to-green-50 border border-teal-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-6">
              <FileText className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-800">5. Purpose of Processing</h2>
            </div>
            <p className="text-gray-700 mb-4">We process your personal data to:</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border border-teal-200">
                <div className="flex items-start">
                  <span className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0">1</span>
                  <span>Provide education and migration consultancy services</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-teal-200">
                <div className="flex items-start">
                  <span className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0">2</span>
                  <span>Submit and manage applications to institutions and authorities</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-teal-200">
                <div className="flex items-start">
                  <span className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0">3</span>
                  <span>Maintain accurate business and client records</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-teal-200">
                <div className="flex items-start">
                  <span className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0">4</span>
                  <span>Communicate updates and marketing information (with consent)</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-teal-200">
                <div className="flex items-start">
                  <span className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0">5</span>
                  <span>Improve our website and service offerings</span>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-teal-200">
                <div className="flex items-start">
                  <span className="bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0">6</span>
                  <span>Comply with legal obligations</span>
                </div>
              </div>
            </div>
          </div>

          {/* Legal Basis */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-6">
              <FileText className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-800">6. Legal Basis for Processing (GDPR & Global Standards)</h2>
            </div>
            <p className="text-gray-700 mb-4">We process personal data under these legal bases:</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Consent</h4>
                <p className="text-sm text-gray-700">Freely given, informed, and unambiguous agreement to processing</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Contractual Necessity</h4>
                <p className="text-sm text-gray-700">Processing required to fulfil a contract with you</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Legal Obligation</h4>
                <p className="text-sm text-gray-700">Compliance with applicable laws and regulations</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Legitimate Interest</h4>
                <p className="text-sm text-gray-700">Business interests that do not override your rights</p>
              </div>
            </div>
          </div>

          {/* Data Sharing */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-6">
              <Users className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-800">7. Data Sharing & Disclosure</h2>
            </div>
            <p className="text-gray-700 mb-4">We may disclose your personal data to:</p>
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-teal-600 mr-2">•</span>
                <span>Partner educational institutions and universities</span>
              </div>
              <div className="flex items-start">
                <span className="text-teal-600 mr-2">•</span>
                <span>Immigration and government authorities</span>
              </div>
              <div className="flex items-start">
                <span className="text-teal-600 mr-2">•</span>
                <span>Third-party service providers (cloud hosting, IT, marketing) under strict confidentiality agreements</span>
              </div>
              <div className="flex items-start">
                <span className="text-teal-600 mr-2">•</span>
                <span>Legal and regulatory authorities when required by law</span>
              </div>
              <div className="flex items-start">
                <span className="text-teal-600 mr-2">•</span>
                <span>Successors in the event of a merger, acquisition, or sale of assets</span>
              </div>
            </div>
            <div className="bg-red-50 p-4 rounded-lg border border-red-200 mt-4">
              <p className="text-red-800 font-semibold">
                We never sell your personal data for monetary consideration.
              </p>
            </div>
          </div>

          {/* Your Rights */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-6">
              <Shield className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-800">11. Your Privacy Rights</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* GDPR Rights */}
              <div className="bg-white p-4 rounded-lg border border-green-200">
                <h3 className="text-lg font-semibold text-green-700 mb-4">Under GDPR (EU/UK)</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div>• Right to access, correct, delete, or restrict processing</div>
                  <div>• Right to data portability</div>
                  <div>• Right to object to processing based on legitimate interests</div>
                  <div>• Right to withdraw consent</div>
                </div>
              </div>

              {/* CCPA Rights */}
              <div className="bg-white p-4 rounded-lg border border-green-200">
                <h3 className="text-lg font-semibold text-green-700 mb-4">Under CCPA/CPRA (California)</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div>• Right to know what personal information is collected</div>
                  <div>• Right to request deletion</div>
                  <div>• Right to opt out of sale or sharing</div>
                  <div>• Right to non-discrimination</div>
                </div>
              </div>

              {/* Australian Rights */}
              <div className="bg-white p-4 rounded-lg border border-green-200">
                <h3 className="text-lg font-semibold text-green-700 mb-4">Under Australian Privacy Principles</h3>
                <div className="space-y-2 text-sm text-gray-700">
                  <div>• Right to access and correct personal information</div>
                  <div>• Right to lodge complaints with the OAIC</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-green-200 mt-4">
              <p className="text-sm text-gray-700">
                <strong>How to Exercise Your Rights:</strong> Requests can be made via privacy@dtrconsultation.com
              </p>
            </div>
          </div>

          {/* Security */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-6">
              <Lock className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-800">12. Security Measures</h2>
            </div>
            <p className="text-gray-700 mb-4">We employ comprehensive security measures:</p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex items-center mb-2">
                  <Lock className="h-5 w-5 text-teal-600 mr-2" />
                  <span className="font-semibold">SSL Encryption</span>
                </div>
                <p className="text-sm text-gray-700">All data in transit is protected with SSL encryption</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex items-center mb-2">
                  <Shield className="h-5 w-5 text-teal-600 mr-2" />
                  <span className="font-semibold">Encrypted Storage</span>
                </div>
                <p className="text-sm text-gray-700">Data at rest is encrypted and securely stored</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex items-center mb-2">
                  <Eye className="h-5 w-5 text-teal-600 mr-2" />
                  <span className="font-semibold">Access Controls</span>
                </div>
                <p className="text-sm text-gray-700">Role-based permissions and access controls</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex items-center mb-2">
                  <AlertCircle className="h-5 w-5 text-teal-600 mr-2" />
                  <span className="font-semibold">Security Testing</span>
                </div>
                <p className="text-sm text-gray-700">Regular vulnerability testing and monitoring</p>
              </div>
            </div>
          </div>

          {/* Data Retention */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-6">
              <Clock className="h-6 w-6 text-yellow-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-2xl font-bold text-gray-800">9. Data Retention</h2>
            </div>
            <p className="text-gray-700 mb-4">We retain your personal data for:</p>
            <div className="space-y-3">
              <div className="flex items-start">
                <span className="text-yellow-600 mr-2">•</span>
                <span>As long as necessary to fulfil service purposes</span>
              </div>
              <div className="flex items-start">
                <span className="text-yellow-600 mr-2">•</span>
                <span>Periods required by law (e.g., 7 years for business records in Australia)</span>
              </div>
              <div className="flex items-start">
                <span className="text-yellow-600 mr-2">•</span>
                <span>Until consent is withdrawn, where processing is consent-based</span>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-r from-teal-600 to-green-600 text-white p-8 rounded-2xl mb-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6">17. Contact Us</h2>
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
                  <a href="mailto:privacy@dtrconsultation.com" className="text-sm hover:underline">
                    privacy@dtrconsultation.com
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

          {/* Final Notes */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-start mb-4">
              <AlertCircle className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-xl font-bold text-gray-800">Important Notes</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <div className="bg-white p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Changes to This Policy</h4>
                <p className="text-sm">We may update this Privacy Policy periodically. Changes will be posted with a revised effective date.</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Governing Law</h4>
                <p className="text-sm">This Privacy Policy is governed by the laws of New South Wales, Australia, without regard to conflict of laws.</p>
              </div>
              <div className="bg-white p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Children's Privacy</h4>
                <p className="text-sm">We do not knowingly collect data from individuals under 16 years of age without parental consent.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}