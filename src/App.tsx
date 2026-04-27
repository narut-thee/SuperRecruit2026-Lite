import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import WelcomeBanner from "./components/WelcomeBanner";
import RecruitmentSummary from "./components/RecruitmentSummary";
import RightPanel from "./components/RightPanel";
import TopPicksPage from "./components/TopPicksPage";
import CreateJobPage from "./components/CreateJobPage";
import MessagesPage from "./components/MessagesPage";
import CandidateSearchPage from "./components/CandidateSearchPage";
import ManageJobsPage from "./components/ManageJobsPage";
import ApplicantsPage from "./components/ApplicantsPage";
import ShortlistPage from "./components/ShortlistPage";
import FloatingChat from "./components/FloatingChat";
import EmployerBrandingPage from "./components/EmployerBrandingPage";
import OrganizationSettingsPage from "./components/OrganizationSettingsPage";
import { initialJobs } from "./data/jobs";
import type { JobRow, JobStatus } from "./data/jobs";

export type AppPage =
  | "dashboard"
  | "top-picks"
  | "create-job"
  | "messages"
  | "candidate-search"
  | "manage-jobs"
  | "applicants"
  | "shortlist"
  | "employer-branding"
  | "org-settings";

export default function App() {
  const [page, setPage] = useState<AppPage>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [jobs, setJobs] = useState<JobRow[]>(initialJobs);
  const [selectedJobTitle, setSelectedJobTitle] = useState<string>("Product Designer (UI/UX)");
  const [selectedJobId, setSelectedJobId] = useState<string>("");
  const [editJobId, setEditJobId] = useState<string | null>(null);

  const handleJobStatusChange = (id: string, status: JobStatus) => {
    setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status } : j)));
  };

  const handleCreateJobDone = () => {
    setEditJobId(null);
    setPage("manage-jobs");
  };

  const handleEditJob = (jobId: string) => {
    setEditJobId(jobId);
    setPage("create-job");
  };

  const handleViewApplicants = (jobTitle?: string) => {
    if (jobTitle) setSelectedJobTitle(jobTitle);
    setPage("applicants");
  };

  const handleViewShortlist = (jobId: string, jobTitle: string) => {
    setSelectedJobId(jobId);
    setSelectedJobTitle(jobTitle);
    setPage("shortlist");
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex font-sans">
      <Sidebar
        activePage={page}
        onNavigate={setPage}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header activePage={page} onNavigate={setPage} />

        <div className="flex-1 overflow-y-auto">
          {page === "dashboard" && (
            <div className="max-w-screen-xl mx-auto px-6 py-6 flex gap-6">
              <main className="flex-1 flex flex-col gap-6 min-w-0">
                <WelcomeBanner
                  onCreateJob={() => setPage("create-job")}
                  onSearchTalent={() => setPage("candidate-search")}
                />
                <RecruitmentSummary
                  jobs={jobs}
                  onViewTopPicks={() => setPage("top-picks")}
                  onManageJobs={() => setPage("manage-jobs")}
                  onViewApplicants={handleViewApplicants}
                  onViewShortlist={handleViewShortlist}
                  onEditJob={handleEditJob}
                />
              </main>
              <RightPanel onBuyPackage={() => {}} />
            </div>
          )}

          {page === "top-picks" && (
            <TopPicksPage onBack={() => setPage("dashboard")} jobs={jobs} />
          )}

          {page === "create-job" && (
            <CreateJobPage onBack={handleCreateJobDone} />
          )}

          {page === "messages" && (
            <MessagesPage onBack={() => setPage("dashboard")} />
          )}

          {page === "candidate-search" && (
            <CandidateSearchPage />
          )}

          {page === "manage-jobs" && (
            <ManageJobsPage
              jobs={jobs}
              onJobStatusChange={handleJobStatusChange}
              onCreateJob={() => setPage("create-job")}
              onViewTopPicks={() => setPage("top-picks")}
            />
          )}

          {page === "applicants" && (
            <ApplicantsPage
              jobTitle={selectedJobTitle}
              onBack={() => setPage("dashboard")}
            />
          )}

          {page === "shortlist" && (
            <ShortlistPage
              jobId={selectedJobId}
              jobTitle={selectedJobTitle}
              onBack={() => setPage("dashboard")}
            />
          )}

          {page === "employer-branding" && (
            <EmployerBrandingPage onBack={() => setPage("dashboard")} />
          )}

          {page === "org-settings" && (
            <OrganizationSettingsPage onBack={() => setPage("dashboard")} />
          )}


        </div>
      </div>

      <FloatingChat />
    </div>
  );
}
