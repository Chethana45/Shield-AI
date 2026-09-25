import React from 'react';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { InvestigatePage } from './pages/InvestigatePage';
import { CaseDetailPage } from './pages/CaseDetailPage';
import { ModulePlaceholderPage } from './pages/ModulePlaceholderPage';

const queryClient = new QueryClient();

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#070b14] flex flex-col text-slate-100">
      <Navbar />
      <div className="flex-1 flex">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          {/* Public Landing */}
          <Route path="/" element={<LandingPage />} />

          {/* Authenticated / Investigative App Shell */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/investigate" element={<InvestigatePage />} />
            <Route path="/investigation/:id" element={<CaseDetailPage />} />

            {/* ShieldAI Modules */}
            <Route
              path="/scam-shield"
              element={
                <ModulePlaceholderPage
                  title="Scam Shield"
                  description="Analyze suspicious WhatsApp, SMS, phishing messages, and screenshots with deterministic signal extraction."
                  phase="Phase 1 (Active)"
                  features={[
                    'WhatsApp / SMS message text parser',
                    'Screenshot & image OCR pipeline',
                    'Urgency, credential & payment risk engine',
                    'Plain-language TruthLens reports',
                  ]}
                />
              }
            />
            <Route
              path="/contract-lens"
              element={
                <ModulePlaceholderPage
                  title="Contract Lens"
                  description="Upload rental agreements, terms of service, and privacy policies to detect lock-ins and auto-renewals."
                  phase="Phase 2"
                  features={[
                    'PDF & Document text extraction',
                    'Auto-renewal & penalty clause detection',
                    'Explain Like I am 15 translation mode',
                    'Liability & arbitration flags',
                  ]}
                />
              }
            />
            <Route
              path="/job-shield"
              element={
                <ModulePlaceholderPage
                  title="Job Shield"
                  description="Evaluate recruitment emails, fake job postings, and upfront equipment fee demands."
                  phase="Phase 2"
                  features={[
                    'Recruitment email domain verifier',
                    'Upfront training fee pattern detection',
                    'Unrealistic salary claim detector',
                    'Direct company registry cross-checks',
                  ]}
                />
              }
            />
            <Route
              path="/website-analyzer"
              element={
                <ModulePlaceholderPage
                  title="Website Risk Analyzer"
                  description="SSRF-protected technical & content signal analysis for suspicious links and web pages."
                  phase="Phase 2"
                  features={[
                    'SSRF-hardened URL fetcher (blocks RFC1918, metadata)',
                    'TLS certificate and DNS anomaly scanner',
                    'Phishing claim & credential harvester detection',
                    'Technical vs Content signal separation',
                  ]}
                />
              }
            />
            <Route
              path="/subscription-shield"
              element={
                <ModulePlaceholderPage
                  title="Subscription Shield"
                  description="Audit dark patterns, difficult cancellation policies, and hidden auto-renewal clauses."
                  phase="Phase 3"
                  features={[
                    'SaaS & streaming agreement scanner',
                    'Cancellation hurdle score',
                    'Trial-to-paid conversion alerts',
                    'Price increase risk indicators',
                  ]}
                />
              }
            />
            <Route
              path="/history"
              element={
                <ModulePlaceholderPage
                  title="Investigation History"
                  description="Review previous case dockets, evidence summaries, and verified threat reports."
                  phase="Phase 1 (Active)"
                  features={[
                    'Paginated case docket database',
                    'Filter by risk level and module type',
                    'Exportable case summary reports',
                    'Complete audit log traceability',
                  ]}
                />
              }
            />
            <Route
              path="/achievements"
              element={
                <ModulePlaceholderPage
                  title="Detective Achievements"
                  description="Track your digital investigator rank, badges, and safe browsing milestones."
                  phase="Phase 1 (Active)"
                  features={[
                    'Rank progression: Rookie Detective to Legendary Protector',
                    'Badges: Scam Hunter, Contract Master, Fraud Buster',
                    'Reputation points for verified threat investigations',
                  ]}
                />
              }
            />
            <Route
              path="/settings"
              element={
                <ModulePlaceholderPage
                  title="System & Security Settings"
                  description="Manage API keys, data retention policies, and session credentials."
                  phase="Phase 1 (Active)"
                  features={[
                    'Data minimization and account deletion controls',
                    'API rate limit tiers & key management',
                    'Session security and audit trail logs',
                  ]}
                />
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
