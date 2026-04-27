import { useState, useRef } from "react";
import {
  X, Phone, Mail, MapPin, GraduationCap, Briefcase, Star, Music, Dumbbell, Languages,
  Eye, User, ChevronDown, ChevronUp, MessageCircle, Calendar, ThumbsUp, ThumbsDown,
  Send, FileText, Sparkles, UserCheck, CheckCircle2, AlertCircle, Award, TrendingUp,
  Target, Shield, Zap, Bookmark, BookmarkCheck, Lock, Search, Paperclip,
  Users as Users2, Upload, Clock, Download, ExternalLink, Plus, MoreHorizontal,
  Globe, Info,
} from "lucide-react";
import InterviewScheduler from "./InterviewScheduler";
import ReferToInput from "./ReferToInput";
import type { JobRow } from "../data/jobs";

interface ResumePanelProps { onClose: () => void; job?: JobRow; }

const REVEALED_NAME = "นายอนันต์ สุริยะพร";
const REVEALED_PHONE = "081-234-5678";
const REVEALED_EMAIL = "anant.suriyaporn@gmail.com";
const REVEALED_PHOTO_INITIALS = "อส";

/* ------------------------------------------------------------------ */
/* Shared helpers                                                        */
/* ------------------------------------------------------------------ */
function CollapsibleSection({ title, icon, defaultOpen = false, children }: {
  title: string; icon: React.ReactNode; defaultOpen?: boolean; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-100">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-7 py-4 hover:bg-gray-50/60 transition-colors text-left">
        <div className="flex items-center gap-2">{icon}<span className="text-[13px] font-bold text-[#1A1A2E]">{title}</span></div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {open && <div className="px-7 pb-5">{children}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab: Resume                                                           */
/* ------------------------------------------------------------------ */
function ResumeContent({ contactRevealed }: { contactRevealed: boolean }) {
  return (
    <>
      <div className="px-7 pt-6 pb-6 border-b border-gray-100">
        <div className="flex items-start gap-5">
          <div className="w-24 h-24 rounded-2xl flex-shrink-0 overflow-hidden">
            {contactRevealed ? (
              <div className="w-full h-full bg-gradient-to-br from-[#0DC2FF] to-[#127EE3] flex items-center justify-center">
                <span className="text-white text-2xl font-black">{REVEALED_PHOTO_INITIALS}</span>
              </div>
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 text-gray-400" stroke="currentColor" strokeWidth="1.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-[22px] font-bold text-[#1A1A2E]">{contactRevealed ? REVEALED_NAME : "Senior Product Designer"}</h3>
                <p className="text-[15px] font-semibold text-[#127EE3] mt-0.5">LINE MAN Wongnai</p>
              </div>
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#0DC2FF]/10 border border-[#0DC2FF]/20 flex items-center justify-center">
                <span className="text-[9px] font-black text-[#0DC2FF] leading-tight text-center">SUPER<br />RESUME</span>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-gray-500">
              {contactRevealed ? (
                <>
                  <span className="flex items-center gap-1.5 text-[#1A1A2E] font-medium"><Phone className="w-3.5 h-3.5 text-[#0DC2FF]" />{REVEALED_PHONE}</span>
                  <span className="flex items-center gap-1.5 text-[#1A1A2E] font-medium"><Mail className="w-3.5 h-3.5 text-[#0DC2FF]" />{REVEALED_EMAIL}</span>
                </>
              ) : (
                <>
                  <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />09x-xxx-xxxx</span>
                  <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />***@gmail.com</span>
                </>
              )}
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />กรุงเทพฯ</span>
            </div>
            <div className="mt-1.5 text-[13px] text-gray-500">
              <span className="flex items-center gap-1.5"><GraduationCap className="w-3.5 h-3.5" />จุฬาลงกรณ์มหาวิทยาลัย นิเทศศิลป์</span>
            </div>
            <div className="mt-3 flex items-center gap-3 flex-wrap">
              <span className="text-[13px] text-gray-500">ปัจจุบัน: <strong className="text-[#1A1A2E]">75,000 บาท/เดือน</strong></span>
              <span className="text-gray-300">|</span>
              <span className="text-[13px] text-gray-500">คาดหวัง: <strong className="text-[#1A1A2E]">80,000–95,000 บาท/เดือน</strong></span>
            </div>
            {contactRevealed && (
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-100 text-[12.5px] font-semibold text-emerald-600">
                <User className="w-3.5 h-3.5" />เปิดเผยข้อมูลการติดต่อแล้ว
              </div>
            )}
          </div>
        </div>
      </div>

      <CollapsibleSection title="My Lifestyle in Action" icon={<Star className="w-4 h-4 text-amber-400" />}>
        <div className="grid grid-cols-4 gap-2 mt-1">
          {[
            { label: "Photography projects", bg: "from-blue-100 to-blue-200" },
            { label: "International design conf.", bg: "from-emerald-100 to-emerald-200" },
            { label: "Side project showcase", bg: "from-amber-100 to-amber-200" },
            { label: "Hiking & outdoors", bg: "from-rose-100 to-rose-200" },
          ].map((item, i) => (
            <div key={i} className={`aspect-square rounded-xl bg-gradient-to-br ${item.bg} flex items-end p-2.5`}>
              <span className="text-[10px] font-medium text-gray-600 leading-tight">{item.label}</span>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="What Drives Me" icon={<Star className="w-4 h-4 text-[#0DC2FF]" />} defaultOpen>
        <ul className="space-y-2 mb-3 mt-1">
          <li className="flex gap-2.5 text-[14px] text-gray-700"><span className="w-1.5 h-1.5 rounded-full bg-[#0DC2FF] flex-shrink-0 mt-[7px]" />สร้างงาน design ที่มีผลกระทบต่อผู้ใช้งานจริง</li>
          <li className="flex gap-2.5 text-[14px] text-gray-700"><span className="w-1.5 h-1.5 rounded-full bg-[#0DC2FF] flex-shrink-0 mt-[7px]" />เติบโตเป็น design leader ที่ mentor คนรุ่นต่อไปได้</li>
        </ul>
        <p className="text-[13px] text-gray-600 leading-[1.7] bg-gray-50 rounded-xl p-4">ผมเชื่อว่า great design ไม่ใช่แค่สิ่งที่สวยงาม แต่คือสิ่งที่แก้ปัญหาได้จริง</p>
      </CollapsibleSection>

      <CollapsibleSection title="Experience" icon={<Briefcase className="w-4 h-4 text-gray-400" />} defaultOpen>
        <div className="space-y-5 mt-1">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#0DC2FF]/10 flex items-center justify-center flex-shrink-0 text-[10px] font-black text-[#0DC2FF]">LMW</div>
            <div className="flex-1">
              <p className="text-[15px] font-bold text-[#1A1A2E]">Senior Product Designer</p>
              <p className="text-[13px] text-[#127EE3] font-semibold mt-0.5">LINE MAN Wongnai</p>
              <p className="text-[12px] text-gray-400 mt-1">Full Time · มี.ค. 2020 – ปัจจุบัน (4+ ปี) · 75,000 บาท/เดือน</p>
              <div className="mt-3 space-y-1.5">
                <p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />ออกแบบ UX/UI ให้ feature หลักของ LINE MAN ตั้งแต่ discovery ถึง launch</p>
                <p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />นำ design system ทีม 8 คน พัฒนา component library กว่า 120 components</p>
                <p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />วาง user research framework ลด design rework ลง 35%</p>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0 text-[10px] font-black text-amber-600">SCB</div>
            <div className="flex-1">
              <p className="text-[15px] font-bold text-[#1A1A2E]">UX Designer</p>
              <p className="text-[13px] text-[#127EE3] font-semibold mt-0.5">SCB (Siam Commercial Bank)</p>
              <p className="text-[12px] text-gray-400 mt-1">Full Time · มิ.ย. 2018 – ก.พ. 2020 (1 ปี 8 เดือน)</p>
              <div className="mt-2.5"><p className="flex gap-2 text-[12.5px] text-gray-700"><span className="w-1 h-1 rounded-full bg-gray-400 flex-shrink-0 mt-[7px]" />ออกแบบ mobile banking flow ลด step checkout จาก 7 เหลือ 3 ขั้นตอน</p></div>
            </div>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Education" icon={<GraduationCap className="w-4 h-4 text-gray-400" />} defaultOpen>
        <div className="flex gap-4 mt-1">
          <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0 text-[10px] font-black text-rose-500">CU</div>
          <div>
            <p className="text-[15px] font-bold text-[#1A1A2E]">จุฬาลงกรณ์มหาวิทยาลัย</p>
            <p className="text-[13.5px] text-gray-600 mt-0.5">ปริญญาตรี นิเทศศิลป์ สาขา Visual Communication</p>
            <p className="text-[12px] text-gray-400 mt-1">ปีที่จบ 2018 · GPA: 3.72</p>
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="Skills and Languages" icon={<Star className="w-4 h-4 text-gray-400" />} defaultOpen>
        <div className="space-y-4 mt-1">
          <div>
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2 flex items-center gap-2"><Dumbbell className="w-3.5 h-3.5 text-gray-400" />My Skills</p>
            <p className="text-[13.5px] text-gray-700">Figma, Design System, Prototyping, User Research, Motion Design, A/B Testing</p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2 flex items-center gap-2"><Music className="w-3.5 h-3.5 text-gray-400" />Music I Love</p>
            <p className="text-[13.5px] text-gray-700">Indie · Lo-Fi · Jazz · Electronic · Acoustic</p>
          </div>
          <div>
            <p className="text-[12.5px] font-bold text-[#1A1A2E] mb-2 flex items-center gap-2"><Languages className="w-3.5 h-3.5 text-gray-400" />Languages</p>
            <div className="space-y-2.5">
              <div><p className="text-[14px] font-semibold text-[#1A1A2E]">ภาษาไทย</p><p className="text-[12px] text-gray-400 mt-0.5">Native</p></div>
              <div>
                <p className="text-[14px] font-semibold text-[#1A1A2E]">English</p>
                <p className="text-[13px] text-gray-600 mt-0.5">Listening: Advanced · Speaking: Upper-Intermediate · Reading: Advanced</p>
                <p className="text-[13px] text-[#0DC2FF] font-semibold mt-1">TOEIC: 885</p>
              </div>
            </div>
          </div>
        </div>
      </CollapsibleSection>
      <div className="h-6" />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Job Fit Section                                                       */
/* ------------------------------------------------------------------ */

// Candidate resume data (static for this demo)
const RESUME_SKILLS = ["Figma", "Design System", "Prototyping", "User Research", "Motion Design", "A/B Testing"];
const RESUME_YOE = 4; // years of experience from resume
const RESUME_SALARY_EXPECT_MIN = 80000;
const RESUME_SALARY_EXPECT_MAX = 95000;
// Last resume update — older than 6 months = stale
const RESUME_LAST_UPDATED = new Date("2024-08-15");

function parseYoEMin(expLevel: string): number {
  const m = expLevel.match(/(\d+)/);
  return m ? parseInt(m[1]) : 0;
}

function parseSalaryRange(salaryStr: string): { min: number; max: number } | null {
  const nums = salaryStr.match(/[\d,]+/g);
  if (!nums || nums.length < 2) return null;
  return {
    min: parseInt(nums[0].replace(/,/g, "")),
    max: parseInt(nums[1].replace(/,/g, "")),
  };
}

function DownloadAnalysisButton() {
  const [downloading, setDownloading] = useState(false);
  const [done, setDone] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    // Simulate generating a text report
    setTimeout(() => {
      const content = [
        "AI ANALYSIS REPORT",
        "==================",
        `Candidate: ${REVEALED_NAME}`,
        `Position: Senior Product Designer`,
        `Generated: ${new Date().toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" })}`,
        "",
        "SUMMARY",
        "-------",
        "ผู้สมัครมีทักษะ UX/UI ครบ pipeline ตั้งแต่ research ถึง delivery มีประวัติวาง design system ระดับ production จบจุฬาฯ GPA 3.72 และมี stability สูง — ทำงานองค์กรเดิมต่อเนื่องมา 4 ปี เหมาะสมกับตำแหน่งนี้มาก",
        "",
        "STRENGTHS",
        "---------",
        "- Portfolio แข็งแกร่ง",
        "- ประสบการณ์ตรง 4+ ปี",
        "- เคยทำ Design System",
        "- Lead ทีมได้",
        "",
        "PERSONA",
        "-------",
        "The Strategic Executor — คนที่ทำงานได้กว้าง รับผิดชอบสูง และมีภาวะผู้นำที่ไม่ต้องรอให้คนอื่นชี้ทาง",
        "",
        "INTERVIEW QUESTIONS",
        "-------------------",
        "1. [Experience] เล่าให้ฟังถึงโปรเจกต์ที่คุณรับผิดชอบเองตั้งแต่ต้นจนจบ วัดผลสำเร็จอย่างไร",
        "2. [Collaboration] คุณทำงานร่วมกับทีมอื่นอย่างไรเมื่อ priority ขัดแย้งกัน",
        "3. [Ownership] เคยมีครั้งไหนที่งานที่ทำ launch แล้วผลไม่เป็นไปตามที่คาด ทำอย่างไรต่อ",
        "4. [Growth] ช่วง 6 เดือนที่ผ่านมาคุณเรียนรู้หรือพัฒนาทักษะอะไรที่สำคัญบ้าง",
        "5. [Ambition] ใน 2-3 ปีข้างหน้า คุณอยากเติบโตไปในทิศทางไหน",
        "",
        "---",
        "Generated by AI Analysis · ข้อมูลนี้ใช้เป็นข้อมูลประกอบการพิจารณาเท่านั้น",
      ].join("\n");

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `AI_Analysis_${REVEALED_NAME.replace(/\s/g, "_")}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      setDownloading(false);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    }, 800);
  };

  return (
    <button
      onClick={handleDownload}
      disabled={downloading}
      className={`w-full flex items-center justify-center gap-2.5 py-3 rounded-xl border text-[13.5px] font-semibold transition-all ${
        done
          ? "bg-emerald-50 border-emerald-100 text-emerald-600"
          : "bg-white border-gray-200 text-gray-600 hover:border-[#127EE3]/40 hover:text-[#127EE3] hover:bg-[#127EE3]/[0.02]"
      } ${downloading ? "opacity-60 cursor-not-allowed" : ""}`}
    >
      {downloading ? (
        <>
          <div className="w-4 h-4 border-2 border-gray-300 border-t-[#127EE3] rounded-full animate-spin" />
          กำลังสร้างไฟล์...
        </>
      ) : done ? (
        <>
          <CheckCircle2 className="w-4 h-4" />
          ดาวน์โหลดสำเร็จ
        </>
      ) : (
        <>
          <Download className="w-4 h-4" />
          ดาวน์โหลด AI Analysis
        </>
      )}
    </button>
  );
}

function JobFitSection({ job }: { job: JobRow }) {
  const monthsOld = Math.floor((Date.now() - RESUME_LAST_UPDATED.getTime()) / (1000 * 60 * 60 * 24 * 30));
  const isStale = monthsOld >= 6;

  const JD_KEYWORDS: Record<string, string[]> = {
    "Product Designer (UI/UX)": ["Figma", "Design System", "Prototyping", "User Research", "Motion Design"],
    "Senior Backend Engineer": ["Node.js", "Python", "API Design", "SQL", "System Architecture"],
    "Frontend Developer (React)": ["React", "TypeScript", "CSS", "Figma", "Testing"],
    "DevOps Engineer": ["Kubernetes", "CI/CD", "Terraform", "AWS", "Docker"],
  };
  const jdSkills = JD_KEYWORDS[job.title] ?? [];
  const matchedSkills = jdSkills.filter(s => RESUME_SKILLS.includes(s));

  const yoeMin = job.expLevel ? parseYoEMin(job.expLevel) : null;
  const yoeFit = yoeMin !== null && RESUME_YOE >= yoeMin;

  const jobSalary = job.salary ? parseSalaryRange(job.salary) : null;
  const salaryFit = jobSalary
    ? RESUME_SALARY_EXPECT_MIN <= jobSalary.max + 5000
    : null;

  // Collect positive signals only
  const signals: { label: string; detail: string }[] = [];
  if (matchedSkills.length > 0) {
    signals.push({
      label: `มี ${matchedSkills.length} ทักษะที่ตรงกับตำแหน่ง`,
      detail: matchedSkills.join(" · "),
    });
  }
  if (yoeMin !== null && yoeFit) {
    signals.push({
      label: `ประสบการณ์ผ่าน requirement`,
      detail: `JD ต้องการ ${job.expLevel} — resume ระบุ ${RESUME_YOE} ปี`,
    });
  }
  if (salaryFit) {
    signals.push({
      label: `เงินเดือนอยู่ในช่วงที่คุยได้`,
      detail: `Budget ${job.salary}`,
    });
  }

  const hasAnyData = jdSkills.length > 0 || yoeMin !== null || jobSalary !== null;

  return (
    <div>
      <div className="border-t border-gray-100" />
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3.5 h-3.5 rounded-full bg-[#127EE3]/30 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">FIT กับตำแหน่งนี้</span>
        </div>

        {!hasAnyData ? (
          <p className="text-[13px] text-gray-400">ไม่มีข้อมูล JD เพียงพอ</p>
        ) : signals.length === 0 ? (
          <p className="text-[13px] text-gray-500">ยังไม่พบ signal ที่ match ชัดเจนจาก resume ที่มีอยู่</p>
        ) : (
          <div className="space-y-3">
            {signals.map((s, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                </div>
                <div>
                  <p className="text-[13.5px] font-semibold text-[#1A1A2E]">{s.label}</p>
                  <p className="text-[12.5px] text-gray-400 mt-0.5">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {isStale && (
          <div className="flex items-start gap-2.5 mt-4 pt-4 border-t border-gray-100">
            <Info className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
            <p className="text-[12px] text-gray-400 leading-relaxed">
              Resume อัปเดตล่าสุดเมื่อ {monthsOld} เดือนที่แล้ว — อาจมีทักษะหรือโปรเจกต์ล่าสุดที่ยังไม่ปรากฏ ควรถามในการสัมภาษณ์
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab: AI วิเคราะห์                                                    */
/* ------------------------------------------------------------------ */
function AIAnalysisContent({ contactRevealed, onRevealRequest, job }: { contactRevealed: boolean; onRevealRequest: () => void; job?: JobRow }) {
  if (!contactRevealed) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[400px] gap-5 px-10 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center"><Lock className="w-7 h-7 text-gray-400" /></div>
        <div>
          <p className="text-[16px] font-bold text-[#1A1A2E] mb-1">AI วิเคราะห์ยังไม่พร้อมใช้งาน</p>
          <p className="text-[13.5px] text-gray-500 leading-relaxed">ต้องเปิดดูข้อมูลการติดต่อก่อน จึงจะสามารถดู AI วิเคราะห์ได้</p>
        </div>
        <button onClick={onRevealRequest} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#127EE3] text-white text-[14px] font-bold hover:bg-[#0f6bc7] transition-colors shadow-sm">
          <Eye className="w-4 h-4" />ดูข้อมูลการติดต่อ
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="px-7 pt-6 pb-5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#127EE3]" />
          <span className="text-[11px] font-bold text-[#127EE3] uppercase tracking-widest">AI ANALYSIS</span>
        </div>
        <div>
          <h4 className="text-[22px] font-black text-[#1A1A2E]">{REVEALED_NAME}</h4>
          <p className="text-[13px] text-gray-400 mt-0.5">Senior Product Designer · 4+ ปี</p>
        </div>
        <p className="text-[14px] text-gray-600 leading-[1.75] mt-3">ผู้สมัครมีทักษะ UX/UI ครบ pipeline ตั้งแต่ research ถึง delivery มีประวัติวาง design system ระดับ production จบจุฬาฯ GPA 3.72 และมี stability สูง — ทำงานองค์กรเดิมต่อเนื่องมา 4 ปี เหมาะสมกับตำแหน่งนี้มาก</p>
      </div>

      <div className="border-t border-gray-100" />

      {/* เส้นทางอาชีพ */}
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">เส้นทางอาชีพ</span>
        </div>
        <div className="space-y-3">
          {[
            "เริ่มสาย Designer — เติบโตเป็น Senior ใน 4 ปี",
            "ทำงานต่อเนื่องทันทีหลังเรียนจบ ไม่มีช่วงว่างที่ผิดปกติ",
            "เงินเดือนโตสะท้อนความรับผิดชอบที่เพิ่มขึ้น — ไม่ใช่แค่อายุงาน",
            "4 ปี — ระดับที่วางแผนเชิงกลยุทธ์ได้",
          ].map((text, i) => (
            <div key={i} className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
              <p className="text-[13.5px] text-gray-700 leading-snug">{text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100" />

      {/* WHY THIS CANDIDATE STANDS OUT */}
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">WHY THIS CANDIDATE STANDS OUT</span>
        </div>
        <div className="space-y-5">
          {[
            {
              headline: "Portfolio แข็งแกร่ง",
              detail: "ผ่านงานที่ต้องรับผิดชอบจริงในระดับ Senior มาแล้ว ไม่ใช่แค่ support — เป็นคนที่ถือ ownership ของงานตั้งแต่ต้นจนส่งมอบ",
            },
            {
              headline: "ประสบการณ์ตรง 4+ ปี",
              detail: "Skills ที่มีไม่ได้แคบแค่ด้านเดียว — Figma, Design System, Prototyping และอื่นๆ ทำให้ทำงานข้ามทีมได้โดยไม่ต้องอาศัยคนกลางมาก",
            },
            {
              headline: "เคยทำ Design System",
              detail: "ใน 4 ปีที่ผ่านมา ได้รับงานที่หนักขึ้นในทุกบทบาท — บ่งบอกว่าคนรอบข้างและองค์กรเดิม trust เพียงพอที่จะ delegate งานสำคัญให้",
            },
            {
              headline: "Lead ทีมได้",
              detail: "จากพื้นฐานการศึกษา วิทยาศาสตรบัณฑิต ออกแบบนิเทศศิลป์ จุฬาลงกรณ์มหาวิทยาลัย ประกอบกับประสบการณ์จริง ทำให้มีทั้งความเข้าใจเชิงทฤษฎีและการลงมือทำที่สมดุล",
            },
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
        <div className="mt-5 space-y-3">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">ข้อควรระวัง</p>
          <div className="flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-[13.5px] text-gray-700 leading-snug">เงินเดือนสูงกว่า budget เล็กน้อย</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100" />

      {/* ตัวตน */}
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">ตัวตน</span>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Left card */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">จากจุดแข็ง</p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#127EE3]/10 mb-3">
              <Zap className="w-3 h-3 text-[#127EE3]" />
              <span className="text-[11px] font-black text-[#127EE3] tracking-wide">The Strategic Executor</span>
            </div>
            <p className="text-[13px] font-bold text-[#1A1A2E] mb-4 leading-snug">"คนที่ทำงานได้กว้าง รับผิดชอบสูง และมีภาวะผู้นำที่ไม่ต้องรอให้คนอื่นชี้ทาง"</p>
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
          {/* Right card */}
          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">จาก HOBBIES & LIFE</p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-100 mb-3">
              <Star className="w-3 h-3 text-emerald-500" />
              <span className="text-[11px] font-black text-emerald-600 tracking-wide">The Deliberate Creator</span>
            </div>
            <p className="text-[13px] font-bold text-[#1A1A2E] mb-4 leading-snug">"ข้างในเธอมีทั้งความอดทนและความสุขในการทำอะไรช้าๆ อย่างตั้งใจ — ไม่ใช่แค่คนที่ขับเคลื่อนด้วยความเร็ว"</p>
            <div className="space-y-3">
              {[
                {
                  label: "กิจกรรมที่ต้องอดทน",
                  insight: "ทำงานได้นานในสถานการณ์ที่ผลลัพธ์ยังไม่ชัด — ไม่หมดแรงเมื่อความสำเร็จช้า",
                },
                {
                  label: "กิจกรรมที่ต้องละเอียด",
                  insight: "ในชีวิตส่วนตัว เธอก็เป็นคนที่ให้ความสำคัญกับทุกรายละเอียด — เหมือนในที่ทำงาน",
                },
                {
                  label: "กิจกรรมทีม / สังคม",
                  insight: "เคยคุ้นกับพลวัตของกลุ่ม รู้ว่าต้องอ่านคนและจังหวะให้ถูก",
                },
              ].map((item, i) => (
                <div key={i} className="border-l-2 border-gray-200 pl-3">
                  <p className="text-[11px] font-bold text-[#1A1A2E] leading-tight">{item.label}</p>
                  <p className="text-[11.5px] text-gray-600 mt-0.5 leading-relaxed">{item.insight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Summary box */}
        <div className="bg-gray-50 rounded-2xl px-5 py-5 border border-gray-100">
          <p className="text-[11px] text-gray-400 mb-3">เมื่อผสานกัน — อนันต์เป็นคนแบบไหน</p>
          <p className="text-[15px] font-bold text-[#1A1A2E] leading-[1.75]">
            คนที่ <span className="font-black">ขับเคลื่อนได้แรงเมื่อจำเป็น</span> แต่ยัง<span className="font-black">อดทนรอได้เมื่อสถานการณ์ต้องการ</span> — ไม่ใช่คนที่ทำงานหนักเพื่อพิสูจน์ตัวเอง แต่ทำเพราะอยากเห็นผลลัพธ์ที่ดีจริงๆ
          </p>
          <p className="text-[13px] text-gray-500 mt-2">ให้งานที่มีทั้งความท้าทายเชิงกลยุทธ์และการลงมือทำจริง — จะได้เห็นอนันต์ในเวอร์ชันที่ดีที่สุด</p>
        </div>
      </div>

      <div className="border-t border-gray-100" />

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
              desc: "อนันต์เข้าร่วมทีมเพื่อผลักดันความคืบหน้า ไม่ใช่รับบทบาทตั้งรับ — แบ่งงานชัด คาดหวัง ให้ทุกคนรับผิดชอบในส่วนของตัวเอง",
              note: "มิตรในแบบที่ช่วยให้งานเดิน ทำงานดีที่สุดกับเพื่อนร่วมทีมที่มีความสามารถ ตอบสนองไว และบริหารตัวเองได้",
            },
            {
              title: "วิธีสื่อสารและสร้างสรรค์",
              desc: "สื่อสารตรงไปตรงมา ใช้งานได้จริง — สร้างงานโดยมีผลลัพธ์ปลายทางอยู่ในใจ ไม่ใช่เพื่อแสดงออก",
              note: "เปลี่ยนไอเดียที่ยังหลวม ให้กลายเป็นชิ้นงานและการติดตามผลได้จริง โดยไม่ต้องรอทีมผู้เชี่ยวชาญขนาดใหญ่",
            },
            {
              title: "วิธีขับเคลื่อนผลลัพธ์",
              desc: "ต้องการเห็นความคืบหน้าที่จับต้องได้ ทำงานในแบบที่เชื่อมกิจกรรมเข้ากับผลลัพธ์ธุรกิจโดยตรง",
              note: "อาจหมดพลังในบทบาทที่ความพยายามทั้งหมดจมหายไปกับกระบวนการ โดยไม่มีผลลัพธ์ที่มองเห็นได้ชัด",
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

      <div className="border-t border-gray-100" />

      {/* สรุปสำหรับ HR */}
      <div className="px-7 py-5">
        <p className="text-[13px] font-bold text-gray-400 mb-3">สรุปสำหรับ HR</p>
        <p className="text-[16px] font-bold text-[#1A1A2E] leading-[1.75]">
          อนันต์คือคนที่ "ลงมือได้กว้าง ทำได้จริง และไม่หยุดจนกว่างานจะเสร็จ" — เอาใส่ role ที่ต้องการคนเชื่อมการวางแผนกับการลงมือทำ จะได้เห็นของจริง
        </p>
      </div>

      <div className="border-t border-gray-100" />

      {/* Job Fit Analysis */}
      {job && <JobFitSection job={job} />}

      {/* คำถามสัมภาษณ์ */}
      <div className="border-t border-gray-100" />
      <div className="px-7 py-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3.5 h-3.5 rounded-full bg-gray-200 flex-shrink-0" />
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">คำถามสัมภาษณ์ (AI แนะนำ)</span>
        </div>
        <div className="space-y-3">
          {[
            { category: "Experience", q: "เล่าให้ฟังถึง โปรเจกต์ที่คุณรับผิดชอบเองตั้งแต่ต้นจนจบ วัดผลสำเร็จอย่างไร" },
            { category: "Collaboration", q: "คุณทำงานร่วมกับทีมอื่นอย่างไรเมื่อ priority ขัดแย้งกัน" },
            { category: "Ownership", q: "เคยมีครั้งไหนที่งานที่ทำ launch แล้วผลไม่เป็นไปตามที่คาด ทำอย่างไรต่อ" },
            { category: "Growth", q: "ช่วง 6 เดือนที่ผ่านมาคุณเรียนรู้หรือพัฒนาทักษะอะไรที่สำคัญบ้าง" },
            { category: "Ambition", q: "ใน 2–3 ปีข้างหน้า คุณอยากเติบโตไปในทิศทางไหน" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-[10px] font-bold text-[#127EE3] bg-[#127EE3]/10 px-2.5 py-1 rounded-lg flex-shrink-0 mt-0.5 whitespace-nowrap min-w-[120px] text-center">{item.category}</span>
              <p className="text-[13px] text-gray-600 leading-relaxed">{item.q}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Disclaimer + Download */}
      <div className="mx-7 mb-6 mt-2 space-y-3">
        <div className="bg-amber-50 border border-amber-100 rounded-2xl px-5 py-4">
          <p className="text-[13px] font-bold text-amber-800 mb-2">เกี่ยวกับการวิเคราะห์ด้วย AI</p>
          <p className="text-[12.5px] text-amber-700/80 leading-[1.7] mb-2">การวิเคราะห์นี้มองเห็น <strong>potential</strong> และจุดแข็ง เป็นหลัก — เราตั้งใจไม่ตัดสินในเชิงลบ เพราะเชื่อว่าแต่ละคนมีคุณค่าในบริบทที่เหมาะสม</p>
          <p className="text-[12.5px] text-amber-700/80 leading-[1.7] mb-2">ก่อนตัดสินใจ ให้ดูเรซูเม่จริงประกอบ พิจารณาความเหมาะสมกับตำแหน่งและช่วงเงินเดือนด้วยตัวเอง AI วิเคราะห์ใช้เป็นข้อมูลประกอบการพิจารณา ไม่ใช่บทสรุป</p>
          <p className="text-[12.5px] text-amber-700/80 leading-[1.7]">สรุปสุดท้าย AI อาจมีความคลาดเคลื่อนได้ โปรดใช้วิจารณญาณของคุณในการตัดสินใจเสมอ</p>
        </div>
        <DownloadAnalysisButton />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab: เอกสาร                                                           */
/* ------------------------------------------------------------------ */
interface AttachedFile {
  id: string; name: string; size: string;
  type: "pdf" | "doc" | "img" | "other";
  uploadedBy: string; uploadedAt: string; isCandidate?: boolean;
}

const INITIAL_FILES: AttachedFile[] = [
  { id: "f1", name: "Resume_Anant-Suriyaporn_2025.pdf", size: "1.2 MB", type: "pdf", uploadedBy: "ผู้สมัคร", uploadedAt: "15 เม.ย. 2568", isCandidate: true },
  { id: "f2", name: "Portfolio_Anant_Design.pdf", size: "8.4 MB", type: "pdf", uploadedBy: "ผู้สมัคร", uploadedAt: "15 เม.ย. 2568", isCandidate: true },
];

function fileIcon(type: AttachedFile["type"]) {
  const base = "w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0";
  if (type === "pdf") return <div className={`${base} bg-red-50`}><FileText className="w-4 h-4 text-red-500" /></div>;
  if (type === "doc") return <div className={`${base} bg-blue-50`}><FileText className="w-4 h-4 text-blue-500" /></div>;
  return <div className={`${base} bg-gray-100`}><Paperclip className="w-4 h-4 text-gray-500" /></div>;
}

function DocsContent({ contactRevealed, onRevealRequest }: { contactRevealed: boolean; onRevealRequest: () => void }) {
  const [files, setFiles] = useState<AttachedFile[]>(INITIAL_FILES);
  const [previewFile, setPreviewFile] = useState<AttachedFile | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const addFiles = (newFiles: File[]) => {
    const added: AttachedFile[] = newFiles.map((f) => ({
      id: `f${Date.now()}-${Math.random()}`, name: f.name,
      size: f.size > 1024 * 1024 ? `${(f.size / 1024 / 1024).toFixed(1)} MB` : `${(f.size / 1024).toFixed(0)} KB`,
      type: f.name.endsWith(".pdf") ? "pdf" : f.name.match(/\.(doc|docx)$/) ? "doc" : f.name.match(/\.(png|jpg|jpeg)$/) ? "img" : "other",
      uploadedBy: "สมศรี HR", uploadedAt: "เพิ่งอัปโหลด",
    }));
    setFiles((prev) => [...added, ...prev]);
  };

  if (!contactRevealed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-5 px-10 text-center">
        <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center"><Lock className="w-7 h-7 text-gray-400" /></div>
        <div>
          <p className="text-[16px] font-bold text-[#1A1A2E] mb-1">เอกสารยังไม่พร้อมแสดง</p>
          <p className="text-[13.5px] text-gray-500 leading-relaxed">ต้องเปิดดูข้อมูลการติดต่อก่อน</p>
        </div>
        <button onClick={onRevealRequest} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#127EE3] text-white text-[14px] font-bold hover:bg-[#0f6bc7] transition-colors">
          <Eye className="w-4 h-4" />ดูข้อมูลการติดต่อ
        </button>
      </div>
    );
  }

  return (
    <div className="px-7 py-6 space-y-5">
      {previewFile && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm" onClick={() => setPreviewFile(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <div className="flex items-center gap-3">{fileIcon(previewFile.type)}<span className="text-[14px] font-semibold text-[#1A1A2E] truncate max-w-[340px]">{previewFile.name}</span></div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-[12.5px] text-gray-600 hover:bg-gray-50 transition-colors"><Download className="w-3.5 h-3.5" />ดาวน์โหลด</button>
                <button onClick={() => setPreviewFile(null)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"><X className="w-4 h-4 text-gray-500" /></button>
              </div>
            </div>
            <div className="h-[480px] bg-gray-50 flex flex-col items-center justify-center gap-3">
              {fileIcon(previewFile.type)}
              <p className="text-[14px] font-semibold text-gray-600">{previewFile.name}</p>
              <p className="text-[12.5px] text-gray-400">{previewFile.size}</p>
              <p className="text-[12px] text-gray-400 mt-2">Preview ไม่พร้อมใช้งานในโหมด Demo</p>
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#127EE3] text-white text-[13px] font-semibold hover:bg-[#0f6bc7] transition-colors mt-1">
                <ExternalLink className="w-3.5 h-3.5" />เปิดในแท็บใหม่
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Latest */}
      {files[0] && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">ล่าสุด</p>
          <button onClick={() => setPreviewFile(files[0])}
            className="w-full flex items-center gap-4 p-4 rounded-2xl border border-[#127EE3]/20 bg-[#127EE3]/[0.03] hover:bg-[#127EE3]/[0.06] transition-all group text-left">
            {fileIcon(files[0].type)}
            <div className="flex-1 min-w-0">
              <p className="text-[13.5px] font-semibold text-[#127EE3] truncate group-hover:underline">{files[0].name}</p>
              <p className="text-[11.5px] text-gray-400 mt-0.5">{files[0].size} · {files[0].uploadedBy} · {files[0].uploadedAt}</p>
            </div>
            <ExternalLink className="w-4 h-4 text-[#127EE3]/50 group-hover:text-[#127EE3] flex-shrink-0 transition-colors" />
          </button>
        </div>
      )}

      {/* All files */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">ไฟล์ทั้งหมด ({files.length})</p>
          <div>
            <input ref={fileInputRef} type="file" multiple className="hidden" onChange={(e) => { if (e.target.files) addFiles(Array.from(e.target.files)); }} />
            <button onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-[12px] font-semibold text-gray-500 hover:border-[#127EE3]/40 hover:text-[#127EE3] transition-colors">
              <Upload className="w-3.5 h-3.5" />อัปโหลด
            </button>
          </div>
        </div>
        <div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); addFiles(Array.from(e.dataTransfer.files)); }}
          className={`space-y-2 rounded-2xl transition-all ${dragging ? "ring-2 ring-[#127EE3]/30 ring-offset-2 bg-[#127EE3]/[0.02]" : ""}`}>
          {files.map((f) => (
            <div key={f.id} className="flex items-center gap-3 p-3.5 rounded-xl border border-gray-100 bg-white hover:border-gray-200 transition-all group">
              {fileIcon(f.type)}
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-[#1A1A2E] truncate">{f.name}</p>
                <p className="text-[11.5px] text-gray-400 mt-0.5">
                  {f.size} · {f.isCandidate ? <span className="text-emerald-600 font-medium">จากผู้สมัคร</span> : <span className="text-[#127EE3] font-medium">{f.uploadedBy}</span>} · {f.uploadedAt}
                </p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setPreviewFile(f)} className="w-7 h-7 rounded-lg hover:bg-[#127EE3]/10 flex items-center justify-center text-gray-400 hover:text-[#127EE3] transition-colors"><Eye className="w-3.5 h-3.5" /></button>
                <button className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"><Download className="w-3.5 h-3.5" /></button>
              </div>
            </div>
          ))}
          {dragging && <div className="flex items-center justify-center py-6 rounded-xl border-2 border-dashed border-[#127EE3]/40 text-[13px] text-[#127EE3] font-medium">วางไฟล์ที่นี่</div>}
        </div>
      </div>

      {/* Find online — single clean button */}
      <div className="rounded-2xl border border-gray-100 p-4 flex items-center gap-4">
        <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0"><Search className="w-4 h-4 text-gray-500" /></div>
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-semibold text-[#1A1A2E]">ค้นหาข้อมูลเพิ่มเติมของผู้สมัคร</p>
          <p className="text-[11.5px] text-gray-400 mt-0.5">เช็ค LinkedIn, Instagram, Behance, ผลงาน หรือ personal site บน Google</p>
        </div>
        <button
          onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent("อนันต์ สุริยะพร product designer site:linkedin.com OR site:instagram.com OR site:behance.net OR site:dribbble.com")}`, "_blank")}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#127EE3]/30 text-[#127EE3] text-[12.5px] font-semibold hover:bg-[#127EE3]/5 transition-colors flex-shrink-0">
          <Globe className="w-3.5 h-3.5" />ค้นหาเลย
        </button>
      </div>

      <div className="h-2" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab: โน้ต + Activity log (shared)                                    */
/* ------------------------------------------------------------------ */
interface ActivityItem {
  id: string; actor: string; actorInitials: string; actorColor: string;
  type: "stage" | "note" | "file" | "reveal" | "email" | "chat";
  text: string; detail?: string; time: string;
  emailSubject?: string; emailBody?: string; emailTo?: string;
}

const INITIAL_ACTIVITIES: ActivityItem[] = [
  { id: "a1", actor: "สมศรี HR", actorInitials: "สร", actorColor: "bg-[#127EE3]", type: "reveal", text: "เปิดดูข้อมูลการติดต่อ", time: "วันนี้ 09:42" },
  { id: "a2", actor: "สมศรี HR", actorInitials: "สร", actorColor: "bg-[#127EE3]", type: "stage", text: "เปลี่ยนสถานะเป็น Shortlist", time: "วันนี้ 09:43" },
  { id: "a3", actor: "วิชัย Manager", actorInitials: "วช", actorColor: "bg-emerald-500", type: "note", text: "เพิ่มโน้ต", detail: "Portfolio ดีมาก น่าสนใจ ลองนัดคุยดู", time: "วันนี้ 11:20" },
  { id: "a4", actor: "สมศรี HR", actorInitials: "สร", actorColor: "bg-[#127EE3]", type: "file", text: "อัปโหลดไฟล์ Portfolio_Anant_Design.pdf", time: "เมื่อวาน 15:30" },
  { id: "a5", actor: "สมศรี HR", actorInitials: "สร", actorColor: "bg-[#127EE3]", type: "email", text: "ส่งอีเมล", emailSubject: "นัดสัมภาษณ์ตำแหน่ง Senior Product Designer", emailBody: "สวัสดีครับคุณอนันต์ ทางเราอยากนัดสัมภาษณ์เบื้องต้น สะดวกวันไหนบ้างครับ?", emailTo: REVEALED_EMAIL, time: "วันนี้ 10:05" },
];

const INITIAL_NOTES: ActivityItem[] = [
  { id: "n1", actor: "วิชัย Manager", actorInitials: "วช", actorColor: "bg-emerald-500", type: "note", text: "เพิ่มโน้ต", detail: "Portfolio ดีมาก น่าสนใจมาก เหมาะกับ product ใหม่ที่กำลังเปิดรับ ลองนัดคุยก่อนเลย", time: "วันนี้ 11:20" },
  { id: "n2", actor: "สมศรี HR", actorInitials: "สร", actorColor: "bg-[#127EE3]", type: "note", text: "เพิ่มโน้ต", detail: "ติดต่อแล้ว สะดวกสัมภาษณ์ช่วง 28–30 เม.ย. เช้า ตอบเร็วมาก ดูสนใจงานนี้จริงๆ", time: "วันนี้ 09:55" },
  { id: "n3", actor: "ปิยะ Head of Design", actorInitials: "ปย", actorColor: "bg-amber-500", type: "note", text: "เพิ่มโน้ต", detail: "เคยเห็นงานเขาใน design community — ระดับ senior จริงๆ ถ้า salary fit ให้เดินหน้าเลย", time: "เมื่อวาน 16:05" },
];

function activityIcon(type: ActivityItem["type"]) {
  if (type === "stage") return <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0"><CheckCircle2 className="w-3 h-3 text-blue-500" /></div>;
  if (type === "note") return <div className="w-6 h-6 rounded-full bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0"><FileText className="w-3 h-3 text-amber-500" /></div>;
  if (type === "file") return <div className="w-6 h-6 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0"><Paperclip className="w-3 h-3 text-gray-500" /></div>;
  if (type === "reveal") return <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0"><Eye className="w-3 h-3 text-emerald-500" /></div>;
  if (type === "email") return <div className="w-6 h-6 rounded-full bg-[#127EE3]/10 border border-[#127EE3]/20 flex items-center justify-center flex-shrink-0"><Mail className="w-3 h-3 text-[#127EE3]" /></div>;
  if (type === "chat") return <div className="w-6 h-6 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center flex-shrink-0"><MessageCircle className="w-3 h-3 text-sky-500" /></div>;
  return <div className="w-6 h-6 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center flex-shrink-0"><MoreHorizontal className="w-3 h-3 text-gray-400" /></div>;
}

/* Shared activity context — passed down */
interface ActivityStore {
  activities: ActivityItem[];
  addActivity: (a: ActivityItem) => void;
}

function NotesContent({ store }: { store: ActivityStore }) {
  const [note, setNote] = useState("");
  const [attachFile, setAttachFile] = useState<File | null>(null);
  const [notes, setNotes] = useState<ActivityItem[]>(INITIAL_NOTES);
  const [showActivity, setShowActivity] = useState(false);
  const [expandedEmail, setExpandedEmail] = useState<string | null>(null);
  const noteFileRef = useRef<HTMLInputElement>(null);

  const handleSaveNote = () => {
    if (!note.trim() && !attachFile) return;
    const newNote: ActivityItem = {
      id: `n${Date.now()}`, actor: "สมศรี HR", actorInitials: "สร", actorColor: "bg-[#127EE3]",
      type: "note", text: "เพิ่มโน้ต",
      detail: note.trim() || (attachFile ? `แนบไฟล์: ${attachFile.name}` : ""),
      time: "เพิ่งเมื่อกี้",
    };
    setNotes((prev) => [newNote, ...prev]);
    store.addActivity(newNote);
    setNote("");
    setAttachFile(null);
  };

  /* All activities including email, sorted newest first */
  const allActivities = store.activities;
  const emailActivities = allActivities.filter((a) => a.type === "email");
  const hasChatHistory = true; // demo: always show

  return (
    <div className="px-7 py-6 space-y-5">

      {/* ① Key Note — compose box */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Key Notes</p>
        <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden focus-within:border-[#0DC2FF] transition-colors">
          <textarea value={note} onChange={(e) => setNote(e.target.value)}
            placeholder="บันทึกความเห็น, คะแนนหลังสัมภาษณ์, หรือ note เพิ่มเติม..."
            rows={3}
            className="w-full px-4 py-3 text-[13px] focus:outline-none resize-none placeholder:text-gray-400" />
          <div className="flex items-center justify-between px-3 py-2 border-t border-gray-100 bg-gray-50/70">
            <div className="flex items-center gap-2">
              <input ref={noteFileRef} type="file" className="hidden" onChange={(e) => e.target.files && setAttachFile(e.target.files[0])} />
              <button onClick={() => noteFileRef.current?.click()}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12px] text-gray-500 hover:bg-white hover:text-[#127EE3] transition-colors border border-transparent hover:border-gray-200">
                <Paperclip className="w-3.5 h-3.5" />
                {attachFile ? <span className="text-[#127EE3] font-medium max-w-[120px] truncate">{attachFile.name}</span> : "แนบไฟล์"}
              </button>
              {attachFile && <button onClick={() => setAttachFile(null)} className="text-gray-300 hover:text-red-400 transition-colors"><X className="w-3 h-3" /></button>}
            </div>
            <button onClick={handleSaveNote} disabled={!note.trim() && !attachFile}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#127EE3] text-white text-[12.5px] font-semibold hover:bg-[#0f6bc7] transition-colors disabled:opacity-40">
              <Plus className="w-3.5 h-3.5" />บันทึก
            </button>
          </div>
        </div>
      </div>

      {/* ② Notes list — same section, no extra heading */}
      {notes.length > 0 && (
        <div className="space-y-2.5">
          {notes.map((n) => (
            <div key={n.id} className="rounded-2xl border border-gray-100 bg-white p-4 hover:border-gray-200 transition-colors">
              <div className="flex items-center gap-2.5 mb-2">
                <div className={`w-7 h-7 rounded-full ${n.actorColor} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-[9px] font-black text-white">{n.actorInitials}</span>
                </div>
                <span className="text-[13px] font-semibold text-[#1A1A2E]">{n.actor}</span>
                <span className="ml-auto text-[11px] text-gray-400 flex items-center gap-1 flex-shrink-0"><Clock className="w-3 h-3" />{n.time}</span>
              </div>
              {n.detail && <p className="text-[13px] text-gray-600 leading-relaxed pl-[38px]">{n.detail}</p>}
            </div>
          ))}
        </div>
      )}

      {/* ③ Activity — collapsible, includes emails */}
      <div className="border-t border-gray-100 pt-4">
        <button onClick={() => setShowActivity(!showActivity)}
          className="flex items-center gap-2 text-[11px] font-semibold text-gray-400 uppercase tracking-widest hover:text-gray-500 transition-colors w-full text-left mb-1">
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showActivity ? "rotate-180" : ""}`} />
          Activity ({allActivities.length}{emailActivities.length > 0 ? ` · ${emailActivities.length} อีเมล` : ""})
        </button>
        {showActivity && (
          <div className="mt-3 space-y-0">
            {allActivities.map((act, i) => (
              <div key={act.id} className="flex gap-3">
                <div className="flex flex-col items-center">
                  {activityIcon(act.type)}
                  {i < allActivities.length - 1 && <div className="w-px flex-1 bg-gray-100 min-h-[14px] my-0.5" />}
                </div>
                <div className="pb-3 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <div className={`w-4 h-4 rounded-full ${act.actorColor} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-[7px] font-black text-white">{act.actorInitials}</span>
                    </div>
                    <span className="text-[12px] font-semibold text-gray-500">{act.actor}</span>
                    <span className="text-[12px] text-gray-400">{act.type === "email" ? `ส่งอีเมล "${act.emailSubject}"` : act.text}</span>
                    <span className="ml-auto text-[11px] text-gray-300 flex items-center gap-1 flex-shrink-0"><Clock className="w-3 h-3" />{act.time}</span>
                  </div>
                  {/* inline expand for email body */}
                  {act.type === "email" && act.emailBody && (
                    <div className="mt-1 ml-5">
                      <button onClick={() => setExpandedEmail(expandedEmail === act.id ? null : act.id)}
                        className="text-[11.5px] text-[#127EE3] hover:underline flex items-center gap-1">
                        {expandedEmail === act.id ? "ซ่อนเนื้อหา" : "ดูเนื้อหาอีเมล"}
                        <ChevronDown className={`w-3 h-3 transition-transform ${expandedEmail === act.id ? "rotate-180" : ""}`} />
                      </button>
                      {expandedEmail === act.id && (
                        <div className="mt-1.5 bg-gray-50 rounded-xl px-3.5 py-3 border border-gray-100">
                          <p className="text-[12px] text-gray-500 mb-1">ถึง: {act.emailTo}</p>
                          <p className="text-[12.5px] text-gray-600 leading-relaxed whitespace-pre-wrap">{act.emailBody}</p>
                        </div>
                      )}
                    </div>
                  )}
                  {act.type !== "email" && act.detail && (
                    <div className="mt-1 ml-5 px-2.5 py-1.5 rounded-lg bg-gray-50">
                      <p className="text-[11.5px] text-gray-400 leading-relaxed">{act.detail}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ④ Chat history — last, only if exists */}
      {hasChatHistory && (
        <div className="border-t border-gray-100 pt-4">
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Super Chat</p>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-sky-50 border border-sky-100">
            <MessageCircle className="w-4 h-4 text-sky-500 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-[12.5px] font-semibold text-sky-800">เคยคุยกันแล้ว 3 ข้อความ</p>
              <p className="text-[11.5px] text-sky-600 mt-0.5">ล่าสุด: "สนใจตำแหน่งนี้ รอฟังข่าวอยู่ครับ" · 25 เม.ย.</p>
            </div>
            <button className="text-[12px] font-semibold text-sky-600 hover:text-sky-800 transition-colors flex-shrink-0 whitespace-nowrap">
              ดูแชท →
            </button>
          </div>
        </div>
      )}

      <div className="h-2" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tab: จัดการ                                                           */
/* ------------------------------------------------------------------ */
type PipelineStage = "new" | "shortlisted" | "interview_1" | "interview_2" | "referred" | "hired" | "rejected";

const PIPELINE_STAGES: { key: PipelineStage; label: string; color: string; bg: string }[] = [
  { key: "new", label: "ใหม่", color: "text-gray-600", bg: "bg-gray-100" },
  { key: "shortlisted", label: "Shortlist", color: "text-blue-700", bg: "bg-blue-50" },
  { key: "interview_1", label: "สัมภาษณ์รอบ 1", color: "text-amber-700", bg: "bg-amber-50" },
  { key: "interview_2", label: "สัมภาษณ์รอบ 2", color: "text-orange-700", bg: "bg-orange-50" },
  { key: "referred", label: "ส่งต่อพิจารณา", color: "text-sky-700", bg: "bg-sky-50" },
  { key: "hired", label: "รับเข้าทำงาน", color: "text-emerald-700", bg: "bg-emerald-50" },
  { key: "rejected", label: "ไม่ผ่าน", color: "text-red-600", bg: "bg-red-50" },
];

interface ReferContact {
  id: string; name: string; title: string; email: string; department: string; initials: string; color: string;
}

const EMAIL_TEMPLATES = [
  { key: "interview", label: "นัดสัมภาษณ์", subject: "นัดสัมภาษณ์ตำแหน่ง Senior Product Designer", body: `สวัสดีครับคุณอนันต์,\n\nทางเราสนใจโปรไฟล์ของคุณสำหรับตำแหน่ง Senior Product Designer และอยากนัดสัมภาษณ์เบื้องต้น\n\nกรุณาแจ้งวันและเวลาที่สะดวกให้ทราบด้วยนะครับ\n\nขอบคุณครับ\nสมศรี HR` },
  { key: "docs", label: "ขอเอกสารเพิ่มเติม", subject: "ขอเอกสารประกอบการสมัครงาน", body: `สวัสดีครับคุณอนันต์,\n\nขอบคุณสำหรับการสมัครงานตำแหน่ง Senior Product Designer\n\nทางเราขอเอกสารเพิ่มเติมดังนี้\n- Portfolio ล่าสุด (ถ้ามี)\n- Transcript ปริญญาตรี\n\nกรุณาส่งกลับมาภายใน 3 วันทำการครับ\n\nขอบคุณครับ` },
  { key: "offer", label: "แจ้งผลการสัมภาษณ์", subject: "ผลการสัมภาษณ์ตำแหน่ง Senior Product Designer", body: `สวัสดีครับคุณอนันต์,\n\nทางเรายินดีแจ้งว่าคุณผ่านการสัมภาษณ์ในตำแหน่ง Senior Product Designer\n\nทางเราจะติดต่อกลับเพื่อแจ้งรายละเอียด Offer ในเร็วๆ นี้ครับ\n\nขอบคุณครับ` },
  { key: "reject", label: "แจ้งผลไม่ผ่าน", subject: "ผลการพิจารณาใบสมัครงาน", body: `สวัสดีครับคุณอนันต์,\n\nขอบคุณสำหรับความสนใจในตำแหน่ง Senior Product Designer\n\nทางเราได้พิจารณาโปรไฟล์ของคุณอย่างละเอียดแล้ว แต่ขณะนี้เราได้ตัดสินใจเดินหน้ากับผู้สมัครท่านอื่นที่ตรงกับความต้องการมากกว่าครับ\n\nหวังว่าจะมีโอกาสร่วมงานกันในอนาคตครับ\nขอบคุณครับ` },
];

function ManageContent({ store }: { store: ActivityStore }) {
  const [stage, setStage] = useState<PipelineStage>("shortlisted");
  const [referQuery, setReferQuery] = useState("");
  const [referContacts, setReferContacts] = useState<ReferContact[]>([]);
  const [offerSalary, setOfferSalary] = useState("");
  const [showEmailCompose, setShowEmailCompose] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [emailTo, setEmailTo] = useState(REVEALED_EMAIL);
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [showReferPreview, setShowReferPreview] = useState(false);

  const handleStageChange = (s: PipelineStage) => {
    setStage(s);
    const found = PIPELINE_STAGES.find((p) => p.key === s);
    if (!found) return;
    store.addActivity({
      id: `a${Date.now()}`, actor: "สมศรี HR", actorInitials: "สร", actorColor: "bg-[#127EE3]",
      type: "stage", text: `เปลี่ยนสถานะเป็น ${found.label}`, time: "เพิ่งเมื่อกี้",
    });
  };

  const applyTemplate = (key: string) => {
    const t = EMAIL_TEMPLATES.find((t) => t.key === key);
    if (!t) return;
    setSelectedTemplate(key);
    setEmailSubject(t.subject);
    setEmailBody(t.body);
  };

  const handleSendEmail = () => {
    if (!emailSubject.trim() || !emailBody.trim()) return;
    store.addActivity({
      id: `a${Date.now()}`, actor: "สมศรี HR", actorInitials: "สร", actorColor: "bg-[#127EE3]",
      type: "email", text: "ส่งอีเมล", emailSubject, emailBody, emailTo, time: "เพิ่งเมื่อกี้",
    });
    setEmailSubject(""); setEmailBody(""); setSelectedTemplate(null); setShowEmailCompose(false);
  };

  return (
    <div className="px-7 py-6 space-y-6">
      {/* Pipeline */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">สถานะปัจจุบัน</p>
        <div className="flex flex-wrap gap-2">
          {PIPELINE_STAGES.map((s) => (
            <button key={s.key} onClick={() => handleStageChange(s.key)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-semibold transition-all border ${stage === s.key ? `${s.bg} ${s.color} border-current/20 shadow-sm` : "bg-white text-gray-400 border-gray-100 hover:border-gray-200 hover:text-gray-600"}`}>
              {stage === s.key && <CheckCircle2 className="w-3.5 h-3.5" />}
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Actions</p>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => handleStageChange("shortlisted")}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${stage === "shortlisted" ? "bg-[#127EE3] text-white border-[#127EE3]" : "bg-white border-gray-200 text-gray-600 hover:border-[#127EE3]/40 hover:text-[#127EE3]"}`}>
            <ThumbsUp className="w-4 h-4" />Shortlist
          </button>
          <button onClick={() => { setShowEmailCompose(!showEmailCompose); }}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${showEmailCompose ? "bg-[#127EE3] text-white border-[#127EE3]" : "bg-white border-gray-200 text-gray-600 hover:border-[#127EE3]/40 hover:text-[#127EE3]"}`}>
            <Mail className="w-4 h-4" />ส่งอีเมล
          </button>
          <button onClick={() => handleStageChange("interview_1")}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${stage === "interview_1" || stage === "interview_2" ? "bg-amber-500 text-white border-amber-500" : "bg-white border-gray-200 text-gray-600 hover:border-amber-400/50 hover:text-amber-600"}`}>
            <Calendar className="w-4 h-4" />นัดสัมภาษณ์
          </button>
          <button onClick={() => handleStageChange("referred")}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${stage === "referred" ? "bg-sky-500 text-white border-sky-500" : "bg-white border-gray-200 text-gray-600 hover:border-sky-400/50 hover:text-sky-600"}`}>
            <Users2 className="w-4 h-4" />ส่งต่อพิจารณา
          </button>
          <button onClick={() => handleStageChange("hired")}
            className={`col-span-2 flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl border text-[13px] font-semibold transition-all ${stage === "hired" ? "bg-emerald-500 text-white border-emerald-500" : "bg-white border-gray-200 text-gray-600 hover:border-emerald-400/50 hover:text-emerald-600"}`}>
            <Award className="w-4 h-4" />รับเข้าทำงาน
          </button>
        </div>
      </div>

      {/* Email compose */}
      {showEmailCompose && (
        <div className="rounded-2xl border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
            <span className="text-[12.5px] font-bold text-[#1A1A2E]">ส่งอีเมลหาผู้สมัคร</span>
            <button onClick={() => setShowEmailCompose(false)} className="text-gray-400 hover:text-gray-600 transition-colors"><X className="w-4 h-4" /></button>
          </div>

          {/* Template picker */}
          <div className="px-4 py-3 border-b border-gray-100 bg-white">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-2">เลือก Template</p>
            <div className="flex flex-wrap gap-1.5">
              {EMAIL_TEMPLATES.map((t) => (
                <button key={t.key} onClick={() => applyTemplate(t.key)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all border ${selectedTemplate === t.key ? "bg-[#127EE3] text-white border-[#127EE3]" : "bg-white border-gray-200 text-gray-500 hover:border-[#127EE3]/40 hover:text-[#127EE3]"}`}>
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
            <textarea value={emailBody} onChange={(e) => setEmailBody(e.target.value)}
              placeholder="เขียนข้อความ..." rows={6}
              className="w-full px-4 py-3 text-[13px] focus:outline-none resize-none placeholder:text-gray-300" />
          </div>
          <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t border-gray-100">
            <p className="text-[11.5px] text-gray-400">จาก: สมศรี HR &lt;somsri@company.com&gt;</p>
            <button onClick={handleSendEmail} disabled={!emailSubject.trim() || !emailBody.trim()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#127EE3] text-white text-[12.5px] font-bold hover:bg-[#0f6bc7] transition-colors disabled:opacity-40">
              <Send className="w-3.5 h-3.5" />ส่งอีเมล
            </button>
          </div>
        </div>
      )}

      {/* Interview scheduler — no email form inside */}
      {(stage === "interview_1" || stage === "interview_2") && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">นัดสัมภาษณ์</p>
          <InterviewScheduler candidateName="Senior Product Designer" candidateTitle="LINE MAN Wongnai" />
        </div>
      )}

      {/* Refer */}
      {stage === "referred" && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">ส่งต่อให้</p>
          <ReferToInput value={referQuery} onChange={setReferQuery} selectedContacts={referContacts}
            onSelectContact={(c) => setReferContacts((prev) => [...prev, c])}
            onRemoveContact={(id) => setReferContacts((prev) => prev.filter((c) => c.id !== id))} />

          {referContacts.length > 0 && (
            <>
              <button onClick={() => setShowReferPreview(!showReferPreview)}
                className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-sky-200 text-sky-600 text-[13px] font-semibold hover:bg-sky-50 transition-colors">
                <Eye className="w-3.5 h-3.5" />{showReferPreview ? "ซ่อน Preview" : "ดู Preview อีเมล"}
              </button>
              {showReferPreview && (
                <div className="mt-3 rounded-2xl border border-gray-200 overflow-hidden">
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                    <p className="text-[11.5px] font-bold text-gray-400 uppercase tracking-wide">Preview อีเมลที่จะส่ง</p>
                  </div>
                  <div className="px-5 py-4 space-y-2.5 text-[13px]">
                    <div className="flex gap-3"><span className="text-gray-400 w-12 flex-shrink-0">ถึง</span><span className="text-[#1A1A2E] font-medium">{referContacts.map((c) => c.name).join(", ")}</span></div>
                    <div className="flex gap-3"><span className="text-gray-400 w-12 flex-shrink-0">เรื่อง</span><span className="text-[#1A1A2E] font-medium">ขอส่งโปรไฟล์ผู้สมัคร — Senior Product Designer</span></div>
                    <div className="border-t border-gray-100 pt-3">
                      <p className="text-gray-600 leading-[1.8] whitespace-pre-line">{`สวัสดีครับ/ค่ะ คุณ${referContacts[0]?.name},

ขอส่งโปรไฟล์ผู้สมัครตำแหน่ง Senior Product Designer มาให้พิจารณาครับ/ค่ะ

${REVEALED_NAME} มีประสบการณ์ UX/UI กว่า 4 ปี จาก LINE MAN Wongnai มีทักษะ Figma, Design System และ User Research ครบ จบจุฬาฯ นิเทศศิลป์ GPA 3.72

กรุณาดู AI Summary ประกอบที่แนบมาด้วยครับ/ค่ะ`}</p>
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

      {/* Hired */}
      {stage === "hired" && (
        <div>
          <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">รายละเอียด Offer</p>
          <div className="space-y-2">
            <input type="text" value={offerSalary} onChange={(e) => setOfferSalary(e.target.value)} placeholder="เงินเดือนที่เสนอ เช่น 80,000 บาท"
              className="w-full px-3.5 py-2.5 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400" />
            <input type="text" placeholder="วันเริ่มงาน เช่น 1 พฤษภาคม 2568"
              className="w-full px-3.5 py-2.5 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all placeholder:text-gray-400" />
            <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-500 text-white text-[13px] font-bold rounded-xl hover:bg-emerald-600 transition-colors">
              <Send className="w-3.5 h-3.5" />ส่ง Offer Letter
            </button>
          </div>
        </div>
      )}

      <div className="border-t border-gray-100 pt-4">
        <button onClick={() => handleStageChange("rejected")}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border text-[13px] font-medium transition-all ${stage === "rejected" ? "bg-red-50 border-red-200 text-red-600" : "border-gray-200 text-gray-400 hover:border-red-200 hover:text-red-500"}`}>
          <ThumbsDown className="w-4 h-4" />ไม่ผ่านการคัดเลือก
        </button>
      </div>
      <div className="h-2" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Credit confirm modal                                                  */
/* ------------------------------------------------------------------ */
function CreditConfirmModal({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#0DC2FF]/10 border border-[#0DC2FF]/20 flex items-center justify-center">
            <Eye className="w-6 h-6 text-[#127EE3]" />
          </div>
          <div>
            <h3 className="text-[17px] font-bold text-[#1A1A2E] mb-1">เปิดดูข้อมูลการติดต่อ</h3>
            <p className="text-[13.5px] text-gray-500 leading-relaxed">การเปิดดูจะใช้ <span className="font-bold text-[#1A1A2E]">1 Talent Credit</span></p>
            <p className="text-[12.5px] text-gray-400 mt-1">คุณมีเครดิตคงเหลือ <span className="font-bold text-[#1A1A2E]">47 credits</span></p>
          </div>
          <div className="w-full flex flex-col gap-2 mt-1">
            <button onClick={onConfirm} className="w-full py-3 rounded-xl bg-[#127EE3] text-white text-[14px] font-bold hover:bg-[#0f6bc7] transition-colors">ยืนยัน — ใช้ 1 Credit</button>
            <button onClick={onCancel} className="w-full py-2.5 rounded-xl border border-gray-200 text-gray-500 text-[13.5px] font-medium hover:bg-gray-50 transition-colors">ยกเลิก</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Root component                                                        */
/* ------------------------------------------------------------------ */
export default function ResumePanel({ onClose, job }: ResumePanelProps) {
  const [tab, setTab] = useState<"resume" | "docs" | "ai" | "notes" | "manage">("resume");
  const [contactRevealed, setContactRevealed] = useState(false);
  const [revealLoading, setRevealLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);

  const store: ActivityStore = {
    activities,
    addActivity: (a) => setActivities((prev) => [a, ...prev]),
  };

  const handleRevealRequest = () => setShowConfirm(true);
  const handleConfirm = () => {
    setShowConfirm(false);
    setRevealLoading(true);
    setTimeout(() => { setRevealLoading(false); setContactRevealed(true); }, 900);
  };

  const tabs = [
    { key: "resume" as const, label: "Resume", icon: <FileText className="w-3.5 h-3.5" /> },
    { key: "ai" as const, label: "AI วิเคราะห์", icon: <Sparkles className="w-3.5 h-3.5" />, locked: !contactRevealed },
    { key: "docs" as const, label: "เอกสาร", icon: <Paperclip className="w-3.5 h-3.5" />, locked: !contactRevealed },
    { key: "notes" as const, label: "โน้ต", icon: <MessageCircle className="w-3.5 h-3.5" />, locked: !contactRevealed },
    { key: "manage" as const, label: "จัดการ", icon: <UserCheck className="w-3.5 h-3.5" />, locked: !contactRevealed },
  ];

  return (
    <>
      {showConfirm && <CreditConfirmModal onConfirm={handleConfirm} onCancel={() => setShowConfirm(false)} />}
      <div className="fixed inset-0 z-50 flex justify-end">
        <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px]" onClick={onClose} />
        <div className="relative w-[75vw] max-w-[1100px] min-w-[720px] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right overflow-hidden">

          {/* Header */}
          <div className="flex items-center justify-between px-7 py-4 border-b border-gray-100 flex-shrink-0 bg-white">
            <div>
              <p className="text-[11px] font-bold text-[#127EE3] uppercase tracking-widest">Super Resume</p>
              <h2 className="text-[18px] font-bold text-[#1A1A2E] mt-0.5">{contactRevealed ? REVEALED_NAME : "Profile Preview"}</h2>
            </div>
            <div className="flex items-center gap-2">
              {contactRevealed ? (
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-100 text-[12.5px] font-semibold text-emerald-600">
                  <CheckCircle2 className="w-3.5 h-3.5" />เปิดเผยแล้ว
                </div>
              ) : (
                <button onClick={handleRevealRequest} disabled={revealLoading}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#127EE3] text-white text-[13px] font-bold hover:bg-[#0f6bc7] transition-colors disabled:opacity-60 shadow-sm">
                  {revealLoading
                    ? <><span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />กำลังเปิด...</>
                    : <><Eye className="w-3.5 h-3.5" />ดูข้อมูลการติดต่อ</>}
                </button>
              )}
              <button onClick={() => setBookmarked(!bookmarked)}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors border ${bookmarked ? "bg-[#127EE3]/10 border-[#127EE3]/20 text-[#127EE3]" : "bg-gray-50 border-gray-100 text-gray-400 hover:text-[#127EE3] hover:border-[#127EE3]/20"}`}>
                {bookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              </button>
              <div className="flex items-center gap-0.5 p-1 bg-[#F0F2F5] rounded-xl">
                {tabs.map((t) => (
                  <button key={t.key}
                    onClick={() => { if (!t.locked) setTab(t.key); }}
                    title={t.locked ? "เปิดดูข้อมูลการติดต่อก่อน" : undefined}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-all whitespace-nowrap ${tab === t.key ? "bg-white text-[#127EE3] shadow-sm" : t.locked ? "text-gray-300 cursor-not-allowed" : "text-gray-400 hover:text-gray-600"}`}>
                    {t.locked ? <Lock className="w-3 h-3" /> : t.icon}
                    {t.label}
                  </button>
                ))}
              </div>
              <button onClick={onClose} className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {tab === "resume" && <ResumeContent contactRevealed={contactRevealed} />}
            {tab === "docs" && <DocsContent contactRevealed={contactRevealed} onRevealRequest={handleRevealRequest} />}
            {tab === "ai" && <AIAnalysisContent contactRevealed={contactRevealed} onRevealRequest={handleRevealRequest} job={job} />}
            {tab === "notes" && <NotesContent store={store} />}
            {tab === "manage" && <ManageContent store={store} />}
          </div>

          {/* Bottom bar — Resume only */}
          {tab === "resume" && (
            <div className="flex-shrink-0 border-t border-gray-100 bg-white px-6 py-3.5">
              {contactRevealed ? (
                <div className="flex items-center gap-2">
                  <button onClick={() => setTab("manage")} className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#127EE3] text-white text-[13.5px] font-bold rounded-xl hover:bg-[#0f6bc7] transition-colors">
                    <ThumbsUp className="w-4 h-4" />Shortlist
                  </button>
                  <button onClick={() => setTab("manage")} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F0F2F5] text-gray-600 text-[13px] font-medium rounded-xl hover:bg-gray-200 transition-colors whitespace-nowrap">
                    <Mail className="w-4 h-4" />ส่งอีเมล
                  </button>
                  <button onClick={() => setTab("manage")} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F0F2F5] text-gray-600 text-[13px] font-medium rounded-xl hover:bg-gray-200 transition-colors whitespace-nowrap">
                    <Calendar className="w-4 h-4" />นัดสัมภาษณ์
                  </button>
                  <button onClick={() => setTab("manage")} className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F0F2F5] text-gray-600 text-[13px] font-medium rounded-xl hover:bg-gray-200 transition-colors whitespace-nowrap">
                    <Users2 className="w-4 h-4" />ส่งต่อ
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="flex-1 flex items-center gap-2 py-2.5 px-4 rounded-xl bg-gray-50 border border-gray-100">
                    <Lock className="w-4 h-4 text-gray-300 flex-shrink-0" />
                    <span className="text-[13px] text-gray-400">เปิดดูข้อมูลการติดต่อก่อนเพื่อใช้งาน Shortlist, ส่งอีเมล, นัดสัมภาษณ์</span>
                  </div>
                  <button onClick={handleRevealRequest} disabled={revealLoading}
                    className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#127EE3] text-white text-[13px] font-bold hover:bg-[#0f6bc7] transition-colors whitespace-nowrap disabled:opacity-60">
                    <Eye className="w-3.5 h-3.5" />ดูข้อมูลการติดต่อ
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
