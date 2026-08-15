export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 py-24">
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <span className="rounded-full bg-white/20 px-5 py-2 text-sm font-semibold text-white">
            Our Impact
          </span>

          <h2 className="mt-6 text-5xl font-bold text-white">
            Numbers That Define Our Success
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
            Helping businesses worldwide transform digitally with SAP expertise
            and enterprise-grade solutions.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-3xl bg-white p-8 text-center shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-blue-500/30">
            <div className="mb-5 text-5xl">📁</div>
            <h3 className="text-5xl font-bold text-blue-600">150+</h3>
            <p className="mt-3 text-gray-600">Projects Delivered</p>
          </div>

          <div className="rounded-3xl bg-white p-8 text-center shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-blue-500/30">
            <div className="mb-5 text-5xl">👨‍💻</div>
            <h3 className="text-5xl font-bold text-blue-600">50+</h3>
            <p className="mt-3 text-gray-600">SAP Experts</p>
          </div>

          <div className="rounded-3xl bg-white p-8 text-center shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-blue-500/30">
            <div className="mb-5 text-5xl">🌍</div>
            <h3 className="text-5xl font-bold text-blue-600">20+</h3>
            <p className="mt-3 text-gray-600">Countries Served</p>
          </div>

          <div className="rounded-3xl bg-white p-8 text-center shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-blue-500/30">
            <div className="mb-5 text-5xl">🏆</div>
            <h3 className="text-5xl font-bold text-blue-600">99%</h3>
            <p className="mt-3 text-gray-600">Client Satisfaction</p>
          </div>

        </div>

      </div>
    </section>
  );
}