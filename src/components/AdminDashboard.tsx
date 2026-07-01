import { useState, useEffect } from "react";
import { Inquiry } from "../types";
import { 
  Users, Clock, CheckCircle, XCircle, Search, Filter, 
  Trash2, RefreshCw, MessageSquare, Phone, Mail, MapPin, 
  ChevronRight, Calendar, Bookmark, Save, AlertCircle, FileSpreadsheet
} from "lucide-react";

interface AdminDashboardProps {
  onRefreshTrigger?: number;
}

export default function AdminDashboard({ onRefreshTrigger = 0 }: AdminDashboardProps) {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [selectedInquiryId, setSelectedInquiryId] = useState<string | null>(null);
  
  // Status and Notes modification states
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});
  const [savingNotes, setSavingNotes] = useState<Record<string, boolean>>({});
  const [notesMessage, setNotesMessage] = useState<Record<string, string>>({});

  const fetchInquiries = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/inquiries");
      if (!response.ok) throw new Error("데이터를 가져오는 중 실패했습니다.");
      const data = await response.json();
      setInquiries(data);
      
      // Initialize notes editing state
      const initialNotes: Record<string, string> = {};
      data.forEach((inq: Inquiry) => {
        initialNotes[inq.id] = inq.adminNotes || "";
      });
      setEditingNotes(initialNotes);

      // Auto-select first item if exists and nothing is selected
      if (data.length > 0 && !selectedInquiryId) {
        setSelectedInquiryId(data[0].id);
      }
    } catch (err: any) {
      setError(err.message || "서버 통신 중 장애가 일어났습니다.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, [onRefreshTrigger]);

  // Update Status API call
  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      if (!response.ok) throw new Error("상태 변경에 실패했습니다.");
      
      // Update local state
      setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, status: newStatus as any } : inq));
    } catch (err: any) {
      alert(err.message || "오류가 발생했습니다.");
    }
  };

  // Update Notes API call
  const handleSaveNotes = async (id: string) => {
    setSavingNotes(prev => ({ ...prev, [id]: true }));
    setNotesMessage(prev => ({ ...prev, [id]: "" }));
    try {
      const response = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminNotes: editingNotes[id] })
      });
      if (!response.ok) throw new Error("메모 저장에 실패했습니다.");
      
      setInquiries(prev => prev.map(inq => inq.id === id ? { ...inq, adminNotes: editingNotes[id] } : inq));
      setNotesMessage(prev => ({ ...prev, [id]: "메모가 임시 저장되었습니다." }));
      setTimeout(() => {
        setNotesMessage(prev => ({ ...prev, [id]: "" }));
      }, 2000);
    } catch (err: any) {
      setNotesMessage(prev => ({ ...prev, [id]: "에러 발생!" }));
    } finally {
      setSavingNotes(prev => ({ ...prev, [id]: false }));
    }
  };

  // Delete Inquiry API call
  const handleDeleteInquiry = async (id: string) => {
    if (!confirm("정말로 이 가맹 문의 신청을 대시보드에서 영구 삭제하시겠습니까?")) return;
    try {
      const response = await fetch(`/api/inquiries/${id}`, {
        method: "DELETE"
      });
      if (!response.ok) throw new Error("삭제에 실패했습니다.");

      setInquiries(prev => prev.filter(inq => inq.id !== id));
      if (selectedInquiryId === id) {
        setSelectedInquiryId(null);
      }
    } catch (err: any) {
      alert(err.message);
    }
  };

  // Local helper calculations
  const totalCount = inquiries.length;
  const pendingCount = inquiries.filter(i => i.status === "Pending").length;
  const consultingCount = inquiries.filter(i => i.status === "Consulting").length;
  const completedCount = inquiries.filter(i => i.status === "Completed").length;

  // Search & Filter logics
  const filteredInquiries = inquiries.filter(inq => {
    const matchesSearch = 
      inq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.phone.includes(searchTerm) ||
      inq.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inq.message && inq.message.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = statusFilter === "All" || inq.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const selectedInquiry = inquiries.find(inq => inq.id === selectedInquiryId) || null;

  // Budget formatting helper
  const getBudgetLabel = (budget: string) => {
    switch (budget) {
      case "5000-8000": return "5천만 ~ 8천만원";
      case "8000-12000": return "8천만 ~ 1.2억원";
      case "12000-15000": return "1.2억 ~ 1.5억원";
      case "15000+": return "1.5억원 이상";
      default: return budget;
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "Pending": return "bg-blue-50 text-blue-700 border-blue-200";
      case "Consulting": return "bg-amber-50 text-amber-700 border-amber-200";
      case "Completed": return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Canceled": return "bg-slate-100 text-slate-600 border-slate-200";
      default: return "bg-slate-50 text-slate-500 border-slate-200";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "Pending": return "접수완료(대기)";
      case "Consulting": return "상담진행중";
      case "Completed": return "가맹계약체결";
      case "Canceled": return "상담취소/보류";
      default: return status;
    }
  };

  return (
    <div id="admin-panel" className="bg-natural-dark text-white min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-natural-secondary/20 pb-6 mb-8 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-natural-secondary">
              <Users className="w-5 h-5" />
              <span className="text-xs font-bold tracking-widest uppercase">LEAF BURGER HQ PORTAL</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-white mt-1 font-medium">
              실시간 가맹 문의 관리자 대시보드
            </h2>
            <p className="text-xs text-natural-secondary/70 mt-1">신청된 가맹점주 문의 내역을 실시간 모니터링하고 배정 지사 상태를 관리할 수 있습니다.</p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              id="admin-refresh-btn"
              onClick={fetchInquiries}
              className="bg-natural-secondary/10 hover:bg-natural-secondary/20 text-natural-light font-bold text-xs px-4 py-2.5 rounded-xl border border-natural-secondary/30 flex items-center space-x-1.5 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>동기화 새로고침</span>
            </button>
            <button
              id="admin-export-btn"
              onClick={() => alert("Excel 파일 출력은 가맹 영업 ERP 라이센스 보유 시 정상 연동됩니다.")}
              className="bg-natural-primary hover:bg-natural-primary/90 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center space-x-1.5 cursor-pointer transition-colors animate-pulse"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>엑셀 다운로드</span>
            </button>
          </div>
        </div>

        {/* Statistical Summary Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-natural-secondary/15 p-5 rounded-[20px] border border-natural-secondary/30">
            <div className="text-[11px] text-natural-secondary/75 font-bold uppercase tracking-tight">총 가맹 상담수</div>
            <div className="text-2xl sm:text-3xl font-black text-white font-display mt-1">{totalCount}건</div>
          </div>
          <div className="bg-natural-secondary/15 p-5 rounded-[20px] border border-natural-secondary/30">
            <div className="text-[11px] text-blue-300 font-bold uppercase tracking-tight">미처리 대기 건수</div>
            <div className="text-2xl sm:text-3xl font-black text-blue-300 font-display mt-1">{pendingCount}건</div>
          </div>
          <div className="bg-natural-secondary/15 p-5 rounded-[20px] border border-natural-secondary/30">
            <div className="text-[11px] text-amber-300 font-bold uppercase tracking-tight">상담 진행 중</div>
            <div className="text-2xl sm:text-3xl font-black text-amber-300 font-display mt-1">{consultingCount}건</div>
          </div>
          <div className="bg-natural-secondary/15 p-5 rounded-[20px] border border-natural-secondary/30">
            <div className="text-[11px] text-natural-secondary font-bold uppercase tracking-tight">가맹 계약 체결 (성공)</div>
            <div className="text-2xl sm:text-3xl font-black text-natural-secondary font-display mt-1">{completedCount}건</div>
          </div>
        </div>

        {/* Filters and Search Bar row */}
        <div className="bg-natural-secondary/10 border border-natural-secondary/20 rounded-2xl p-4 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Status buttons */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {["All", "Pending", "Consulting", "Completed", "Canceled"].map((status) => (
              <button
                key={status}
                id={`filter-status-${status}`}
                onClick={() => setStatusFilter(status)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold tracking-tight border transition-all cursor-pointer ${
                  statusFilter === status
                    ? "bg-natural-primary text-white border-natural-primary"
                    : "bg-natural-secondary/10 text-natural-secondary border border-natural-secondary/20 hover:bg-natural-secondary/20 hover:text-white"
                }`}
              >
                {status === "All" ? "전체 목록" : getStatusLabel(status)}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-natural-secondary/60 w-4 h-4" />
            <input
              type="text"
              id="admin-search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="신청자명, 연락처, 지역 검색..."
              className="w-full text-xs bg-natural-dark border border-natural-secondary/40 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-natural-primary focus:border-transparent font-medium"
            />
          </div>
        </div>

        {/* Main Content Layout Grid: Left List (7), Right Detail View (5) */}
        {loading ? (
          <div className="text-center py-24 text-natural-secondary/70">
            <div className="w-8 h-8 border-2 border-natural-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs">데이터베이스와 실시간 동기화 중입니다...</p>
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="bg-natural-secondary/5 border border-natural-secondary/20 rounded-2xl py-24 text-center text-natural-secondary/50">
            <AlertCircle className="w-10 h-10 text-natural-secondary/40 mx-auto mb-3" />
            <p className="text-sm font-bold text-natural-secondary/80">조회 조건에 만족하는 상담 신청서가 없습니다.</p>
            <p className="text-xs text-natural-secondary/60 mt-1">검색어를 수정하시거나 필터 탭을 변경해 보세요.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* List Block (7 Columns) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs text-natural-secondary/65 font-bold mb-2 flex justify-between">
                <span>신청자 목록 ({filteredInquiries.length}명 검색됨)</span>
                <span>이름 클릭 시 상세 메모 확인 가능</span>
              </div>

              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    id={`inquiry-row-${inq.id}`}
                    onClick={() => setSelectedInquiryId(inq.id)}
                    className={`p-4 sm:p-5 rounded-2xl border text-left cursor-pointer transition-all ${
                      selectedInquiryId === inq.id
                        ? "bg-natural-secondary/20 border-natural-primary shadow-md"
                        : "bg-natural-secondary/5 border-natural-secondary/20 hover:border-natural-secondary/40 hover:bg-natural-secondary/10"
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-sm sm:text-base text-white">{inq.name}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeClass(inq.status)}`}>
                            {getStatusLabel(inq.status)}
                          </span>
                          {inq.hasExperience && (
                            <span className="bg-natural-primary/25 text-natural-secondary text-[9px] font-bold px-1.5 py-0.5 rounded border border-natural-primary/40">
                              경험있음
                            </span>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-natural-secondary/70 text-xs font-medium">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-3.5 h-3.5 shrink-0 text-natural-secondary/50" />
                            <span>{inq.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Phone className="w-3.5 h-3.5 shrink-0 text-natural-secondary/50" />
                            <span>{inq.phone}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right flex flex-col items-end space-y-1.5 shrink-0">
                        <span className="text-[10px] text-natural-secondary/40 font-mono">
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </span>
                        <span className="text-xs text-natural-secondary font-bold">
                          {getBudgetLabel(inq.budget)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed View / Notes block (5 Columns) */}
            <div className="lg:col-span-5">
              {selectedInquiry ? (
                <div id="detail-card-panel" className="bg-natural-secondary/10 rounded-[32px] border border-natural-secondary/30 p-6 sm:p-8 space-y-6">
                  
                  {/* Card Header Profile */}
                  <div className="border-b border-natural-secondary/20 pb-5">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-[10px] text-natural-secondary font-bold uppercase tracking-widest">APPLICANT PROFILE</div>
                        <h3 className="text-xl font-bold text-white mt-1 font-serif">{selectedInquiry.name}</h3>
                        <p className="text-xs text-natural-secondary/60 mt-1">신청 고유번호: {selectedInquiry.id}</p>
                      </div>

                      <button
                        onClick={() => handleDeleteInquiry(selectedInquiry.id)}
                        className="text-natural-secondary/50 hover:text-red-400 p-2 hover:bg-natural-secondary/15 rounded-xl transition-colors cursor-pointer"
                        title="신청서 영구 삭제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Core detail information block */}
                  <div className="space-y-4 text-xs sm:text-sm">
                    <div className="grid grid-cols-3 py-2 border-b border-natural-secondary/15">
                      <span className="text-natural-secondary font-bold">연락처</span>
                      <a href={`tel:${selectedInquiry.phone}`} className="col-span-2 text-white hover:underline hover:text-natural-primary font-semibold">
                        {selectedInquiry.phone}
                      </a>
                    </div>
                    <div className="grid grid-cols-3 py-2 border-b border-natural-secondary/15">
                      <span className="text-natural-secondary font-bold">이메일</span>
                      <a href={`mailto:${selectedInquiry.email}`} className="col-span-2 text-white hover:underline hover:text-natural-primary font-semibold break-all">
                        {selectedInquiry.email}
                      </a>
                    </div>
                    <div className="grid grid-cols-3 py-2 border-b border-natural-secondary/15">
                      <span className="text-natural-secondary font-bold">희망 지역</span>
                      <span className="col-span-2 text-white font-semibold">{selectedInquiry.location}</span>
                    </div>
                    <div className="grid grid-cols-3 py-2 border-b border-natural-secondary/15">
                      <span className="text-natural-secondary font-bold">창업 예산</span>
                      <span className="col-span-2 text-natural-secondary font-bold">{getBudgetLabel(selectedInquiry.budget)}</span>
                    </div>
                    <div className="grid grid-cols-3 py-2 border-b border-natural-secondary/15">
                      <span className="text-natural-secondary font-bold">요식업 경험</span>
                      <span className="col-span-2 text-white font-semibold">{selectedInquiry.hasExperience ? "경험 있음" : "무경험 (초보 창업자)"}</span>
                    </div>

                    {/* Applicant message block */}
                    <div className="space-y-1.5 pt-2">
                      <span className="text-natural-secondary font-bold block">고객 요청 메세지</span>
                      <div className="bg-natural-dark/60 p-4 rounded-xl border border-natural-secondary/15 text-xs text-natural-light leading-relaxed font-normal whitespace-pre-line max-h-36 overflow-y-auto">
                        {selectedInquiry.message || "남겨진 특별 메시지가 없습니다."}
                      </div>
                    </div>
                  </div>

                  {/* Operational status modifier buttons */}
                  <div className="space-y-2 border-t border-natural-secondary/20 pt-5">
                    <span className="text-xs font-bold text-natural-secondary block">가맹 상담 심사 상태</span>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(["Pending", "Consulting", "Completed", "Canceled"] as const).map((status) => (
                        <button
                          key={status}
                          onClick={() => handleUpdateStatus(selectedInquiry.id, status)}
                          className={`py-2 px-1 rounded-lg text-[10px] font-bold border text-center transition-all cursor-pointer ${
                            selectedInquiry.status === status
                              ? "bg-natural-dark text-white border-natural-primary shadow-sm"
                              : "bg-natural-secondary/10 text-natural-secondary border border-natural-secondary/20 hover:bg-natural-secondary/20"
                          }`}
                        >
                          {status === "Pending" ? "대기" : status === "Consulting" ? "진행" : status === "Completed" ? "완료" : "보류"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Administrative Notes Editor (Real-time patchable) */}
                  <div className="space-y-2 border-t border-natural-secondary/20 pt-5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-natural-secondary block">본사 내부 상담 비고록 (메모)</span>
                      {notesMessage[selectedInquiry.id] && (
                        <span className="text-[10px] text-natural-secondary font-bold animate-pulse">
                          {notesMessage[selectedInquiry.id]}
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <textarea
                        value={editingNotes[selectedInquiry.id] || ""}
                        onChange={(e) => setEditingNotes({ ...editingNotes, [selectedInquiry.id]: e.target.value })}
                        placeholder="통화 시간대나 구체적인 조율 상권 분석 피드백 메모를 입력하세요..."
                        rows={3}
                        className="w-full text-xs bg-natural-dark border border-natural-secondary/40 rounded-xl p-3.5 pr-10 text-slate-300 focus:outline-none focus:ring-1 focus:ring-natural-primary focus:border-transparent resize-none font-medium leading-relaxed"
                      />
                      <button
                        onClick={() => handleSaveNotes(selectedInquiry.id)}
                        disabled={savingNotes[selectedInquiry.id]}
                        className="absolute right-2.5 bottom-2.5 bg-natural-primary hover:bg-natural-primary/90 text-white p-2 rounded-lg cursor-pointer transition-colors"
                        title="메모 임시 저장"
                      >
                        <Save className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="bg-natural-secondary/5 border border-natural-secondary/20 rounded-3xl p-8 text-center text-natural-secondary/50">
                  <p className="text-xs">상세 카드를 로드하려면 왼쪽 목록에서 신청자를 선택하십시오.</p>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
