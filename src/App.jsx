import tissLogo from "./assets/TISS-Hyderabad.jpeg";

export default function App() {
  return (
    <div className="min-h-screen bg-[#EEF2EE] overflow-x-hidden text-[#08122F]">

      {/* NAVBAR */}
      <header className="w-full px-8 lg:px-16 py-8">

        <div className="max-w-[1500px] mx-auto flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-5">

            <img
              src={tissLogo}
              alt="TISS Logo"
              className="w-16 h-16 object-contain rounded-xl shadow-sm"
            />

            <div>
              <h1 className="text-[20px] lg:text-[34px] font-bold tracking-tight text-[#166534]">
                TISS CDPKA
              </h1>

              <p className="text-slate-500 text-sm lg:text-[22px]">
                Centre for Data & Public Policy
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <nav className="hidden lg:flex items-center gap-14 text-[22px] text-slate-600 font-medium">
            <a href="#" className="hover:text-[#166534] transition">
              Vision
            </a>

            <a href="#" className="hover:text-[#166534] transition">
              Archive
            </a>

            <a href="#" className="hover:text-[#166534] transition">
              Research
            </a>

            <a href="#" className="hover:text-[#166534] transition">
              Future
            </a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <main className="px-8 lg:px-16 pb-20">

        <div className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT SIDE */}
          <section className="pt-6">

            {/* BADGE */}
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#DCE5DC] bg-white shadow-sm">

              <span className="text-[#166534] font-medium text-sm lg:text-lg">
                TISS @ 100 Years • Institutional Knowledge Infrastructure
              </span>
            </div>

            {/* TITLE */}
            <div className="mt-12">

              <h1 className="text-[70px] sm:text-[88px] lg:text-[112px] leading-[0.9] tracking-[-0.07em] font-bold text-[#08122F]">

                Reimagining
                <br />

                <span className="text-[#166534]">
                  Data &
                </span>

                <br />

                Public Policy.
              </h1>

              {/* PARAGRAPH */}
              <p className="mt-10 max-w-[760px] text-[24px] leading-[1.8] text-slate-600">

                Building India’s first unified academic infrastructure for
                preserving institutional memory, research archives,
                datasets, dissertations, policy work, and interdisciplinary
                knowledge systems across all TISS campuses.

              </p>
            </div>

            {/* BUTTONS */}
            <div className="mt-12 flex flex-wrap gap-5">

              <button className="px-10 py-5 rounded-2xl bg-[#166534] text-white text-xl font-semibold shadow-lg hover:scale-[1.02] transition">
                Explore Vision
              </button>

              <button className="px-10 py-5 rounded-2xl bg-white border border-[#DCE5DC] text-[#08122F] text-xl font-semibold hover:bg-[#F7FAF7] transition">
                Institutional Proposal
              </button>
            </div>
          </section>

          {/* RIGHT SIDE */}
          <section className="relative">

            <div className="rounded-[42px] bg-white border border-[#E3EAE3] shadow-[0_30px_90px_rgba(0,0,0,0.06)] overflow-hidden">

              {/* TOP */}
              <div className="p-10 border-b border-[#EEF2EE]">

                <div className="flex items-start justify-between">

                  <div>

                    <p className="text-lg text-slate-500">
                      Unified Institutional Repository
                    </p>

                    <h2 className="mt-5 text-[72px] leading-[0.88] tracking-[-0.07em] font-bold text-[#08122F]">

                      Knowledge
                      <br />
                      Grid

                    </h2>
                  </div>

                  <div className="w-20 h-20 rounded-[28px] bg-[#166534]" />
                </div>

                {/* MODULES */}
                <div className="mt-12 space-y-5">

                  {[
                    "100-Year Research Archive",
                    "Cross-Campus Repository",
                    "Public Policy Intelligence Systems",
                    "Digital Institutional Memory",
                    "AI-Assisted Indexing",
                    "Data & Dissertation Systems",
                  ].map((item) => (
                    <div
                      key={item}
                      className="px-8 py-6 rounded-[24px] border border-[#E5ECE5] bg-[#FAFCFA] text-[22px] text-slate-700 hover:bg-[#F4F8F4] transition"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* METRICS */}
              <div className="grid md:grid-cols-3">

                {/* CARD */}
                <div className="p-10 bg-[#166534] text-white">

                  <h2 className="text-[64px] leading-none font-bold">
                    1936
                  </h2>

                  <p className="mt-5 text-[22px] leading-[1.5] text-white/80">
                    Institutional
                    <br />
                    Legacy Begins
                  </p>
                </div>

                {/* CARD */}
                <div className="p-10 bg-[#08122F] text-white">

                  <h2 className="text-[64px] leading-none font-bold">
                    4
                  </h2>

                  <p className="mt-5 text-[22px] leading-[1.5] text-white/80">
                    Integrated
                    <br />
                    TISS Campuses
                  </p>
                </div>

                {/* CARD */}
                <div className="p-10 bg-[#F8FBF8]">

                  <h2 className="text-[64px] leading-none font-bold text-[#166534]">
                    100+
                  </h2>

                  <p className="mt-5 text-[22px] leading-[1.5] text-slate-600">
                    Years of Institutional
                    <br />
                    Knowledge
                  </p>
                </div>
              </div>

              {/* FOOTER */}
              <div className="bg-[#08122F] px-10 py-12 text-white">

                <p className="uppercase tracking-[0.3em] text-sm text-white/50">
                  Institutional Vision
                </p>

                <h3 className="mt-5 text-[42px] leading-[1.2] font-semibold">

                  Building India’s Most Advanced Academic Knowledge Infrastructure

                </h3>

                <p className="mt-6 text-[21px] leading-[1.8] text-white/70">

                  Connecting Mumbai, Hyderabad, Tuljapur, and Guwahati
                  through one future-ready digital ecosystem for archives,
                  datasets, policy intelligence, dissertations, and academic
                  collaboration.

                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}