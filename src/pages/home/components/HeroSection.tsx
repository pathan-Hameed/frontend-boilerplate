export default function HeroSection() {
  return (
    <section className="rounded-3xl border bg-gradient-to-b from-slate-50 to-white px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-medium text-slate-500">
          Production-ready frontend starter
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Build client projects faster with a scalable React boilerplate
        </h1>

        <p className="mt-4 text-base text-slate-600 sm:text-lg">
          Responsive layout, structured routes, reusable sections, and a clean
          architecture ready for real-world projects.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button className="rounded-lg bg-black px-5 py-3 text-sm font-medium text-white hover:bg-slate-800">
            Start Project
          </button>
          <button className="rounded-lg border px-5 py-3 text-sm font-medium hover:bg-slate-50">
            View Structure
          </button>
        </div>
      </div>
    </section>
  );
}