import { Star, GraduationCap, ExternalLink, Mail, Phone, Zap, Coins, Award, Calendar, AlertTriangle } from "lucide-react";

interface RightPanelProps {
  onBuyPackage?: () => void; // kept for compat, unused
}

const accountTeam = [
  {
    role: "AE",
    roleLabel: "Account Executive",
    name: "ศิริพร วงศ์ทอง",
    email: "siriporn.w@superrecruit.co.th",
    mobile: "081-456-7890",
    initials: "ศว",
    color: "from-[#127EE3] to-[#0DC2FF]",
  },
  {
    role: "CC",
    roleLabel: "Customer Care",
    name: "ณัฐวุฒิ ชัยประสิทธิ์",
    email: "nattawut.c@superrecruit.co.th",
    mobile: "089-321-6540",
    initials: "ณช",
    color: "from-emerald-500 to-teal-400",
  },
];

function AccountTeamSection() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">ทีมดูแลบัญชีของคุณ</h3>
      <div className="flex flex-col gap-4">
        {accountTeam.map((member) => (
          <div key={member.role} className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${member.color} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-[12px] font-black">{member.initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full bg-gradient-to-r ${member.color} text-white`}>
                  {member.role}
                </span>
                <span className="text-[11px] text-gray-400">{member.roleLabel}</span>
              </div>
              <p className="text-[13px] font-bold text-[#1A1A2E] truncate">{member.name}</p>
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-1.5 mt-1 text-[11px] text-gray-500 hover:text-[#127EE3] transition-colors truncate"
              >
                <Mail className="w-3 h-3 flex-shrink-0" />
                <span className="truncate">{member.email}</span>
              </a>
              <a
                href={`tel:${member.mobile}`}
                className="flex items-center gap-1.5 mt-0.5 text-[11px] text-gray-500 hover:text-[#127EE3] transition-colors"
              >
                <Phone className="w-3 h-3 flex-shrink-0" />
                {member.mobile}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrandSection() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">แบรนด์ขององค์กร</h3>

      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-[#1A1A2E] rounded-xl flex items-center justify-center flex-shrink-0">
          <span className="text-white text-[11px] font-bold">HiB</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-[14px] font-bold text-[#1A1A2E] leading-tight">TechVibe Solutions</p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className="text-[11px] font-bold text-[#127EE3] bg-[#127EE3]/10 px-2 py-0.5 rounded-full">
              DREAM COMPANY
            </span>
            <span className="text-[11px] font-bold text-[#0DC2FF] bg-[#0DC2FF]/10 px-2 py-0.5 rounded-full">
              YOU SAY
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-1">
        <div>
          <span className="text-[28px] font-bold text-[#1A1A2E] leading-none">4.8</span>
          <div className="flex items-center gap-0.5 mt-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
        </div>
        <div className="text-right">
          <p className="text-[13px] font-semibold text-emerald-600">คะแนนดีเยี่ยม</p>
          <p className="text-[12px] text-gray-400">จาก 124 รีวิว</p>
        </div>
      </div>

      <button className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 border border-gray-200 text-[13px] font-medium text-gray-500 rounded-xl hover:border-[#127EE3] hover:text-[#127EE3] transition-colors">
        <ExternalLink className="w-3.5 h-3.5" />
        ดูหน้า Branding Page
      </button>
    </div>
  );
}

function daysLeft(dateStr: string): number {
  const MONTHS: Record<string, number> = {
    "ม.ค.": 0, "ก.พ.": 1, "มี.ค.": 2, "เม.ย.": 3, "พ.ค.": 4, "มิ.ย.": 5,
    "ก.ค.": 6, "ส.ค.": 7, "ก.ย.": 8, "ต.ค.": 9, "พ.ย.": 10, "ธ.ค.": 11,
  };
  const parts = dateStr.split(" ");
  const day = parseInt(parts[0]);
  const month = MONTHS[parts[1]] ?? 0;
  const year = parseInt(parts[2]) - 543;
  const target = new Date(year, month, day);
  const today = new Date(2026, 3, 26);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function ExpiryBadge({ date }: { date: string }) {
  const days = daysLeft(date);
  const isWarning = days <= 14;
  const isCritical = days <= 7;
  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg ${
      isCritical ? "bg-red-50 border border-red-100" :
      isWarning ? "bg-amber-50 border border-amber-100" :
      "bg-gray-50 border border-gray-100"
    }`}>
      {(isCritical || isWarning) ? (
        <AlertTriangle className={`w-3 h-3 flex-shrink-0 ${isCritical ? "text-red-400" : "text-amber-400"}`} />
      ) : (
        <Calendar className="w-3 h-3 text-gray-400 flex-shrink-0" />
      )}
      <span className={`text-[11px] font-semibold ${
        isCritical ? "text-red-600" : isWarning ? "text-amber-600" : "text-gray-500"
      }`}>{date}</span>
      {isWarning && (
        <span className={`text-[10px] font-bold ${isCritical ? "text-red-500" : "text-amber-500"}`}>
          ({days} วัน)
        </span>
      )}
    </div>
  );
}

function PackageSection() {
  const jobUsed = 3;
  const jobTotal = 5;
  const creditUsed = 1200;
  const creditTotal = 2000;
  const packageExpiry = "30 มิ.ย. 2569";
  const brandingExpiry = "31 ก.ค. 2569";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">แพ็กเกจปัจจุบัน</h3>
      <div className="flex flex-col gap-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#127EE3]" />
              <span className="text-[13px] font-medium text-[#1A1A2E]">Job Quota</span>
            </div>
            <span className="text-[13px] font-bold text-[#1A1A2E]">
              <span className="text-[#127EE3]">{jobUsed}</span>
              <span className="text-gray-400 font-normal"> / {jobTotal}</span>
            </span>
          </div>
          <div className="h-1.5 bg-[#F0F2F5] rounded-full overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-[#127EE3] to-[#0DC2FF] transition-all" style={{ width: `${(jobUsed/jobTotal)*100}%` }} />
          </div>
          <p className="text-[11.5px] text-gray-400 mt-1.5">เหลือ {jobTotal - jobUsed} ตำแหน่ง</p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-[13px] font-medium text-[#1A1A2E]">Talent Credit</span>
            </div>
            <span className="text-[13px] font-bold text-[#1A1A2E]">
              <span className="text-amber-500">{creditUsed.toLocaleString()}</span>
              <span className="text-gray-400 font-normal"> / {creditTotal.toLocaleString()}</span>
            </span>
          </div>
          <div className="h-1.5 bg-[#F0F2F5] rounded-full overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all" style={{ width: `${(creditUsed/creditTotal)*100}%` }} />
          </div>
          <p className="text-[11.5px] text-gray-400 mt-1.5">เหลือ {(creditTotal - creditUsed).toLocaleString()} เครดิต</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-dashed border-gray-100">
          <p className="text-[11.5px] text-gray-400">วันหมดอายุแพ็กเกจ</p>
          <ExpiryBadge date={packageExpiry} />
        </div>

        <div className="pt-1 border-t border-gray-100">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-rose-400" />
              <span className="text-[13px] font-medium text-[#1A1A2E]">Employer Branding</span>
            </div>
            <span className="text-[11.5px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">Active</span>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-[11.5px] text-gray-400">YOU SAY · HR SAY</p>
            <ExpiryBadge date={brandingExpiry} />
          </div>
        </div>
      </div>
    </div>
  );
}

function LearningSection() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">การเรียนรู้</h3>
      <div className="flex items-start gap-3 mb-3.5">
        <div className="w-9 h-9 bg-[#F0F2F5] rounded-xl flex items-center justify-center flex-shrink-0">
          <GraduationCap className="w-[18px] h-[18px] text-[#127EE3]" />
        </div>
        <div>
          <p className="text-[14px] font-semibold text-[#1A1A2E]">HR Academy</p>
          <p className="text-[12px] text-gray-500 leading-relaxed mt-0.5">
            พัฒนาทักษะสัมภาษณ์ระดับ Pro กับผู้เชี่ยวชาญระดับประเทศ
          </p>
        </div>
      </div>
      <button className="w-full py-2 border border-[#127EE3] text-[#127EE3] hover:bg-[#127EE3] hover:text-white text-[13px] font-semibold rounded-xl transition-colors">
        ลงทะเบียนเรียนฟรี
      </button>
    </div>
  );
}

export default function RightPanel({ onBuyPackage: _onBuyPackage }: RightPanelProps) {
  return (
    <aside className="w-[300px] min-w-[300px] flex flex-col gap-4 pt-6 pb-6">
      <BrandSection />
      <PackageSection />
      <LearningSection />
      <AccountTeamSection />
    </aside>
  );
}
