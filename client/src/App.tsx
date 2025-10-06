import { FaCalendarCheck } from "react-icons/fa"; // React Icons ব্যবহার করছি
import React, { useState } from "react";
import {
  BookOpen,
  FileText,
  BarChart3,
  GraduationCap,
  Search,
  Trophy,
  Download,
  ExternalLink,
  Star,
  Globe,
  Users,
  Award,
  Calendar,
  Clock,
  CheckCircle,
  ArrowRight,
  Filter,
  BookMarked,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { initializeAuth } from "@/utils/tokenHandler";
import Home from "@/pages/home";
import Universities from "@/pages/universities";
import Services from "@/pages/services";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import OurOffice from "@/pages/our-office";
import OurTeams from "@/pages/our-teams";
import FAQs from "@/pages/faqs";
import Resources from "@/pages/resources";
import Events from "@/pages/events";
import SuccessStories from "@/pages/success-stories";
import Consultation from "@/pages/consultation";
import USAUniversities from "@/pages/usa-university";
import UKUniversities from "@/pages/uk-university";
import CanadaUniversities from "@/pages/canada-university";
import AustraliaUniversities from "@/pages/australia-universities";
import GermanyUniversities from "@/pages/germany-universities";
import SingaporeUniversities from "@/pages/singapore-universities";
import HarvardUniversity from "@/pages/harvard-university";
import UniversityDetail from "@/pages/university-detail";
import CountryUniversities from "@/pages/country-universities";
import NotFound from "@/pages/not-found";
import Login from "@/pages/login";
import Register from "@/pages/register";
import AdminDashboard from "@/pages/admin-dashboard";
import UserDashboard from "@/pages/user-dashboard";
import StudentPortal from "@/pages/student-portal";
import StudentPortalView from "@/pages/student-portal-view";
import StudentApplication from "@/pages/student-application";
import AddUniversity from "@/pages/add-university";
import AttachmentSystem from "@/pages/attachment-system";
import FindCourse from "@/pages/find-course";
import FindCourses from "@/pages/find-courses";
import SOPGenerator from "@/pages/sop-generator";
import MigrationService from "@/pages/migration-service";
import MigrationServiceDetails from "@/pages/migration-service-details";
import EnglishTestBook from "@/pages/english-test-book";
import EnglishTestBookingDetails from "@/pages/english-test-booking-details";
import Countries from "@/pages/countries";
import DemoNavigation from "@/pages/demonavigation";
import AllCountries from "@/pages/all-countries";
import StudyDestinations from "@/pages/study-destinations";
import StudentInformation from "@/pages/student-information";
import Insurance from "@/pages/insurance";
import ETicketing from "@/pages/e-ticketing";
import CoursesUniversity from "@/pages/courses-university";
import CourseDetails from "@/pages/course-details";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsConditions from "@/pages/terms-conditions";
import CookiePolicy from "@/pages/cookie-policy";
import NewCountry from "@/pages/new-country";
import MissionVision from "@/pages/mission-vision";
import EmployerNominationScheme from "@/pages/employer-nomination-scheme";
import SkillsInDemandVisa from "@/pages/skills-in-demand-visa";
import TrainingVisa from "@/pages/training-visa";
import CustomN8NChat from "@/components/CustomN8NChat";
import ZapierChat from "@/components/ZapierChat";
function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/universities" component={Universities} />
      <Route path="/services" component={Services} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/contact-fixed" component={Contact} />
      <Route path="/our-office" component={OurOffice} />
      <Route path="/our-teams" component={OurTeams} />
      <Route path="/faqs" component={FAQs} />
      <Route path="/resources" component={Resources} />
      <Route path="/events" component={Events} />
      <Route path="/success-stories" component={SuccessStories} />
      <Route path="/consultation" component={Consultation} />
      <Route path="/usa-university" component={USAUniversities} />
      <Route path="/uk-universities" component={UKUniversities} />
      <Route path="/uk-university" component={UKUniversities} />
      <Route path="/canada-university" component={CanadaUniversities} />
      <Route path="/australia-universities" component={AustraliaUniversities} />
      <Route path="/germany-universities" component={GermanyUniversities} />
      <Route path="/singapore-universities" component={SingaporeUniversities} />
      <Route path="/harvard-university" component={HarvardUniversity} />
      <Route path="/university/:id" component={UniversityDetail} />
      <Route path="/country/:country" component={CountryUniversities} />
      <Route
        path="/china-universities"
        component={() => <CountryUniversities />}
      />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/admin-dashboard" component={AdminDashboard} />
      <Route
        path="/admin/student-portal/:studentId"
        component={StudentPortal}
      />
      <Route
        path="/admin/student-portal-view/:studentId"
        component={StudentPortalView}
      />
      <Route path="/user-dashboard" component={UserDashboard} />
      <Route path="/student-application" component={StudentApplication} />
      <Route path="/add-university" component={AddUniversity} />
      <Route path="/attachment-system" component={AttachmentSystem} />
      <Route path="/find-course" component={FindCourse} />
      <Route path="/find-courses" component={FindCourses} />
      <Route path="/courses" component={FindCourse} />
      <Route path="/courses/:level" component={FindCourse} />
      <Route path="/sop-generator" component={SOPGenerator} />
      <Route path="/migration-service" component={MigrationService} />
      <Route
        path="/migration-service/:serviceType"
        component={MigrationServiceDetails}
      />

      <Route path="/english-test-book" component={EnglishTestBook} />
      <Route
        path="/english-test-book/:testType"
        component={EnglishTestBookingDetails}
      />
      <Route path="/countries" component={Countries} />
      <Route path="/all-countries" component={AllCountries} />
      <Route path="/study-destinations" component={StudyDestinations} />
      <Route path="/new-country/:id" component={NewCountry} />
      <Route path="/student-information" component={StudentInformation} />
      <Route path="/insurance" component={Insurance} />
      <Route path="/e-ticketing" component={ETicketing} />
      <Route
        path="/courses/university/:university"
        component={CoursesUniversity}
      />
      <Route path="/courses/details/:course" component={CourseDetails} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-conditions" component={TermsConditions} />
      <Route path="/cookie-policy" component={CookiePolicy} />
      <Route path="/country/:country" component={CountryUniversities} />
      <Route
        path="/china-universities"
        component={() => <CountryUniversities />}
      />
      <Route path="/demonavigation" component={DemoNavigation} />
      <Route path="/mission-vision" component={MissionVision} />
      <Route path="/employer-nomination-scheme" component={EmployerNominationScheme} />
      <Route path="/skills-in-demand-visa" component={SkillsInDemandVisa} />
      <Route path="/subclass-482" component={SkillsInDemandVisa} />
      <Route path="/training-visa" component={TrainingVisa} />
      <Route path="/subclass-407" component={TrainingVisa} />
      <Route component={NotFound} />
    </Switch>
  );
}

