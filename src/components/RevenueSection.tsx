import { useState } from "react";
import { storeSizeConfigs } from "../data";
import { StoreSizeConfig } from "../types";
import { HelpCircle, Calculator, Info, Check } from "lucide-react";

export default function RevenueSection() {
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(1); // Default to 25-pyeong (index 1)
  const currentConfig: StoreSizeConfig = storeSizeConfigs[selectedSizeIndex];

  // Dynamic state for slider
  const [customMonthlySales, setCustomMonthlySales] = useState(currentConfig.estMonthlySales);

  // When tab changes, reset custom sales to that config's default
  const handleTabChange = (index: number) => {
    setSelectedSizeIndex(index);
    setCustomMonthlySales(storeSizeConfigs[index].estMonthlySales);
  };

  // Profit calculation logic
  const foodCost = Math.round(customMonthlySales * (currentConfig.foodCostPercent / 100));
  const laborCost = Math.round(customMonthlySales * (currentConfig.laborCostPercent / 100));
  const rentCost = currentConfig.rentCost;
  const royaltyCost = Math.round(customMonthlySales * (currentConfig.royaltyPercent / 100));
  const utilityCost = Math.round(customMonthlySales * (0.05)) + currentConfig.utilityCost; // 5% variable + baseline static
  
  const totalExpense = foodCost + laborCost + rentCost + royaltyCost + utilityCost;
  const netProfit = customMonthlySales - totalExpense;
  const netProfitMargin = ((netProfit / customMonthlySales) * 100).toFixed(1);

  // Helper function to format currency in Korean Won (억원, 만원)
  const formatKRW = (amount: number) => {
    if (amount >= 100000000) {
      const eok = Math.floor(amount / 100000000);
      const man = Math.round((amount % 100000000) / 10000);
      return man > 0 ? `${eok}억 ${man.toLocaleString()}만원` : `${eok}억원`;
    }
    return `${(amount / 10000).toLocaleString()}만원`;
  };

  return (
    <section id="revenue-structure" className="py-20 md:py-28 bg-natural-bg border-b border-natural-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-natural-primary font-bold text-xs tracking-widest uppercase">REVENUE STUDY</span>
          <h2 className="text-3xl sm:text-4xl font-serif text-natural-text tracking-tight font-medium">
            투명한 창업 비용 & <span className="text-natural-primary font-serif-italic font-bold">수익 구조 분석</span>
          </h2>
          <p className="text-sm sm:text-base text-natural-muted max-w-2xl mx-auto leading-relaxed">
            리프버거는 부풀린 개설 견적이나 가짜 마진을 자랑하지 않습니다. 실제 가맹점 매출 데이터 기반의 정밀 시뮬레이터를 통해 실현 가능한 수익 구조를 눈으로 직접 확인하세요.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 max-w-2xl mx-auto">
          {storeSizeConfigs.map((config, index) => (
            <button
              key={index}
              id={`tab-store-size-${index}`}
              onClick={() => handleTabChange(index)}
              className={`flex-1 min-w-[150px] py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold tracking-tight border transition-all cursor-pointer ${
                selectedSizeIndex === index
                  ? "bg-natural-primary text-white border-natural-primary shadow-lg shadow-natural-primary/25"
                  : "bg-white text-natural-text border-natural-secondary/60 hover:bg-natural-light"
              }`}
            >
              {config.pyeong}평형 모델
              <span className="block text-[10px] font-normal opacity-85 mt-0.5">
                {index === 0 ? "포장&배달형" : index === 1 ? "표준 카페형" : "프리미엄 대형"}
              </span>
            </button>
          ))}
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Investment Cost Breakdown Table */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-[32px] border border-natural-secondary/50 shadow-md space-y-6">
            <div className="border-b border-natural-light pb-4">
              <h3 className="text-lg font-bold text-natural-text">
                {currentConfig.size} 개설 투자 세부비용
              </h3>
              <p className="text-xs text-natural-muted mt-1">상가 보증금 및 권리금 등 임대비용을 제외한 순수 매장 오픈 견적입니다.</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-natural-light text-[11px] sm:text-xs text-natural-muted uppercase font-bold">
                    <th className="py-3 px-2">개설 항목</th>
                    <th className="py-3 px-2">세부 명세</th>
                    <th className="py-3 px-2 text-right">금액 (부가세 별도)</th>
                  </tr>
                </thead>
                <tbody className="text-xs sm:text-sm text-natural-text divide-y divide-natural-light">
                  <tr>
                    <td className="py-3.5 px-2 font-bold text-natural-text">가맹비 (가입비)</td>
                    <td className="py-3.5 px-2 text-natural-muted">상표권 사용, 노하우 전수, 영업권 보장</td>
                    <td className="py-3.5 px-2 text-right font-medium">{currentConfig.franchiseFee.toLocaleString()} 만원</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-2 font-bold text-natural-text">교육비</td>
                    <td className="py-3.5 px-2 text-natural-muted">현장 실습, 주방 조리, 경영 마케팅 교육 (7일)</td>
                    <td className="py-3.5 px-2 text-right font-medium">{currentConfig.educationFee.toLocaleString()} 만원</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-2 font-bold text-natural-text">계약보증금</td>
                    <td className="py-3.5 px-2 text-natural-muted">가맹 계약 이행 보증금 (폐점 시 전액 반환)</td>
                    <td className="py-3.5 px-2 text-right font-medium">{currentConfig.deposit.toLocaleString()} 만원</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-2 font-bold text-natural-text">인테리어 시공</td>
                    <td className="py-3.5 px-2 text-natural-muted">유기농 감성 우드 인테리어 (평당 {(currentConfig.interiorCost / currentConfig.pyeong).toFixed(0)}만원)</td>
                    <td className="py-3.5 px-2 text-right font-medium">{currentConfig.interiorCost.toLocaleString()} 만원</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-2 font-bold text-natural-text">주방 설비 및 집기</td>
                    <td className="py-3.5 px-2 text-natural-muted">냉동/냉장창고, 자동 그릴러, 펄프 포장 설비 등</td>
                    <td className="py-3.5 px-2 text-right font-medium">{currentConfig.equipmentCost.toLocaleString()} 만원</td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-2 font-bold text-natural-text">간판 및 내외부 사인</td>
                    <td className="py-3.5 px-2 text-natural-muted">LED 채널 간판, 브랜드 포스터 프레임, 윈도우 그래픽</td>
                    <td className="py-3.5 px-2 text-right font-medium">{currentConfig.signageCost.toLocaleString()} 만원</td>
                  </tr>
                  <tr className="bg-natural-light">
                    <td className="py-4 px-2 font-black text-natural-dark">합계 (초기 창업 비용)</td>
                    <td className="py-4 px-2 text-natural-muted font-bold text-[11px] sm:text-xs">가맹/교육비 전액 한정 할인 혜택 적용 전 금액</td>
                    <td className="py-4 px-2 text-right font-black text-natural-primary text-sm sm:text-base">
                      {currentConfig.totalCost.toLocaleString()} 만원
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Special Discount Notice Banner */}
            <div className="bg-natural-light border border-natural-secondary rounded-2xl p-4 flex items-start space-x-3 text-xs text-natural-muted">
              <Check className="w-5 h-5 text-natural-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-natural-text text-sm">가맹 계약 10호점 선착순 한정 프로모션 혜택</p>
                <p className="mt-1 leading-relaxed text-natural-muted/90">
                  현재 본사 신규 상생 프로모션 적용 시 <strong className="font-bold text-natural-text">가맹비 면제(1,000만원)</strong> 및 <strong className="font-bold text-natural-text">교육비 50% 할인(250만원)</strong> 혜택을 전면 제공합니다! 실 창업 비용에서 총 <strong className="font-black text-natural-primary">1,250만 원이 추가 차감</strong>됩니다.
                </p>
              </div>
            </div>
          </div>

          {/* Right Block: Dynamic Profit Simulator */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-[32px] border border-natural-secondary/50 shadow-md space-y-6">
            <div className="border-b border-natural-light pb-4">
              <div className="flex items-center space-x-2 text-natural-primary">
                <Calculator className="w-5 h-5" />
                <h3 className="text-lg font-bold text-natural-text">실시간 순수익 시뮬레이터</h3>
              </div>
              <p className="text-xs text-natural-muted mt-1">예상 매출을 조절하여 세부 영업 지출과 기대 월 순이익을 확인해보세요.</p>
            </div>

            {/* Monthly Sales Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-xs sm:text-sm font-bold text-natural-muted">희망 예상 월 매출</span>
                <span className="text-lg sm:text-xl font-black text-natural-primary font-display">
                  {formatKRW(customMonthlySales)}
                </span>
              </div>
              <input
                id="sales-slider"
                type="range"
                min={currentConfig.estMonthlySales * 0.5}
                max={currentConfig.estMonthlySales * 1.8}
                step={currentConfig.pyeong === 15 ? 1000000 : 2000000}
                value={customMonthlySales}
                onChange={(e) => setCustomMonthlySales(Number(e.target.value))}
                className="w-full h-2 bg-natural-secondary rounded-lg appearance-none cursor-pointer accent-natural-primary focus:outline-none focus:ring-2 focus:ring-natural-accent"
              />
              <div className="flex justify-between text-[10px] text-natural-muted font-mono">
                <span>{formatKRW(currentConfig.estMonthlySales * 0.5)}</span>
                <span>평균치: {formatKRW(currentConfig.estMonthlySales)}</span>
                <span>{formatKRW(currentConfig.estMonthlySales * 1.8)}</span>
              </div>
            </div>

            {/* Calculations Panel */}
            <div className="bg-natural-light rounded-2xl p-4 sm:p-5 space-y-3.5 text-xs sm:text-sm">
              <div className="flex justify-between text-natural-muted">
                <span>1. 재료비 (식자재 원가 {currentConfig.foodCostPercent}%)</span>
                <span className="font-medium text-natural-text">-{formatKRW(foodCost)}</span>
              </div>
              <div className="flex justify-between text-natural-muted">
                <span>2. 평균 임대료 (고정 월세)</span>
                <span className="font-medium text-natural-text">-{formatKRW(rentCost)}</span>
              </div>
              <div className="flex justify-between text-natural-muted">
                <span>3. 평균 인건비 (정직원+알바 {currentConfig.laborCostPercent}%)</span>
                <span className="font-medium text-natural-text">-{formatKRW(laborCost)}</span>
              </div>
              <div className="flex justify-between text-natural-muted">
                <span>4. 프랜차이즈 로열티 ({currentConfig.royaltyPercent}%)</span>
                <span className="font-medium text-natural-text">-{formatKRW(royaltyCost)}</span>
              </div>
              <div className="flex justify-between text-natural-muted">
                <span>5. 공과금 / 카드수수료 / 기타 잡비</span>
                <span className="font-medium text-natural-text">-{formatKRW(utilityCost)}</span>
              </div>

              <div className="border-t border-natural-secondary/50 my-3 pt-3 flex justify-between items-center bg-natural-secondary/25 -mx-4 -mb-4 p-4 rounded-b-2xl">
                <div>
                  <div className="text-xs font-bold text-natural-text">예상 월 기대 순이익</div>
                  <div className="text-[10px] text-natural-muted mt-0.5">순이익률 약 {netProfitMargin}% 기준</div>
                </div>
                <div className="text-right">
                  <div className="text-base sm:text-lg font-black text-natural-primary font-display">
                    +{formatKRW(netProfit)}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-[10px] text-natural-muted bg-natural-light border border-natural-secondary/30 rounded-xl p-3">
              <Info className="w-4 h-4 text-natural-muted shrink-0" />
              <p className="leading-tight">
                위 데이터는 상권 입지 조건, 점주의 운영 형태(직접운영/오토매장), 성수기/비성수기 요인 등에 따라 실제 수치와 편차가 있을 수 있습니다. 상세 상권 매출 데이터는 대면 상담 시 상권분석 보고서를 제공합니다.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
