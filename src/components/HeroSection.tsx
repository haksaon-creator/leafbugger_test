import { motion } from "motion/react";
import { ChevronRight, ShieldCheck, Award, TrendingUp } from "lucide-react";
import leafBurgerHero from "../assets/images/leaf_burger_hero_1782875366888.jpg";

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-natural-bg pt-24 overflow-hidden">
      {/* Background Graphic Elements */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-natural-secondary/20 rounded-l-[120px] -z-10 hidden lg:block" />
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-natural-accent/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-natural-secondary/20 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Tag / Badge */}
            <div className="inline-flex items-center space-x-2 bg-natural-light border border-natural-secondary px-3.5 py-1.5 rounded-full text-natural-muted font-bold text-xs tracking-tight">
              <span className="w-1.5 h-1.5 bg-natural-primary rounded-full animate-ping" />
              <span>2026년 하반기 전국 선착순 10호점 한정 파격 혜택 제공 중!</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6.5xl font-serif text-natural-text tracking-tight leading-none font-medium">
              자연을 담고, <br className="hidden sm:inline" />
              <span className="text-natural-primary inline-block mt-2 font-serif-italic font-bold">수익을 실현하다.</span>
            </h1>

            <p className="text-base sm:text-lg text-natural-muted max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              100% 친환경 유기농 수제 버거 전문점 <strong className="text-natural-text font-bold">리프버거(LEAF BURGER)</strong>와 함께 안정적이고 지속 가능한 프리미엄 외식업 성공 스토리를 시작해 보세요.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                id="hero-primary-cta"
                onClick={() => onNavigate("inquiry-form")}
                className="w-full sm:w-auto bg-natural-primary hover:bg-natural-primary-hover text-white font-bold text-sm px-8 py-4 rounded-full shadow-lg shadow-natural-primary/20 transition-all hover:scale-[1.03] flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>가맹 문의 & 창업 상담 예약</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                id="hero-secondary-cta"
                onClick={() => onNavigate("revenue-structure")}
                className="w-full sm:w-auto bg-white hover:bg-natural-light text-natural-text font-bold text-sm px-8 py-4 rounded-full border border-natural-secondary shadow-sm transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>수익 분석 시뮬레이터</span>
              </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-6 max-w-lg mx-auto lg:mx-0">
              <div className="bg-white p-4 rounded-[24px] border border-natural-secondary/50 shadow-sm text-center">
                <div className="text-natural-primary flex justify-center mb-1">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="font-display font-extrabold text-xl sm:text-2xl text-natural-text">27.5%</div>
                <div className="text-[11px] text-natural-muted font-medium">평균 순이익률</div>
              </div>
              <div className="bg-white p-4 rounded-[24px] border border-natural-secondary/50 shadow-sm text-center">
                <div className="text-natural-primary flex justify-center mb-1">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="font-display font-extrabold text-xl sm:text-2xl text-natural-text">7일</div>
                <div className="text-[11px] text-natural-muted font-medium">완전 조리 마스터</div>
              </div>
              <div className="bg-white p-4 rounded-[24px] border border-natural-secondary/50 shadow-sm text-center">
                <div className="text-natural-primary flex justify-center mb-1">
                  <Award className="w-5 h-5" />
                </div>
                <div className="font-display font-extrabold text-xl sm:text-2xl text-natural-text">1.8억</div>
                <div className="text-[11px] text-natural-muted font-medium">연평균 기대 순익</div>
              </div>
            </div>
          </div>

          {/* Hero Right Image */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-full max-w-md lg:max-w-none">
              {/* Decorative Circle Backdrops */}
              <div className="absolute -inset-1 bg-gradient-to-r from-natural-primary to-natural-accent rounded-[32px] blur opacity-15 -z-10 animate-pulse" />
              
              {/* Premium Burger Image */}
              <div className="overflow-hidden rounded-[32px] border-8 border-white shadow-2xl shadow-natural-primary/10 hover:scale-[1.02] transition-transform duration-500">
                <img
                  src={leafBurgerHero}
                  alt="리프버거 대표 메뉴 시그니처 아보카도 유기농 수제 버거"
                  className="w-full h-auto object-cover object-center aspect-video sm:aspect-square"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-natural-dark text-white p-4 rounded-[24px] shadow-xl flex items-center space-x-3 max-w-[200px]">
                <div className="w-8 h-8 bg-natural-accent rounded-lg flex items-center justify-center text-natural-dark font-extrabold">
                  ★
                </div>
                <div>
                  <div className="text-[11px] text-natural-secondary font-medium">브랜드 평판</div>
                  <div className="text-xs font-bold text-white">수제버거 부문 최우수</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
