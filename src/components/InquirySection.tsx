import React, { useState } from "react";
import { MessageSquare, Phone, User, MapPin, Mail, CreditCard, ChevronRight, HelpCircle, CheckCircle2 } from "lucide-react";

interface InquirySectionProps {
  onInquirySubmitted?: () => void;
}

export default function InquirySection({ onInquirySubmitted }: InquirySectionProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    location: "",
    budget: "8000-12000",
    hasExperience: false,
    message: "",
    agree: false
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleExperienceChange = (hasExp: boolean) => {
    setFormData(prev => ({ ...prev, hasExperience: hasExp }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Simple validations
    if (!formData.name.trim()) return setError("성함을 입력해 주세요.");
    if (!formData.phone.trim()) return setError("연락처를 입력해 주세요.");
    if (!formData.email.trim()) return setError("이메일을 입력해 주세요.");
    if (!formData.location.trim()) return setError("희망 창업 지역을 입력해 주세요.");
    if (!formData.agree) return setError("개인정보 수집 및 이용에 동의해 주셔야 신청이 가능합니다.");

    setLoading(true);

    try {
      // 1. Submit to internal local database/API so Admin Dashboard stays operational
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          location: formData.location,
          budget: formData.budget,
          hasExperience: formData.hasExperience,
          message: formData.message
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "상담 신청 과정에서 에러가 발생했습니다.");
      }

      // 2. Submit to Formspree for external data collection
      try {
        await fetch("https://formspree.io/f/mqevyabg", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            location: formData.location,
            budget: formData.budget,
            hasExperience: formData.hasExperience ? "경험있음" : "무경험",
            message: formData.message,
            _subject: `[리프버거 가맹문의] ${formData.name}님의 가맹 상담 신청`
          })
        });
      } catch (formspreeErr) {
        console.error("Formspree integration error:", formspreeErr);
        // We swallow this so that local database success is still reported even if Formspree is temporarily unreachable or needs activation
      }

      setSuccess(true);
      // Reset form
      setFormData({
        name: "",
        phone: "",
        email: "",
        location: "",
        budget: "8000-12000",
        hasExperience: false,
        message: "",
        agree: false
      });

      if (onInquirySubmitted) {
        onInquirySubmitted();
      }
    } catch (err: any) {
      setError(err.message || "네트워크 연결 상태를 확인해 주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="inquiry-form" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Columns: Text & Support information */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <span className="text-natural-primary font-bold text-xs tracking-widest uppercase">GET STARTED</span>
              <h2 className="text-3xl sm:text-4xl font-serif text-natural-text tracking-tight leading-tight font-medium">
                지금 리프버거와 <br className="hidden sm:inline" />
                <span className="text-natural-primary font-serif-italic font-bold">성공 가도로 동행하세요</span>
              </h2>
              <p className="text-sm sm:text-base text-natural-muted leading-relaxed font-normal">
                창업 문의 양식을 기재해 남겨주시면, 해당 상권 담당 개설 지사장이 배정되어 24시간 이내에 1:1 맞춤형 무료 전화 상담 및 개별 컨설팅 일정을 확인해 드립니다.
              </p>
            </div>

            {/* Core support lines list */}
            <div className="space-y-4 bg-natural-light p-6 rounded-[24px] border border-natural-secondary/50">
              <div className="flex items-start space-x-3 text-xs sm:text-sm text-natural-muted">
                <CheckCircle2 className="w-5 h-5 text-natural-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-natural-text font-bold">1:1 개별 무료 입지 분석 및 실사</strong>
                  <p className="text-xs text-natural-muted mt-0.5 font-light">점주님이 희망하는 최적의 코너 또는 상가 매물의 실질적 도보 트래픽 및 경쟁사 입지 비교 보고서를 지원합니다.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs sm:text-sm text-natural-muted">
                <CheckCircle2 className="w-5 h-5 text-natural-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-natural-text font-bold">본사 상생 대출 제휴 서비스</strong>
                  <p className="text-xs text-natural-muted mt-0.5 font-light">자금 마련이 부족하신 분들을 위해 신한/우리은행 제휴 창업 우대 금리 대출 및 무이자 본사 대출을 최대 5,000만원까지 매칭합니다.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs sm:text-sm text-natural-muted">
                <CheckCircle2 className="w-5 h-5 text-natural-primary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-natural-text font-bold">원활한 무점포 양도양수 대행</strong>
                  <p className="text-xs text-natural-muted mt-0.5 font-light">기존 점포의 타업종 주방 집기 무상 인계 및 개보수 감정을 지원하여 창업 실비용을 획기적으로 낮춥니다.</p>
                </div>
              </div>
            </div>

            {/* Quick call numbers info */}
            <div className="border-t border-natural-light pt-6">
              <div className="text-xs text-natural-muted font-bold uppercase">가맹점 창업 빠른 유선 문의</div>
              <div className="flex items-center space-x-2 mt-2">
                <Phone className="w-5 h-5 text-natural-primary animate-bounce" />
                <span className="font-display font-black text-2xl text-natural-text">1544-0102</span>
                <span className="text-xs text-natural-muted font-normal">(연중무휴, 오전 9시 ~ 오후 9시)</span>
              </div>
            </div>
          </div>

          {/* Right Columns: Interactive Form Container */}
          <div className="lg:col-span-7">
            <div className="bg-natural-light border border-natural-secondary/60 p-6 sm:p-8 md:p-10 rounded-[32px] shadow-lg relative h-full flex flex-col justify-center">
              
              {success ? (
                /* Success View State */
                <div id="form-success-view" className="text-center py-10 space-y-6">
                  <div className="w-20 h-20 bg-natural-secondary/40 rounded-full flex items-center justify-center mx-auto text-natural-primary animate-bounce">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-2xl text-natural-text font-serif">상담 신청이 완료되었습니다!</h3>
                    <p className="text-xs sm:text-sm text-natural-muted leading-relaxed max-w-md mx-auto">
                      리프버거 프랜차이즈 창업 상담을 예약해 주셔서 감사합니다. 입력하신 연락처로 24시간 이내에 상권 담당 전문 지사장이 전화 상담을 안내해 드리겠습니다.
                    </p>
                  </div>
                  <button 
                    onClick={() => setSuccess(false)}
                    className="bg-natural-primary hover:bg-natural-primary/90 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-md cursor-pointer transition-colors"
                  >
                    새로 문의 남기기
                  </button>
                </div>
              ) : (
                /* Real Inquiry Form */
                <form id="franchise-inquiry-form" onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-natural-secondary/40 pb-3">
                    <h3 className="font-bold text-lg text-natural-text">무료 1:1 안심 상담 예약</h3>
                    <p className="text-[11px] sm:text-xs text-natural-muted mt-1">기입하신 개인정보는 가맹 개설 상담 목적 외에는 일절 사용되지 않습니다.</p>
                  </div>

                  {error && (
                    <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs px-4 py-3 rounded-xl font-bold">
                      {error}
                    </div>
                  )}

                  {/* Input Fields Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name input */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-natural-muted flex items-center space-x-1">
                        <User className="w-3.5 h-3.5 text-natural-secondary" />
                        <span>신청자 성함 <span className="text-red-500">*</span></span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="실명을 입력하세요"
                        className="w-full text-xs sm:text-sm px-4 py-3 bg-white border border-natural-secondary/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-primary focus:border-transparent font-medium"
                      />
                    </div>

                    {/* Phone input */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-bold text-natural-muted flex items-center space-x-1">
                        <Phone className="w-3.5 h-3.5 text-natural-secondary" />
                        <span>휴대폰 연락처 <span className="text-red-500">*</span></span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="010-0000-0000"
                        className="w-full text-xs sm:text-sm px-4 py-3 bg-white border border-natural-secondary/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-primary focus:border-transparent font-medium"
                      />
                    </div>
                  </div>

                  {/* Email & Location preferred */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-natural-muted flex items-center space-x-1">
                        <Mail className="w-3.5 h-3.5 text-natural-secondary" />
                        <span>이메일 주소 <span className="text-red-500">*</span></span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@gmail.com"
                        className="w-full text-xs sm:text-sm px-4 py-3 bg-white border border-natural-secondary/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-primary focus:border-transparent font-medium"
                      />
                    </div>

                    {/* Location Preferred */}
                    <div className="space-y-1.5">
                      <label htmlFor="location" className="text-xs font-bold text-natural-muted flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-natural-secondary" />
                        <span>희망 창업 지역 <span className="text-red-500">*</span></span>
                      </label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="예: 서울 마포구, 경기 성남시"
                        className="w-full text-xs sm:text-sm px-4 py-3 bg-white border border-natural-secondary/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-primary focus:border-transparent font-medium"
                      />
                    </div>
                  </div>

                  {/* Budget Dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="budget" className="text-xs font-bold text-natural-muted flex items-center space-x-1">
                      <CreditCard className="w-3.5 h-3.5 text-natural-secondary" />
                      <span>예상 창업 자본금 범위 <span className="text-red-500">*</span></span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full text-xs sm:text-sm px-4 py-3 bg-white border border-natural-secondary/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-primary focus:border-transparent font-bold text-natural-muted cursor-pointer"
                    >
                      <option value="5000-8000">5,000만 원 ~ 8,000만 원 (소자본 배달형 가능)</option>
                      <option value="8000-12000">8,000만 원 ~ 1억 2,000만 원 (표준형 매장 추천)</option>
                      <option value="12000-15000">1억 2,000만 원 ~ 1억 5,000만 원 (중형 카페형 가능)</option>
                      <option value="15000+">1억 5,000만 원 이상 (프리미엄 40평 매장 가능)</option>
                    </select>
                  </div>

                  {/* Restaurant Experience (Button style radios) */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-natural-muted block">외식업 프랜차이즈 창업 또는 운영 경험이 있으신가요?</span>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        id="experience-yes"
                        onClick={() => handleExperienceChange(true)}
                        className={`py-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          formData.hasExperience
                            ? "bg-natural-primary text-white border-natural-primary shadow-sm"
                            : "bg-white text-natural-text border-natural-secondary/60 hover:bg-natural-light"
                        }`}
                      >
                        예, 요식업 경험 있습니다.
                      </button>
                      <button
                        type="button"
                        id="experience-no"
                        onClick={() => handleExperienceChange(false)}
                        className={`py-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          !formData.hasExperience
                            ? "bg-natural-primary text-white border-natural-primary shadow-sm"
                            : "bg-white text-natural-text border-natural-secondary/60 hover:bg-natural-light"
                        }`}
                      >
                        아니요, 초보 창업자입니다.
                      </button>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-natural-muted flex items-center space-x-1">
                      <MessageSquare className="w-3.5 h-3.5 text-natural-secondary" />
                      <span>추가 문의 사항 및 하고 싶으신 말씀 <span className="text-natural-secondary font-normal">(선택)</span></span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="상담을 위한 특이사항이나 통화 편한 시간대를 기입해 주세요."
                      className="w-full text-xs sm:text-sm px-4 py-3 bg-white border border-natural-secondary/60 rounded-xl focus:outline-none focus:ring-2 focus:ring-natural-primary focus:border-transparent font-medium resize-none"
                    />
                  </div>

                  {/* Privacy Policy & Submit */}
                  <div className="space-y-4 pt-2">
                    {/* Compact privacy text & box */}
                    <div className="bg-natural-secondary/20 p-3 rounded-xl text-[10px] text-natural-muted leading-relaxed font-normal border border-natural-secondary/40">
                      <p className="font-bold text-natural-text mb-1">개인정보 수집 및 동의 안내</p>
                      - 수집항목: 성함, 연락처, 이메일, 희망 지역, 예상 예산, 창업 유무 <br />
                      - 이용목적: 가맹 개설 1:1 비대면 전화 상담 및 상권 분석 지원 <br />
                      - 보관기간: 상담 완료 후 1년 이내 즉시 파기 (언제든 파기 요청 가능)
                    </div>

                    <label className="flex items-start space-x-2.5 text-xs text-natural-muted font-bold cursor-pointer select-none">
                      <input
                        type="checkbox"
                        id="agree-checkbox"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                        className="w-4 h-4 rounded border-natural-secondary text-natural-primary focus:ring-natural-primary mt-0.5"
                      />
                      <span>위의 개인정보 수집 및 마케팅 이용 목적에 전적으로 동의합니다. <span className="text-red-500">*</span></span>
                    </label>

                    <button
                      type="submit"
                      id="submit-inquiry-btn"
                      disabled={loading}
                      className="w-full bg-natural-primary hover:bg-natural-primary/95 text-white font-bold text-sm py-4 rounded-2xl shadow-lg shadow-natural-primary/25 transition-all hover:-translate-y-0.5 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>신청서 전송 중...</span>
                        </>
                      ) : (
                        <>
                          <span>무료 1:1 창업 상담 예약 신청하기</span>
                          <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
