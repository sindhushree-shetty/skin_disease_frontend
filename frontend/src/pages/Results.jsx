import { useLocation, useNavigate } from "react-router-dom";

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();

  const imageUrl =
    location.state?.imageUrl || location.state?.previewUrl || null;

  const analysisResult = location.state?.result || null;

  const handleNewAnalysis = () => {
    navigate("/analyze");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-teal-700">
              DERMAVISION
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Skin Analysis Report
            </h1>

            <p className="mt-2 text-slate-500">
              Your skin analysis results will appear here.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
  onClick={() => navigate("/")}
  className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
>
  Home
</button>
            <button
              onClick={handlePrint}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Print Report
            </button>


            <button
              onClick={handleNewAnalysis}
              className="rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              + New Analysis
            </button>
          </div>
        </header>
        

        {/* Main Section */}
        <div className="grid gap-6 lg:grid-cols-5">

          {/* Uploaded Image */}
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                Uploaded Image
              </h2>

              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                Preview
              </span>
            </div>

            <div className="flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl bg-slate-100">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt="Uploaded skin image"
                  className="max-h-[420px] w-full object-contain"
                />
              ) : (
                <div className="px-6 py-12 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-3xl">
                    🖼️
                  </div>

                  <p className="font-semibold text-slate-700">
                    No image uploaded
                  </p>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Upload a skin image to begin your analysis.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-700">
                Image Information
              </p>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Your selected image will be displayed here for review.
              </p>
            </div>
          </section>

          {/* Results Panel */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Analysis Result
              </p>

              <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800">
                Awaiting Backend
              </span>
            </div>

            {analysisResult ? (
              <div className="mt-6">
                <h2 className="text-3xl font-bold text-slate-900">
                  {analysisResult.condition}
                </h2>

                <p className="mt-3 text-slate-600">
                  Confidence: {analysisResult.confidence}%
                </p>

                {analysisResult.description && (
                  <p className="mt-5 leading-7 text-slate-600">
                    {analysisResult.description}
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-6 flex min-h-[340px] flex-col items-center justify-center rounded-2xl bg-slate-50 px-6 py-10 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-100">
                  <svg
                    className="h-10 w-10 text-teal-700"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3v3" />
                    <path d="M12 18v3" />
                    <path d="M3 12h3" />
                    <path d="M18 12h3" />
                    <circle cx="12" cy="12" r="6" />
                    <path d="m10 12 1.5 1.5L14 10" />
                  </svg>
                </div>

                <h2 className="mt-6 text-2xl font-bold text-slate-900">
                  Waiting for Analysis
                </h2>

                <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
                  Your skin disease prediction will be displayed here after
                  the uploaded image is processed by the AI model.
                </p>

                <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-5 py-3">
                  <p className="text-sm font-medium text-slate-600">
                    Backend integration is pending
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Details Section */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">

          {/* Condition Details */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-xl">
                🔍
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Condition Details
                </h2>

                <p className="text-sm text-slate-500">
                  Information from the AI analysis
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-slate-50 p-5">
              <p className="text-sm leading-7 text-slate-500">
                The predicted skin condition and its details will appear
                here once the backend model is connected.
              </p>
            </div>
          </section>

          {/* Recommendations */}
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-xl">
                🌿
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recommendations
                </h2>

                <p className="text-sm text-slate-500">
                  General guidance
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-slate-50 p-5">
              <p className="text-sm leading-7 text-slate-500">
                Recommendations will be shown based on the actual model
                output after backend integration.
              </p>
            </div>
          </section>
        </div>

        {/* Medical Disclaimer */}
        <section className="mt-6 rounded-3xl border border-rose-100 bg-rose-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <span className="text-xl" aria-hidden="true">
              🩺
            </span>

            <div>
              <h2 className="font-bold text-rose-900">
                Medical Disclaimer
              </h2>

              <p className="mt-2 text-sm leading-7 text-rose-800">
                DermaVision is an academic project intended for educational
                and research purposes. AI-based skin image analysis cannot
                replace a professional medical examination. Do not use
                these results to self-diagnose or select medicines.
                Consult a qualified dermatologist for diagnosis and
                treatment.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-8 border-t border-slate-200 py-6 text-center">
          <p className="text-sm font-semibold text-slate-600">
            DermaVision — AI-Based Skin Image Analysis
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Academic Final Year Project
          </p>
        </footer>
      </div>
    </main>
  );
}