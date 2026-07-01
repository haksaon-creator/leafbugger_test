export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  budget: string; // e.g. "5000-8000", "8000-12000", "12000+" (만원)
  hasExperience: boolean;
  message: string;
  status: 'Pending' | 'Consulting' | 'Completed' | 'Canceled';
  adminNotes?: string;
  createdAt: string;
}

export interface StoreSizeConfig {
  size: string; // "15평 (소형)" | "25평 (중형)" | "40평 (대형)"
  pyeong: number;
  franchiseFee: number; // 가맹비
  educationFee: number; // 교육비
  deposit: number; // 보증금
  interiorCost: number; // 인테리어
  equipmentCost: number; // 주방/집기
  signageCost: number; // 간판/내외장
  totalCost: number; // 합계 (천만원 단위)
  
  // Monthly calculations
  estMonthlySales: number; // 예상 월 매출 (원)
  foodCostPercent: number; // 재료비 (%)
  laborCostPercent: number; // 인건비 (%)
  rentCost: number; // 임대료 (원)
  royaltyPercent: number; // 로열티 (%)
  utilityCost: number; // 수도광열비 및 기타 (원)
}

export interface SuccessStory {
  id: string;
  storeName: string;
  ownerName: string;
  age: string;
  monthlySales: string;
  netProfitRate: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
}

export interface BlogReview {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  rating: number;
  tags: string[];
  source: 'naver' | 'instagram' | 'youtube';
  likes: number;
}
