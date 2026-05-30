import React, { useEffect, useState } from "react";

export default function PortfolioWebsite() {
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  const projects = [
    {
      title: "Davin Jatho Documentary",
      type: "Luxury Documentary",
      desc: "Luxury cinematic documentary edit with premium text animation, dark visuals, and cinematic storytelling.",
      video: "/mnt/data/Devin Jatho Edit_prob3.mp4",
    },
    {
      title: "Speed Ramp Car Edit",
      type: "Car Edit • VFX • 3D Animation",
      desc: "High-energy car edit featuring speed ramps, cinematic transitions, and aggressive visual effects.",
      video: "/mnt/data/try.mp4",
    },
    {
      title: "Agency Promotion Reel",
      type: "Social Media Reel Edit",
      desc: "Retention-focused reel edit optimized for engagement with fast pacing and smooth motion graphics.",
      video: "/mnt/data/VK Agency sample.mp4",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-black font-sans text-white">
      {loading && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black text-white">
          <div className="relative mb-8 h-28 w-28">
            <div className="absolute inset-0 animate-spin rounded-full border border-zinc-800 border-t-white"></div>
            <div className="absolute inset-3 rounded-full border border-zinc-700"></div>
          </div>

          <h1 className="mb-3 text-4xl font-black tracking-wide">
            ANSH VISUALS
          </h1>

          <p className="animate-pulse text-sm uppercase tracking-[0.4em] text-zinc-500">
            Loading Cinematic Experience
          </p>
        </div>
      )}

      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-950 p-8 shadow-2xl shadow-black/50">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute right-4 top-4 text-2xl text-zinc-500 transition hover:text-white"
            >
              ×
            </button>

            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-zinc-500">
              Contact Details
            </p>

            <h2 className="mb-6 text-3xl font-black text-white">
              Let’s Work Together
            </h2>

            <div className="space-y-5">
              <div className="rounded-2xl border border-zinc-800 bg-black p-4 transition-all duration-300 hover:border-zinc-600">
                <p className="mb-1 text-sm text-zinc-500">Instagram</p>
                <p className="text-lg font-semibold text-white">
                  @wannabe.4shhu
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-4 transition-all duration-300 hover:border-zinc-600">
                <p className="mb-1 text-sm text-zinc-500">Email</p>
                <p className="break-all text-lg font-semibold text-white">
                  anshsj64@gmail.com
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-black p-4 transition-all duration-300 hover:border-zinc-600">
                <p className="mb-1 text-sm text-zinc-500">Phone Number</p>
                <p className="text-lg font-semibold text-white">9682005542</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="relative flex h-screen items-center justify-center px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-black to-black opacity-90"></div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_40%)]"></div>

        <div className="relative z-10 max-w-4xl text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-zinc-400">
            3D Video Editor & Motion Designer
          </p>

          <h1 className="mb-6 text-5xl font-black leading-tight md:text-7xl">
            Creating <span className="text-zinc-300">Cinematic</span>
            <br />
            Visual Experiences
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-zinc-400 md:text-xl">
            High-energy edits, cinematic storytelling, and 3D visuals designed
            to make people stop scrolling.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => {
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-2xl bg-white px-8 py-3 font-semibold text-black transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-white/20"
            >
              View Projects
            </button>

            <a
              href="https://instagram.com/wannabe.4shhu"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-white px-8 py-3 font-bold text-black shadow-2xl shadow-white/10 transition-transform duration-300 hover:scale-105"
            >
              @wannabe.4shhu
            </a>

            <button
              onClick={() => setShowPopup(true)}
              className="rounded-2xl border border-zinc-700 px-8 py-3 font-bold transition-all duration-300 hover:bg-zinc-900"
            >
              Contact Details
            </button>
          </div>
        </div>
      </section>

      <section
        id="projects"
        className="relative overflow-hidden bg-zinc-950 px-6 py-24"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_50%)] opacity-20"></div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-14">
            <p className="mb-4 uppercase tracking-[0.3em] text-zinc-500">
              Featured Work
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Selected Projects
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-3xl border border-zinc-800 bg-black shadow-2xl shadow-black/40 transition-all duration-500 hover:-translate-y-3 hover:border-zinc-600"
              >
                <div className="relative h-56 overflow-hidden bg-black">
                  <video
                    src={project.video}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onMouseOver={(e) => e.currentTarget.play()}
                    onMouseOut={(e) => {
                      e.currentTarget.pause();
                      e.currentTarget.currentTime = 0;
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/10 bg-white/10 px-4 py-1 text-sm text-white backdrop-blur-md">
                      Hover Preview
                    </span>

                    <span className="h-3 w-3 animate-pulse rounded-full bg-white"></span>
                  </div>
                </div>

                <div className="relative z-10 p-6">
                  <div className="absolute right-6 top-0 -mt-10 rounded-full border border-white/10 bg-black/70 px-4 py-1 text-xs uppercase tracking-[0.3em] text-zinc-400 backdrop-blur-md">
                    Featured
                  </div>

                  <p className="mb-2 text-sm text-zinc-500">
                    {project.type}
                  </p>

                  <h3 className="mb-3 text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p className="leading-relaxed text-zinc-400">
                    {project.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-zinc-900 py-12 text-center text-sm text-zinc-600">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.08),transparent_50%)] opacity-20"></div>

        <div className="relative z-10">
          <p className="mb-2 uppercase tracking-[0.3em] text-zinc-500">
            Cinematic Portfolio Experience
          </p>

          <p>© 2026 Video Editor Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
