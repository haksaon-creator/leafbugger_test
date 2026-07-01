import { StoreSizeConfig, SuccessStory, BlogReview } from "./types";

// Franchise Store Size Configurations and Revenue Models
export const storeSizeConfigs: StoreSizeConfig[] = [
  {
    size: "15평 (소형 / 포장&배달 특화형)",
    pyeong: 15,
    franchiseFee: 1000, // 가맹비 (만원)
    educationFee: 500,  // 교육비 (만원)
    deposit: 500,       // 계약이행보증금 (만원 - 반환형)
    interiorCost: 2700, // 인테리어 (평당 180만원)
    equipmentCost: 2500, // 주방 기기 및 집기
    signageCost: 800,   // 간판 및 내외장 사인
    totalCost: 8000,    // 총 창업비용 (임대보증금 제외)
    
    // 월간 수익 시뮬레이션 모델
    estMonthlySales: 35000000, // 예상 월 매출 3,500만원
    foodCostPercent: 32,      // 식자재비 32%
    laborCostPercent: 20,     // 인건비 20% (점주 직접 운영 + 파트타임)
    rentCost: 2000000,        // 월세 200만원
    royaltyPercent: 2,        // 로열티 2%
    utilityCost: 1800000      // 수도광열비/카드수수료/기타마케팅비 포함 180만원
  },
  {
    size: "25평 (중형 / 카페형 홀&배달 복합매장)",
    pyeong: 25,
    franchiseFee: 1000,
    educationFee: 500,
    deposit: 500,
    interiorCost: 4250, // 평당 170만원
    equipmentCost: 3200,
    signageCost: 1000,
    totalCost: 11450,
    
    estMonthlySales: 55000000, // 예상 월 매출 5,500만원
    foodCostPercent: 31,      // 대량 사입으로 원가율 소폭 절감
    laborCostPercent: 22,     // 인건비 22% (홀/주방 직원 배치)
    rentCost: 3500000,        // 월세 350만원
    royaltyPercent: 2,
    utilityCost: 2800000      // 관리비/카드/기타 280만원
  },
  {
    size: "40평 (대형 / 프리미엄 플래그십 매장)",
    pyeong: 40,
    franchiseFee: 1000,
    educationFee: 500,
    deposit: 500,
    interiorCost: 6400, // 평당 160만원
    equipmentCost: 4000,
    signageCost: 1200,
    totalCost: 14600,
    
    estMonthlySales: 90000000, // 예상 월 매출 9,000만원
    foodCostPercent: 30,      // 원가율 최적화 30%
    laborCostPercent: 24,     // 정직원 위주 안정적 서비스
    rentCost: 6000000,        // 월세 600만원
    royaltyPercent: 2,
    utilityCost: 4500000      // 450만원
  }
];

