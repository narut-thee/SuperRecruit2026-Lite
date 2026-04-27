import { useState } from "react";
import { ArrowLeft, Sparkles, Search, ChevronDown, Clock, MapPin, Briefcase, CheckCircle2, AlertCircle, MessageCircle, Send, Zap, Award, Circle, Eye, GraduationCap, Banknote, Heart, Brain, ChevronRight, Camera, Music, Gamepad2, Globe, Palette, Wrench, FileText, X, TrendingUp } from "lucide-react";
import type { ApplicantRow, TopPickApplicant, PipelineStage } from "../data/applicants";
import { mockApplicants, topPickApplicants, PIPELINE_STAGES } from "../data/applicants";
import ApplicantDetailPanel from "./ApplicantDetailPanel";



function StageBadge({ stage }: { stage: PipelineStage }) {
  const cfg = PIPELINE_STAGES.find((s) => s.key === stage)!;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${cfg.bg} ${cfg.color}`}>
      {cfg.label}
    </span>
  );
}

function ApplicantCard({
  applicant,
  onSelect,
}: {
  applicant: ApplicantRow;
  onSelect: (a: ApplicantRow) => void;
}) {
  return (
    <div
      onClick={() => onSelect(applicant)}
      className={`bg-white rounded-2xl border p-4 cursor-pointer hover:shadow-md hover:border-[#0DC2FF]/40 transition-all group ${
        !applicant.isRead ? "border-[#127EE3]/30 shadow-sm" : "border-gray-100"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="relative flex-shrink-0">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-[13px] font-bold"
            style={{ backgroundColor: applicant.avatarColor }}
          >
            {applicant.initials}
          </div>
          {!applicant.isRead && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#127EE3] rounded-full border-2 border-white" />
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div>
              <p className="text-[14.5px] font-bold text-[#1A1A2E] leading-snug group-hover:text-[#127EE3] transition-colors">
                {applicant.name}
              </p>
              <p className="text-[12.5px] text-gray-500 mt-0.5">
                {applicant.currentTitle} · {applicant.currentCompany}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap mt-2">
            <span className="flex items-center gap-1 text-[11.5px] text-gray-400">
              <Briefcase className="w-3 h-3" />
              {applicant.experience}
            </span>
            <span className="flex items-center gap-1 text-[11.5px] text-gray-400">
              <MapPin className="w-3 h-3" />
              {applicant.location}
            </span>
            <span className="flex items-center gap-1 text-[11.5px] text-gray-400">
              <Clock className="w-3 h-3" />
              {applicant.appliedAt}
            </span>
          </div>

          <div className="flex items-center gap-2 mt-2.5 flex-wrap">
            <StageBadge stage={applicant.stage} />
            {applicant.skills.slice(0, 3).map((s) => (
              <span key={s} className="px-2 py-0.5 rounded-full text-[10.5px] font-medium bg-gray-100 text-gray-500">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

const hobbyIconMap: Record<string, React.ReactNode> = {
  "Photography": <Camera className="w-3 h-3" />,
  "Music Production": <Music className="w-3 h-3" />,
  "Gaming": <Gamepad2 className="w-3 h-3" />,
  "Travel": <Globe className="w-3 h-3" />,
  "Illustration": <Palette className="w-3 h-3" />,
};

const hobbyAdjectiveMap: Record<string, string> = {
  "Photography": "Creative",
  "Film": "Narrative",
  "Sketching": "Expressive",
  "Music Production": "Rhythmic",
  "Gaming": "Systematic",
  "Cooking": "Methodical",
  "Travel": "Curious",
  "Rock Climbing": "Determined",
  "Yoga": "Balanced",
  "Writing": "Articulate",
  "DIY": "Inventive",
  "Illustration": "Visual",
  "Podcast": "Communicative",
  "Board Games": "Tactical",
  "Dance": "Dynamic",
  "Reading": "Thoughtful",
  "Cycling": "Persistent",
};

const strengthNounMap: Record<string, string> = {
  "Negotiation": "Negotiator",
  "Strategic Thinking": "Strategist",
  "Storytelling": "Storyteller",
  "Leadership": "Leader",
  "Empathy": "Empath",
  "Execution": "Executor",
  "Facilitation": "Facilitator",
  "Analytical Thinking": "Analyst",
  "Innovation": "Innovator",
  "Communication": "Communicator",
  "Problem Solving": "Problem-Solver",
  "Mentoring": "Mentor",
  "Vision": "Visionary",
  "Research": "Researcher",
  "Collaboration": "Collaborator",
};

function deriveCharacter(hobbies: string[], strengths: string[]) {
  const adj1 = hobbyAdjectiveMap[hobbies[0]] ?? hobbies[0] ?? "Creative";
  const noun1 = strengthNounMap[strengths[0]] ?? strengths[0] ?? "Thinker";
  const noun2 = strengthNounMap[strengths[1]] ?? strengths[1] ?? noun1;
  return {
    fromHobbies: `${adj1} ${noun2}`,
    fromStrengths: `${adj1} ${noun1}`,
  };
}

function TopPickCard({ candidate }: { candidate: TopPickApplicant }) {
  const [messageSent, setMessageSent] = useState(false);
  const character = deriveCharacter(candidate.hobbies, candidate.strengths);
  const hobbyIcon = hobbyIconMap[candidate.hobbies[0]];

  return (
    <div className="rounded-2xl border border-[#0DC2FF]/35 bg-white overflow-hidden shadow-[0_4px_24px_rgba(13,194,255,0.10)] hover:shadow-[0_8px_32px_rgba(13,194,255,0.16)] transition-all duration-300">
      <div className="h-1.5 bg-gradient-to-r from-[#0DC2FF] via-[#127EE3] to-[#0DC2FF]" />
      <div className="p-6 flex gap-6">

        <div className="w-[290px] flex-shrink-0 border-r border-gray-100 pr-6">
          <div className="flex items-start gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-[#F0F2F5] border border-gray-200 flex items-center justify-center flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-gray-300" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-[14px] text-[#1A1A2E] font-bold leading-snug">{candidate.currentTitle}</p>
              <div className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-gradient-to-r from-[#0DC2FF] to-[#127EE3] text-white shadow-sm tracking-wide uppercase">
                <Zap className="w-2.5 h-2.5" />
                AI Top Pick
              </div>
            </div>
          </div>

          <div className="space-y-2 text-[13px] border border-gray-100 rounded-xl px-3.5 py-3 bg-gray-50/50">
            <div className="flex items-start gap-2">
              <Briefcase className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
              <span className="font-semibold text-[#1A1A2E] leading-snug">{candidate.currentCompany}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <Clock className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span>{candidate.experience} ประสบการณ์</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span>{candidate.location}</span>
            </div>
            <div className="flex items-start gap-2 text-gray-500">
              <GraduationCap className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 mt-0.5" />
              <span className="leading-snug">{candidate.education}</span>
            </div>
            <div className="flex items-center gap-2 pt-1 border-t border-gray-100 mt-1">
              <Banknote className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <span className="font-bold text-[#1A1A2E]">{candidate.salaryExpect}</span>
            </div>
          </div>

          {candidate.matchedSkills.length > 0 && (
            <div className="mt-4 pt-3.5 border-t border-gray-100">
              <div className="flex items-center gap-1.5 mb-2">
                <Wrench className="w-3 h-3 text-gray-400" />
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Matched Skills</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {candidate.matchedSkills.map((s) => (
                  <span key={s} className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#F0F8FF] border border-[#0DC2FF]/20 text-[#0277a8]">{s}</span>
                ))}
              </div>
            </div>
          )}

        </div>

        <div className="flex-1 min-w-0 flex flex-col">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-400" />
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Why This Candidate Stands Out</span>
            </div>
          </div>
          <ul className="space-y-2.5 mb-5">
            {candidate.whyYoullLike.map((item, i) => (
              <li key={i} className="flex gap-2.5 text-[13.5px] text-gray-700 leading-relaxed">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#0DC2FF] mt-[7px]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mb-4 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1.5 mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-[#0DC2FF]" />
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">ตัวตน (Character)</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr] gap-x-2 items-start">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[12px] font-bold px-2.5 py-1 rounded-full bg-[#0DC2FF]/10 text-[#0277a8] border border-[#0DC2FF]/20 whitespace-nowrap">
                    {hobbyIcon && <span>{hobbyIcon}</span>}
                    {character.fromHobbies}
                  </span>
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">Hobbies</span>
                </div>
                {candidate.hobbyDescription && (
                  <p className="text-[11px] text-gray-400 pl-0.5 leading-relaxed">{candidate.hobbyDescription}</p>
                )}
              </div>
              <ChevronRight className="w-3 h-3 text-gray-300 mt-2 flex-shrink-0" />
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[12px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 whitespace-nowrap">
                    {character.fromStrengths}
                  </span>
                  <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">Strengths</span>
                </div>
                {candidate.strengthDescription && (
                  <p className="text-[11px] text-gray-400 pl-0.5 leading-relaxed">{candidate.strengthDescription}</p>
                )}
              </div>
            </div>
          </div>

          {candidate.deepAnalysis && candidate.deepAnalysis.length > 0 && (
            <div className="mb-4 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2 mb-2.5">
                <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#127EE3]/8 border border-[#127EE3]/15">
                  <Brain className="w-3 h-3 text-[#127EE3]" />
                  <span className="text-[10px] font-bold text-[#127EE3] uppercase tracking-wider">Behavioral Signals</span>
                </div>
                <span className="text-[10px] text-gray-300">วิเคราะห์จาก AI</span>
              </div>
              <ul className="space-y-1.5">
                {candidate.deepAnalysis.map((item, i) => (
                  <li key={i} className="flex gap-2.5 text-[12.5px] leading-relaxed text-gray-600">
                    <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#127EE3]/50 mt-[6px]" />
                    <span><span className="font-semibold text-[#1A1A2E]">{item.label}</span> — {item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex items-center gap-2 mt-auto pt-2">
            <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[14px] font-bold bg-gradient-to-r from-[#0DC2FF] to-[#127EE3] text-white shadow-md shadow-[#0DC2FF]/25 hover:shadow-[#0DC2FF]/40 transition-all">
              <FileText className="w-4 h-4" />
              ดูเรซูเม่
            </button>
            <button
              onClick={() => setMessageSent(true)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-[14px] font-semibold transition-all ${
                messageSent
                  ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                  : "border border-[#127EE3] text-[#127EE3] hover:bg-[#127EE3] hover:text-white"
              }`}
            >
              {messageSent ? <><CheckCircle2 className="w-4 h-4" />ส่งแล้ว</> : <><MessageCircle className="w-4 h-4" />ส่งข้อความสนใจ</>}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

const STAGE_FILTER_OPTIONS: { key: PipelineStage | "all"; label: string }[] = [
  { key: "all", label: "ทั้งหมด" },
  { key: "new", label: "ใหม่" },
  { key: "screening", label: "ชอร์ตลิสต์" },
  { key: "interview_1", label: "สัมภาษณ์" },
  { key: "offer", label: "Offer" },
  { key: "hired", label: "รับเข้าทำงาน" },
  { key: "rejected", label: "ไม่ผ่าน" },
];

interface ApplicantsPageProps {
  jobTitle?: string;
  onBack: () => void;
}

export default function ApplicantsPage({ jobTitle = "Product Designer (UI/UX)", onBack }: ApplicantsPageProps) {
  const [stageFilter, setStageFilter] = useState<PipelineStage | "all">("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"matchScore" | "appliedAt">("matchScore");
  const [selected, setSelected] = useState<ApplicantRow | null>(null);

  const filtered = mockApplicants
    .filter((a) => {
      if (stageFilter !== "all" && a.stage !== stageFilter) return false;
      if (search && !a.name.toLowerCase().includes(search.toLowerCase()) && !a.currentTitle.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "matchScore") return b.matchScore - a.matchScore;
      return 0;
    });

  const stageStats = PIPELINE_STAGES.reduce(
    (acc, s) => {
      acc[s.key] = mockApplicants.filter((a) => a.stage === s.key).length;
      return acc;
    },
    {} as Record<PipelineStage, number>
  );

  const unreadCount = mockApplicants.filter((a) => !a.isRead).length;

  const buildMixedList = () => {
    const result: (ApplicantRow | TopPickApplicant)[] = [];
    let topPickIndex = 0;
    for (let i = 0; i < filtered.length; i++) {
      result.push(filtered[i]);
      if ((i + 1) % 8 === 0 && topPickIndex < topPickApplicants.length) {
        result.push(topPickApplicants[topPickIndex]);
        topPickIndex++;
      }
    }
    return result;
  };

  const mixedList = buildMixedList();

  const handleStageChange = (applicantId: string, newStage: PipelineStage) => {
    if (selected && selected.id === applicantId) {
      setSelected({ ...selected, stage: newStage });
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5]">
      <div className="max-w-screen-2xl mx-auto px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-xl bg-white border border-gray-100 flex items-center justify-center hover:border-[#127EE3] hover:text-[#127EE3] transition-all"
          >
            <ArrowLeft className="w-4.5 h-4.5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-[12px] font-bold text-[#0DC2FF] uppercase tracking-widest">ผู้สมัคร</p>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-[#127EE3] text-white text-[11px] font-bold">
                  {unreadCount} ใหม่
                </span>
              )}
            </div>
            <h1 className="text-[22px] font-bold text-[#1A1A2E]">{jobTitle}</h1>
            <p className="text-[13px] text-gray-400">
              {mockApplicants.length} คนทั้งหมด · {stageStats.new ?? 0} ใหม่ · {stageStats.interview_1 + stageStats.interview_2} สัมภาษณ์
            </p>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-3 mb-5">
          {[
            { label: "ใหม่", key: "new" as PipelineStage, icon: <Circle className="w-4 h-4 text-gray-500" />, color: "text-gray-600" },
            { label: "ชอร์ตลิสต์", key: "screening" as PipelineStage, icon: <Eye className="w-4 h-4 text-blue-500" />, color: "text-blue-600" },
            { label: "สัมภาษณ์", key: "interview_1" as PipelineStage, icon: <MessageCircle className="w-4 h-4 text-amber-500" />, color: "text-amber-600" },
            { label: "ส่ง Offer", key: "offer" as PipelineStage, icon: <Send className="w-4 h-4 text-purple-500" />, color: "text-purple-600" },
            { label: "รับเข้าทำงาน", key: "hired" as PipelineStage, icon: <Award className="w-4 h-4 text-emerald-500" />, color: "text-emerald-600" },
          ].map((s) => (
            <button
              key={s.key}
              onClick={() => setStageFilter(stageFilter === s.key ? "all" : s.key)}
              className={`bg-white rounded-2xl border p-4 text-left transition-all hover:shadow-sm ${
                stageFilter === s.key ? "border-[#127EE3] shadow-sm" : "border-gray-100"
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                {s.icon}
                <span className="text-[11.5px] font-semibold text-gray-400 uppercase tracking-wide">{s.label}</span>
              </div>
              <p className={`text-[24px] font-black leading-none ${s.color}`}>
                {s.key === "interview_1" ? (stageStats.interview_1 ?? 0) + (stageStats.interview_2 ?? 0) : stageStats[s.key] ?? 0}
              </p>
            </button>
          ))}
        </div>

        {selected && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div
              className="absolute inset-0 bg-black/25 backdrop-blur-[1px]"
              onClick={() => setSelected(null)}
            />
            <div className="relative w-[75vw] max-w-[1100px] min-w-[720px] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right overflow-hidden">
              <ApplicantDetailPanel
                applicant={selected}
                onClose={() => setSelected(null)}
                onStageChange={handleStageChange}
              />
            </div>
          </div>
        )}

        <div className="flex gap-5">
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl border border-gray-100 p-3.5 mb-4 flex items-center gap-3 flex-wrap shadow-sm">
              <div className="relative flex-1 min-w-[180px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ค้นหาชื่อหรือตำแหน่ง..."
                  className="w-full pl-9 pr-3 py-2 text-[13px] bg-[#F0F2F5] rounded-xl border border-transparent focus:outline-none focus:border-[#0DC2FF] focus:bg-white transition-all"
                />
              </div>

              <div className="flex items-center gap-1.5 p-1 bg-[#F0F2F5] rounded-xl flex-wrap">
                {STAGE_FILTER_OPTIONS.map((opt) => {
                  const cnt = opt.key === "all"
                    ? filtered.length
                    : opt.key === "interview_1"
                    ? (stageStats.interview_1 ?? 0) + (stageStats.interview_2 ?? 0)
                    : stageStats[opt.key as PipelineStage] ?? 0;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => setStageFilter(opt.key)}
                      className={`px-2.5 py-1.5 rounded-lg text-[12px] font-medium transition-all ${
                        stageFilter === opt.key
                          ? "bg-white text-[#127EE3] shadow-sm font-semibold"
                          : "text-gray-500 hover:text-[#1A1A2E]"
                      }`}
                    >
                      {opt.label}
                      <span className={`ml-1 text-[10.5px] font-bold ${stageFilter === opt.key ? "text-[#127EE3]" : "text-gray-400"}`}>
                        {cnt}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="appearance-none bg-[#F0F2F5] rounded-xl pl-3 pr-8 py-2 text-[12.5px] font-medium text-gray-600 focus:outline-none border border-transparent focus:border-[#0DC2FF] focus:bg-white transition-all cursor-pointer"
                >
                  <option value="matchScore">Match Score</option>
                  <option value="appliedAt">วันที่สมัคร</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {mixedList.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100">
                <AlertCircle className="w-10 h-10 text-gray-200 mb-3" />
                <p className="text-[14px] font-semibold text-gray-400">ไม่พบผู้สมัคร</p>
              </div>
            ) : (
              <div className="space-y-3">
                {mixedList.map((item) =>
                  "isTopPick" in item ? (
                    <TopPickCard key={`tp-${item.id}`} candidate={item as TopPickApplicant} />
                  ) : (
                    <ApplicantCard
                      key={item.id}
                      applicant={item as ApplicantRow}
                      onSelect={setSelected}
                    />
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
