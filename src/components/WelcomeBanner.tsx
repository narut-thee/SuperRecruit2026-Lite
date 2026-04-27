import { useState, useEffect } from "react";
import { Search, Plus, TrendingUp, Clock, ChevronLeft, ChevronRight, Megaphone } from "lucide-react";

interface WelcomeBannerProps {
  onCreateJob?: () => void;
  onSearchTalent?: () => void;
}

const SERVICE_MESSAGES = [
  {
    id: 1,
    emoji: "🔍",
    title: "Search Challenge #8",
    text: "บ่ายวันพุธนี้! Live สาธิตค้นหา System Analyst แบบ Step-by-Step จองที่นั่งฟรีได้เลย",
    date: "วันพุธ 1 เม.ย. 14:00 น.",
    color: "from-sky-50 to-blue-50",
    accent: "text-blue-600",
    border: "border-blue-100",
  },
  {
    id: 2,
    emoji: "✨",
    title: "Tips ประจำสัปดาห์",
    text: "รู้ไหมว่า? การส่ง Email จีบพร้อม Personalized Message เพิ่ม Response Rate ได้ถึง 3x เทียบกับ Cold Message",
    date: "20 เม.ย. 2568",
    color: "from-amber-50 to-yellow-50",
    accent: "text-amber-600",
    border: "border-amber-100",
  },
  {
    id: 3,
    emoji: "🏆",
    title: "Feature ใหม่: AI Match Score",
    text: "ตอนนี้ Top Picks ของคุณมี AI Match Score แสดงความเหมาะสมกับ JD ลองดูได้เลยในหน้า Top Picks!",
    date: "18 เม.ย. 2568",
    color: "from-emerald-50 to-teal-50",
    accent: "text-emerald-600",
    border: "border-emerald-100",
  },
];

export default function WelcomeBanner({ onCreateJob, onSearchTalent }: WelcomeBannerProps) {
  const [msgIdx, setMsgIdx] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      goNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [msgIdx]);

  const goNext = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setMsgIdx((i) => (i + 1) % SERVICE_MESSAGES.length);
      setAnimating(false);
    }, 200);
  };

  const goPrev = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setMsgIdx((i) => (i - 1 + SERVICE_MESSAGES.length) % SERVICE_MESSAGES.length);
      setAnimating(false);
    }, 200);
  };

  const msg = SERVICE_MESSAGES[msgIdx];

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] text-gray-400 font-medium mb-1">วันอาทิตย์, 20 เมษายน 2568</p>
          <h1 className="text-[26px] font-bold text-[#1A1A2E] leading-tight">สวัสดี, คุณอลิสา</h1>
          <div className="flex items-center gap-5 text-[14px] text-gray-500">
            <span className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#0DC2FF]" />
              ผู้สมัครใหม่รอพิจารณา{" "}
              <strong className="text-[#1A1A2E] font-semibold">45 ราย</strong>
            </span>
            <span className="text-gray-300">|</span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#127EE3]" />
              นัดสัมภาษณ์วันนี้{" "}
              <strong className="text-[#1A1A2E] font-semibold">3 ท่าน</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0 pt-1">
          <button
            onClick={onCreateJob}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-600 hover:border-[#127EE3] hover:text-[#127EE3] text-[13.5px] font-semibold rounded-xl transition-all bg-white"
          >
            <Plus className="w-4 h-4" />
            สร้างประกาศงาน
          </button>
          <button
            onClick={onSearchTalent}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] hover:from-[#0e6bc7] hover:to-[#0aabde] text-white text-[13.5px] font-bold rounded-xl transition-all shadow-md shadow-[#127EE3]/25"
          >
            <Search className="w-4 h-4" />
            ค้นหา Talent
          </button>
        </div>
      </div>

      <div className={`relative bg-gradient-to-r ${msg.color} border ${msg.border} rounded-2xl px-5 py-3.5 transition-opacity duration-200 ${animating ? "opacity-0" : "opacity-100"}`}>
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-sm text-[18px]">
            {msg.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <span className={`text-[11.5px] font-bold ${msg.accent}`}>{msg.title}</span>
              <span className="text-[10.5px] text-gray-400">{msg.date}</span>
              <div className="flex items-center gap-1 ml-auto flex-shrink-0">
                <Megaphone className="w-3 h-3 text-gray-300" />
                <span className="text-[10px] text-gray-400">จากทีม Service</span>
              </div>
            </div>
            <p className="text-[12.5px] text-gray-600 leading-snug line-clamp-1">{msg.text}</p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
            <button onClick={goPrev} className="w-6 h-6 rounded-full bg-white/70 hover:bg-white flex items-center justify-center transition-colors shadow-sm">
              <ChevronLeft className="w-3.5 h-3.5 text-gray-500" />
            </button>
            <button onClick={goNext} className="w-6 h-6 rounded-full bg-white/70 hover:bg-white flex items-center justify-center transition-colors shadow-sm">
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-1.5 mt-2.5 justify-center">
          {SERVICE_MESSAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setMsgIdx(i)}
              className={`h-1.5 rounded-full transition-all ${i === msgIdx ? `w-5 ${msg.accent.replace("text-", "bg-")}` : "w-1.5 bg-gray-300"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
