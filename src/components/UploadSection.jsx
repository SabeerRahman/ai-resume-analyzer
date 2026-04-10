function UploadSection({
  aiReady,
  onFileUpload,
  roleFocus,
  targetCompany,
  targetRole,
  onRoleFocusChange,
  onTargetCompanyChange,
  onTargetRoleChange,
}) {
  return (
    <div className="upload-area">
      <div className="upload-zone">
        <div className="text-4xl sm:text-5xl lg:text-6xl mb-4">📄</div>
        <h3 className="text-xl sm:text-2xl text-slate-200 mb-2">
          Upload Your Resume
        </h3>
        <p className="text-slate-400 mb-4 sm:mb-6 text-sm sm:text-base">
          Add your target role first to unlock role-specific insights and a
          recruiter-ready review.
        </p>
        <div className="grid gap-4 text-left mb-6">
          <label className="field-group">
            <span className="field-label">Target role</span>
            <input
              type="text"
              value={targetRole}
              onChange={(event) => onTargetRoleChange(event.target.value)}
              placeholder="Frontend Developer"
              className="input-field"
            />
          </label>

          <label className="field-group">
            <span className="field-label">Target company</span>
            <input
              type="text"
              value={targetCompany}
              onChange={(event) => onTargetCompanyChange(event.target.value)}
              placeholder="Optional: Stripe, Vercel, Razorpay..."
              className="input-field"
            />
          </label>

          <label className="field-group">
            <span className="field-label">Hiring priorities</span>
            <textarea
              rows="3"
              value={roleFocus}
              onChange={(event) => onRoleFocusChange(event.target.value)}
              placeholder="React, design systems, accessibility, performance..."
              className="input-field resize-none"
            />
          </label>
        </div>

        <div className="feature-grid mb-6">
          <div className="mini-feature-card">
            <span className="mini-feature-icon">🎯</span>
            <p className="mini-feature-title">Role Match Score</p>
            <p className="mini-feature-copy">
              See how your resume aligns to the exact role you want.
            </p>
          </div>
          <div className="mini-feature-card">
            <span className="mini-feature-icon">🧠</span>
            <p className="mini-feature-title">Recruiter Snapshot</p>
            <p className="mini-feature-copy">
              Get a crisp brief that explains your shortlist potential.
            </p>
          </div>
          <div className="mini-feature-card">
            <span className="mini-feature-icon">⚡</span>
            <p className="mini-feature-title">Upgrade Roadmap</p>
            <p className="mini-feature-copy">
              Prioritized next steps with effort and impact built in.
            </p>
          </div>
        </div>

        <input
          type="file"
          accept=".pdf"
          onChange={onFileUpload}
          disabled={!aiReady}
          className="hidden"
          id="file-upload"
        />
        <label
          htmlFor="file-upload"
          className={`inline-block btn-primary ${!aiReady ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          Choose PDF File
        </label>
      </div>
    </div>
  );
}

export default UploadSection;
