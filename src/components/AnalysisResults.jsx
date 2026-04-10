import { useState } from "react";
import { METRIC_CONFIG } from "../../constants.js";

const DEFAULT_ACTION_ITEMS = [
  "Optimize keyword placement for better ATS scoring",
  "Enhance content with quantifiable achievements",
  "Consider industry-specific terminology",
];

const DEFAULT_PRO_TIPS = [
  "Use action verbs to start bullet points",
  "Keep descriptions concise and impactful",
  "Tailor keywords to specific job descriptions",
];

function getNumericScore(value) {
  return Number.parseInt(value, 10) || 0;
}

function getFallbackMatchScore(analysis) {
  const metricValues = METRIC_CONFIG.map(
    (metric) => analysis?.performanceMetrics?.[metric.key] ?? metric.defaultValue,
  );
  const total = metricValues.reduce((sum, value) => sum + value, 0);
  return Math.max(1, Math.round(total / metricValues.length));
}

function buildFallbackRoadmap(analysis) {
  const improvements = analysis?.improvements || [];
  const actionItems = analysis?.actionItems || DEFAULT_ACTION_ITEMS;

  return [
    {
      title: improvements[0] || "Tighten your strongest experience bullets",
      impact: "High",
      effort: "Low",
      description:
        actionItems[0] ||
        "Start by rewriting the most visible bullets with clearer outcomes and metrics.",
    },
    {
      title: improvements[1] || "Strengthen role-specific keyword alignment",
      impact: "High",
      effort: "Medium",
      description:
        actionItems[1] ||
        "Map your resume language closer to the target role so ATS and recruiters see the fit faster.",
    },
    {
      title: improvements[2] || "Sharpen your credibility signals",
      impact: "Medium",
      effort: "Medium",
      description:
        actionItems[2] ||
        "Add stronger proof points, ownership, and measurable impact across projects and experience.",
    },
  ];
}

function buildRecruiterBrief(analysis, roleProfile) {
  const headline =
    analysis?.recruiterSnapshot?.headline ||
    `${roleProfile.targetRole} candidate with growing proof of execution`;
  const hireSignal =
    analysis?.recruiterSnapshot?.hireSignal || "Competitive shortlist potential";
  const openingPitch =
    analysis?.recruiterSnapshot?.openingPitch || analysis?.summary || "";
  const watchouts =
    analysis?.recruiterSnapshot?.watchouts || analysis?.improvements?.slice(0, 2) || [];
  const proof =
    analysis?.recruiterSnapshot?.portfolioProof || analysis?.strengths?.slice(0, 3) || [];

  return [
    `Target role: ${roleProfile.targetRole}`,
    `Target company: ${roleProfile.targetCompany || "Not specified"}`,
    `Headline: ${headline}`,
    `Hire signal: ${hireSignal}`,
    "",
    openingPitch,
    "",
    "Portfolio proof:",
    ...proof.map((item) => `- ${item}`),
    "",
    "Watchouts:",
    ...watchouts.map((item) => `- ${item}`),
  ].join("\n");
}

function ScoreOverview({ overallScore }) {
  const scoreValue = getNumericScore(overallScore);
  const statusClass =
    scoreValue >= 8
      ? "score-status-excellent"
      : scoreValue >= 6
        ? "score-status-good"
        : "score-status-improvement";
  const progressClass =
    scoreValue >= 8
      ? "progress-excellent"
      : scoreValue >= 6
        ? "progress-good"
        : "progress-improvement";
  const statusIcon = scoreValue >= 8 ? "🌟" : scoreValue >= 6 ? "⭐" : "📈";
  const statusLabel =
    scoreValue >= 8 ? "Excellent" : scoreValue >= 6 ? "Good" : "Need Improvement";

  return (
    <div className="score-card">
      <div className="text-center mb-6">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-2xl">🏆</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Overall Score
          </h2>
        </div>
        <div className="relative">
          <p className="text-6xl sm:text-8xl font-extrabold text-cyan-400 drop-shadow-lg">
            {overallScore || "7/10"}
          </p>
        </div>
        <div
          className={`inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-full ${statusClass}`}
        >
          <span className="text-lg">{statusIcon}</span>
          <span className="text-lg font-semibold">{statusLabel}</span>
        </div>
      </div>
      <div className="progress-bar">
        <div
          style={{ width: `${(scoreValue / 10) * 100}%` }}
          className={`h-full rounded-full transition-all duration-1000 ease-out shadow-sm ${progressClass}`}
        ></div>
      </div>
      <p className="text-slate-400 text-sm mt-3 text-center font-medium">
        Score based on content quality, formatting, and keyword usage
      </p>
    </div>
  );
}

