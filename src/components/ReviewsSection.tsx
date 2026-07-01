import { blogReviews } from "../data";
import { Instagram, ThumbsUp, Heart, MessageCircle, Send, Star, ExternalLink, Bookmark } from "lucide-react";

export default function ReviewsSection() {
  // Separate reviews by source type for custom rendering
  const blogList = blogReviews.filter(rev => rev.source === 'naver');
  const instaList = blogReviews.filter(rev => rev.source === 'instagram');

  return (
    <section id="blog-reviews" className="py-20 md:py-28 bg-natural-bg border-b border-natural-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-natural-primary font-bold text-xs tracking-widest uppercase">SNS & COMMUNITY REVIEWS</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-natural-text tracking-tight font-medium">
            매출 폭발의 근거, <span className="text-natural-primary font-serif-italic font-bold">실시간 고객 리얼 후기</span>
          </h2>
          <p className="text-sm sm:text-base text-natural-muted max-w-2xl mx-auto leading-relaxed">
            리프버거는 고액의 마케팅 광고비를 태우지 않습니다. 실제 네이버 블로그 체험단과 인스타그램 자발적 업로드로 형성된 굳건한 팬덤이 가맹점의 첫 영업일 매출을 보장합니다.
          </p>
        </div>

        {/* Content Layout: Split into Naver Blogs and Instagram Mockups */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Block: Naver Blog Reviews (7 Columns on desktop) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between border-b border-natural-secondary/40 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 bg-natural-primary rounded-full animate-pulse" />
                <h3 className="font-bold text-base text-natural-text">네이버 인기 블로그 후기</h3>
              </div>
              <span className="text-xs text-natural-muted font-medium">실시간 집계순</span>
            </div>

            <div className="space-y-4">
              {blogList.map((rev) => (
                <div 
                  key={rev.id} 
                  className="bg-white p-5 sm:p-6 rounded-[24px] border border-natural-secondary/50 shadow-sm hover:shadow-md hover:border-natural-primary transition-all duration-300 group"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-2">
                      {/* Rating Stars */}
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${i < rev.rating ? "text-amber-500 fill-amber-500" : "text-natural-secondary"}`} 
                          />
                        ))}
                      </div>

                      {/* Title */}
                      <h4 className="font-bold text-sm sm:text-base text-natural-text group-hover:text-natural-primary transition-colors leading-snug">
                        {rev.title}
                      </h4>

                      {/* Excerpt */}
                      <p className="text-xs sm:text-sm text-natural-muted leading-relaxed font-normal line-clamp-2">
                        {rev.excerpt}
                      </p>
                    </div>

                    <div className="shrink-0 flex flex-col items-end text-right">
                      <span className="bg-natural-light text-natural-primary text-[10px] font-bold px-2 py-0.5 rounded-md border border-natural-secondary/30">
                        Naver Blog
                      </span>
                      <span className="text-[11px] text-natural-muted mt-2 font-medium">@{rev.author}</span>
                      <span className="text-[10px] text-natural-muted/60 font-mono mt-1">{rev.date}</span>
                    </div>
                  </div>

                  {/* Tags and Likes */}
                  <div className="border-t border-natural-light mt-4 pt-3 flex justify-between items-center text-xs">
                    <div className="flex flex-wrap gap-1.5">
                      {rev.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] text-natural-muted bg-natural-light px-2 py-0.5 rounded">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-1.5 text-natural-muted">
                      <ThumbsUp className="w-3.5 h-3.5 text-natural-primary" />
                      <span className="text-[11px] font-medium">{rev.likes}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Block: Instagram Style Mockups (5 Columns on desktop) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between border-b border-natural-secondary/40 pb-3">
              <div className="flex items-center space-x-2">
                <Instagram className="w-5 h-5 text-natural-accent" />
                <h3 className="font-bold text-base text-natural-text">인스타그램 화제의 피드</h3>
              </div>
              <span className="text-xs text-natural-muted font-medium">#리프버거 해시태그</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {instaList.map((rev) => (
                <div 
                  key={rev.id} 
                  className="bg-white border border-natural-secondary/50 rounded-[24px] overflow-hidden shadow-sm hover:border-natural-primary hover:shadow-md transition-all"
                >
                  {/* Instagram Header */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-natural-light">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-natural-accent via-natural-primary to-natural-secondary p-[1.5px]">
                        <div className="w-full h-full bg-white rounded-full flex items-center justify-center p-[1px]">
                          <div className="w-full h-full bg-natural-light rounded-full flex items-center justify-center text-[10px] font-bold text-natural-text">
                            L
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-natural-text">{rev.author}</span>
                        <span className="text-[9px] text-natural-muted">Sponsored/Review</span>
                      </div>
                    </div>
                    <button className="text-natural-muted hover:text-natural-text">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Content Preview */}
                  <div className="px-5 py-4 space-y-3">
                    {/* Caption Excerpt */}
                    <p className="text-xs sm:text-sm text-natural-text leading-relaxed font-normal">
                      <strong className="text-natural-text font-bold mr-1.5">{rev.author}</strong>
                      {rev.excerpt}
                    </p>

                    {/* Hashtags list */}
                    <div className="flex flex-wrap gap-1">
                      {rev.tags.map((tag, i) => (
                        <span key={i} className="text-xs text-natural-primary font-semibold hover:underline cursor-pointer">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Engagement Bar */}
                  <div className="border-t border-natural-light px-4 py-3 flex items-center justify-between text-natural-muted">
                    <div className="flex items-center space-x-4">
                      <button className="text-natural-primary hover:scale-110 transition-transform">
                        <Heart className="w-5 h-5 fill-natural-primary" />
                      </button>
                      <button className="hover:text-slate-700">
                        <MessageCircle className="w-5 h-5" />
                      </button>
                      <button className="hover:text-slate-700">
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                    <button className="hover:text-slate-700">
                      <Bookmark className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Likes counter */}
                  <div className="px-4 pb-4 text-xs font-bold text-slate-900">
                    좋아요 {rev.likes}개
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Brand SNS Channel Connect Ribbon */}
        <div className="mt-16 bg-white border border-natural-secondary/50 rounded-[32px] p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-bold text-natural-text text-base">리프버거 공식 브랜드 SNS 채널 연동</h4>
            <p className="text-xs text-natural-muted">점포 개설 후 본사 대행 바이럴 마케팅 및 오피셜 홍보 채널 지원 목록입니다.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a 
              href="#instagram"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center space-x-1.5 bg-natural-light hover:bg-natural-secondary/20 text-natural-text font-bold text-xs px-4 py-2.5 rounded-full border border-natural-secondary/60 transition-colors"
            >
              <Instagram className="w-4 h-4 text-natural-accent" />
              <span>@leafburger_official</span>
            </a>
            <a 
              href="#naver-blog"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center space-x-1.5 bg-natural-light hover:bg-natural-secondary/20 text-natural-text font-bold text-xs px-4 py-2.5 rounded-full border border-natural-secondary/60 transition-colors"
            >
              <span className="w-2.5 h-2.5 bg-natural-primary rounded-full inline-block mr-1" />
              <span>네이버 공식 블로그</span>
            </a>
            <a 
              href="#youtube"
              onClick={(e) => e.preventDefault()}
              className="inline-flex items-center space-x-1.5 bg-natural-light hover:bg-natural-secondary/20 text-natural-text font-bold text-xs px-4 py-2.5 rounded-full border border-natural-secondary/60 transition-colors"
            >
              <span className="w-2 h-2 bg-red-600 rounded-full inline-block mr-1 animate-pulse" />
              <span>유튜브 브랜드스토리</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
