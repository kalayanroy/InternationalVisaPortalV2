import { useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Cookie, Shield, Settings, Globe, Eye, Lock, Clock, Mail, Phone, MapPin, FileText, AlertCircle } from "lucide-react";

export default function CookiePolicy() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const sections = [
    { id: "what-are-cookies", title: "1. What Are Cookies?", icon: Cookie },
    { id: "why-use-cookies", title: "2. Why We Use Cookies", icon: Shield },
    { id: "legal-basis", title: "3. Legal Basis for Processing Cookies", icon: FileText },
    { id: "types-of-cookies", title: "4. Types of Cookies We Use", icon: Settings },
    { id: "third-party", title: "5. Third-Party Cookies", icon: Globe },
    { id: "managing-cookies", title: "6. Managing Cookies", icon: Settings },
    { id: "data-retention", title: "7. Data Retention", icon: Clock },
    { id: "dnt-gpc", title: "8. DNT & Global Privacy Control", icon: Eye },
    { id: "updates", title: "9. Updates to This Policy", icon: Clock },
    { id: "contact", title: "10. Contact Us", icon: Mail },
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
              <Cookie className="h-16 w-16 mx-auto mb-4" />
              <h1 className="text-4xl font-bold mb-4">Cookie Policy</h1>
              <div className="text-lg mb-4">
                <p><strong>Effective Date:</strong> 12 December 2019</p>
                <p><strong>Last Updated:</strong> 15 July 2025</p>
              </div>
              <p className="text-xl max-w-4xl mx-auto">
                DTR Consultation is committed to transparency about how we use cookies, tracking pixels, and other similar technologies on our website and services.
              </p>
            </div>
          </div>

          {/* Introduction */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <div className="flex items-start mb-4">
              <FileText className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
              <h2 className="text-xl font-bold text-gray-800">About This Policy</h2>
            </div>
            <div className="text-gray-700 space-y-4">
              <p>
                DTR Consultation ("DTR", "we", "us" or "our") is committed to transparency about how we use cookies, tracking pixels, and other similar technologies ("Cookies") on our website and related services. This Cookie Policy explains what Cookies are, why we use them, the types we use, and your rights to control our use of them.
              </p>
              <p>
                This policy should be read together with our <a href="/privacy-policy" className="text-teal-600 hover:text-teal-700 underline">Privacy Policy</a>. By continuing to use our website after seeing our cookie banner, unless you have opted out or modified your preferences, you consent to the use of Cookies as described here.
              </p>
            </div>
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
            {/* 1. What Are Cookies */}
            <div id="what-are-cookies" className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Cookie className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">1. What Are Cookies?</h2>
              </div>
              <div className="text-gray-700 space-y-4">
                <p>
                  Cookies are small text files placed on your device (computer, tablet, mobile phone) when you visit a website. They are widely used to make websites work or operate more efficiently, as well as to provide reporting information.
                </p>
                <p>
                  Cookies can be first‑party (set by DTR) or third‑party (set by another domain, e.g., analytics, advertising). They may be session (expire when you close your browser) or persistent (remain until expiry or manual deletion).
                </p>
              </div>
            </div>

            {/* 2. Why We Use Cookies */}
            <div id="why-use-cookies" className="bg-teal-50 border border-teal-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Shield className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">2. Why We Use Cookies</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <h3 className="font-semibold text-teal-800 mb-2">Strictly Necessary</h3>
                  <p className="text-sm text-gray-700">Essential for website functionality, such as security, authentication, and load balancing.</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <h3 className="font-semibold text-teal-800 mb-2">Performance/Analytics</h3>
                  <p className="text-sm text-gray-700">Help us understand how visitors use our site to improve content and functionality.</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <h3 className="font-semibold text-teal-800 mb-2">Functionality</h3>
                  <p className="text-sm text-gray-700">Remember your preferences and choices for a better user experience.</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-teal-200">
                  <h3 className="font-semibold text-teal-800 mb-2">Targeting/Advertising</h3>
                  <p className="text-sm text-gray-700">Deliver relevant ads and measure the effectiveness of campaigns.</p>
                </div>
              </div>
            </div>

            {/* 3. Legal Basis */}
            <div id="legal-basis" className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <FileText className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">3. Legal Basis for Processing Cookies</h2>
              </div>
              <div className="text-gray-700 space-y-4">
                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">GDPR and UK GDPR</h4>
                  <p className="text-sm">We only set non‑essential Cookies when we have your consent (collected via our cookie banner or settings). For essential Cookies, our legal basis is legitimate interests in providing a functional, secure website.</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">CCPA/CPRA</h4>
                  <p className="text-sm">Certain advertising Cookies may be considered a "sale" or "sharing" of personal information. California residents can opt out at any time via our cookie settings or "Do Not Sell or Share My Personal Information" link.</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2">Australian Privacy Act</h4>
                  <p className="text-sm">Cookies are used in accordance with the Australian Privacy Principles (APPs) and applicable OAIC guidance.</p>
                </div>
              </div>
            </div>

            {/* 4. Types of Cookies */}
            <div id="types-of-cookies" className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-start mb-6">
                <Settings className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">4. Types of Cookies We Use</h2>
              </div>

              <div className="space-y-6">
                {/* 4.1 Strictly Necessary */}
                <div className="border-l-4 border-red-500 pl-6 bg-red-50 p-4 rounded-r-lg">
                  <h3 className="text-lg font-semibold text-red-700 mb-4">4.1 Strictly Necessary Cookies</h3>
                  <p className="text-sm text-gray-700 mb-4">Required for the operation of our website.</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-2 text-left">Cookie Name</th>
                          <th className="border border-gray-300 p-2 text-left">Provider</th>
                          <th className="border border-gray-300 p-2 text-left">Purpose</th>
                          <th className="border border-gray-300 p-2 text-left">Duration</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 p-2">session_id</td>
                          <td className="border border-gray-300 p-2">DTR</td>
                          <td className="border border-gray-300 p-2">Maintains user session</td>
                          <td className="border border-gray-300 p-2">Session</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-2">csrf_token</td>
                          <td className="border border-gray-300 p-2">DTR</td>
                          <td className="border border-gray-300 p-2">Protects against cross‑site request forgery</td>
                          <td className="border border-gray-300 p-2">Session</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 4.2 Performance & Analytics */}
                <div className="border-l-4 border-green-500 pl-6 bg-green-50 p-4 rounded-r-lg">
                  <h3 className="text-lg font-semibold text-green-700 mb-4">4.2 Performance & Analytics Cookies</h3>
                  <p className="text-sm text-gray-700 mb-4">Allow us to count visits, see traffic sources, and understand how visitors interact with our site.</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-2 text-left">Cookie Name</th>
                          <th className="border border-gray-300 p-2 text-left">Provider</th>
                          <th className="border border-gray-300 p-2 text-left">Purpose</th>
                          <th className="border border-gray-300 p-2 text-left">Duration</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 p-2">_ga</td>
                          <td className="border border-gray-300 p-2">Google Analytics</td>
                          <td className="border border-gray-300 p-2">Tracks unique visitors</td>
                          <td className="border border-gray-300 p-2">13–24 months</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-2">_gid</td>
                          <td className="border border-gray-300 p-2">Google Analytics</td>
                          <td className="border border-gray-300 p-2">Distinguishes visitors</td>
                          <td className="border border-gray-300 p-2">24 hours</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 4.3 Functionality */}
                <div className="border-l-4 border-blue-500 pl-6 bg-blue-50 p-4 rounded-r-lg">
                  <h3 className="text-lg font-semibold text-blue-700 mb-4">4.3 Functionality Cookies</h3>
                  <p className="text-sm text-gray-700 mb-4">Help our website remember your choices, such as language, location, or display preferences.</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-2 text-left">Cookie Name</th>
                          <th className="border border-gray-300 p-2 text-left">Provider</th>
                          <th className="border border-gray-300 p-2 text-left">Purpose</th>
                          <th className="border border-gray-300 p-2 text-left">Duration</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 p-2">lang_pref</td>
                          <td className="border border-gray-300 p-2">DTR</td>
                          <td className="border border-gray-300 p-2">Saves preferred language</td>
                          <td className="border border-gray-300 p-2">6 months</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 4.4 Targeting/Advertising */}
                <div className="border-l-4 border-purple-500 pl-6 bg-purple-50 p-4 rounded-r-lg">
                  <h3 className="text-lg font-semibold text-purple-700 mb-4">4.4 Targeting/Advertising Cookies</h3>
                  <p className="text-sm text-gray-700 mb-4">Track browsing habits to display relevant ads and measure campaign effectiveness.</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse border border-gray-300">
                      <thead>
                        <tr className="bg-gray-100">
                          <th className="border border-gray-300 p-2 text-left">Cookie Name</th>
                          <th className="border border-gray-300 p-2 text-left">Provider</th>
                          <th className="border border-gray-300 p-2 text-left">Purpose</th>
                          <th className="border border-gray-300 p-2 text-left">Duration</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 p-2">_fbp</td>
                          <td className="border border-gray-300 p-2">Facebook</td>
                          <td className="border border-gray-300 p-2">Ad delivery & retargeting</td>
                          <td className="border border-gray-300 p-2">90 days</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-2">_gcl_au</td>
                          <td className="border border-gray-300 p-2">Google Ads</td>
                          <td className="border border-gray-300 p-2">Conversion tracking</td>
                          <td className="border border-gray-300 p-2">90 days</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* 5. Third-Party Cookies */}
            <div id="third-party" className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Globe className="h-6 w-6 text-teal-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">5. Third-Party Cookies</h2>
              </div>
              <p className="text-gray-700 mb-4">We may work with partners such as:</p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <h4 className="font-semibold mb-2">Google (Analytics, Ads)</h4>
                  <a href="#" className="text-teal-600 hover:underline text-sm">Cookie Policy</a>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <h4 className="font-semibold mb-2">Meta/Facebook</h4>
                  <a href="#" className="text-teal-600 hover:underline text-sm">Cookie Policy</a>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <h4 className="font-semibold mb-2">LinkedIn</h4>
                  <a href="#" className="text-teal-600 hover:underline text-sm">Cookie Policy</a>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <h4 className="font-semibold mb-2">Hotjar</h4>
                  <a href="#" className="text-teal-600 hover:underline text-sm">Cookie Information</a>
                </div>
              </div>
              <p className="text-gray-700 mt-4 text-sm">Each third party controls its own use of Cookies and related tracking technologies.</p>
            </div>

            {/* 6. Managing Cookies */}
            <div id="managing-cookies" className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-start mb-6">
                <Settings className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">6. Managing Cookies</h2>
              </div>

              <div className="space-y-6">
                {/* Cookie Banner */}
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h3 className="text-lg font-semibold text-green-700 mb-2">6.1 Our Cookie Banner</h3>
                  <p className="text-gray-700 text-sm">On your first visit, you can accept all cookies, reject non‑essential cookies, or customize preferences. You can revisit the banner via the "Cookie Settings" link in our footer.</p>
                </div>

                {/* Browser Controls */}
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h3 className="text-lg font-semibold text-green-700 mb-4">6.2 Browser Controls</h3>
                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <div><strong>Chrome:</strong> Settings {'>'} Privacy and security {'>'} Cookies</div>
                    <div><strong>Firefox:</strong> Options {'>'} Privacy & Security</div>
                    <div><strong>Safari:</strong> Preferences {'>'} Privacy</div>
                    <div><strong>Edge:</strong> Settings {'>'} Site permissions {'>'} Cookies</div>
                  </div>
                </div>

                {/* Third-Party Opt-Outs */}
                <div className="bg-white p-4 rounded-lg border border-green-200">
                  <h3 className="text-lg font-semibold text-green-700 mb-4">6.3 Third-Party Opt-Outs</h3>
                  <div className="space-y-2 text-sm">
                    <div>• <a href="#" className="text-teal-600 hover:underline">Google Analytics Opt‑out Add‑on</a></div>
                    <div>• <a href="#" className="text-teal-600 hover:underline">Google Ads Settings</a></div>
                    <div>• <a href="#" className="text-teal-600 hover:underline">Meta/Facebook Ad Preferences</a></div>
                  </div>
                </div>
              </div>
            </div>

            {/* 7. Data Retention */}
            <div id="data-retention" className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Clock className="h-6 w-6 text-yellow-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">7. Data Retention</h2>
              </div>
              <p className="text-gray-700">
                We keep cookie‑derived data as long as necessary for the purposes described in this policy. Session cookies are deleted when you close your browser; persistent cookies are retained from 30 days to 24 months, depending on purpose, unless you delete them earlier.
              </p>
            </div>

            {/* 8. DNT & GPC */}
            <div id="dnt-gpc" className="bg-orange-50 border border-orange-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Eye className="h-6 w-6 text-orange-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">8. Do Not Track (DNT) & Global Privacy Control (GPC)</h2>
              </div>
              <p className="text-gray-700">
                Our website does not currently respond to DNT browser signals. However, we honor GPC signals where required by law (e.g., under CPRA) by treating them as opt‑outs for targeted advertising or "sale/sharing".
              </p>
            </div>

            {/* 9. Updates */}
            <div id="updates" className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-start mb-4">
                <Clock className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                <h2 className="text-2xl font-bold text-gray-800">9. Updates to This Policy</h2>
              </div>
              <p className="text-gray-700">
                We may update this Cookie Policy periodically to reflect changes in law, technology, or our practices. The "Last Updated" date at the top indicates the latest version.
              </p>
            </div>
          </div>

          {/* Contact Section */}
          <div id="contact" className="bg-gradient-to-r from-teal-600 to-green-600 text-white p-8 rounded-2xl mt-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-6">10. Contact Us</h2>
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