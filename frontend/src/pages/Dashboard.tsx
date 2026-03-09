import React, { useState } from 'react';
import {
  Shield,
  Scale,
  FileText,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  BookOpen,
  Zap,
  Lock,
  ChevronDown,
} from 'lucide-react';

import UploadBox from '../components/UploadBox';
import RiskMeter from '../components/RiskMeter';
import ClauseCard from '../components/ClauseCard';
import InlineLegalChat from '../components/InlineLegalChat';
import AIRecommendation from '../components/AIRecommendation';
import ContractSummary from '../components/ContractSummary';
import NegotiationBox from '../components/NegotiationBox';

import { AnalysisResponse, ContractIssue } from '../api';

const Dashboard: React.FC = () => {
  const [riskScore, setRiskScore] = useState<number | null>(null);
  const [clauses, setClauses] = useState<ContractIssue[]>([]);
  const [plainSummary, setPlainSummary] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleAnalysisComplete = (data: AnalysisResponse) => {
    setRiskScore(data.risk_score);
    setClauses(data.issues);
    setPlainSummary(data.plain_english_summary || '');
    setAnalysisComplete(true);
  };

  const stats = {
    high: clauses.filter(c => c.risk_level === 'HIGH').length,
    medium: clauses.filter(c => c.risk_level === 'MEDIUM').length,
    low: clauses.filter(c => c.risk_level === 'LOW').length,
  };

  const scrollToUpload = () => {
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ===== HERO HEADER ===== */}
      <header className="relative overflow-hidden gradient-hero text-primary-foreground">
        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="particle particle-1" />
          <div className="particle particle-2" />
          <div className="particle particle-3" />
          <div className="particle particle-4" />
          <div className="particle particle-5" />
        </div>

        <div className="relative container mx-auto px-4 py-14 md:py-20">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4 text-emerald-300" />
              <span className="text-sm font-medium text-white/90">AI-Powered Contract Intelligence</span>
            </div>

            {/* Title */}
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in tracking-tight">
              AI Legal{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">
                Sentinel
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/70 mb-8 animate-fade-in leading-relaxed max-w-2xl mx-auto">
              Upload your contract and get instant AI-powered analysis. Detect risky clauses, understand legal implications, and get negotiation advice — all tailored for <strong className="text-white/90">Indian law</strong>.
            </p>

            {/* CTA */}
            <button
              onClick={scrollToUpload}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-slate-900 font-semibold text-base hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] animate-fade-in"
            >
              <Shield className="w-5 h-5" />
              Analyze Your Contract
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>

          {/* Feature pills */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3 md:gap-4 animate-fade-in">
            {[
              { icon: Zap, label: 'Instant Analysis' },
              { icon: BookOpen, label: 'Plain English' },
              { icon: Scale, label: 'Indian Law Focus' },
              { icon: Lock, label: 'Secure & Private' },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <feature.icon className="w-4 h-4 text-emerald-300" />
                <span className="text-sm text-white/80">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full" preserveAspectRatio="none">
            <path
              d="M0 80h1440V45c-120 15-240 25-360 20s-240-25-360-35-240-5-360 10-240 25-360 25V80z"
              fill="hsl(var(--background))"
            />
          </svg>
        </div>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Upload Section */}
        <section id="upload-section" className="scroll-mt-8">
          <UploadBox
            onAnalysisComplete={handleAnalysisComplete}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
          />
        </section>

        {/* Loading Skeleton */}
        {isLoading && (
          <section className="mt-8 space-y-4 animate-fade-in">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="legal-card">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg skeleton-shimmer" />
                    <div className="space-y-2 flex-1">
                      <div className="h-5 w-12 rounded skeleton-shimmer" />
                      <div className="h-3 w-20 rounded skeleton-shimmer" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="legal-card">
              <div className="space-y-3">
                <div className="h-4 w-48 rounded skeleton-shimmer" />
                <div className="h-3 w-full rounded skeleton-shimmer" />
                <div className="h-3 w-3/4 rounded skeleton-shimmer" />
              </div>
            </div>
          </section>
        )}

        {/* ===== RESULTS ===== */}
        {analysisComplete && riskScore !== null && (
          <>
            {/* Stats Grid */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8">
              <StatCard icon={TrendingUp} value={clauses.length} label="Issues Found" />
              <StatCard icon={AlertTriangle} value={stats.high} label="High Risk" color="red" />
              <StatCard icon={AlertTriangle} value={stats.medium} label="Medium Risk" color="yellow" />
              <StatCard icon={CheckCircle} value={stats.low} label="Low Risk" color="green" />
            </section>

            {/* AI Decision */}
            <AIRecommendation riskScore={riskScore} issues={clauses} />

            {/* Contract Summary */}
            <div className="mt-6">
              <ContractSummary summary={plainSummary} />
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8 mt-8">
              {/* Left Sidebar */}
              <div className="lg:col-span-1 space-y-8">
                <RiskMeter score={riskScore} />
                <NegotiationBox issues={clauses} />
                <InlineLegalChat issues={clauses} />
              </div>

              {/* Clause Cards */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-primary" />
                  </div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Flagged Clauses ({clauses.length})
                  </h2>
                </div>
                {[...clauses]
                  .sort((a, b) => {
                    const order = { HIGH: 0, MEDIUM: 1, LOW: 2 };
                    return order[a.risk_level] - order[b.risk_level];
                  })
                  .map((issue, index) => (
                    <ClauseCard
                      key={index}
                      clause={issue.clause}
                      riskLevel={issue.risk_level}
                      lawCited={issue.law_cited}
                      eli5={issue.eli5}
                      confidence={issue.confidence}
                      index={index}
                    />
                  ))}
              </div>
            </div>
          </>
        )}

        {/* Empty State */}
        {!analysisComplete && !isLoading && (
          <div className="text-center py-20 animate-fade-in">
            <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
              <FileText className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              No contract uploaded yet
            </h3>
            <p className="text-muted-foreground max-w-sm mx-auto">
              Upload a PDF or DOCX contract above to get an instant AI-powered legal analysis.
            </p>
          </div>
        )}
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center">
                <Shield className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="font-display font-semibold text-foreground">AI Legal Sentinel</span>
            </div>
            <p className="text-xs text-muted-foreground text-center max-w-md">
              ⚖️ This tool provides AI-generated legal analysis and does not constitute legal advice. 
              Always consult a qualified legal professional for formal guidance.
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} AI Legal Sentinel
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

/* ---------- Stat Card Component ---------- */
const StatCard = ({ icon: Icon, value, label, color = 'primary' }: {
  icon: React.ElementType;
  value: number;
  label: string;
  color?: string;
}) => {
  const colorMap: Record<string, string> = {
    red: 'text-red-600 bg-red-100 dark:bg-red-950 dark:text-red-400',
    yellow: 'text-yellow-600 bg-yellow-100 dark:bg-yellow-950 dark:text-yellow-400',
    green: 'text-green-600 bg-green-100 dark:bg-green-950 dark:text-green-400',
    primary: 'text-primary bg-primary/10',
  };

  return (
    <div className="legal-card-hover flex items-center gap-3">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorMap[color]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
};

export default Dashboard;
