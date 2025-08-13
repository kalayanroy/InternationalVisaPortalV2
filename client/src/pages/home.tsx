import Header from "@/components/header";
import Hero from "@/components/hero";
import CountryCards from "@/components/country-cards";
import Services from "@/components/services";
import About from "@/components/about";
import Process from "@/components/process";
import Testimonials from "@/components/testimonials";
import FAQ from "@/components/faq-fixed";
import Contact from "@/components/contact-fixed";
import Footer from "@/components/footer";
import Universities from "@/components/universities";
import InquiryForm from "@/components/inquiry-form";
import StudyDestinations from "@/components/study-destinations";
import WhyChooseUs from "@/components/why-choose-us";
import StudentTestimonials from "@/components/student-testimonials";
import StudentsInstitutions from "@/components/students-institutions";
import InstitutionalPartners from "@/components/institutional-partners";
import OurServices from "@/components/our-services";
import FindPerfectMatch from "@/components/find-perfect-match";
import PartnersTestimonials from "@/components/partners-testimonials";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" }); // or "auto" for instant jump
  }, []);
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />

      {/* Find Perfect Match Section */}
      <div id="find-match">
        <FindPerfectMatch />
      </div>

      {/* Main Content Sections - Compact Professional Design */}
      <div id="inquiry">
        <InquiryForm />
      </div>

      <div id="study-destinations">
        <StudyDestinations />
      </div>

      <div id="why-choose-us">
        <WhyChooseUs />
      </div>

      <div id="student-testimonials">
        <StudentTestimonials />
      </div>

      <div id="partners-testimonials">
        <PartnersTestimonials />
      </div>

      {/*<div id="students-institutions">
        <StudentsInstitutions />
      </div>*/}

      <div id="institutional-partners">
        <InstitutionalPartners />
      </div>

      <div id="our-services">
        <OurServices />
      </div>
      {/*<div id="universities">
        <Universities />
      </div>
      <div id="services">
        <Services />
      </div>
      
      <div id="about">
        <About />
      </div>
      <Process />*/}
      {/*<div id="success-stories">
        <Testimonials />
      </div>
      <FAQ />*/}

      {/*<div id="consultation">
        <Contact />
      </div>*/}
      <Footer />
    </div>
  );
}
