import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Trophy,
  FileText,
  GraduationCap,
  Plane,
  Target,
} from "lucide-react";
import { Link } from "wouter";
// Import your background images
import successStoriesImage from "@assets/1.png";
import visaServicesImage from "@assets/2.png";
import studyAbroadImage from "@assets/3.png";
import migrationServicesImage from "@assets/4.png";
import careerCounselingImage from "@assets/5.png";

const slides = [
  {
    id: 1,
    title: "Success Stories",
    description:
      "Join thousands of successful students who achieved their dreams with our guidance. From top universities to permanent residency - your success is our mission.",
    backgroundImage: successStoriesImage,
    //icon: "",
    primaryButton: "Read Stories",
    secondaryButton: "Share Your Story",
    badge: "Success Stories",
    primaryButtonLink: "/success-stories",
    secondaryButtonLink: "/success-stories",
  },
  {
    id: 2,
    title: "Visa Services",
    description:
      "Navigate complex visa processes with confidence. Our expert team ensures your student visa application is complete, accurate, and submitted on time.",
    backgroundImage: visaServicesImage,
    //icon: FileText,
    primaryButton: "Apply for Visa",
    secondaryButton: "Check Requirements",
    badge: "Visa Services",
    primaryButtonLink: "/migration-service",
    secondaryButtonLink: "/migration-service",
  },
  {
    id: 3,
    title: "Study Abroad",
    description:
      "Transform your future with world-class education. We guide you through university selection, applications, and visa processes for top destinations worldwide.",
    backgroundImage: studyAbroadImage,
    //icon: GraduationCap,
    primaryButton: "Start Your Journey",
    secondaryButton: "View Universities",
    badge: "Study Abroad",
    primaryButtonLink: "/study-destinations",
    secondaryButtonLink: "/study-destinations",
  },
  {
    id: 4,
    title: "Migration Services",
    description:
      "Make your dream of permanent residency a reality. We provide comprehensive migration services including skilled worker visas and family reunification programs.",
    backgroundImage: migrationServicesImage,
    //icon: Plane,
    primaryButton: "Start Migration",
    secondaryButton: "Eligibility Check",
    badge: "Migration Services",
    primaryButtonLink: "/migration-service",
    secondaryButtonLink: "/migration-service",
  },
  {
    id: 5,
    title: "Career Counseling",
    description:
      "Discover your perfect career path with personalized guidance. Our expert counselors help you choose the right course and university for your professional goals.",
    backgroundImage: careerCounselingImage,
    //icon: Target,
    primaryButton: "Book Consultation",
    secondaryButton: "Career Assessment",
    badge: "Career Counseling",
    primaryButtonLink: "/consultation",
    secondaryButtonLink: "/contact-fixed",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());

  // Preload images for faster loading with optimizations
  const preloadImage = useCallback(
    (src: string, index: number) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          setLoadedImages((prev) => new Set(Array.from(prev).concat(index)));
          resolve();
        };
        img.onerror = () => resolve(); // Still resolve to avoid blocking

        // Set loading hints for better performance
        img.decoding = "async";
        img.fetchPriority = index === currentSlide ? "high" : "low";
        img.src = src;
      });
    },
    [currentSlide],
  );

  // Preload current and next images
  useEffect(() => {
    const currentIndex = currentSlide;
    const nextIndex = (currentSlide + 1) % slides.length;

    // Preload current image immediately
    preloadImage(slides[currentIndex].backgroundImage, currentIndex);

    // Preload next image with slight delay
    setTimeout(() => {
      preloadImage(slides[nextIndex].backgroundImage, nextIndex);
    }, 100);
  }, [currentSlide, preloadImage]);

  // Preload all images on component mount for better performance
  useEffect(() => {
    slides.forEach((slide, index) => {
      // Add a small delay between preloads to avoid overwhelming the browser
      setTimeout(() => {
        preloadImage(slide.backgroundImage, index);
      }, index * 200);
    });
  }, [preloadImage]);

  // Auto-slide functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentSlideData = slides[currentSlide];
  //const IconComponent = currentSlideData.icon;

  return (
    <section
      className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] overflow-hidden"
      style={{ contain: "layout style paint" }}
    >
      {/* Background Image without blur */}
      {/* Loading placeholder for better perceived performance */}
      {!loadedImages.has(currentSlide) && (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-teal-100 to-cyan-100 animate-pulse z-0" />
      )}

      {/* Background Image with gradient overlay and loading optimization */}
      <div
        className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0 ${
          loadedImages.has(currentSlide)
            ? "transition-all duration-700 ease-out opacity-100"
            : "transition-all duration-300 ease-in opacity-0"
        }`}
        aria-hidden="true"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(45, 212, 191, 0.1) 0%, rgba(20, 184, 166, 0.1) 100%), url(${currentSlideData.backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat",
          willChange: "background-image, opacity", // Optimize for frequent changes
          transform: "translateZ(0)", // Force hardware acceleration
          backfaceVisibility: "hidden", // Optimize repainting
          perspective: "1000px", // Improve 3D transform performance
          imageRendering: "crisp-edges", // Improve image rendering
        }}
      />

      {/* Preload hidden images for next slides - optimized version */}
      {slides.map(
        (slide, index) =>
          index !== currentSlide && (
            <link
              key={index}
              rel="prefetch"
              href={slide.backgroundImage}
              as="image"
            />
          ),
      )}

      {/* Floating Book Consultation Button - Left Side - Fixed Position for Always Visible */}
      {/*<div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-50">
        <div className="bg-teal-600 hover:bg-teal-700 text-white px-3 py-6 rounded-full shadow-2xl transition-all duration-300 hover:scale-105  hover:animate-none font-semibold text-sm border-2 border-white/20 backdrop-blur-sm cursor-pointer group">
          <div className="writing-mode-vertical-rl text-orientation-mixed transform">
            <span className="whitespace-nowrap tracking-wider">
              Book Consultation
            </span>
          </div>
        </div>
      </div>*/}

      {/* Navigation Arrows */}
      {/*<button
        onClick={prevSlide}
        className="absolute left-10 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group"
      >
        <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
      </button>*/}

      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-all duration-300 group"
      >
        <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6 text-white group-hover:scale-110 transition-transform" />
      </button>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="text-left">
              {/* Badge */}
              <div className="inline-flex items-center px-3 sm:px-4 py-1 sm:py-2 bg-black/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-xs sm:text-sm font-medium mb-4 sm:mb-6">
                {/*<IconComponent className="h-4 w-4 mr-2" />*/}
                {currentSlideData.badge}
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-black mb-3 sm:mb-6 leading-tight">
                {currentSlideData.title}
              </h1>

              {/* Description */}
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-black/90 mb-4 sm:mb-8 leading-relaxed max-w-xl">
                {currentSlideData.description}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-8">
                <Link href={currentSlideData.primaryButtonLink}>
                  <Button className="w-full sm:w-auto bg-white text-black-600 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg font-semibold hover:bg-white/90 transition-all transform hover:scale-105 shadow-lg group">
                    {currentSlideData.primaryButton}
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>

                <Link href={currentSlideData.secondaryButtonLink}>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto bg-transparent border-2 border-white text-black px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg font-semibold hover:bg-white hover:text-teal-600 transition-all duration-300"
                  >
                    {currentSlideData.secondaryButton}
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right side - Character illustration area */}
            <div className="hidden lg:block">
              <div className="relative">
                {/* Animated floating elements */}
                <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-pulse"></div>
                <div className="absolute bottom-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse delay-1000"></div>

                {/* Character placeholder - matches your design */}
                {/*<div className="relative w-96 h-96 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                  <IconComponent className="w-24 h-24 text-white/80" />
                </div>*/}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dot Navigation */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-2 sm:space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Slide Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
        <div
          className="h-full bg-white transition-all duration-300 ease-linear"
          style={{
            width: `${((currentSlide + 1) / slides.length) * 100}%`,
          }}
        />
      </div>
    </section>
  );
}
