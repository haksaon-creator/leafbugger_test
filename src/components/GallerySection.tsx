import { useState } from "react";
import { successStories } from "../data";
import { ArrowUpRight, Award, MapPin, Store, Quote, Landmark, Users2, Clock, RotateCw, TrendingUp } from "lucide-react";
import leafBurgerInterior from "../assets/images/leaf_burger_interior_1782875380157.jpg";
import crowdedStoreQueue from "../assets/images/korean_crowded_store_queue_1782885158625.jpg";
import busyInteriorDining from "../assets/images/korean_busy_interior_dining_1782885243668.jpg";

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<'rush' | 'interior' | 'success'>('rush');

  const rushImages = [
    {
      src: crowdedStoreQueue,
      title: "매장 밖까지 길게 늘어선 대기 행렬",
      tag: "실시간 대기 행렬",
      desc: "탄탄한 제품력과 오픈 전 본사 주도의 선제적 SNS 로컬 마케팅을 통해, 개설하는 전 가맹점마다 오픈 당일부터 웨이팅 라인을 성공적으로 안착시키고 있습니다.",
      stats: "평균 대기 시간 15~20분"
    },
    {
      src: busyInteriorDining,
      title: "피크 타임 빈자리 없이 만석을 이룬 홀 전경",
      tag: "만석 홀 분위기",
      desc: "자연친화적이면서도 트렌디한 디자인의 홀은 늘 활기찬 만석 상태를 유지합니다. 주방 조리 자동화와 간결한 패스트 캐주얼 서빙 동선 설계로 빠른 회전을 실현합니다.",
      stats: "테이블 회전율 평균 6.5회"
    }
  ];

  const rushStats = [
    {
      icon: Users2,
      label: "가맹점 평균 일일 방문객",
      value: "280명 이상",
      desc: "홀 식사 및 포장 고객의 지속적인 방문으로 비수기 없는 상시 활성화된 매장 분위기 구현"
    },
    {
      icon: RotateCw,
      label: "피크 시간 회전율",
      value: "일 최고 7.2회전",
      desc: "주문 후 5분 내 버거 출고 시스템 및 효율적 좌석 레이아웃으로 단위 시간당 매출 최대화"
    },
    {
      icon: Clock,
      label: "고객 자발적 대기 시간",
      value: "평균 18분 웨이팅",
      desc: "'웨이팅을 서서라도 먹는 맛집' 해시태그 확산으로 별도의 유료 마케팅 없이도 로컬 상권 점령"
    },
    {
      icon: TrendingUp,
      label: "포장 및 배달 매출 비중",
      value: "42.8% 압도적 수치",
      desc: "만석으로 자리가 부족할 때도 포장과 끊임없는 배달 앱 주문이 연동되어 빈틈없는 다각화 이중 수익 확보"
    }
  ];

  const interiorImages = [
    {
      src: leafBurgerInterior,
      title: "시그니처 홀 인테리어 컨셉",
      desc: "수경재배 가든 월과 밝은 참나무 톤의 가구가 조화를 이루는 프리미엄 친환경 카페 스타일 인테리어",
      size: "대형 플래그십 (40평)"
    },
    {
      src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80",
      title: "오픈 키친 및 카운터 동선",
      desc: "고객에게 신뢰감을 주는 청결한 전면 개방 주방 구조와 키오스크 주문 연동 시스템",
      size: "표준 카페형 (25평)"
    },
    {
      src: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=800&q=80",
      title: "컴팩트 주방 & 픽업 라인",
      desc: "최소한의 반경으로 패스트 캐주얼 서빙을 완수하는 1인 및 포장/배달 특화 동선 구조",
      size: "배달 특화형 (15평)"
    },
    {
      src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80",
      title: "가니쉬 & 에코 바",
      desc: "수경재배 유기농 상추와 신선한 그린 토마토를 직접 눈으로 볼 수 있는 가시성 극대화 쇼케이스",
      size: "공통 컨셉"
    }
  ];

  return (
    <section id="store-gallery" className="py-20 md:py-28 bg-natural-bg border-b border-natural-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-natural-primary font-bold text-xs tracking-widest uppercase">BRAND EXPERIENCE</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-natural-text tracking-tight font-medium">
            매장 미리보기 & <span className="text-natural-primary font-serif-italic font-bold">실제 성공 사례</span>
          </h2>
          <p className="text-sm sm:text-base text-natural-muted max-w-2xl mx-auto leading-relaxed">
            리프버거만의 세련된 자연친화 인테리어 비주얼과, 본사 교육을 성실히 이수하여 매달 최고의 순수익을 갱신하고 계시는 선배 점주님들의 생생한 리뷰를 확인하세요.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center border-b border-natural-secondary/30 mb-12">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <button
              id="gallery-tab-rush"
              onClick={() => setActiveTab('rush')}
              className={`pb-4 text-sm sm:text-base font-bold tracking-tight border-b-2 transition-all cursor-pointer ${
                activeTab === 'rush'
                  ? "border-natural-primary text-natural-primary font-extrabold"
                  : "border-transparent text-natural-muted hover:text-natural-text"
              }`}
            >
              🔥 실시간 만석 & 대기 행렬
            </button>
            <button
              id="gallery-tab-interior"
              onClick={() => setActiveTab('interior')}
              className={`pb-4 text-sm sm:text-base font-bold tracking-tight border-b-2 transition-all cursor-pointer ${
                activeTab === 'interior'
                  ? "border-natural-primary text-natural-primary font-extrabold"
                  : "border-transparent text-natural-muted hover:text-natural-text"
              }`}
            >
              🌿 매장 인테리어 컨셉
            </button>
            <button
              id="gallery-tab-success"
              onClick={() => setActiveTab('success')}
              className={`pb-4 text-sm sm:text-base font-bold tracking-tight border-b-2 transition-all cursor-pointer ${
                activeTab === 'success'
                  ? "border-natural-primary text-natural-primary font-extrabold"
                  : "border-transparent text-natural-muted hover:text-natural-text"
              }`}
            >
              🏆 우수 가맹점 성공 사례
            </button>
          </div>
        </div>

        {/* Tab 0: Real-time Booming Business Proof (Rush tab) */}
        {activeTab === 'rush' && (
          <div id="rush-gallery-tab" className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {rushImages.map((img, idx) => (
                <div 
                  key={idx} 
                  className="group relative bg-natural-dark rounded-[32px] overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 aspect-16/10"
                >
                  {/* Visual Image */}
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:opacity-75 opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Badge (Tag) */}
                  <div className="absolute top-4 left-4 bg-natural-accent text-natural-dark text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm uppercase tracking-wider animate-pulse">
                    {img.tag}
                  </div>

                  {/* Floating Stats Badge */}
                  <div className="absolute top-4 right-4 bg-natural-primary text-white text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm">
                    {img.stats}
                  </div>

                  {/* Cover Details Overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-natural-dark via-natural-dark/60 to-transparent p-6 sm:p-8 flex flex-col justify-end">
                    <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-natural-accent transition-colors">
                      {img.title}
                    </h3>
                    <p className="text-xs text-natural-secondary mt-2 leading-relaxed max-w-md font-light">
                      {img.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Grid of Highlight Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
              {rushStats.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <div 
                    key={idx} 
                    className="bg-white p-6 rounded-[24px] border border-natural-secondary/50 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-full bg-natural-light flex items-center justify-center text-natural-primary mb-4 border border-natural-secondary/20">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] text-natural-muted font-bold block uppercase tracking-tight">
                      {stat.label}
                    </span>
                    <span className="text-xl sm:text-2xl font-black text-natural-text mt-1 block">
                      {stat.value}
                    </span>
                    <p className="text-xs text-natural-muted leading-relaxed mt-2 font-light">
                      {stat.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Reassuring Banner for prospective store owners */}
            <div className="bg-natural-light border border-natural-secondary/50 rounded-[28px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-inner">
              <div className="space-y-1.5 text-center md:text-left">
                <h4 className="font-bold text-natural-text text-base">
                  "줄 서서 먹는 수제버거"는 우연이 아닌 본사의 기획입니다.
                </h4>
                <p className="text-xs text-natural-muted font-light leading-relaxed max-w-2xl">
                  점포 계약과 동시에 본사 전담 마케팅팀이 반경 3km 타겟 지역 인스타그램, 블로그 체험단을 사전 조율하여 선제 홍보합니다. 오픈 첫날 만석 및 웨이팅 연출은 리프버거의 정교한 런칭 공식입니다.
                </p>
              </div>
              <button 
                onClick={() => {
                  const target = document.getElementById("franchise-inquiry-form");
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                  } else {
                    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
                  }
                }}
                className="bg-natural-primary hover:bg-natural-primary/95 text-white text-xs font-bold px-6 py-3.5 rounded-full shadow-md transition-all shrink-0 hover:-translate-y-0.5 cursor-pointer"
              >
                우수 상권 사전 선점 문의하기
              </button>
            </div>
          </div>
        )}

        {/* Tab 1: Store Interior Gallery Grid */}
        {activeTab === 'interior' && (
          <div id="interior-gallery-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {interiorImages.map((img, idx) => (
              <div 
                key={idx} 
                className="group relative bg-natural-dark rounded-[32px] overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 aspect-16/10"
              >
                {/* Visual Image */}
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:opacity-75 opacity-90"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Badge (Size) */}
                <div className="absolute top-4 left-4 bg-natural-primary text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                  {img.size}
                </div>

                {/* Cover Details Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-natural-dark via-natural-dark/60 to-transparent p-6 sm:p-8 flex flex-col justify-end">
                  <h3 className="font-bold text-base sm:text-lg text-white group-hover:text-natural-accent transition-colors">
                    {img.title}
                  </h3>
                  <p className="text-xs text-natural-secondary mt-2 leading-relaxed max-w-md font-light">
                    {img.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Success Stories Cards */}
        {activeTab === 'success' && (
          <div id="success-stories-grid" className="space-y-10">
            {successStories.map((story) => (
              <div 
                key={story.id} 
                className="bg-white rounded-[32px] border border-natural-secondary/50 overflow-hidden shadow-md hover:shadow-lg transition-shadow grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Owner Photo */}
                <div className="lg:col-span-4 relative h-64 lg:h-auto min-h-[250px]">
                  <img
                    src={story.image}
                    alt={`${story.storeName} 점주`}
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating Performance Indicator */}
                  <div className="absolute top-4 left-4 bg-natural-dark/95 backdrop-blur-sm border border-natural-secondary/20 p-3.5 rounded-2xl text-white flex items-center space-x-2">
                    <Store className="w-5 h-5 text-natural-accent" />
                    <div>
                      <div className="text-[10px] text-natural-secondary">평균 월 매출</div>
                      <div className="text-sm font-extrabold text-natural-accent font-display">{story.monthlySales}</div>
                    </div>
                  </div>
                </div>

                {/* Story Details */}
                <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    {/* Tags & Store Profile */}
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center space-x-1 text-natural-primary bg-natural-light border border-natural-secondary/30 px-3 py-1 rounded-lg text-xs font-bold">
                        <MapPin className="w-3.5 h-3.5 animate-bounce" />
                        <span>리프버거 {story.storeName}</span>
                      </div>
                      <span className="text-xs text-natural-muted font-medium">
                        {story.ownerName} ({story.age})
                      </span>
                    </div>

                    {/* Headline */}
                    <h3 className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-natural-text tracking-tight">
                      "{story.title}"
                    </h3>

                    {/* Description with Quote icon */}
                    <div className="relative">
                      <Quote className="absolute -top-1.5 -left-1.5 w-6 h-6 text-natural-secondary/40 rotate-180 -z-0" />
                      <p className="text-xs sm:text-sm text-natural-muted leading-relaxed pl-5 relative z-10 font-normal">
                        {story.description}
                      </p>
                    </div>
                  </div>

                  {/* Financial Stats footer */}
                  <div className="border-t border-natural-light pt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex space-x-4">
                      <div>
                        <div className="text-[11px] text-natural-muted font-semibold">본사 실측 순이익률</div>
                        <div className="text-base sm:text-lg font-black text-natural-primary font-display">{story.netProfitRate}</div>
                      </div>
                      <div className="border-l border-natural-secondary pl-4">
                        <div className="text-[11px] text-natural-muted font-semibold">점주 특성</div>
                        <div className="flex gap-1.5 mt-1">
                          {story.tags.map((tag, idx) => (
                            <span key={idx} className="bg-natural-light text-natural-muted text-[10px] px-2 py-0.5 rounded-md font-medium">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        const target = document.getElementById("inquiry-form");
                        if (target) {
                          target.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="inline-flex items-center space-x-1.5 text-xs text-natural-primary font-bold hover:text-natural-primary-hover transition-all bg-natural-light hover:bg-natural-secondary/20 px-5 py-2.5 rounded-full border border-natural-secondary"
                    >
                      <span>나도 성공 점주되기 상담신청</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
