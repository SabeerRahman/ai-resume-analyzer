function AppHeader() {
  return (
    <div className="text-center mb-6">
      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light bg-gradient-to-r from-cyan-300 via-teal-200 to-sky-300 bg-clip-text text-transparent mb-2">
        AI Resume Analyzer
      </h1>
      <p className="text-slate-300 text-sm sm:text-base">
        Role-aware resume feedback built to impress recruiters and hiring managers
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
        <span className="feature-pill">Target Role Match</span>
        <span className="feature-pill">Recruiter Snapshot</span>
        <span className="feature-pill">Upgrade Roadmap</span>
      </div>
    </div>
  );
}

export default AppHeader;
