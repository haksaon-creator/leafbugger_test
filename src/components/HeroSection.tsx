import { motion } from "motion/react";
import { ChevronRight, ShieldCheck, Award, TrendingUp } from "lucide-react";
import leafBurgerHero from "../assets/images/leaf_burger_promotion_poster_1782890113014.jpg";

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-natural-light via-natural-bg to-white pt-28 pb-16 overflow-hidden">
      {/* Background Graphic Elements with deep green/gold theme */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-natural-primary/5 rounded-b-[100px] -z-10" />
      <div className="absolute top-1/4 left-1/10 w-80 h-80 bg-natural-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-natural-accent/15 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-10">
        
        {/* Hero Header Area (Centered) */}
        <div className="space-y-6 max-w-3xl mx-auto">
          {/* Tag / Badge */}
          <div className="inline-flex items-center space-x-2 bg-natural-primary/10 border border-natural-primary/20 px-4 py-1.5 rounded-full text-natural-primary font-extrabold text-xs tracking-tight">
            <span className="w-2 h-2 bg-natural-accent rounded-full animate-ping" />
            <span>2026년 하반기 전국 선착순 10호점 한정 파격 가맹 혜택 제공 중!</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-natural-text tracking-tight leading-tight font-medium">
            자연을 담고, <span className="text-natural-primary font-serif-italic font-bold">수익을 실현하다.</span>
            <span className="block mt-1 text-xl sm:text-2xl font-sans font-bold text-natural-muted tracking-normal">
              100% 친환경 유기농 수제 버거 전문 브랜드 - 리프버거(LEAF BURGER)
            </span>
          </h1>

          <p className="text-sm sm:text-base text-natural-muted leading-relaxed font-normal max-w-2xl mx-auto">
            국내 유일의 수경재배 야채 수급 체인과 간편 원팩 조리 시스템을 완성했습니다. <br className="hidden sm:inline" />
            불황 속에서도 독보적인 마진율과 안정적인 일 평균 매출을 증명하는 리프버거 성공 창업 정보를 만나보세요.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              id="hero-primary-cta"
              onClick={() => onNavigate("inquiry-form")}
              className="w-full sm:w-auto bg-natural-primary hover:bg-natural-primary-hover text-white font-bold text-sm px-8 py-4 rounded-full shadow-lg shadow-natural-primary/30 transition-all hover:scale-[1.03] flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>가맹 문의 & 창업 상담 예약</span>
              <ChevronRight className="w-4 h-4 text-natural-accent" />
            </button>
            <button
              id="hero-secondary-cta"
              onClick={() => onNavigate("revenue-structure")}
              className="w-full sm:w-auto bg-white hover:bg-natural-light text-natural-text font-bold text-sm px-8 py-4 rounded-full border border-natural-secondary/80 shadow-sm transition-all flex items-center justify-center space-x-2 cursor-pointer hover:border-natural-primary"
            >
              <span>실시간 수익 시뮬레이터</span>
            </button>
          </div>
        </div>

        {/* Brand Official Promotional Poster - Centered Showcase directly below Title */}
        <div className="max-w-4xl mx-auto relative group" id="hero-poster-showcase">
          {/* Elegant gold/green glowing backdrop shadow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-natural-primary via-natural-accent to-natural-primary rounded-[32px] blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
          
          <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] border-4 border-natural-primary bg-natural-primary/95 p-2 sm:p-3 shadow-2xl transition-all duration-500 hover:scale-[1.005]">
            {/* Visual border and gold corner brackets */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-natural-accent" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-natural-accent" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-natural-accent" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-natural-accent" />
            
            <img
              src={leafBurgerHero}
              alt="리프버거 공식 브랜드 포스터"
              className="w-full h-auto block rounded-[18px] sm:rounded-[24px]"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Banner bottom tag */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-natural-accent text-natural-dark px-4 sm:px-6 py-1.5 rounded-full text-[10px] sm:text-xs font-black tracking-wider uppercase shadow-md border border-natural-primary/30 flex items-center space-x-2">
            <span className="w-1.5 h-1.5 rounded-full bg-natural-primary animate-pulse" />
            <span>LEAF BURGER OFFICIAL GRAND PROMOTION POSTER</span>
          </div>
        </div>

        {/* Quick Stats Grid (Below Poster) */}
        <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-4 max-w-3xl mx-auto w-full">
          <div className="bg-white p-4 sm:p-5 rounded-[24px] border border-natural-secondary/60 shadow-md text-center hover:border-natural-primary/50 transition-colors">
            <div className="text-natural-primary flex justify-center mb-1.5">
              <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-natural-accent" />
            </div>
            <div className="font-display font-black text-xl sm:text-3xl text-natural-primary">27.5%</div>
            <div className="text-[10px] sm:text-xs text-natural-muted font-bold mt-1">평균 매출 순이익률</div>
          </div>
          <div className="bg-white p-4 sm:p-5 rounded-[24px] border border-natural-secondary/60 shadow-md text-center hover:border-natural-primary/50 transition-colors">
            <div className="text-natural-primary flex justify-center mb-1.5">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-natural-accent" />
            </div>
            <div className="font-display font-black text-xl sm:text-3xl text-natural-primary">7일</div>
            <div className="text-[10px] sm:text-xs text-natural-muted font-bold mt-1">완전 조리 시스템 마스터</div>
          </div>
          <div className="bg-white p-4 sm:p-5 rounded-[24px] border border-natural-secondary/60 shadow-md text-center hover:border-natural-primary/50 transition-colors">
            <div className="text-natural-primary flex justify-center mb-1.5">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-natural-accent" />
            </div>
            <div className="font-display font-black text-xl sm:text-3xl text-natural-primary">1.8억</div>
            <div className="text-[10px] sm:text-xs text-natural-muted font-bold mt-1">연평균 기대 가맹 순익</div>
          </div>
        </div>

      </div>
    </section>
  );
}
