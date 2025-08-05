import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, Globe, University } from "lucide-react";
import SearchInterface from "@/components/search-interface";

import websiteCover from "@assets/WebsiteCover.jpg";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(30, 41, 59, 0.7) 50%, rgba(255, 215, 0, 0.1) 100%), url(${websiteCover})`,
          }}
        />

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gold/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-gold/5 rounded-full blur-2xl animate-pulse delay-1000"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-gold/10 border border-gold/20 rounded-full text-gold text-sm text-white font-medium mb-8">
              <Award className="h-4 w-4 mr-2" />
              Premium Education Consultancy Since 2015
            </div>

            <h1 className="text-4xl lg:text-6xl font-playfair font-bold text-white mb-6 leading-tight">
              Find Your Dream
              <span className="block text-gold">University</span>
            </h1>

            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
              Discover world-class education opportunities across the globe.
              From prestigious universities to affordable programs, we'll help
              you find the perfect match.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16 justify-center">
              <Button
                onClick={() => scrollToSection("consultation")}
                className="bg-gradient-gold text-white px-8 py-4 text-lg font-semibold hover:opacity-90 transition-all transform hover:scale-105 luxury-shadow group"
              >
                Book Consultation
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={() => scrollToSection("universities")}
                variant="outline"
                className="bg-transparent border-2 border-[#ffc105] text-[#ffc105] px-8 py-4 text-lg font-semibold hover:bg-[#ffc105] hover:text-white transition-all duration-300"
              >
                Explore Universities
              </Button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-gold mr-2" />
                  <div className="text-3xl font-playfair font-bold text-white">
                    8700+
                  </div>
                </div>
                <div className="text-white/70 text-sm">Success Stories</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-6 w-6 text-gold mr-2" />
                  <div className="text-3xl font-playfair font-bold text-white">
                    95%
                  </div>
                </div>
                <div className="text-white/70 text-sm">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <University className="h-6 w-6 text-gold mr-2" />
                  <div className="text-3xl font-playfair font-bold text-white">
                    500+
                  </div>
                </div>
                <div className="text-white/70 text-sm">Universities</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Globe className="h-6 w-6 text-gold mr-2" />
                  <div className="text-3xl font-playfair font-bold text-white">
                    18+
                  </div>
                </div>
                <div className="text-white/70 text-sm">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Interface Section */}
      <section className="relative bg-gray-50 pt-16 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchInterface />
        </div>
      </section>
    </>
  );
}