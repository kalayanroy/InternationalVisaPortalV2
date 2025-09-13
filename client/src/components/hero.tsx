import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

// Import your background images
import successStoriesImage from "@assets/Success-Stories.jpg";
import visaServicesImage from "@assets/Visa-Services-1.jpg";
import studyAbroadImage from "@assets/Study-Abroad.jpg";
import migrationServicesImage from "@assets/Migration-Services.jpg";
import careerCounselingImage from "@assets/Career-Counselling.jpg";

import mobileScreen from "@assets/Success_stories512.jpg";
import mobileScreen2 from "@assets/Visa_Services512.jpg";
import mobileScreen3 from "@assets/Study_Abroad512.jpg";
import mobileScreen4 from "@assets/Migration_Services512.jpg";
import mobileScreen5 from "@assets/Career_Counselling512.jpg";

const slides = [
  {
    id: 1,
    title: "Success Stories",
    description:
      "Join thousands of successful students who achieved their dreams with our guidance. From top universities to permanent residency - your success is our mission.",
    shortDescription:
      "Thousands of students achieved their dreams with our guidance.",
    backgroundImage: successStoriesImage,
    primaryButton: "Read Stories",
    secondaryButton: "Share Your Story",
    badge: "Success Stories",
    primaryButtonLink: "/success-stories",
    secondaryButtonLink: "/success-stories",
    mobileScreenImage: mobileScreen,
  },
  {
    id: 2,
    title: "Visa Services",
    description:
      "Navigate complex visa processes with confidence. Our expert team ensures your student visa application is complete, accurate, and submitted on time.",
    shortDescription:
      "Confidently handle your student visa with our expert team.",
    backgroundImage: visaServicesImage,
    primaryButton: "Apply for Visa",
    secondaryButton: "Check Requirements",
    badge: "Visa Services",
    primaryButtonLink: "/migration-service",
    secondaryButtonLink: "/migration-service",
    mobileScreenImage: mobileScreen2,
  },
  {
    id: 3,
    title: "Study Abroad",
    description:
      "Transform your future with world-class education. We guide you through university selection, applications, and visa processes for top destinations worldwide.",
    shortDescription:
      "Your guide to top universities and study destinations worldwide.",
    backgroundImage: studyAbroadImage,
    primaryButton: "Start Your Journey",
    secondaryButton: "View Universities",
    badge: "Study Abroad",
    primaryButtonLink: "/study-destinations",
    secondaryButtonLink: "/study-destinations",
    mobileScreenImage: mobileScreen3,
  },
  {
    id: 4,
    title: "Migration Services",
    description:
      "Make your dream of permanent residency a reality. We provide comprehensive migration services including skilled worker visas and family reunification programs.",
    shortDescription:
      "Helping you achieve permanent residency with expert guidance.",
    backgroundImage: migrationServicesImage,
    primaryButton: "Start Migration",
    secondaryButton: "Eligibility Check",
    badge: "Migration Services",
    primaryButtonLink: "/migration-service",
    secondaryButtonLink: "/migration-service",
    mobileScreenImage: mobileScreen4,
  },
  {
    id: 5,
    title: "Career Counseling",
    description:
      "Discover your perfect career path with personalized guidance. Our expert counselors help you choose the right course and university for your professional goals.",
    shortDescription:
      "Personalized guidance to help you choose the right career path.",
    backgroundImage: careerCounselingImage,
    primaryButton: "Book Consultation",
    secondaryButton: "Career Assessment",
    badge: "Career Counseling",
    primaryButtonLink: "/consultation",
    secondaryButtonLink: "/contact-fixed",
    mobileScreenImage: mobileScreen5,
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile view
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Preload image
  const preloadImage = useCallback(
    (src: string, index: number) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          setLoadedImages((prev) => new Set(Array.from(prev).concat(index)));
          resolve();
        };
        img.onerror = () => resolve();
        img.decoding = "async";
        img.fetchPriority = index === currentSlide ? "high" : "low";
        img.src = src;
      });
    },
    [currentSlide],
  );

  // Preload current + next image
  useEffect(() => {
    const currentIndex = currentSlide;
    const nextIndex = (currentSlide + 1) % slides.length;

    preloadImage(slides[currentIndex].backgroundImage, currentIndex);

    setTimeout(() => {
      preloadImage(slides[nextIndex].backgroundImage, nextIndex);
    }, 100);
  }, [currentSlide, preloadImage]);

  // Preload all on mount
  useEffect(() => {
    slides.forEach((slide, index) => {
      setTimeout(() => {
        preloadImage(slide.backgroundImage, index);
      }, index * 200);
    });
  }, [preloadImage]);

  // Auto slide
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <section
      className="relative h-[40vh] md:h-[70vh] overflow-hidden mt-8"
      style={{ contain: "layout style paint" }}
    >
      {/* Loading placeholder */}
      {!loadedImages.has(currentSlide) && (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-teal-100 to-cyan-100 animate-pulse z-0" />
      )}

      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full z-0">
        <div className="w-full h-full aspect-video">
          <img
            src={
              isMobile && currentSlideData.mobileScreenImage
                ? currentSlideData.mobileScreenImage
                : currentSlideData.backgroundImage
            }
            alt={currentSlideData.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Prefetch other images */}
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

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-left">
              {/* Badge */}
              <div className="inline-flex items-center px-3 py-1 sm:px-4 sm:py-2 bg-black/20 backdrop-blur-sm border border-white/30 rounded-full text-white text-xs sm:text-sm font-medium mb-4 sm:mb-6">
                {currentSlideData.badge}
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-black mb-4 sm:mb-6 leading-tight">
                {currentSlideData.title}
              </h1>

              {/* Description (short on mobile) */}
              {/* Description */}
              <p className="hidden sm:block text-sm sm:text-base md:text-lg lg:text-xl text-black/90 mb-6 sm:mb-8 leading-relaxed max-w-xl">
                {currentSlideData.description}
              </p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-8">
                <Link href={currentSlideData.primaryButtonLink}>
                  <Button className="bg-white text-black px-5 py-3 sm:px-8 sm:py-4 text-sm sm:text-lg font-semibold hover:bg-white/90 transition-all transform hover:scale-105 shadow-lg group">
                    {currentSlideData.primaryButton}
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>

                <Link href={currentSlideData.secondaryButtonLink}>
                  <Button
                    variant="outline"
                    className="bg-transparent border-2 border-white text-black px-5 py-3 sm:px-8 sm:py-4 text-sm sm:text-lg font-semibold hover:bg-white hover:text-teal-600 transition-all duration-300"
                  >
                    {currentSlideData.secondaryButton}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dots */}
      {/*<div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20">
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
      </div>*/}

      {/* Progress Bar */}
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
