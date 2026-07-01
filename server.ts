import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: string;
  budget: string;
  hasExperience: boolean;
  message: string;
  status: 'Pending' | 'Consulting' | 'Completed' | 'Canceled';
  adminNotes?: string;
  createdAt: string;
}

// Memory Database with Realistic Seed Data
let inquiries: Inquiry[] = [
  {
    id: "inq_1",
    name: "김민수",
    phone: "010-1234-5678",
    email: "minsu.kim@gmail.com",
    location: "서울 마포구",
    budget: "12000-15000",
    hasExperience: true,
    message: "홍대 인근 상권에 리프버거 가맹점 개설을 희망합니다. 현재 디저트 카페를 양도하고 외식업 수제버거 창업을 고려하고 있으며, 자본금은 최대 1.5억까지 조달 가능합니다. 구체적인 개설 절차와 인테리어 실측 비용이 궁금합니다.",
    status: "Pending",
    adminNotes: "전화 상담 예정. 홍대 메인 거리 입지 후보군 보유 확인 필요.",
    createdAt: "2026-06-29T10:30:00.000Z"
  },
  {
    id: "inq_2",
    name: "이영희",
    phone: "010-9876-5432",
    email: "younghee.lee@naver.com",
    location: "경기 성남시 분당구",
    budget: "8000-12000",
    hasExperience: false,
    message: "초보 창업자입니다. 본사 교육 프로그램이 얼마나 체계적인지, 주방 운영 동선이 간편한지 궁금합니다. 분당 정자동 학원가 및 아파트 단지 인근 상권을 알아보고 있습니다.",
    status: "Consulting",
    adminNotes: "1차 전화 상담 완료. 가맹 교육 일정이 타이트하다는 점 강조했음. 2차 대면 미팅 7월 2일 진행하기로 함.",
    createdAt: "2026-06-28T14:15:00.000Z"
  },
  {
    id: "inq_3",
    name: "박준서",
    phone: "010-4455-6677",
    email: "js.park@daum.net",
    location: "부산 해운대구",
    budget: "15000+",
    hasExperience: true,
    message: "부산 해운대 센텀시티점 오픈을 목표로 하고 있습니다. 현재 타사 치킨 프랜차이즈 5년째 운영 중이며 수제버거 업종전환 창업에 관심이 많습니다. 예상 수익 분석표 자료를 받아보고 싶습니다.",
    status: "Completed",
    adminNotes: "가맹 계약 체결 완료. 7월 15일 점포 실측 및 공사 시작 예정. 매우 긍정적이며 자본력 우수함.",
    createdAt: "2026-06-25T09:00:00.000Z"
  },
  {
    id: "inq_4",
    name: "최지우",
    phone: "010-3344-8899",
    email: "jiwoo.choi@kakao.com",
    location: "대전 서구",
    budget: "5000-8000",
    hasExperience: false,
    message: "소자본 창업을 희망하는데 15평형으로 개설이 가능할까요? 대전 서구 둔산동 상권에 소형 평수 점포를 하나 물색해 둔 상태입니다.",
    status: "Canceled",
    adminNotes: "예산 부족으로 자진 철회. 점포 입지가 골목 깊숙이 있어 버거 창업에는 부적합함을 피드백함. 추후 소자본 배달형 브랜드로 재유치 검토 예정.",
    createdAt: "2026-06-22T16:45:00.000Z"
  },
  {
    id: "inq_5",
    name: "정재현",
    phone: "010-7788-9900",
    email: "jh.jung@gmail.com",
    location: "인천 연수구 송도동",
    budget: "12000-15000",
    hasExperience: false,
    message: "송도 신도시 트리플스트리트 인근 상권에 입점하고 싶습니다. 주차가 편리하고 가시성이 좋은 코너 자리를 보유하고 있습니다. 본사에서 상권 매물 분석 및 입지 검증을 무료로 지원해 주시는지 여쭙고 싶습니다.",
    status: "Pending",
    adminNotes: "좋은 입지 코너 자리를 미리 점포 계약하려는 상태임. 가맹 영업팀 긴급 매칭 완료, 방문 실사 7월 1일 추진 중.",
    createdAt: "2026-06-30T11:20:00.000Z"
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Global middlewares
  app.use(express.json());

  // API Routes
  
  // 1. Get all inquiries
  app.get("/api/inquiries", (req, res) => {
    res.json(inquiries);
  });

  // 2. Submit a new inquiry
  app.post("/api/inquiries", (req, res) => {
    const { name, phone, email, location, budget, hasExperience, message } = req.body;
    
    if (!name || !phone || !email || !location || !budget) {
      return res.status(400).json({ error: "필수 입력 항목이 누락되었습니다." });
    }

    const newInquiry: Inquiry = {
      id: `inq_${Date.now()}`,
      name,
      phone,
      email,
      location,
      budget,
      hasExperience: !!hasExperience,
      message: message || "",
      status: "Pending",
      createdAt: new Date().toISOString(),
      adminNotes: ""
    };

    inquiries.unshift(newInquiry); // Insert at the beginning
    res.status(201).json(newInquiry);
  });

  // 3. Update inquiry status or notes (Admin task)
  app.patch("/api/inquiries/:id", (req, res) => {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    const inquiryIndex = inquiries.findIndex(inq => inq.id === id);
    if (inquiryIndex === -1) {
      return res.status(404).json({ error: "해당 상담 신청 내역을 찾을 수 없습니다." });
    }

    if (status) {
      inquiries[inquiryIndex].status = status;
    }
    if (adminNotes !== undefined) {
      inquiries[inquiryIndex].adminNotes = adminNotes;
    }

    res.json(inquiries[inquiryIndex]);
  });

  // 4. Delete an inquiry (Admin task)
  app.delete("/api/inquiries/:id", (req, res) => {
    const { id } = req.params;
    const inquiryIndex = inquiries.findIndex(inq => inq.id === id);
    
    if (inquiryIndex === -1) {
      return res.status(404).json({ error: "해당 상담 신청 내역을 찾을 수 없습니다." });
    }

    inquiries = inquiries.filter(inq => inq.id !== id);
    res.json({ success: true, message: "상담 신청 내역이 정상적으로 삭제되었습니다." });
  });

  // 5. Get system stats for Admin dashboard
  app.get("/api/stats", (req, res) => {
    const total = inquiries.length;
    const pending = inquiries.filter(i => i.status === "Pending").length;
    const consulting = inquiries.filter(i => i.status === "Consulting").length;
    const completed = inquiries.filter(i => i.status === "Completed").length;
    const canceled = inquiries.filter(i => i.status === "Canceled").length;

    // Budget distribution
    const budgetStats = inquiries.reduce((acc: Record<string, number>, inq) => {
      acc[inq.budget] = (acc[inq.budget] || 0) + 1;
      return acc;
    }, {});

    res.json({
      total,
      pending,
      consulting,
      completed,
      canceled,
      budgetStats
    });
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Leaf Burger server running on http://localhost:${PORT}`);
  });
}

startServer();