// Success Stories
export const successStories: SuccessStory[] = [
  {
    id: "story_1",
    storeName: "강남역점",
    ownerName: "김태한 점주",
    age: "30대 후반",
    monthlySales: "9,800만 원",
    netProfitRate: "28.5%",
    title: "대기업 퇴사 후 첫 창업, 월 순수익 2,700만 원 달성!",
    description: "남녀노소 호불호 갈리지 않는 건강한 수제버거라는 점에 매료되어 창업을 결정했습니다. 본사의 철저한 상권 분석 덕분에 강남 이면도로였음에도 불구하고 직장인 점심 수요와 저녁 맥주 세트 판매로 높은 수익을 올리고 있습니다. 주방 조리가 원팩 시스템으로 초보인 저도 일주일 교육만으로 마스터했습니다.",
    tags: ["청년창업", "고수익매장", "초보창업"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "story_2",
    storeName: "마포공덕점",
    ownerName: "이지윤 점주",
    age: "40대 초반",
    monthlySales: "5,200만 원",
    netProfitRate: "26.8%",
    title: "경력 단절 주부에서 대박 가맹점주로 변신에 성공했어요",
    description: "아이들을 키우며 할 수 있는 안정적인 사업을 찾던 중 리프버거의 '친환경 유기농 수제 버거' 컨셉을 보고 반했습니다. 학부모 모임 단체 주문과 주말 가족 단위 고객 유치로 매출이 안정적입니다. 특히 본사의 친절하고 세심한 사후 지원이 큰 의지가 되었습니다.",
    tags: ["여성창업", "가족친화매장", "안정적수익"],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "story_3",
    storeName: "광교중앙점",
    ownerName: "최현석 점주",
    age: "50대 초반",
    monthlySales: "6,500만 원",
    netProfitRate: "27.2%",
    title: "치킨집 운영 7년 후 리프버거 업종전환, 삶의 질이 달라졌습니다",
    description: "기존에 하던 치킨집은 밤늦은 운영과 튀김 작업의 고단함으로 몸이 많이 망가졌었습니다. 리프버거로 업종을 변경한 뒤로는 저녁 9시 깔끔한 마감이 가능해져 저녁이 있는 삶을 살고 있습니다. 버거 원팩 시스템으로 기름 냄새 없이 주방이 늘 쾌적하며, 마진율 또한 이전 매장 대비 훨씬 높습니다.",
    tags: ["업종전환", "워라밸창업", "부부창업"],
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
  }
];

// Blog & SNS Reviews
export const blogReviews: BlogReview[] = [
  {
    id: "rev_1",
    title: "[여의도 맛집] 드디어 가본 초록초록 '리프버거' 솔직후기 (아보카도 버거 존맛)",
    excerpt: "요즘 인스타에서 건강한 수제버거로 엄청 핫한 리프버거 여의도점에 다녀왔어요! 유기농 번이랑 신선한 야채가 아삭아삭 씹히는게 먹어도 죄책감 없는 건강한 수제버거 맛집 인정입니다. 리프버거만의 그린시그니처 소스가 대박이에요...",
    author: "푸디_해피데이",
    date: "2026-06-25",
    rating: 5,
    tags: ["수제버거맛집", "리프버거후기", "데이트코스"],
    source: "naver",
    likes: 124
  },
  {
    id: "rev_2",
    title: "오늘 점심은 회사 근처 신규오픈 '리프버거' 포장! 🥑🍔",
    excerpt: "지나가다 인테리어가 카페처럼 너무 예뻐서 가봤는데 분위기 대박이네요. 버거도 정말 맛있고 패키지도 플라스틱이 아닌 생분해 펄프 용기를 쓰더라구요! 맛도 지구도 챙기는 리프버거 흥했으면 좋겠어요. 가맹점이 울동네에도 생겼으면...",
    author: "green_life_99",
    date: "2026-06-28",
    rating: 5,
    tags: ["리프버거", "건강한점심", "친환경브랜드"],
    source: "instagram",
    likes: 342
  },
  {
    id: "rev_3",
    title: "[창업정보] 요즘 핫한 샐러드+버거 하이브리드 리프버거 매장 분석 및 이용기",
    excerpt: "요즘 유기농 수제버거와 샐러드 보울을 함께 파는 '리프버거' 브랜드의 상승세가 무섭다. 2030 여성층과 헬스케어 족의 열광적인 반응을 이끌어내고 있는데, 직접 가보니 깔끔한 오픈 키친과 키오스크 비대면 주문, 그리고 특유의 자연친화적인 우드톤 인테리어가 매출 견인 요인으로 보임...",
    author: "성공창업연구소_박소장",
    date: "2026-06-18",
    rating: 4,
    tags: ["수제버거창업", "외식업트렌드", "리프버거매출"],
    source: "naver",
    likes: 89
  },
  {
    id: "rev_4",
    title: "헬린이의 리프버거 치킨 가슴살 버거 먹방! 탄단지 완벽하네요 💪",
    excerpt: "다이어트 중인데 수제버거 너무 땡겨서 검색하다가 발견한 리프버거! 100% 호밀 통밀번에 닭가슴살 패티에 지방 함량 적은 그린 소스라니.. 죄책감 zero! 탄단지 비율 완전 훌륭하고 운동 후에 먹기 너무 좋습니다. 강추강추!!",
    author: "iron_gym_jun",
    date: "2026-06-29",
    rating: 5,
    tags: ["오운완", "다이어트버거", "리프버거식단"],
    source: "instagram",
    likes: 412
  }
];
