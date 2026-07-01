import { Leaf, Award, CheckCircle, Zap, BadgePercent } from "lucide-react";

export default function BrandStorySection() {
  const brandUSPs = [
    {
      icon: <Leaf className="w-6 h-6 text-natural-primary group-hover:text-white transition-colors" />,
      title: "100% 수경재배 유기농 채소",
      desc: "매일 아침 농장 직송으로 배송되는 신선한 야채만을 고집하여 고객에게 건강하고 청량한 자연의 맛을 선사합니다."
    },
    {
      icon: <BadgePercent className="w-6 h-6 text-natural-primary group-hover:text-white transition-colors" />,
      title: "업계 최저 수준 원가율 (30%)",
      desc: "본사의 전국 통합 물류 네트워킹과 공동 사입 시스템을 통해 마진을 극대화하고 프리미엄 버거 시장의 원가 효율을 달성했습니다."
    },
    {
      icon: <Zap className="w-6 h-6 text-natural-primary group-hover:text-white transition-colors" />,
      title: "원팩 간편 조리 (7일 교육 마스터)",
      desc: "전문 주방장이 필요 없습니다. 패티, 번, 자체 소스까지 규격화된 원팩(One-pack)으로 제공되어 인건비를 아끼고 균일한 맛을 냅니다."
    },
    {
      icon: <Award className="w-6 h-6 text-natural-primary group-hover:text-white transition-colors" />,
      title: "에코-프렌들리 생분해 패키지",
      desc: "환경을 보호하는 생분해 밀짚 펄프 박스와 종이 빨대, 친환경 잉크 패키지를 전 가맹점에 무상 공급하여 ESG 브랜드 평판을 리드합니다."
    }
  ];

  return (
    <section id="brand-story" className="py-20 md:py-28 bg-natural-bg border-b border-natural-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-natural-primary font-bold text-xs tracking-widest uppercase">WHY LEAF BURGER</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-natural-text tracking-tight font-medium">
            외식업 불황 속에서도 <br className="sm:hidden" />
            <span className="text-natural-primary font-serif-italic font-bold">리프버거</span>가 독보적인 이유
          </h2>
          <p className="text-sm sm:text-base text-natural-muted max-w-2xl mx-auto leading-relaxed">
            단순히 유행하는 프랜차이즈가 아닙니다. 웰빙 라이프스타일 트렌드에 최적화된 높은 단가와 안정적인 수익 모델을 보유한 검증된 수제 버거 브랜드입니다.
          </p>
        </div>

        {/* USP Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {brandUSPs.map((usp, idx) => (
            <div 
              key={idx} 
              className="bg-white hover:bg-natural-light p-8 rounded-[32px] border border-natural-secondary/60 transition-all duration-300 hover:scale-[1.03] group hover:border-natural-primary"
            >
              <div className="w-12 h-12 bg-natural-light rounded-full flex items-center justify-center shadow-sm group-hover:bg-natural-primary group-hover:text-white transition-all text-natural-primary mb-6">
                {usp.icon}
              </div>
              <h3 className="font-bold text-lg text-natural-text group-hover:text-natural-primary transition-colors mb-3">
                {usp.title}
              </h3>
              <p className="text-xs sm:text-sm text-natural-muted leading-relaxed">
                {usp.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Brand visual showcase block */}
        <div className="mt-20 bg-natural-dark text-white rounded-[32px] p-8 sm:p-12 md:p-16 relative overflow-hidden shadow-2xl">
          {/* Subtle eco design accents */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-natural-primary/10 rounded-full blur-3xl opacity-40 -z-0" />
          <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-natural-muted/20 rounded-full blur-3xl opacity-40 -z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="space-y-6">
              <span className="text-natural-accent font-bold text-xs tracking-wider uppercase">SAFE & HEALTHY BRAND</span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight leading-tight">
                주방 운영에 혁신을 더하다, <br />
                스마트 간편 키친 시스템
              </h3>
              <p className="text-sm text-natural-secondary leading-relaxed font-normal">
                기존 개인 수제버거 매장의 큰 약점은 조리의 일관성 부족과 비싼 주방 인력이었습니다. 리프버거는 다년간의 가맹점 노하우를 녹여 전 제품 원팩화 조리 공정을 완성했습니다.
              </p>
              
              <ul className="space-y-3.5 pt-2">
                {[
                  "전문 조리사 자격증 불필요 - 알바생도 30분 만에 마스터",
                  "주방 닥트 및 연기 배출량 50% 절감으로 소형 상가 입점 용이",
                  "식재료 폐기율 1.5% 미만 설계로 가맹점 마진 완벽 보전",
                  "자동 패티 그릴 가동으로 화상 및 주방 안전 위험 전무"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2.5 text-xs sm:text-sm text-natural-light">
                    <CheckCircle className="w-5 h-5 text-natural-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-[24px] p-6 sm:p-8 space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h4 className="font-bold text-lg text-natural-accent">리프버거만의 독보적인 3無 정책</h4>
                <p className="text-xs text-natural-secondary/70 mt-1">예비 가맹점주님의 든든한 동반자가 되어드립니다.</p>
              </div>

              <div className="space-y-5">
                <div className="flex space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-natural-primary/80 flex items-center justify-center font-display font-black text-natural-accent text-xs shrink-0">1</div>
                  <div>
                    <h5 className="font-bold text-sm text-white">가맹비 & 교육비 전액 한정 할인</h5>
                    <p className="text-xs text-natural-secondary mt-1">신규 선착순 가맹 계약자에 한해 가맹비 및 교육비 최대 1,500만원 면제 지원을 제공합니다.</p>
                  </div>
                </div>

                <div className="flex space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-natural-primary/80 flex items-center justify-center font-display font-black text-natural-accent text-xs shrink-0">2</div>
                  <div>
                    <h5 className="font-bold text-sm text-white">불필요한 인테리어 강제 제재 없음</h5>
                    <p className="text-xs text-natural-secondary mt-1">리뉴얼 강요를 절대 하지 않으며 가맹 점주님이 개별 시공 가능하도록 모든 도면을 오픈합니다.</p>
                  </div>
                </div>

                <div className="flex space-x-3.5">
                  <div className="w-8 h-8 rounded-full bg-natural-primary/80 flex items-center justify-center font-display font-black text-natural-accent text-xs shrink-0">3</div>
                  <div>
                    <h5 className="font-bold text-sm text-white">로열티 고정 정액제 도입</h5>
                    <p className="text-xs text-natural-secondary mt-1">매출이 오를수록 억울해지는 매출 비례제 로열티 대신 합리적인 정액형 로열티를 책정했습니다.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
