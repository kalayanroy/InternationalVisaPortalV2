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

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      
      {/* Main Content Sections with Professional Spacing */}
      <div className="space-y-24 md:space-y-32 lg:space-y-40">
        <div id="inquiry" className="pt-16 md:pt-20">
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
        
        <div id="students-institutions">
          <StudentsInstitutions />
        </div>
        
        <div id="institutional-partners">
          <InstitutionalPartners />
        </div>
        
        <div id="our-services" className="pb-16 md:pb-20">
          <OurServices />
        </div>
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
