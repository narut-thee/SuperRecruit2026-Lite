import { useState } from "react";
import InterviewScheduler from "./InterviewScheduler";
import ReferToInput from "./ReferToInput";
import {
  X,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  MapPin,
  GraduationCap,
  DollarSign,
  MessageCircle,
  Calendar,
  Send,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Star,
  ThumbsUp,
  ThumbsDown,
  Award,
  Eye,
  Clock,
  FileText,
  UserCheck,
  PhoneCall,
  Mail,
  Phone,
  Brain,
  Zap,
  TrendingUp,
  BarChart2,
  Target,
  Users,
  Lightbulb,
  Shield,
  Flame,
  Activity,
  Heart,
  BookOpen,
  Dumbbell,
  Music,
  Languages,
} from "lucide-react";
import type { ApplicantRow, PipelineStage } from "../data/applicants";
import { PIPELINE_STAGES } from "../data/applicants";

interface ApplicantDetailPanelProps {
  applicant: ApplicantRow;
  onClose: () => void;
  onStageChange: (id: string, stage: PipelineStage) => void;
}

const PIPELINE_FLOW: PipelineStage[] = [
  "new",
  "screening",
  "interview_1",
  "interview_2",
  "offer",
  "hired",
];


function StageProgressBar({ current }: { current: PipelineStage }) {
  const idx = PIPELINE_FLOW.indexOf(current);
  const isRejected = current === "rejected";

  return (
    <div className="flex items-center gap-1 flex-wrap">
      {PIPELINE_FLOW.map((stage, i) => {
        const cfg = PIPELINE_STAGES.find((s) => s.key === stage)!;
        const isPast = idx > i;
        const isCurrent = idx === i;
        return (
          <div key={stage} className="flex items-center gap-1">
            <span
              className={`px-2 py-1 rounded-lg text-[10.5px] font-semibold ${
                isRejected
                  ? "bg-gray-50 text-gray-300"
                  : isPast
                  ? "bg-emerald-50 text-emerald-600"
                  : isCurrent
                  ? `${cfg.bg} ${cfg.color} ring-1 ring-current`
                  : "bg-gray-50 text-gray-300"
              }`}
            >
              {cfg.label}
            </span>
            {i < PIPELINE_FLOW.length - 1 && (
              <ChevronRight className={`w-3 h-3 ${isPast && !isRejected ? "text-emerald-400" : "text-gray-200"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function ResumeCollapsibleSection({
  title,
  icon,
  defaultOpen = false,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-7 py-4 hover:bg-gray-50/60 transition-colors text-left"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-[13px] font-bold text-[#1A1A2E]">{title}</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {open && <div className="px-7 pb-6">{children}</div>}
    </div>
  );
}

function ResumeTab({ applicant }: { applicant: ApplicantRow }) {
  const expYears = parseInt(applicant.experience) || 3;
  const initials2 = applicant.currentCompany
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  const prevExpYears = Math.max(1, Math.round(expYears * 0.4));
  const prevCompany = "บริษัทก่อนหน้า";

  return (
    <div>
      {/* Profile header */}
      <div className="px-7 pt-6 pb-6 border-b border-gray-100">
        <div className="flex items-start gap-5">
          <div
            className="w-24 h-24 rounded-2xl flex-shrink-0 flex items-center justify-center"
            style={{ backgroundColor: applicant.avatarColor }}
          >
            <span className="text-white text-2xl font-black">{applicant.initials}</span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-[22px] font-bold text-[#1A1A2E]">{applicant.name}</h3>
                <p className="text-[15px] font-semibold text-[#127EE3] mt-0.5">{applicant.currentCompany}</p>
              </div>
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#0DC2FF]/10 border border-[#0DC2FF]/20 flex items-center justify-center">
                <span className="text-[9px] font-black text-[#0DC2FF] leading-tight text-center">SUPER<br />RESUME</span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-gray-500">
              <span className="flex items-center gap-1.5 text-[#1A1A2E] font-medium"><Phone className="w-3.5 h-3.5 text-[#0DC2FF]" />09x-xxx-xxxx</span>
              <span className="flex items-center gap-1.5 text-[#1A1A2E] font-medium"><Mail className="w-3.5 h-3.5 text-[#0DC2FF]" />{applicant.name.replace(/\s+/g, ".").toLowerCase()}@gmail.com</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{applicant.location}</span>
            </div>
            <div className="mt-1.5 text-[13px] text-gray-500 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 flex-shrink-0" />
              <span>{applicant.education}</span>
            </div>
            <div className="mt-3 flex items-center gap-3 flex-wrap text-[13px] text-gray-500">
              <span>คาดหวัง: <strong className="text-[#1A1A2E]">{applicant.salaryExpect}/เดือน</strong></span>
              <span className="text-gray-300">|</span>
              <span>ประสบการณ์: <strong className="text-[#1A1A2E]">{applicant.experience}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Lifestyle photos */}
      <ResumeCollapsibleSection
        title="My Lifestyle in Action"
        icon={<Star className="w-4 h-4 text-amber-400" />}
        defaultOpen={false}
      >
        <div className="grid grid-cols-4 gap-2 mt-1">
          {[
            { label: "Design projects", bg: "from-blue-100 to-blue-200" },
            { label: "Conference & events", bg: "from-emerald-100 to-emerald-200" },
            { label: "Side projects", bg: "from-amber-100 to-amber-200" },
            { label: "Hobbies", bg: "from-rose-100 to-rose-200" },
          ].map((item, i) => (
            <div key={i} className={`aspect-square rounded-xl bg-gradient-to-br ${item.bg} flex items-end p-2`}>
              <span className="text-[10px] font-medium text-gray-600 leading-tight">{item.label}</span>
            </div>
          ))}
        </div>
      </ResumeCollapsibleSection>

      {/* What Drives Me */}
      <ResumeCollapsibleSection
        title="What Drives Me"
        icon={<Star className="w-4 h-4 text-[#0DC2FF]" />}
        defaultOpen={true}
      >
        <ul className="space-y-2 mb-3 mt-1">
          {applicant.strengths.slice(0, 2).map((s, i) => (
            <li key={i} className="flex gap-2.5 text-[13.5px] text-gray-700">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0DC2FF] flex-shrink-0 mt-[7px]" />
              {s}
            </li>
          ))}
        </ul>
        <p className="text-[13px] text-gray-600 leading-[1.7] bg-gray-50 rounded-xl p-4">
          {applicant.aiSummary}
        </p>
      </ResumeCollapsibleSection>

      {/* Experience */}
      <ResumeCollapsibleSection
        title="Experience"
        icon={<Briefcase className="w-4 h-4 text-gray-400" />}
        defaultOpen={true}
      >
        <div className="space-y-5 mt-1">
          <div className="flex gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-[9px] font-black text-white"
              style={{ backgroundColor: applicant.avatarColor }}
            >
              {initials2}
            </div>
            <div className="flex-1">
              <p className="text-[14px] font-bold text-[#1A1A2E]">{applicant.currentTitle}</p>
              <p className="text-[12.5px] text-[#127EE3] font-semibold mt-0.5">{applicant.currentCompany}</p>
              <p className="text-[11.5px] text-gray-400 mt-1">Full Time  ·  {expYears} ปี  ·  {applicant.salaryExpect}/เดือน</p>
              <div className="mt-3 text-[13px] text-gray-700 space-y-2">
                <p className="font-semibold text-[#1A1A2E] text-[13.5px]">Key Responsibilities</p>
                <p className="text-[11.5px] font-semibold text-gray-500 mt-1">Product Design</p>
                <div className="space-y-1.5">
                  <p className="flex gap-2 text-[12.5px]"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />ออกแบบ UX/UI end-to-end ตั้งแต่ discovery ถึง delivery ร่วมกับ PM และ Engineering</p>
                  <p className="flex gap-2 text-[12.5px]"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />ดูแลและพัฒนา design system รวมกว่า 80+ components</p>
                </div>
                <p className="text-[11.5px] font-semibold text-gray-500 mt-2">Research & Process</p>
                <div className="space-y-1.5">
                  <p className="flex gap-2 text-[12.5px]"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />วาง user research framework ลด design rework ลง 30%</p>
                  <p className="flex gap-2 text-[12.5px]"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />ทำ usability test กับ real users ทุก sprint ก่อน dev</p>
                </div>
              </div>
            </div>
          </div>

          {expYears >= 3 && (
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0 text-[9px] font-black text-amber-600">PRV</div>
              <div className="flex-1">
                <p className="text-[14px] font-bold text-[#1A1A2E]">UX / Product Designer</p>
                <p className="text-[12.5px] text-[#127EE3] font-semibold mt-0.5">{prevCompany}</p>
                <p className="text-[11.5px] text-gray-400 mt-1">Full Time  ·  {prevExpYears} ปี</p>
                <div className="mt-2.5 space-y-1.5">
                  <p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />ออกแบบ user flows และ wireframes สำหรับ mobile app ผู้ใช้ 500,000+</p>
                  <p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />ทำ A/B test ร่วมกับ data team วัดผล conversion อย่างมีนัยสำคัญ</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-5">
          <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2.5">My Career in Action</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: "Design Conference", bg: "from-sky-100 to-sky-200" },
              { label: "Workshop & Meetup", bg: "from-teal-100 to-teal-200" },
            ].map((item, i) => (
              <div key={i} className={`h-24 rounded-xl bg-gradient-to-br ${item.bg} flex items-end p-3`}>
                <span className="text-[11px] font-medium text-gray-600">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </ResumeCollapsibleSection>

      {/* Education */}
      <ResumeCollapsibleSection
        title="Education"
        icon={<GraduationCap className="w-4 h-4 text-gray-400" />}
        defaultOpen={true}
      >
        <div className="flex gap-3 mt-1">
          <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0 text-[9px] font-black text-rose-500">EDU</div>
          <div>
            <p className="text-[14px] font-bold text-[#1A1A2E]">{applicant.education.split(" ").slice(-2).join(" ")}</p>
            <p className="text-[12.5px] text-gray-600 mt-0.5">{applicant.education}</p>
          </div>
        </div>
      </ResumeCollapsibleSection>

      {/* Talent Analysis */}
      <div className="border-b-4 border-amber-400">
        <div className="px-7 py-5">
          <div className="text-center mb-4">
            <span className="text-[10px] font-black text-amber-500 tracking-widest uppercase">Premium</span>
            <h4 className="text-[16px] font-bold text-[#1A1A2E] mt-1">Talent Analysis™</h4>
            <p className="text-[11.5px] text-gray-500 mt-1 leading-relaxed">Research-based talent insights co-developed with College of Management, Mahidol University, with AI-assisted interpretation.</p>
            <p className="text-[11.5px] text-[#0DC2FF] font-semibold mt-1">Free access in 2026</p>
          </div>

          <div className="mb-4">
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2">1. Certified Competencies</p>
            <p className="text-[10.5px] font-bold text-emerald-600 uppercase tracking-wider mb-2">GOOD</p>
            <div className="flex flex-wrap gap-2">
              {["Creative", "Systematic", "Detail-oriented", "Self-motivated"].map((c) => (
                <span key={c} className="text-[12px] font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700">{c}</span>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-3">2. Persona</p>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-3.5">
                <p className="text-[9.5px] font-bold text-blue-500 uppercase tracking-wider mb-1">Strengths Persona</p>
                <p className="text-[14px] font-bold text-[#1A1A2E]">Creative Strategist</p>
                <p className="text-[11.5px] text-gray-500 mt-1">Innovative problem-solver with strategic vision.</p>
              </div>
              <div className="rounded-xl border border-rose-100 bg-rose-50 p-3.5">
                <p className="text-[9.5px] font-bold text-rose-500 uppercase tracking-wider mb-1">Hobbies Persona</p>
                <p className="text-[14px] font-bold text-[#1A1A2E]">Expressive Explorer</p>
                <p className="text-[11.5px] text-gray-500 mt-1">Curious mind who finds inspiration everywhere.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2">Top 5 Strengths</p>
              <div className="space-y-1.5">
                {["Innovative thinking", "Storytelling", "Problem solving", "Systematic execution", "Collaboration"].map((s) => (
                  <div key={s} className="flex items-center gap-2 text-[12.5px] text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2">Top 5 Hobbies</p>
              <div className="space-y-1.5">
                {["Photography", "Sketching", "Film", "Hiking", "Reading"].map((h) => (
                  <div key={h} className="flex items-center gap-2 text-[12.5px] text-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0" />
                    {h}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 mb-3">
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2">Strengths Portrait</p>
            <p className="text-[13px] text-gray-700 leading-[1.7]">ความคิดสร้างสรรค์ทำให้มองเห็นโอกาสในทุกสถานการณ์ — ทักษะ strategic thinking ช่วยให้แปลงความคิดเป็น action ได้จริง ใช้ data เพื่อ validate ทุก design decision และทำงานร่วมกับ cross-functional team ได้ดี</p>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2">Work Style & Impact</p>
            <ul className="space-y-1.5">
              {[
                "สร้าง design solution ที่วัดผลได้จริงด้วย data",
                "ทำงาน iteratively รับ feedback เร็วและปรับได้ไว",
                "Mentor junior designers ให้เติบโตพร้อมกับ project",
                "Collaborate กับ dev และ PM ตั้งแต่ต้นจน launch",
              ].map((item, i) => (
                <li key={i} className="flex gap-2.5 text-[12.5px] text-gray-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0DC2FF] flex-shrink-0 mt-[6px]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Skills & Languages */}
      <ResumeCollapsibleSection
        title="Skills and Languages"
        icon={<Star className="w-4 h-4 text-gray-400" />}
        defaultOpen={true}
      >
        <div className="space-y-5 mt-1">
          <div>
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2 flex items-center gap-2">
              <Dumbbell className="w-3.5 h-3.5 text-gray-400" />
              My Skills
            </p>
            <p className="text-[13px] text-gray-700">{applicant.skills.join(", ")}</p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2 flex items-center gap-2">
              <Music className="w-3.5 h-3.5 text-gray-400" />
              Music I Love
            </p>
            <p className="text-[13px] text-gray-700">Indie  ·  Lo-Fi  ·  Jazz  ·  Electronic  ·  Acoustic</p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2 flex items-center gap-2">
              <Languages className="w-3.5 h-3.5 text-gray-400" />
              Languages
            </p>
            <div className="space-y-3">
              <div>
                <p className="text-[13.5px] font-semibold text-[#1A1A2E]">ภาษาไทย</p>
                <p className="text-[11.5px] text-gray-400 mt-0.5">Native</p>
              </div>
              <div>
                <p className="text-[13.5px] font-semibold text-[#1A1A2E]">English</p>
                <p className="text-[12.5px] text-gray-600 mt-0.5">Listening: Advanced  ·  Speaking: Upper-Intermediate  ·  Reading: Advanced</p>
                <p className="text-[12.5px] text-[#0DC2FF] font-semibold mt-1">TOEIC: 800+</p>
              </div>
            </div>
          </div>
        </div>
      </ResumeCollapsibleSection>

      <div className="h-8" />
    </div>
  );
}

function SectionLabel({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <span className="w-6 h-6 rounded-full bg-[#1A1A2E] text-white text-[11px] font-black flex items-center justify-center flex-shrink-0">{number}</span>
      <span className="text-[13px] font-bold text-[#1A1A2E] uppercase tracking-wide">{label}</span>
    </div>
  );
}

function InsightCard({ icon, title, body, evidence, accent = "blue" }: {
  icon: React.ReactNode;
  title: string;
  body: string;
  evidence: string;
  accent?: "blue" | "emerald" | "amber";
}) {
  const colors = {
    blue: { dot: "bg-[#127EE3]", badge: "bg-[#0DC2FF]/10 text-[#127EE3]", border: "border-[#0DC2FF]/20" },
    emerald: { dot: "bg-emerald-500", badge: "bg-emerald-50 text-emerald-700", border: "border-emerald-200" },
    amber: { dot: "bg-amber-400", badge: "bg-amber-50 text-amber-700", border: "border-amber-200" },
  }[accent];
  return (
    <div className={`rounded-xl border ${colors.border} bg-white p-4`}>
      <div className="flex items-start gap-3">
        <div className={`w-8 h-8 rounded-lg ${colors.badge} flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-bold text-[#1A1A2E] mb-1">{title}</p>
          <p className="text-[12.5px] text-gray-600 leading-relaxed mb-2">{body}</p>
          <p className="text-[11px] text-gray-400 leading-relaxed border-t border-gray-100 pt-2">{evidence}</p>
        </div>
      </div>
    </div>
  );
}

function Divider() {
  return <div className="border-t border-gray-100" />;
}

function AIAnalysisTab({ applicant }: { applicant: ApplicantRow }) {
  const expYears = parseInt(applicant.experience) || 3;
  const firstName = applicant.name.split(" ")[0];

  return (
    <div>
      {/* Header */}
      <div className="px-7 pt-6 pb-5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#127EE3]" />
          <span className="text-[11px] font-bold text-[#127EE3] uppercase tracking-widest">AI ANALYSIS</span>
        </div>
        <h4 className="text-[22px] font-black text-[#1A1A2E]">{applicant.name}</h4>
        <p className="text-[13px] text-gray-400 mt-0.5">{applicant.currentTitle} · {applicant.experience}</p>
        <p className="text-[14px] text-gray-600 leading-[1.75] mt-3">{applicant.aiSummary}</p>
      </div>

      <Divider />

      {/* เส้นทางอาชีพ */}
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">เส้นทางอาชีพ</span>
        </div>
        <div className="space-y-3">
          {[
            { text: `เริ่มสาย ${applicant.currentTitle.split(" ").slice(-1)[0]} — เติบโตเป็น ${applicant.currentTitle} ใน ${expYears} ปี`, ok: true },
            { text: "ทำงานต่อเนื่องทันทีหลังเรียนจบ ไม่มีช่วงว่างที่ผิดปกติ", ok: true },
            { text: "เงินเดือนโตสะท้อนความรับผิดชอบที่เพิ่มขึ้น — ไม่ใช่แค่อายุงาน", ok: expYears >= 3 },
            {
              text: expYears >= 5
                ? `${expYears} ปี — ระดับที่วางแผนเชิงกลยุทธ์ได้`
                : `${expYears} ปี — mid-level ที่ยังมี room to grow`,
              ok: true,
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${item.ok ? "text-emerald-500" : "text-amber-400"}`} />
              <p className="text-[13.5px] text-gray-700 leading-snug">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <Divider />

      {/* WHY THIS CANDIDATE STANDS OUT */}
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">WHY THIS CANDIDATE STANDS OUT</span>
        </div>
        <div className="space-y-5">
          {[
            {
              headline: applicant.strengths[0] ?? "ประสบการณ์ตรงกับตำแหน่ง",
              detail: `ผ่านงานที่ต้องรับผิดชอบจริงในระดับ ${applicant.currentTitle} มาแล้ว ไม่ใช่แค่ support — เป็นคนที่ถือ ownership ของงานตั้งแต่ต้นจนส่งมอบ`,
            },
            {
              headline: applicant.strengths[1] ?? "ทักษะครอบคลุมหลาย dimension",
              detail: `Skills ที่มีไม่ได้แคบแค่ด้านเดียว — ${applicant.skills.slice(0, 3).join(", ")} และอื่นๆ ทำให้ทำงานข้ามทีมได้โดยไม่ต้องอาศัยคนกลางมาก`,
            },
            {
              headline: applicant.strengths[2] ?? "การเติบโตสะท้อนความรับผิดชอบ",
              detail: `ใน ${applicant.experience} ที่ผ่านมา ได้รับงานที่หนักขึ้นในทุกบทบาท — บ่งบอกว่าคนรอบข้างและองค์กรเดิม trust เพียงพอที่จะ delegate งานสำคัญให้`,
            },
            ...(applicant.strengths[3] ? [{
              headline: applicant.strengths[3],
              detail: `จากพื้นฐานการศึกษา ${applicant.education.split(" ").slice(0, 4).join(" ")} ประกอบกับประสบการณ์จริง ทำให้มีทั้งความเข้าใจเชิงทฤษฎีและการลงมือทำที่สมดุล`,
            }] : []),
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[13.5px] font-bold text-[#1A1A2E] leading-snug">{item.headline}</p>
                <p className="text-[13px] text-gray-500 mt-1 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
        {applicant.concerns.length > 0 && (
          <div className="mt-5 space-y-3">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">ข้อควรระวัง</p>
            {applicant.concerns.map((c, i) => (
              <div key={i} className="flex items-start gap-3">
                <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <p className="text-[13.5px] text-gray-700 leading-snug">{c}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <Divider />

      {/* ตัวตน */}
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">ตัวตน</span>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Strengths persona */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">จากจุดแข็ง</p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#127EE3]/10 mb-3">
              <Zap className="w-3 h-3 text-[#127EE3]" />
              <span className="text-[11px] font-black text-[#127EE3] tracking-wide">The Strategic Executor</span>
            </div>
            <p className="text-[13px] font-bold text-[#1A1A2E] mb-4 leading-snug">"{firstName}คือคนที่ทำงานได้กว้าง รับผิดชอบสูง และมีภาวะผู้นำที่ไม่ต้องรอให้คนอื่นชี้ทาง"</p>
            <div className="space-y-2.5">
              {[
                { label: "CAREER GROWTH", icon: <TrendingUp className="w-3.5 h-3.5 text-[#127EE3]" />, value: "เติบโตทุก role — ไม่หยุดนิ่ง" },
                { label: "WORK ORIENTATION", icon: <Target className="w-3.5 h-3.5 text-emerald-500" />, value: "มุ่งผลลัพธ์ ไม่ใช่แค่ทำให้เสร็จ" },
                { label: "RELIABILITY", icon: <Shield className="w-3.5 h-3.5 text-gray-400" />, value: "รับผิดชอบสูง — trust ได้ระยะยาว" },
                { label: "WORK STYLE", icon: <Zap className="w-3.5 h-3.5 text-amber-500" />, value: "วางแผนก่อนลงมือ ไม่ยิงสะเปะสะปะ" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-lg bg-white flex items-center justify-center flex-shrink-0 border border-gray-100 mt-0.5">{item.icon}</div>
                  <div>
                    <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-wide">{item.label} </span>
                    <span className="text-[11.5px] text-gray-600">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Hobbies persona */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">จาก HOBBIES & LIFE</p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-100 mb-3">
              <Star className="w-3 h-3 text-emerald-500" />
              <span className="text-[11px] font-black text-emerald-600 tracking-wide">The Deliberate Creator</span>
            </div>
            <p className="text-[13px] font-bold text-[#1A1A2E] mb-4 leading-snug">"ข้างในมีทั้งความอดทนและความสุขในการทำอะไรช้าๆ อย่างตั้งใจ — ไม่ใช่แค่คนขับเคลื่อนด้วยความเร็ว"</p>
            <div className="space-y-3">
              {[
                { label: "กิจกรรมที่ต้องอดทน", insight: "ทำงานได้นานในสถานการณ์ที่ผลลัพธ์ยังไม่ชัด — ไม่หมดแรงเมื่อความสำเร็จช้า" },
                { label: "กิจกรรมที่ต้องละเอียด", insight: "ในชีวิตส่วนตัวก็ให้ความสำคัญกับทุกรายละเอียด — เหมือนในที่ทำงาน" },
                { label: "กิจกรรมทีม / สังคม", insight: "เคยคุ้นกับพลวัตของกลุ่ม รู้ว่าต้องอ่านคนและจังหวะให้ถูก" },
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-gray-200 pl-3">
                  <p className="text-[11px] font-bold text-[#1A1A2E] leading-tight">{item.label}</p>
                  <p className="text-[11.5px] text-gray-600 mt-0.5 leading-relaxed">{item.insight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Synthesis */}
        <div className="bg-gray-50 rounded-2xl px-5 py-5 border border-gray-100">
          <p className="text-[11px] text-gray-400 mb-3">เมื่อผสานกัน — {firstName}เป็นคนแบบไหน</p>
          <p className="text-[15px] font-bold text-[#1A1A2E] leading-[1.75]">
            คนที่ <span className="font-black">ขับเคลื่อนได้แรงเมื่อจำเป็น</span> แต่ยัง<span className="font-black">อดทนรอได้เมื่อสถานการณ์ต้องการ</span> — ไม่ใช่คนที่ทำงานหนักเพื่อพิสูจน์ตัวเอง แต่ทำเพราะอยากเห็นผลลัพธ์ที่ดีจริงๆ
          </p>
          <p className="text-[13px] text-gray-500 mt-2">ให้งานที่มีทั้งความท้าทายเชิงกลยุทธ์และการลงมือทำจริง — จะได้เห็น{firstName}ในเวอร์ชันที่ดีที่สุด</p>
        </div>
      </div>

      <Divider />

      {/* BEHAVIORAL SIGNALS */}
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">BEHAVIORAL SIGNALS</span>
        </div>
        <p className="text-[12.5px] text-gray-400 mb-5">วิเคราะห์เชิงลึกจาก AI — อ้างอิงจากประสบการณ์ทำงาน, จุดแข็ง, สไตล์การทำงาน และกิจกรรมในชีวิต</p>
        <div className="space-y-5">
          {[
            {
              title: "วิธีทำงานร่วมกับผู้อื่น",
              desc: `${firstName}เข้าร่วมทีมเพื่อผลักดันความคืบหน้า ไม่ใช่รับบทบาทตั้งรับ — แบ่งงานชัด คาดหวังให้ทุกคนรับผิดชอบในส่วนของตัวเอง`,
              note: "มิตรในแบบที่ช่วยให้งานเดิน ทำงานดีที่สุดกับเพื่อนร่วมทีมที่มีความสามารถ ตอบสนองไว และบริหารตัวเองได้",
            },
            {
              title: "วิธีสื่อสารและสร้างสรรค์",
              desc: "สื่อสารตรงไปตรงมา ใช้งานได้จริง — สร้างงานโดยมีผลลัพธ์ปลายทางอยู่ในใจ ไม่ใช่เพื่อแสดงออก",
              note: "เปลี่ยนไอเดียที่ยังหลวมให้กลายเป็นชิ้นงานและการติดตามผลได้จริง โดยไม่ต้องรอทีมผู้เชี่ยวชาญขนาดใหญ่",
            },
            {
              title: "วิธีขับเคลื่อนผลลัพธ์",
              desc: "ต้องการเห็นความคืบหน้าที่จับต้องได้ ทำงานในแบบที่เชื่อมกิจกรรมเข้ากับผลลัพธ์ธุรกิจโดยตรง",
              note: "อาจหมดพลังในบทบาทที่ความพยายามทั้งหมดจมหายไปกับกระบวนการโดยไม่มีผลลัพธ์ที่มองเห็นได้ชัด",
            },
            {
              title: "วิธีรับมือกับอำนาจและโครงสร้าง",
              desc: "เคารพอำนาจเมื่ออำนาจนั้นมีความสามารถและประโยชน์จริง — ต้องการเป้าหมายชัดเจนและพื้นที่ให้ลงมือทำ",
              note: "ภาพตัวตนที่ผูกกับภาวะผู้นำบ่งบอกว่าต้องการเติบโตสู่การมีอำนาจตัดสินใจ บทบาทที่แบนเกินไปอาจรั้งไว้ได้ไม่นาน",
            },
            {
              title: "วิธีเรียนรู้และเติบโต",
              desc: "เรียนรู้ได้ดีที่สุดผ่านการลงมือเจอสถานการณ์จริง ไม่รอจนกว่าจะรู้สึกว่าพร้อมเต็มที่ — สร้างความสามารถจากงานจริง",
              note: "รูปแบบการพัฒนาเอนเอียงไปทางประสบการณ์มากกว่าระบบ อาจต้องการแรงสนับสนุนด้าน documentation และ analytics ในองค์กรขนาดใหญ่",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#127EE3] flex-shrink-0 mt-1.5" />
              <div>
                <p className="text-[13.5px] font-bold text-[#1A1A2E] leading-snug">{item.title}</p>
                <p className="text-[13.5px] text-gray-700 mt-0.5 leading-relaxed">{item.desc}</p>
                <p className="text-[13px] text-gray-400 italic mt-1">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Divider />

      {/* สรุปสำหรับ HR */}
      <div className="px-7 py-5">
        <p className="text-[13px] font-bold text-gray-400 mb-3">สรุปสำหรับ HR</p>
        <p className="text-[16px] font-bold text-[#1A1A2E] leading-[1.75]">
          {firstName}คือคนที่ <span className="font-black">"ลงมือได้กว้าง ทำได้จริง และไม่หยุดจนกว่างานจะเสร็จ"</span> — เอาใส่ role ที่ต้องการคนเชื่อมการวางแผนกับการลงมือทำ จะได้เห็นของจริง
        </p>
      </div>

      <Divider />

      {/* คำถามสัมภาษณ์ */}
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">คำถามสัมภาษณ์ (AI แนะนำ)</span>
        </div>
        <div className="space-y-3">
          {[
            { category: "Experience", q: "เล่าให้ฟังถึงโปรเจกต์ที่คุณรับผิดชอบเองตั้งแต่ต้นจนจบ วัดผลสำเร็จอย่างไร" },
            { category: "Collaboration", q: "คุณทำงานร่วมกับทีมอื่นอย่างไรเมื่อ priority ขัดแย้งกัน" },
            { category: "Ownership", q: "เคยมีครั้งไหนที่งานที่ทำ launch แล้วผลไม่เป็นไปตามที่คาด ทำอย่างไรต่อ" },
            { category: "Growth", q: "ช่วง 6 เดือนที่ผ่านมาคุณเรียนรู้หรือพัฒนาทักษะอะไรที่สำคัญบ้าง" },
            { category: "Ambition", q: "ใน 2–3 ปีข้างหน้า คุณอยากเติบโตไปในทิศทางไหน" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-[10px] font-bold text-[#127EE3] bg-[#127EE3]/10 px-2.5 py-1 rounded-lg flex-shrink-0 mt-0.5 whitespace-nowrap min-w-[100px] text-center">{item.category}</span>
              <p className="text-[13px] text-gray-600 leading-relaxed">{item.q}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mx-7 mb-6 mt-2 bg-amber-50 border border-amber-100 rounded-2xl px-5 py-4">
        <p className="text-[13px] font-bold text-amber-800 mb-2">เกี่ยวกับการวิเคราะห์ด้วย AI</p>
        <p className="text-[12.5px] text-amber-700/80 leading-[1.7] mb-2">การวิเคราะห์นี้มองเห็น <strong>potential</strong> และจุดแข็งเป็นหลัก — เราตั้งใจไม่ตัดสินในเชิงลบ เพราะเชื่อว่าแต่ละคนมีคุณค่าในบริบทที่เหมาะสม</p>
        <p className="text-[12.5px] text-amber-700/80 leading-[1.7] mb-2">ก่อนตัดสินใจ ให้ดูเรซูเม่จริงประกอบ พิจารณาความเหมาะสมกับตำแหน่งและช่วงเงินเดือนด้วยตัวเอง AI วิเคราะห์ใช้เป็นข้อมูลประกอบการพิจารณา ไม่ใช่บทสรุป</p>
        <p className="text-[12.5px] text-amber-700/80 leading-[1.7]">AI อาจมีความคลาดเคลื่อนได้ โปรดใช้วิจารณญาณของคุณในการตัดสินใจเสมอ</p>
      </div>
    </div>
  );
}

interface ReferContact {
  id: string;
  name: string;
  title: string;
  email: string;
  department: string;
  initials: string;
  color: string;
}

const EMAIL_TEMPLATES = [
  { key: "interview", label: "นัดสัมภาษณ์", subject: "นัดสัมภาษณ์ตำแหน่งงาน", body: `สวัสดีครับ/ค่ะ,\n\nทางเราสนใจโปรไฟล์ของคุณและอยากนัดสัมภาษณ์เบื้องต้น\n\nกรุณาแจ้งวันและเวลาที่สะดวกให้ทราบด้วยนะครับ\n\nขอบคุณครับ/ค่ะ` },
  { key: "docs", label: "ขอเอกสารเพิ่มเติม", subject: "ขอเอกสารประกอบการสมัครงาน", body: `สวัสดีครับ/ค่ะ,\n\nขอบคุณสำหรับการสมัครงาน ทางเราขอเอกสารเพิ่มเติมดังนี้\n- Portfolio ล่าสุด (ถ้ามี)\n- Transcript\n\nกรุณาส่งกลับมาภายใน 3 วันทำการครับ\n\nขอบคุณครับ/ค่ะ` },
  { key: "offer", label: "แจ้งผลสัมภาษณ์", subject: "ผลการสัมภาษณ์", body: `สวัสดีครับ/ค่ะ,\n\nทางเรายินดีแจ้งว่าคุณผ่านการสัมภาษณ์แล้ว\n\nทางเราจะติดต่อกลับเพื่อแจ้งรายละเอียด Offer ในเร็วๆ นี้ครับ\n\nขอบคุณครับ/ค่ะ` },
  { key: "reject", label: "แจ้งผลไม่ผ่าน", subject: "ผลการพิจารณาใบสมัครงาน", body: `สวัสดีครับ/ค่ะ,\n\nขอบคุณสำหรับความสนใจ ทางเราได้พิจารณาโปรไฟล์อย่างละเอียดแล้ว แต่ขณะนี้ได้ตัดสินใจเดินหน้ากับผู้สมัครท่านอื่น\n\nหวังว่าจะมีโอกาสร่วมงานกันในอนาคตครับ/ค่ะ` },
];

function PipelineTab({
  applicant,
  localStage,
  onSetStage,
  note,
  setNote,
}: {
  applicant: ApplicantRow;
  localStage: PipelineStage;
  onSetStage: (s: PipelineStage) => void;
  note: string;
  setNote: (v: string) => void;
}) {
  const [referQuery, setReferQuery] = useState("");
  const [referContacts, setReferContacts] = useState<ReferContact[]>([]);
  const [showEmailCompose, setShowEmailCompose] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [emailTo, setEmailTo] = useState(`${applicant.name.replace(/\s+/g, ".").toLowerCase()}@gmail.com`);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [showReferPreview, setShowReferPreview] = useState(false);

  const applyTemplate = (key: string) => {
    const t = EMAIL_TEMPLATES.find((t) => t.key === key);
    if (!t) return;
    setSelectedTemplate(key);
    setEmailSubject(t.subject);
    setEmailBody(t.body);
  };

  return (
    <div className="px-7 py-6 space-y-6">
      {/* สถานะปัจจุบัน */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">สถานะปัจจุบัน</p>
        <div className="flex flex-wrap gap-2">
          {PIPELINE_STAGES.map((s) => (
            <button
              key={s.key}
              onClick={() => onSetStage(s.key)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-all border ${
                localStage === s.key
                  ? `${s.bg} ${s.color} border-current/20 shadow-sm`
                  : "bg-white text-gray-400 border-gray-100 hover:border-gray-200 hover:text-gray-600"
              }`}
            >
              {localStage === s.key && <CheckCircle2 className="w-3.5 h-3.5" />}
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Actions</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onSetStage("screening")}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${
              localStage === "screening" ? "bg-[#127EE3] text-white border-[#127EE3]" : "bg-white border-gray-200 text-gray-600 hover:border-[#127EE3]/40 hover:text-[#127EE3]"
            }`}
          >
            <ThumbsUp className="w-4 h-4" />Shortlist
          </button>
          <button
            onClick={() => setShowEmailCompose(!showEmailCompose)}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${
              showEmailCompose ? "bg-[#127EE3] text-white border-[#127EE3]" : "bg-white border-gray-200 text-gray-600 hover:border-[#127EE3]/40 hover:text-[#127EE3]"
            }`}
          >
            <Mail className="w-4 h-4" />ส่งอีเมล
          </button>
          <button
            onClick={() => onSetStage("interview_1")}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${
              localStage === "interview_1" || localStage === "interview_2"
                ? "bg-amber-500 text-white border-amber-500"
                : "bg-white border-gray-200 text-gray-600 hover:border-amber-400/50 hover:text-amber-600"
            }`}
          >
            <Calendar className="w-4 h-4" />นัดสัมภาษณ์
          </button>
          <button
            onClick={() => onSetStage("referred")}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${
              localStage === "referred"
                ? "bg-sky-500 text-white border-sky-500"
                : "bg-white border-gray-200 text-gray-600 hover:border-sky-400/50 hover:text-sky-600"
            }`}
          >
            <Users className="w-4 h-4" />ส่งต่อพิจารณา
          </button>
          <button
            onClick={() => onSetStage("hired")}
            className={`col-span-2 flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${
              localStage === "hired"
                ? "bg-emerald-500 text-white border-emerald-500"
                : "bg-white border-gray-200 text-gray-600 hover:border-emerald-400/50 hover:text-emerald-600"
            }`}
          >
            <Award className="w-4 h-4" />รับเข้าทำงาน
          </button>
        </div>
      </div>

      {/* Email composer */}
      {showEmailCompose && (
        <div className="rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
            <span className="text-[12.5px] font-bold text-[#1A1A2E]">ส่งอีเมลหาผู้สมัคร</span>
            <button onClick={() => setShowEmailCompose(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="px-4 py-3 border-b border-gray-100 bg-white">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2">เลือก Template</p>
            <div className="flex flex-wrap gap-1.5">
              {EMAIL_TEMPLATES.map((t) => (
                <button
                  key={t.key}
                  onClick={() => applyTemplate(t.key)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all border ${
                    selectedTemplate === t.key
                      ? "bg-[#127EE3] text-white border-[#127EE3]"
                      : "bg-white border-gray-200 text-gray-500 hover:border-[#127EE3]/40 hover:text-[#127EE3]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            <div className="flex items-center gap-3 px-4 py-3">
              <span className="text-[11.5px] font-bold text-gray-400 uppercase tracking-wide w-10 flex-shrink-0">ถึง</span>
              <input value={emailTo} onChange={(e) => setEmailTo(e.target.value)} className="flex-1 text-[13px] text-[#1A1A2E] focus:outline-none" />
            </div>
            <div className="flex items-center gap-3 px-4 py-3">
              <span className="text-[11.5px] font-bold text-gray-400 uppercase tracking-wide w-10 flex-shrink-0">เรื่อง</span>
              <input value={emailSubject} onChange={(e) => setEmailSubject(e.target.value)} placeholder="หัวข้ออีเมล" className="flex-1 text-[13px] focus:outline-none placeholder:text-gray-300" />
            </div>
            <textarea
              value={emailBody}
              onChange={(e) => setEmailBody(e.target.value)}
              placeholder="เขียนข้อความ..."
              rows={6}
              className="w-full px-4 py-3 text-[13px] focus:outline-none resize-none placeholder:text-gray-300"
            />
          </div>
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-100">
            <p className="text-[11.5px] text-gray-400">จาก: HR Team</p>
            <button
              disabled={!emailSubject.trim() || !emailBody.trim()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#127EE3] text-white text-[12.5px] font-bold hover:bg-[#0f6bc7] transition-colors disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5" />ส่งอีเมล
            </button>
          </div>
        </div>
      )}

      {/* Interview scheduler */}
      {(localStage === "interview_1" || localStage === "interview_2" || localStage === "screening") && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">นัดสัมภาษณ์</p>
          <InterviewScheduler candidateName={applicant.name} candidateTitle={applicant.currentTitle} />
        </div>
      )}

      {/* Refer */}
      {localStage === "referred" && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">ส่งต่อให้</p>
          <ReferToInput
            value={referQuery}
            onChange={setReferQuery}
            selectedContacts={referContacts}
            onSelectContact={(c) => setReferContacts((prev) => [...prev, c])}
            onRemoveContact={(id) => setReferContacts((prev) => prev.filter((c) => c.id !== id))}
          />
          {referContacts.length > 0 && (
            <>
              <button
                onClick={() => setShowReferPreview(!showReferPreview)}
                className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-sky-200 text-sky-600 text-[13px] font-semibold hover:bg-sky-50 transition-colors"
              >
                <Eye className="w-3.5 h-3.5" />{showReferPreview ? "ซ่อน Preview" : "ดู Preview อีเมล"}
              </button>
              {showReferPreview && (
                <div className="mt-3 rounded-2xl border border-gray-200 overflow-hidden">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                    <p className="text-[11.5px] font-bold text-gray-400 uppercase tracking-wide">Preview อีเมลที่จะส่ง</p>
                  </div>
                  <div className="px-5 py-4 space-y-2.5 text-[13px]">
                    <div className="flex gap-3"><span className="text-gray-400 w-12 flex-shrink-0">ถึง</span><span className="text-[#1A1A2E] font-medium">{referContacts.map((c) => c.name).join(", ")}</span></div>
                    <div className="flex gap-3"><span className="text-gray-400 w-12 flex-shrink-0">เรื่อง</span><span className="text-[#1A1A2E] font-medium">ขอส่งโปรไฟล์ผู้สมัคร — {applicant.currentTitle}</span></div>
                    <div className="border-t border-gray-100 pt-3">
                      <p className="text-gray-600 leading-[1.8]">{applicant.name} มีประสบการณ์ {applicant.experience} ด้าน {applicant.skills.slice(0, 3).join(", ")} กรุณาดู AI Summary ประกอบที่แนบมาด้วยครับ/ค่ะ</p>
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex justify-end">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 text-white text-[13px] font-bold hover:bg-sky-600 transition-colors">
                      <Send className="w-3.5 h-3.5" />ส่งต่อพร้อม AI Summary
                    </button>
                  </div>
                </div>
              )}
              {!showReferPreview && (
                <button className="mt-2 w-full flex items-center justify-center gap-2 py-2.5 bg-sky-500 text-white text-[13px] font-bold rounded-xl hover:bg-sky-600 transition-colors">
                  <Send className="w-3.5 h-3.5" />ส่งต่อพร้อม AI Summary
                </button>
              )}
            </>
          )}
        </div>
      )}

      {/* Offer details */}
      {localStage === "hired" && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">รายละเอียด Offer</p>
          <div className="space-y-2">
            <input
              type="text"
              defaultValue={applicant.offerAmount ?? applicant.salaryExpect}
              placeholder="เงินเดือนที่เสนอ"
              className="w-full px-3.5 py-2.5 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
            />
            <input
              type="text"
              placeholder="วันเริ่มงาน เช่น 1 พฤษภาคม 2568"
              className="w-full px-3.5 py-2.5 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400"
            />
            <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-500 text-white text-[13px] font-bold rounded-xl hover:bg-emerald-600 transition-colors">
              <Send className="w-3.5 h-3.5" />ส่ง Offer Letter
            </button>
          </div>
        </div>
      )}

      {/* HR Notes */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">บันทึก HR</p>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="บันทึกความเห็น, คะแนนหลังสัมภาษณ์, หรือ note เพิ่มเติม..."
          rows={4}
          className="w-full px-3.5 py-2.5 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all resize-none"
        />
      </div>

      {/* Reject — bottom */}
      <div className="border-t border-gray-100 pt-4">
        <button
          onClick={() => onSetStage("rejected")}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border text-[13px] font-medium transition-all ${
            localStage === "rejected"
              ? "bg-red-50 border-red-200 text-red-600"
              : "border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-500"
          }`}
        >
          <ThumbsDown className="w-4 h-4" />ไม่ผ่านการคัดเลือก
        </button>
      </div>
    </div>
  );
}

export default function ApplicantDetailPanel({ applicant, onClose, onStageChange }: ApplicantDetailPanelProps) {
  const [tab, setTab] = useState<"resume" | "ai" | "pipeline">("resume");
  const [note, setNote] = useState(applicant.note ?? "");
  const [localStage, setLocalStage] = useState<PipelineStage>(applicant.stage);

  const handleSetStage = (s: PipelineStage) => {
    setLocalStage(s);
    onStageChange(applicant.id, s);
  };

  const tabs = [
    { key: "resume" as const, label: "Resume", icon: <FileText className="w-3.5 h-3.5" /> },
    { key: "ai" as const, label: "AI วิเคราะห์", icon: <Sparkles className="w-3.5 h-3.5" /> },
    { key: "pipeline" as const, label: "จัดการ", icon: <UserCheck className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="flex items-center justify-between px-7 py-4 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-[13px] font-bold flex-shrink-0"
            style={{ backgroundColor: applicant.avatarColor }}
          >
            {applicant.initials}
          </div>
          <div>
            <h3 className="text-[16px] font-bold text-[#1A1A2E]">{applicant.name}</h3>
            <p className="text-[12.5px] text-gray-500">{applicant.currentTitle} · {applicant.currentCompany}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      <div className="px-7 py-2.5 border-b border-gray-100 bg-[#F0F2F5]/40 flex-shrink-0">
        <StageProgressBar current={localStage} />
      </div>

      <div className="px-5 py-3 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-1.5 p-1 bg-[#F0F2F5] rounded-xl">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-[12.5px] font-semibold transition-all ${
                tab === t.key
                  ? "bg-white text-[#127EE3] shadow-sm"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div>
          {tab === "resume" && <ResumeTab applicant={applicant} />}
          {tab === "ai" && <AIAnalysisTab applicant={applicant} />}
          {tab === "pipeline" && (
            <PipelineTab
              applicant={applicant}
              localStage={localStage}
              onSetStage={handleSetStage}
              note={note}
              setNote={setNote}
            />
          )}
        </div>
      </div>
    </div>
  );
}
