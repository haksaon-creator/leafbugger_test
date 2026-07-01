import { useState, useEffect } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import BrandStorySection from "./components/BrandStorySection";
import MenuSection from "./components/MenuSection";
import RevenueSection from "./components/RevenueSection";
import GallerySection from "./components/GallerySection";
import ReviewsSection from "./components/ReviewsSection";
import InquirySection from "./components/InquirySection";
import AdminDashboard from "./components/AdminDashboard";
import Footer from "./components/Footer";
import { Sparkles, Eye, ShieldCheck, ArrowLeft } from "lucide-react";

export default function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    setIsAdminMode(false); // Switch to landing page if on admin dashboard
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(sectionId);
      }
    }, 150);
  };

  // Listen to scrolls to auto-update sticky active section
  useEffect(() => {
    if (isAdminMode) return;

    const sections = ["hero", "brand-story", "menu-section", "revenue-structure", "store-gallery", "blog-reviews", "inquiry-form"];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isAdminMode]);

  // Callback when a user successfully submits an inquiry on the landing page
  const handleInquirySubmitted = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-natural-bg font-sans text-natural-text antialiased selection:bg-natural-accent/30 selection:text-natural-text">
      
      {/* Sticky Premium Header */}
      <Header
        onNavigate={handleNavigate}
        isAdminMode={isAdminMode}
        setIsAdminMode={setIsAdminMode}
        activeSection={activeSection}
      />

      {/* Main Container */}
      {isAdminMode ? (
        /* Admin Dashboard Mode */
        <div className="relative">
          {/* Quick Info Alert Bar */}
          <div className="fixed top-[70px] left-0 right-0 z-40 bg-natural-primary text-white text-xs py-2 px-4 shadow-sm text-center font-bold flex items-center justify-center space-x-2">
            <ShieldCheck className="w-4 h-4 animate-pulse" />
            <span>본사 가맹사업본부 전용 인트라넷입니다. [접수 대기] 문서를 클릭해 조율 메모를 남겨보세요.</span>
            <button
              onClick={() => setIsAdminMode(false)}
              className="ml-4 bg-natural-dark hover:bg-black text-white px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-tight transition-colors flex items-center space-x-1 cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>메인화면 가기</span>
            </button>
          </div>
          
          <AdminDashboard onRefreshTrigger={refreshTrigger} />
        </div>
      ) : (
        /* Landing Page Mode */
        <main className="relative">
          {/* 1. Hero banner with customizable burger visual */}
          <HeroSection onNavigate={handleNavigate} />

          {/* 2. Brand USP and modular features */}
          <BrandStorySection />

          {/* New Section: Interactive Menu & Pricing Gallery */}
          <MenuSection />

          {/* 3. Franchise Investment Fees and Dynamic profit Calculator */}
          <RevenueSection />

          {/* 4. Beautiful gallery showcasing interior concepts and success stories */}
          <GallerySection />

          {/* 5. Naver Blog reviews + Instagram posts integration */}
          <ReviewsSection />

          {/* 6. Comprehensive Inquiry Registration / Reservation form */}
          <InquirySection onInquirySubmitted={handleInquirySubmitted} />

          {/* 7. Comprehensive footer detailing office details and support */}
          <Footer onNavigate={handleNavigate} />
        </main>
      )}

      {/* Quick floating Admin Helper Banner for demonstration / test review */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsAdminMode(!isAdminMode)}
          className={`flex items-center space-x-2 px-5 py-3 rounded-full text-xs font-extrabold shadow-2xl tracking-tight transition-all hover:scale-105 cursor-pointer ${
            isAdminMode
              ? "bg-natural-primary text-white shadow-natural-primary/30"
              : "bg-natural-dark text-white hover:bg-natural-primary shadow-natural-dark/30"
          }`}
        >
          {isAdminMode ? (
            <>
              <Eye className="w-4 h-4 text-natural-light" />
              <span>가맹 홈페이지 미리보기</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4 text-natural-accent" />
              <span>실시간 가맹 문의 관리하기 ({refreshTrigger > 0 ? `새 문의 +${refreshTrigger}` : "관리자 ERP"})</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}
