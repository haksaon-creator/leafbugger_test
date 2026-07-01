import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ZoomIn, X, AlertCircle, Sparkles, Award, ClipboardCheck, ArrowUpRight, Flame, Plus, Coffee, Beer, Leaf, Layers } from "lucide-react";
import menuBoardImg from "../assets/images/leaf_burger_promotion_poster_1782890113014.jpg";

interface MenuItem {
  name: string;
  engName: string;
  price: string;
  desc?: string;
  badge?: "best" | "추천" | "가성비" | "premium" | null;
  features?: string[];
}

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<"burger" | "salad" | "side">("burger");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const burgers: MenuItem[] = [
    {
      name: "리얼 치즈버거",
      engName: "Real Cheese Burger",
      price: "4,900원",
      desc: "100% 소고기 패티와 고소한 슬라이스 치즈, 양파, 리프 특제 소스로 맛을 낸 초가성비 버거",
      badge: "가성비",
      features: ["100% 소고기패티", "슬라이스 양파", "리프소스"]
    },
    {
      name: "리프버거",
      engName: "Leaf Burger",
      price: "5,900원",
      desc: "매일 직접 공급받는 무농약 유기농 상추와 신선한 토마토가 듬뿍 들어간 시그니처 대표 버거",
      badge: "best",
      features: ["100% 소고기패티", "유기농 상추", "리프소스"]
    },
    {
      name: "스모키 바베큐버거",
      engName: "Smokey BBQ Burger",
      price: "5,900원",
      desc: "불맛 가득한 특제 스모키 바베큐 소스와 오리지널 수제 소고기 패티의 환상적인 풍미",
      badge: "best",
      features: ["100% 소고기패티", "바베큐소스"]
    },
    {
      name: "할라피뇨 베이컨치즈버거",
      engName: "Jalapeno Bacon Cheese Burger",
      price: "6,500원",
      desc: "알싸한 할라피뇨의 매콤함과 바삭한 베이컨, 멜팅 치즈가 어우러진 매콤고소한 매력의 버거",
      badge: null,
      features: ["100% 소고기패티", "베이컨", "할라피뇨", "리프소스"]
    },
    {
      name: "리프 해쉬버거",
      engName: "Leaf Hash Burger",
      price: "6,900원",
      desc: "바삭한 해쉬브라운과 수제 패티, 신선한 야채가 어우러져 풍성한 식감을 자랑하는 인기 버거",
      badge: "추천",
      features: ["100% 소고기패티", "해쉬브라운", "유기농 상추"]
    },
    {
      name: "스파이시 쉬림프버거",
      engName: "Spicy Shrimp Burger",
      price: "6,900원",
      desc: "겉은 바삭하고 속은 오동통한 새우패티에 매콤새콤 특제 스파이시 소스를 얹은 별미 버거",
      badge: "추천",
      features: ["새우 통살패티", "매콤 스파이시 소스"]
    },
    {
      name: "스모키 베이컨버거",
      engName: "Smokey Bacon Burger",
      price: "7,200원",
      desc: "은은한 훈연 향의 베이컨과 신선한 토마토, 그리고 수제 바베큐 소스가 조화를 이루는 추천 버거",
      badge: "추천",
      features: ["100% 소고기패티", "베이컨", "바베큐소스"]
    },
    {
      name: "핫하와이언 버거",
      engName: "Hot Hawaiian Burger",
      price: "7,500원",
      desc: "달콤 상큼한 파인애플 링과 소고기 패티에 매콤한 수제 유수 소스를 더해 중독성 강한 하와이언 스타일",
      badge: "추천",
      features: ["100% 소고기패티", "파인애플", "매콤유수소스"]
    },
    {
      name: "스파이시 맥시칸치킨버거",
      engName: "Spicy Mexican Chicken Burger",
      price: "7,900원",
      desc: "두툼한 통살 치킨 패티에 크런치한 나초 치즈와 알싸한 타르타르 특제 칠리소스를 입힌 스파이시 버거",
      badge: null,
      features: ["치킨패티", "나초치즈", "타르타르소스"]
    },
    {
      name: "유러피안 버거",
      engName: "European Burger",
      price: "8,500원",
      desc: "고소한 골든 치즈스틱 3개와 육즙 가득한 패티, 감칠맛 도는 스파이시 지폴레 소스의 만남",
      badge: "premium",
      features: ["100% 소고기패티", "치즈스틱 3p", "지폴레소스"]
    },
    {
      name: "더블패티 치즈버거",
      engName: "Double Patty Cheese Burger",
      price: "8,700원",
      desc: "더블 100% 소고기 패티와 치즈를 두 배로 쌓아 깊고 진한 육즙 본연의 맛을 극대화한 헤비급 버거",
      badge: "premium",
      features: ["100% 소고기패티 x2", "슬라이스 양파", "리프소스"]
    },
    {
      name: "슈프림 버거",
      engName: "Supreme Burger",
      price: "8,900원",
      desc: "소고기 패티와 바삭하고 두툼한 새우 통살 패티를 함께 쌓아 육해공의 맛을 모두 담은 최고급 럭셔리 버거",
      badge: "premium",
      features: ["소고기 패티", "새우 통살패티", "지폴레+바베큐+타르타르"]
    }
  ];

  const salads: MenuItem[] = [
    {
      name: "리프 샐러드",
      engName: "Leaf Salad",
      price: "5,500원",
      desc: "양상추, 적채, 적근대, 완토마토, 스위트콘, 할라피뇨, 올리브, 양파, 견과류에 프리미엄 수제 드레싱",
      badge: "가성비",
      features: ["유기농 채소믹스", "기본 토핑 9종", "드레싱 1개 무료"]
    },
    {
      name: "닭가슴살 샐러드",
      engName: "Chicken Breast Salad",
      price: "9,500원",
      desc: "고단백 닭가슴살과 포만감을 더해주는 수제 단고구마 무스를 곁들인 다이어터 추천 식단",
      badge: "best",
      features: ["닭가슴살", "단고구마 무스", "헬스식단추천"]
    },
    {
      name: "훈제오리 샐러드",
      engName: "Smoked Duck Salad",
      price: "9,500원",
      desc: "쫄깃하고 향긋한 훈제 오리 가슴살에 단호박 샐러드를 곁들여 풍미와 영양 균형을 잡은 명품 샐러드",
      badge: "추천",
      features: ["훈제오리", "단호박 무스", "풍부한 불포화지방산"]
    },
    {
      name: "케이준 샐러드",
      engName: "Cajun Chicken Salad",
      price: "9,700원",
      desc: "갓 튀겨 바삭한 치킨텐더와 부드러운 유기농 수제 리코타 치즈가 조화를 이루는 취향저격 샐러드",
      badge: null,
      features: ["치킨텐더", "리코타 치즈", "바삭한 토핑"]
    },
    {
      name: "쉬림프 샐러드",
      engName: "Shrimp Salad",
      price: "9,700원",
      desc: "겉바속촉 통새우 튀김에 고소한 에그감자 마요 샐러드를 얹어 고급스러운 맛을 선사하는 샐러드",
      badge: "premium",
      features: ["새우튀김", "에그감자 마요", "고소한 풍미"]
    },
    {
      name: "샐러드 파스타",
      engName: "Fresh Salad Pasta",
      price: "8,500원",
      desc: "냉파스타 면에 신선한 야채와 새콤달콤 아시안 올리브 드레싱을 섞어 가볍고 시원하게 즐기는 웰빙 밀",
      badge: "best"
    },
    {
      name: "베이컨 샐러드 파스타",
      engName: "Bacon Salad Pasta",
      price: "10,500원",
      desc: "오동통하게 씹히는 베이컨 칩과 통베이컨이 더해져 단짠의 매력과 푸짐한 양을 담은 파스타",
      badge: "추천"
    },
    {
      name: "닭가슴살 샐러드 파스타",
      engName: "Chicken Salad Pasta",
      price: "11,500원",
      desc: "두툼한 슬라이스 닭가슴살과 새콤 신선한 드레싱 파스타가 만나 든든한 건강 한 끼를 약속하는 메뉴",
      badge: "premium"
    }
  ];

  const sides: MenuItem[] = [
    {
      name: "시그니처 순살치킨",
      engName: "Signature Boneless Chicken",
      price: "8,000원",
      desc: "리프버거만의 비법 파우더로 튀겨내 겉은 극도로 바삭하고 속은 부드러운 한입 순살 치킨",
      badge: "best"
    },
    {
      name: "치폴레 순살치킨",
      engName: "Chipotle Chicken",
      price: "8,000원",
      desc: "매콤하고 스모키한 남미풍 치폴레 소스를 듬뿍 얹어 감칠맛과 화끈함을 동시에 살린 순살치킨",
      badge: null
    },
    {
      name: "핫하와이언 순살치킨",
      engName: "Hot Hawaiian Chicken",
      price: "8,000원",
      desc: "달콤 상큼한 파인애플 링과 소고기 패티 느낌의 핫 소스를 바삭한 순살치킨에 입힌 이색 별미",
      badge: "추천"
    },
    {
      name: "스낵랩 (치킨/쉬림프)",
      engName: "Snack Wrap",
      price: "3,500원",
      desc: "또띠아에 아삭한 야채와 치킨텐더 또는 쉬림프를 싸서 간편하게 즐기는 든든 소형 스낵",
      badge: "가성비"
    },
    {
      name: "감자튀김 / 해쉬브라운 / 통살새우볼",
      engName: "Sides Selection A",
      price: "3,000원 ~ 3,500원",
      desc: "바삭하고 고소한 골든 감자튀김(3.0), 해쉬브라운(3.0), 오동통 통살새우볼(3.5)"
    },
    {
      name: "어니언링 / 치즈스틱 / 치킨텐더 / 버팔로윙",
      engName: "Sides Selection B",
      price: "3,500원 ~ 5,200원",
      desc: "달콤바삭 어니언링(3.5), 늘어나는 치즈스틱(3.5), 안심 치킨텐더(4.8), 쫄깃 버팔로윙(5.2)"
    },
    {
      name: "탄산음료 (콜라/제로/스프라이트/환타/웰치스)",
      engName: "Soft Drinks",
      price: "2,000원",
      desc: "톡 쏘는 상쾌함을 주는 시원한 탄산음료 라인업"
    },
    {
      name: "아이스 아메리카노 / 아이스티 / 병맥주",
      engName: "Beverages & Beer",
      price: "3,000원 ~ 6,000원",
      desc: "고소한 아이스 아메리카노(3.0), 달콤 아이스티(3.0), 수입 고급 병맥주(6.0)"
    }
  ];

  const getActiveList = () => {
    let list: MenuItem[] = [];
    switch (activeTab) {
      case "burger":
        list = burgers;
        break;
      case "salad":
        list = salads;
        break;
      case "side":
        list = sides;
        break;
    }

    if (searchQuery.trim() !== "") {
      return list.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.engName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.desc?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return list;
  };

  return (
    <section id="menu-section" className="py-20 md:py-28 bg-natural-light/40 border-b border-natural-secondary/30 relative overflow-hidden">
      {/* Background Graphic Blobs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-amber-200/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-natural-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-natural-primary font-bold text-xs tracking-widest uppercase bg-natural-primary/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            OFFICIAL BRAND MENU
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-natural-text tracking-tight font-medium">
            리프버거 <span className="text-natural-primary font-bold font-serif-italic">전체 메뉴 가이드</span>
          </h2>
          <p className="text-sm sm:text-base text-natural-muted leading-relaxed max-w-2xl mx-auto">
            시그니처 수제 버거부터 신선한 유기농 샐러드, 바삭한 사이드까지! 가맹점에서 직접 사용하는 공식 메뉴보드를 바탕으로 구성된 투명하고 정직한 가격 라인업입니다.
          </p>
        </div>

        {/* Category Selection Tabs & Search Bar */}
        <div className="max-w-4xl mx-auto mb-10 flex flex-col md:flex-row items-center gap-4">
          {/* Category Tabs */}
          <div className="flex p-1.5 bg-white border border-natural-secondary/80 rounded-2xl shadow-sm gap-1 w-full md:flex-1">
            {[
              { id: "burger", label: "🍔 수제 버거 (Burger)" },
              { id: "salad", label: "🥗 웰빙 샐러드 & 파스타" },
              { id: "side", label: "🍟 치킨, 사이드 & 음료" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setSearchQuery("");
                }}
                className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all duration-300 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-natural-primary text-white shadow-md shadow-natural-primary/15"
                    : "text-natural-muted hover:text-natural-primary hover:bg-natural-light"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Mini Search Box */}
          <div className="relative w-full md:w-72 shrink-0">
            <input
              type="text"
              placeholder="메뉴명 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border border-natural-secondary rounded-2xl text-xs sm:text-sm text-natural-text placeholder-natural-muted focus:outline-none focus:border-natural-primary focus:ring-2 focus:ring-natural-primary/10 transition-all shadow-sm"
            />
            <Search className="w-4 h-4 text-natural-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-natural-muted hover:text-natural-text cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Master Double-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Side: Gorgeous Premium Text-Based Interactive Menu Board (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Interactive Spotlight Card (Displays only under 'burger' tab to highlight the center-piece Real Cheese Burger) */}
            {activeTab === "burger" && !searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-amber-500/10 via-amber-400/5 to-transparent border border-amber-500/30 rounded-3xl p-6 relative overflow-hidden flex flex-col sm:flex-row items-center gap-5"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -z-10" />
                
                {/* Spotlight Icon / Badge */}
                <div className="w-16 h-16 rounded-2xl bg-amber-500 text-white flex flex-col items-center justify-center shrink-0 shadow-lg shadow-amber-500/20 font-black border-2 border-white">
                  <span className="text-[9px] uppercase tracking-wider leading-none">Best</span>
                  <span className="text-xl leading-none">4.9</span>
                </div>

                <div className="space-y-1.5 flex-1 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2">
                    <span className="bg-red-600 text-white font-extrabold text-[10px] px-2 py-0.5 rounded-md shadow-sm">가성비 혁명</span>
                    <h4 className="font-bold text-lg text-natural-text">리얼 치즈버거 (Real Cheese)</h4>
                  </div>
                  <p className="text-xs text-natural-muted leading-relaxed font-normal">
                    그릴 위에서 육즙을 가두어 구워낸 100% 리얼 소고기 패티와 멜팅 슬라이스 치즈, 신선한 양파의 궁합. 전국 오피셜 메뉴 중 가장 압도적인 마진 및 소비자 선호도를 견인하는 가성비 1등 대표 메뉴입니다.
                  </p>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1">
                    {["100% 소고기패티", "멜팅 슬라이스 치즈", "리프 소스"].map((f, i) => (
                      <span key={i} className="text-[10px] font-bold text-amber-900 bg-amber-500/10 px-2 py-0.5 rounded-md">
                        ✓ {f}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Menu List of Interactive Cards (Text/Pricing Line-up without individual images to prevent factual mismatches) */}
            <div className="space-y-3.5 max-h-[640px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab + searchQuery}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  {getActiveList().length === 0 ? (
                    <div className="text-center py-16 bg-white border border-natural-secondary/60 rounded-3xl space-y-2">
                      <p className="text-base font-bold text-natural-muted">검색 결과와 일치하는 메뉴가 없습니다.</p>
                      <p className="text-xs text-natural-muted font-normal">다른 검색어로 다시 시도해보세요.</p>
                    </div>
                  ) : (
                    getActiveList().map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-natural-secondary/60 hover:border-natural-primary p-5 sm:p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                      >
                        {/* Left: Text Information */}
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center flex-wrap gap-2.5">
                            <h4 className="font-extrabold text-base sm:text-lg text-natural-text group-hover:text-natural-primary transition-colors flex items-center gap-1.5">
                              {activeTab === "burger" && <Leaf className="w-4 h-4 text-emerald-600 shrink-0" />}
                              {activeTab === "salad" && <Layers className="w-4 h-4 text-emerald-600 shrink-0" />}
                              {item.name}
                            </h4>
                            <span className="text-[11px] text-natural-muted font-mono tracking-tight pt-0.5 font-medium">
                              {item.engName}
                            </span>
                            
                            {/* Badges */}
                            {item.badge === "best" && (
                              <span className="bg-amber-100 text-amber-800 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-md flex items-center space-x-0.5 shadow-sm border border-amber-200">
                                <Flame className="w-2.5 h-2.5 text-amber-600 fill-amber-600" />
                                <span>BEST</span>
                              </span>
                            )}
                            {item.badge === "가성비" && (
                              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black px-2.5 py-0.5 rounded-md border border-emerald-200 shadow-sm">
                                가성비
                              </span>
                            )}
                            {item.badge === "추천" && (
                              <span className="bg-blue-50 text-blue-700 text-[10px] font-black px-2.5 py-0.5 rounded-md border border-blue-200 shadow-sm flex items-center space-x-0.5">
                                <Sparkles className="w-2.5 h-2.5 text-blue-500" />
                                <span>추천</span>
                              </span>
                            )}
                            {item.badge === "premium" && (
                              <span className="bg-natural-primary/10 text-natural-primary text-[10px] font-black px-2.5 py-0.5 rounded-md border border-natural-primary/20 shadow-sm">
                                프리미엄
                              </span>
                            )}
                          </div>

                          {item.desc && (
                            <p className="text-xs sm:text-sm text-natural-muted leading-relaxed font-normal">
                              {item.desc}
                            </p>
                          )}

                          {/* Ingredient Tags */}
                          {item.features && item.features.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.features.map((feat, fidx) => (
                                <span
                                  key={fidx}
                                  className="inline-flex items-center text-[10px] bg-natural-light text-natural-muted border border-natural-secondary/40 px-2 py-0.5 rounded-md font-medium"
                                >
                                  <Plus className="w-2 h-2 text-natural-primary mr-0.5" />
                                  {feat}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Right: Pricing Section */}
                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 border-natural-secondary/40 pt-3 sm:pt-0 shrink-0">
                          <span className="text-xs text-natural-muted sm:hidden">가격</span>
                          <div className="text-right">
                            <span className="text-lg sm:text-xl font-display font-black text-natural-primary group-hover:scale-105 transition-transform block">
                              {item.price}
                            </span>
                            <span className="text-[10px] text-natural-muted font-normal block">부가세 포함</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Info Banner */}
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 flex items-start space-x-3">
              <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-900 block">원가 절감 비결: 전국 가맹망 원팩 시스템</span>
                <p className="text-[11px] sm:text-xs text-amber-800 leading-relaxed font-normal">
                  리프버거 가맹점은 본사의 물류 계약 시스템을 통해 100% 규격화 패티 및 당일 배송 채소를 원팩 공급받아 주방 로스를 최소화(1.5% 미만)하고, 업계 최저 원가율(30%)을 보장받습니다.
                </p>
              </div>
            </div>

          </div>

          {/* Right Side: Showcase the EXACT promotion poster image provided by the user (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="border border-natural-secondary/80 bg-white p-4 sm:p-5 rounded-[32px] shadow-lg relative group">
              
              <div className="space-y-4">
                {/* Image Container with Hover Zoom Overlay */}
                <div 
                  onClick={() => setLightboxImage(menuBoardImg)}
                  className="relative overflow-hidden rounded-[24px] cursor-pointer bg-natural-light border border-natural-secondary/40 shadow-inner group-hover:scale-[1.01] transition-transform duration-500"
                >
                  <img
                    src={menuBoardImg}
                    alt="리프버거 공식 브랜드 홍보 포스터"
                    className="w-full h-auto block"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Visual hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white space-y-2">
                    <div className="w-11 h-11 rounded-full bg-natural-primary/95 flex items-center justify-center text-white shadow-lg shadow-black/20">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold tracking-wider">홍보 포스터 크게 보기</span>
                    <span className="text-[10px] text-white/75">(클릭 시 고해상도 팝업 레이어 오픈)</span>
                  </div>
                </div>

                {/* Title & Details */}
                <div className="px-2 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-natural-text">브랜드 시그니처 포스터</h3>
                    <span className="text-[10px] bg-natural-accent text-natural-dark font-extrabold px-2.5 py-0.5 rounded-md shadow-sm">
                      오피셜 실사 포스터
                    </span>
                  </div>
                  <p className="text-xs text-natural-muted leading-relaxed font-normal">
                    수제버거 대중화 선두 브랜드 리프버거의 브랜드 공식 홍보 포스터입니다. 리프버거만의 100% 소고기 전문 패티 경쟁력과 시그니처 4,900원 가성비 혁명을 고해상도 실사로 확인해 보세요.
                  </p>
                </div>

                {/* Action Button */}
                <div className="pt-3 border-t border-natural-secondary/40">
                  <button
                    onClick={() => setLightboxImage(menuBoardImg)}
                    className="w-full bg-natural-primary hover:bg-natural-primary-hover text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-natural-primary/10 cursor-pointer transition-colors"
                  >
                    <span>홍보 포스터 원본 확대</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

            {/* Quick Informational Stats Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-natural-secondary/60 p-4 rounded-2xl flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Coffee className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-natural-muted block">더블 업셀링</span>
                  <span className="text-xs font-extrabold text-natural-text block">세트 메뉴 +4,000원</span>
                </div>
              </div>

              <div className="bg-white border border-natural-secondary/60 p-4 rounded-2xl flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Beer className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-natural-muted block">저녁 부가 매출</span>
                  <span className="text-xs font-extrabold text-natural-text block">수입 병맥주 세트 활성화</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>


      {/* High Resolution Lightbox Modal for zooming in the original menu flyer */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 cursor-zoom-out"
            onClick={() => setLightboxImage(null)}
          >
            {/* Elegant Floating Close Button */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 z-50 w-12 h-12 bg-white/10 hover:bg-white/25 rounded-full flex items-center justify-center text-white transition-colors border border-white/20 cursor-pointer shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Interactive Image Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="relative max-w-5xl max-h-[92vh] w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 cursor-default bg-zinc-900"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Viewport container with scroll for high-res reading */}
              <div className="overflow-y-auto max-h-[80vh] p-4 bg-zinc-950 flex items-center justify-center">
                <img
                  src={lightboxImage}
                  alt="리프버거 전용 오피셜 고해상도 메뉴판 보드 원본"
                  className="max-w-full h-auto max-h-[75vh] object-contain rounded-xl shadow-lg border border-white/5"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Bottom specification banner */}
              <div className="bg-zinc-950 px-6 py-5 border-t border-white/10 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-left space-y-1">
                  <span className="text-sm font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    리프버거 가맹 계약 매장 전용 공식 메뉴보드 (실사 이미지)
                  </span>
                  <span className="text-[11px] text-zinc-400 font-normal leading-relaxed block">
                    본 이미지의 소유권은 리프버거 가맹본사에 있으며, 실제 매장 창업 시 인테리어 규격에 따른 고해상도 인쇄용 소스 파일(PSD/AI)이 무료 지원됩니다.
                  </span>
                </div>
                <button
                  onClick={() => setLightboxImage(null)}
                  className="bg-natural-primary hover:bg-natural-primary-hover text-white font-extrabold text-xs px-5 py-3 rounded-xl shrink-0 transition-colors cursor-pointer shadow-md"
                >
                  확인 후 닫기
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
