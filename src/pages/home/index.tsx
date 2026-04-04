import HeroSection from "./components/HeroSection";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <HeroSection />

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {["Fast Setup", "Reusable Components", "Responsive Layout"].map((item) => (
          <div
            key={item}
            className="rounded-2xl border p-6 shadow-sm transition hover:shadow-md"
          >
            <h3 className="text-lg font-semibold">{item}</h3>
            <p className="mt-2 text-sm text-slate-600">
              Boilerplate-ready section for future client projects.
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}