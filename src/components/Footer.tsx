import { ChevronRight, Facebook, Instagram, Phone, MapPin, Mail, Sparkles } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const links = [
    { id: "brand-story", label: "브랜드 스토리" },
    { id: "revenue-structure", label: "창업비용 및 수익 구조" },
    { id: "store-gallery", label: "인테리어 미리보기" },
    { id: "blog-reviews", label: "고객 리얼 후기" },
    { id: "inquiry-form", label: "가맹점 개설 신청" }
  ];

  return (
    <footer id="brand-footer" className="bg-natural-dark text-natural-secondary/80 border-t border-natural-secondary/20 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-natural-secondary/20 pb-12 mb-12">
          
          {/* Brand Column (5 Columns) */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center space-x-2.5">
              <div className="w-10 h-10 bg-natural-primary rounded-xl flex items-center justify-center text-white font-bold shadow-md">
                <span className="font-serif text-lg">L</span>
              </div>
              <div>
                <span className="font-serif font-bold text-white text-lg tracking-tight">LEAF BURGER</span>
                <span className="block text-[10px] text-natural-secondary font-bold tracking-widest -mt-1">PREMIUM FRANCHISE</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-natural-secondary/70 leading-relaxed max-w-sm font-normal">
              리프버거는 '건강한 먹거리로 지구와 인류에 건강을 환원한다'는 이념 하에 유기농 수경재배 원료만을 사용하는 프리미엄 웰빙 수제 버거 프랜차이즈입니다.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-3.5">
              <a href="#instagram" className="w-9 h-9 bg-natural-secondary/10 hover:bg-natural-primary hover:text-white rounded-full flex items-center justify-center text-natural-secondary transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="w-9 h-9 bg-natural-secondary/10 hover:bg-natural-primary hover:text-white rounded-full flex items-center justify-center text-natural-secondary transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#naver" className="w-9 h-9 bg-natural-secondary/10 hover:bg-natural-primary hover:text-white rounded-full flex items-center justify-center text-natural-secondary transition-colors">
                <span className="font-serif font-bold text-[13px] tracking-tighter">N</span>
              </a>
            </div>
          </div>

          {/* Nav Items Column (3 Columns) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider font-serif">창업 안내 메뉴</h4>
            <ul className="space-y-3">
              {links.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-xs hover:text-natural-primary text-natural-secondary/80 font-medium transition-colors cursor-pointer flex items-center space-x-1"
                  >
                    <ChevronRight className="w-3 h-3 text-natural-secondary/40" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* HQ Address Column (4 Columns) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-bold text-sm text-white uppercase tracking-wider font-serif">LEAF BURGER HQ INFO</h4>
            <ul className="space-y-3.5 text-xs text-natural-secondary/70 font-medium">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4.5 h-4.5 text-natural-secondary shrink-0 mt-0.5" />
                <span>주소: 서울특별시 마포구 백범로 31길 21, 가맹본사 빌딩 8층</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4.5 h-4.5 text-natural-secondary shrink-0" />
                <span>가맹 문의 대표전화: 1544-0102</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4.5 h-4.5 text-natural-secondary shrink-0" />
                <span>가맹 영업 제휴: partner@leafburger.com</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Sparkles className="w-4.5 h-4.5 text-natural-secondary shrink-0" />
                <span>상호: (주)리프푸드컴퍼니 | 대표자: 수제버거연구회</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom copyright terms */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[11px] text-natural-secondary/50 gap-4">
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#terms" className="hover:underline">이용약관</a>
            <a href="#privacy" className="hover:underline font-bold text-natural-secondary/80">개인정보처리방침</a>
            <a href="#franchise" className="hover:underline">정보공개서조회</a>
          </div>
          <div>
            © 2026 (주)리프푸드컴퍼니. All Rights Reserved. Designed by Google AI Studio.
          </div>
        </div>

      </div>
    </footer>
  );
}
