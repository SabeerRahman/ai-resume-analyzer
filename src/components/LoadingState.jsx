function LoadingState() {
  return (
    <div className="p-6 sm:p-8 max-w-md mx-auto">
      <div className="text-center">
        <div className="loading-spinner"></div>
        <h3 className="text-lg sm:text-xl text-slate-200 mb-2">
          Analyzing Your Resume
        </h3>
        <p className="text-slate-400 text-sm sm:text-base">
          Please wait while AI reviews your resume...
        </p>
      </div>
    </div>
  );
}

export default LoadingState;
