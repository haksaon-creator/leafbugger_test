import { useState, useEffect } from "react";
import { Menu, X, Settings, ShieldCheck } from "lucide-react";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  isAdminMode: boolean;
  setIsAdminMode: (admin: boolean) => void;
  activeSection: string;
}

export default function Header({ onNavigate, isAdminMode, setIsAdminMode, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "brand-story", label: "브랜드 스토리" },
    { id: "menu-section", label: "시그니처 메뉴" },
    { id: "revenue-structure", label: "수익 & 창업비용" },
    { id: "store-gallery", label: "매장 & 성공사례" },
    { id: "blog-reviews", label: "고객 후기" },
    { id: "inquiry-form", label: "가맹상담" },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header
      id="header-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-natural-bg/95 backdrop-blur-md shadow-sm border-b border-natural-secondary/40 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            id="brand-logo"
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => handleNavClick("hero")}
          >
            <div className="w-10 h-10 bg-natural-primary rounded-full flex items-center justify-center text-white font-bold italic shadow-md shadow-natural-primary/20 group-hover:scale-105 transition-transform">
              <span className="font-serif text-xl">L</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-lg tracking-wider text-natural-primary flex items-center">
                LEAP BURGER
                <span className="text-[9px] font-medium bg-natural-secondary/70 px-1.5 py-0.5 rounded ml-2 text-natural-muted">가맹본부</span>
              </span>
              <span className="text-[9px] text-natural-muted font-bold tracking-widest -mt-1">
                PREMIUM FRANCHISE
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav id="desktop-nav" className="hidden md:flex items-center space-x-3 lg:space-x-5 xl:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-btn-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`text-[13px] lg:text-[14px] xl:text-[15px] font-bold tracking-tight transition-all hover:text-natural-primary cursor-pointer whitespace-nowrap ${
                  activeSection === item.id
                    ? "text-natural-primary font-extrabold border-b-2 border-natural-primary pb-0.5"
                    : "text-natural-text/90"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div id="header-actions" className="hidden md:flex items-center space-x-2 xl:space-x-3">
            <button
              id="admin-toggle-btn"
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`hidden lg:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-[11px] xl:text-xs font-semibold tracking-tight transition-all cursor-pointer whitespace-nowrap ${
                isAdminMode
                  ? "bg-natural-light text-natural-primary border border-natural-secondary"
                  : "bg-natural-light text-natural-muted border border-natural-secondary/50 hover:bg-natural-secondary/30"
              }`}
            >
              {isAdminMode ? (
                <>
                  <ShieldCheck className="w-3.5 h-3.5 text-natural-primary" />
                  <span className="hidden xl:inline">본사 관리자 모드 On</span>
                  <span className="xl:hidden">관리자 On</span>
                </>
              ) : (
                <>
                  <Settings className="w-3.5 h-3.5" />
                  <span>본사 관리자</span>
                </>
              )}
            </button>
            <button
              id="header-cta-btn"
              onClick={() => handleNavClick("inquiry-form")}
              className="bg-natural-primary hover:bg-natural-primary-hover text-white font-bold text-[11px] lg:text-xs px-3 lg:px-5 xl:px-6 py-2 lg:py-2.5 rounded-full shadow-lg shadow-natural-primary/20 transition-all hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              창업 안내서 받기
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              id="mobile-admin-toggle"
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`p-1.5 rounded-lg border ${
                isAdminMode
                  ? "bg-natural-light text-natural-primary border-natural-secondary"
                  : "bg-natural-light text-natural-muted border-natural-secondary/50"
              }`}
              title="관리자 페이지"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-lg text-natural-text hover:bg-natural-light"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`md:hidden fixed inset-0 z-40 bg-natural-bg/95 backdrop-blur-md pt-20 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 space-y-4 flex flex-col h-full bg-natural-bg">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`mobile-nav-btn-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`text-lg font-bold tracking-tight text-left py-3.5 border-b border-natural-secondary/40 transition-colors ${
                activeSection === item.id ? "text-natural-primary" : "text-natural-text/90"
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 space-y-3">
            <button
              id="mobile-admin-drawer-toggle"
              onClick={() => {
                setIsAdminMode(!isAdminMode);
                setIsOpen(false);
              }}
              className={`w-full py-3 rounded-xl font-bold flex items-center justify-center space-x-2 border transition-all ${
                isAdminMode
                  ? "bg-natural-light text-natural-primary border-natural-secondary"
                  : "bg-natural-light text-natural-muted border-natural-secondary/50"
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-natural-primary" />
              <span>{isAdminMode ? "관리자 모드 종료" : "본사 관리자 대시보드"}</span>
            </button>
            <button
              id="mobile-drawer-cta"
              onClick={() => handleNavClick("inquiry-form")}
              className="w-full bg-natural-primary hover:bg-natural-primary-hover text-white font-bold py-3.5 rounded-full shadow-lg shadow-natural-primary/20 transition-all text-center block text-sm"
            >
              빠른 1:1 창업 상담 신청
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