function FloatingButton() {
  const [location, setLocation] = useLocation();

  const handleClick = () => {
    setLocation("/student-application");
  };
  // user-dashboard এ button hide করা
  const hideButton =
    location === "/user-dashboard" || location === "/admin-dashboard";

  return (
    <>
      {/* Desktop view: left vertical */}
      <div className="hidden sm:flex fixed left-2 top-1/2 transform -translate-y-1/2 z-50">
        {!hideButton && (
          <div
            onClick={handleClick}
            className="bg-teal-600 hover:bg-teal-700 text-white
          px-2 py-6 rounded-full shadow-2xl transition-all duration-300 hover:scale-105
          font-semibold text-sm border-2 border-white/20 backdrop-blur-sm cursor-pointer group"
          >
            <div className="writing-mode-vertical-rl text-orientation-mixed transform">
              <span className="whitespace-nowrap tracking-wider">
                Book Consultation
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Mobile view: bottom-right */}
      <div className="fixed bottom-[140px] right-4 z-50 sm:hidden">
        {!hideButton && (
          <button
            onClick={handleClick}
            className="bg-teal-600 hover:bg-teal-700 text-white
          px-4 py-4 rounded-full shadow-2xl transition-all duration-300
          font-semibold text-sm border-2 border-white/20 backdrop-blur-sm cursor-pointer flex items-center space-x-2"
          >
            <BookOpen className="w-6 h-6" /> {/* Icon */}
          </button>
        )}
      </div>
    </>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [location, setLocation] = useLocation();
  // user-dashboard এ button hide করা
  const hideButton =
    location === "/user-dashboard" || location === "/admin-dashboard";
  useEffect(() => {
    // Handle OAuth callback token (only redirect if it's a fresh OAuth callback)
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get("token");

    if (tokenFromUrl) {
      // This is a fresh OAuth callback, handle it
      const authData = initializeAuth();
      if (authData?.token) {
        // Token is already stored in localStorage by initializeAuth
        if (authData.isAdmin) {
          // Redirect to admin dashboard
          window.location.href = "/admin-dashboard";
        } else {
          window.location.href = "/user-dashboard";
        }
      }
    } else {
      // Just check for existing token without redirecting
      initializeAuth();
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <FloatingButton />
        {!hideButton && <ZapierChat />}
        {!hideButton && <CustomN8NChat />}
        {/* Custom n8n chatbot with Alex */}
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