function TargetMatchSection({ analysis, roleProfile }) {
  const matchScore =
    analysis?.targetMatch?.matchScore ?? getFallbackMatchScore(analysis);
  const roleSummary =
    analysis?.targetMatch?.roleSummary ||
    `This resume shows promising alignment for ${roleProfile.targetRole}, with the strongest signal coming from its existing experience and skills narrative.`;
  const recruiterHooks =
    analysis?.targetMatch?.recruiterHooks || analysis?.strengths?.slice(0, 3) || [];
  const missingKeywords =
    analysis?.targetMatch?.missingKeywords || analysis?.keywords?.slice(0, 5) || [];
  const focusAreas = roleProfile.roleFocus
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <div className="section-card group">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-1/3">
          <div className="target-match-card">
            <p className="eyebrow-text">Feature 1</p>
            <h3 className="text-white text-2xl font-semibold mb-3">
              Role Match Intelligence
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-5">
              Tailored for <span className="text-cyan-300">{roleProfile.targetRole}</span>
              {roleProfile.targetCompany
                ? ` at ${roleProfile.targetCompany}`
                : ""}.
            </p>
            <div className="match-score-shell">
              <span className="text-slate-300 text-sm uppercase tracking-[0.2em]">
                Match Score
              </span>
              <div className="text-5xl font-bold text-cyan-300 mt-2">
                {matchScore}/10
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-2/3 space-y-4">
          <div className="info-box-cyan">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-lg">🎯</span>
              <h3 className="text-cyan-300 font-semibold">Role Alignment Summary</h3>
            </div>
            <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
              {roleSummary}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="insight-panel">
              <h4 className="panel-title">Recruiter Hooks</h4>
              <div className="space-y-2">
                {recruiterHooks.map((hook, index) => (
                  <div className="list-item-cyan" key={index}>
                    <span className="text-cyan-400">•</span>
                    <span>{hook}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="insight-panel">
              <h4 className="panel-title">Missing Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {missingKeywords.map((keyword, index) => (
                  <span className="keyword-chip" key={index}>
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="insight-panel">
            <h4 className="panel-title">Hiring Priorities in Play</h4>
            <div className="flex flex-wrap gap-2">
              {focusAreas.map((item, index) => (
                <span className="focus-chip" key={index}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RecruiterSnapshotSection({ analysis, roleProfile }) {
  const [copied, setCopied] = useState(false);

  const snapshot = analysis?.recruiterSnapshot || {};
  const headline =
    snapshot.headline ||
    `${roleProfile.targetRole} candidate with a clean, role-aware resume story`;
  const hireSignal = snapshot.hireSignal || "Competitive shortlist potential";
  const openingPitch = snapshot.openingPitch || analysis?.summary || "";
  const watchouts = snapshot.watchouts || analysis?.improvements?.slice(0, 2) || [];
  const portfolioProof =
    snapshot.portfolioProof || analysis?.strengths?.slice(0, 3) || [];

  const handleCopy = async () => {
    const brief = buildRecruiterBrief(analysis, roleProfile);

    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      alert("Clipboard access is not available in this browser.");
    }
  };

  return (
    <div className="section-card group">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
        <div>
          <p className="eyebrow-text">Feature 2</p>
          <h3 className="text-2xl font-bold text-white">Recruiter Snapshot</h3>
          <p className="text-slate-400 text-sm mt-2">
            A concise brief you can reuse in demos, case studies, or hiring conversations.
          </p>
        </div>
        <button onClick={handleCopy} className="btn-ghost">
          {copied ? "Copied recruiter brief" : "Copy recruiter brief"}
        </button>
      </div>

      <div className="recruiter-hero">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-slate-400 uppercase tracking-[0.25em] text-xs mb-2">
              Headline
            </p>
            <h4 className="text-2xl md:text-3xl font-semibold text-white">
              {headline}
            </h4>
          </div>
          <div className="signal-badge">{hireSignal}</div>
        </div>
        <p className="text-slate-200 mt-5 leading-relaxed text-sm sm:text-base">
          {openingPitch}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="insight-panel">
          <h4 className="panel-title">Why a recruiter might shortlist this</h4>
          <div className="space-y-2">
            {portfolioProof.map((item, index) => (
              <div className="list-item-emerald" key={index}>
                <span className="text-emerald-400">•</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="insight-panel">
          <h4 className="panel-title">What a hiring manager may question</h4>
          <div className="space-y-2">
            {watchouts.map((item, index) => (
              <div className="list-item-orange" key={index}>
                <span className="text-orange-400 text-sm mt-0.5">•</span>
                <span className="text-slate-200 font-medium text-sm leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function UpgradeRoadmapSection({ analysis }) {
  const roadmap = analysis?.upgradeRoadmap?.length
    ? analysis.upgradeRoadmap
    : buildFallbackRoadmap(analysis);

  return (
    <div className="section-card group">
      <div className="mb-6">
        <p className="eyebrow-text">Feature 3</p>
        <h3 className="text-2xl font-bold text-white">Upgrade Roadmap</h3>
        <p className="text-slate-400 text-sm mt-2">
          Prioritized next steps that turn feedback into visible progress.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {roadmap.slice(0, 3).map((item, index) => (
          <div className="roadmap-card" key={index}>
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="roadmap-step">0{index + 1}</span>
              <div className="flex items-center gap-2">
                <span className={`meta-badge meta-impact-${item.impact?.toLowerCase() || "medium"}`}>
                  {item.impact || "Medium"} impact
                </span>
                <span className={`meta-badge meta-effort-${item.effort?.toLowerCase() || "medium"}`}>
                  {item.effort || "Medium"} effort
                </span>
              </div>
            </div>
            <h4 className="text-lg font-semibold text-white mb-3">{item.title}</h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function HighlightsGrid({ strengths = [], improvements = [] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="feature-card-green group">
        <div className="bg-green-500/20 icon-container-lg mx-auto mb-3 group-hover:bg-green-400/30 transition-colors">
          <span className="text-green-300 text-xl">✓</span>
        </div>
        <h4 className="text-green-300 text-sm font-semibold uppercase tracking-wide mb-3">
          Top Strengths
        </h4>
        <div className="space-y-2 text-left">
          {strengths.slice(0, 3).map((strength, index) => (
            <div key={index} className="list-item-green">
              <span className="text-green-400 text-sm mt-0.5">•</span>
              <span className="text-slate-200 font-medium text-sm leading-relaxed">
                {strength}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="feature-card-orange group">
        <div className="bg-orange-500/20 icon-container-lg mx-auto mb-3 group-hover:bg-orange-400/30 transition-colors">
          <span className="text-orange-300 text-xl">⚡</span>
        </div>
        <h4 className="text-orange-300 text-sm font-semibold uppercase tracking-wide mb-3">
          Main Improvements
        </h4>
        <div className="space-y-2 text-left">
          {improvements.slice(0, 3).map((improvement, index) => (
            <div key={index} className="list-item-orange">
              <span className="text-orange-400 text-sm mt-0.5">•</span>
              <span className="text-slate-200 font-medium text-sm leading-relaxed">
                {improvement}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SummarySection({ summary }) {
  return (
    <div className="section-card group">
      <div className="flex items-center gap-3 mb-4">
        <div className="icon-container bg-purple-500/20">
          <span className="text-purple-300 text-lg">📄</span>
        </div>
        <h4 className="text-xl font-bold text-white">Executive Summary</h4>
      </div>
      <div className="summary-box">
        <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
          {summary}
        </p>
      </div>
    </div>
  );
}

function PerformanceMetricsSection({ performanceMetrics }) {
  return (
    <div className="section-card group">
      <div className="flex items-center gap-3 mb-6">
        <div className="icon-container bg-cyan-500/20">
          <span className="text-cyan-300 text-lg">📊</span>
        </div>
        <h4 className="text-xl font-bold text-white">Performance Metrics</h4>
      </div>
      <div className="space-y-4">
        {METRIC_CONFIG.map((metric) => {
          const value = performanceMetrics?.[metric.key] ?? metric.defaultValue;

          return (
            <div key={metric.key} className="group/item">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{metric.icon}</span>
                  <p className="font-medium text-slate-200">{metric.label}</p>
                </div>
                <span className="text-slate-300 font-bold">{value}/10</span>
              </div>
              <div className="progress-bar-small">
                <div
                  style={{ width: `${(value / 10) * 100}%` }}
                  className={`h-full bg-gradient-to-r ${metric.colorClass} rounded-full transition-all duration-1000 ease-out group-hover/item:shadow-lg ${metric.shadowClass}`}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InsightsSection({
  actionItems = DEFAULT_ACTION_ITEMS,
  proTips = DEFAULT_PRO_TIPS,
}) {
  return (
    <div className="section-card group">
      <div className="flex items-center gap-3 mb-6">
        <div className="icon-container bg-purple-500/20">
          <span className="text-lg text-purple-300">🔎</span>
        </div>
        <h2 className="text-lg font-bold text-purple-400">Resume Insights</h2>
      </div>

      <div className="grid gap-4">
        <div className="info-box-cyan group/item">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-lg text-cyan-400">🎯</span>
            <h3 className="text-cyan-300 font-semibold">Action Items</h3>
          </div>
          <div className="space-y-2">
            {actionItems.map((item, index) => (
              <div className="list-item-cyan" key={index}>
                <span className="text-cyan-400">•</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="info-box-emerald group/item">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-lg">💡</span>
            <h3 className="text-emerald-300 font-semibold">Pro Tips</h3>
          </div>
          <div className="space-y-2">
            {proTips.map((tip, index) => (
              <div className="list-item-emerald" key={index}>
                <span className="text-emerald-400">•</span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AtsSection({ presenceChecklist = [] }) {
  return (
    <div className="section-card group">
      <div className="flex items-center gap-3 mb-6">
        <div className="icon-container bg-violet-500/20">
          <span className="text-lg">🤖</span>
        </div>
        <h2 className="text-violet-400 font-bold text-xl">ATS Optimization</h2>
      </div>

      <div className="info-box-violet mb-4">
        <div className="flex items-start gap-3 mb-3">
          <div>
            <h3 className="text-violet-300 font-semibold mb-2">What is ATS?</h3>
            <p className="text-slate-200 text-sm leading-relaxed">
              <strong className="text-violet-300">
                Applicant Tracking System (ATS)
              </strong>{" "}
              are software tools used by 75%+ of employers to automatically
              screen resumes before human review. These systems scan for
              keywords, proper formatting, and relevant qualifications to rank
              candidates. If your resume is not ATS-friendly, it may never reach
              a human recruiter.
            </p>
          </div>
        </div>
      </div>

      <div className="info-box-violet">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-violet-400 text-lg">🤖</span>
          <h3 className="text-lg font-semibold text-violet-300">
            ATS Compatibility Checklist
          </h3>
        </div>
        <div className="space-y-2">
          {presenceChecklist.map((item, index) => (
            <div key={index} className="flex items-start gap-2 text-slate-200">
              <span className={item.present ? "text-emerald-400" : "text-red-400"}>
                {item.present ? "✅" : "❌"}
              </span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KeywordsSection({ keywords = [] }) {
  return (
    <div className="section-card group">
      <div className="flex items-center gap-3 mb-6">
        <div className="icon-container bg-blue-500/20">
          <span className="text-lg">🔑</span>
        </div>
        <h2 className="text-blue-400 font-bold text-xl">Recommended Keywords</h2>
      </div>
      <div className="flex flex-wrap gap-3 mb-4">
        {keywords.map((keyword, index) => (
          <span key={index} className="keyword-tag group/item">
            {keyword}
          </span>
        ))}
      </div>
      <div className="info-box-blue">
        <p className="text-slate-300 text-sm leading-relaxed flex items-start gap-2">
          <span className="text-lg mt-0.5">💡</span>
          Consider incorporating these keywords naturally into your resume to
          improve ATS compatibility and increase your chances of getting noticed
          by recruiters.
        </p>
      </div>
    </div>
  );
}

function AnalysisResults({
  analysis,
  uploadedFile,
  presenceChecklist,
  roleProfile,
  onReset,
}) {
  return (
    <div className="space-y-6 p-4 sm:px-8 lg:px-16">
      <div className="file-info-card">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="icon-container-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border-blue-500/30">
              <span className="text-3xl">📄</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-green-50">Analysis Complete</h3>
              <p className="text-slate-300 text-sm break-all">
                {uploadedFile?.name}
              </p>
              <p className="text-slate-400 text-xs mt-1">
                Optimized against {roleProfile.targetRole}
                {roleProfile.targetCompany ? ` at ${roleProfile.targetCompany}` : ""}
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={onReset} className="btn-secondary">
              New Analysis
            </button>
          </div>
        </div>
      </div>

      <ScoreOverview overallScore={analysis?.overallScore} />
      <TargetMatchSection analysis={analysis} roleProfile={roleProfile} />
      <RecruiterSnapshotSection analysis={analysis} roleProfile={roleProfile} />
      <UpgradeRoadmapSection analysis={analysis} />
      <HighlightsGrid
        strengths={analysis?.strengths}
        improvements={analysis?.improvements}
      />
      <SummarySection summary={analysis?.summary} />
      <PerformanceMetricsSection performanceMetrics={analysis?.performanceMetrics} />
      <InsightsSection
        actionItems={analysis?.actionItems}
        proTips={analysis?.proTips}
      />
      <AtsSection presenceChecklist={presenceChecklist} />
      <KeywordsSection keywords={analysis?.keywords} />
    </div>
  );
}

export default AnalysisResults;
