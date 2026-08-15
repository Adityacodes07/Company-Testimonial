export default function Technologies() {
  const technologies = [
    "SAP S/4HANA",
    "SAP FICO",
    "SAP MM",
    "SAP SD",
    "SAP ABAP",
    "SAP PP",
    "SAP SuccessFactors",
    "SAP Ariba",
    "SAP BTP",
    "SAP REFX",
    "SAP HCM",
    "SAP Analytics Cloud",
  ];

  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-600">
            SAP Expertise
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Technologies We Specialize In
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Our consultants have hands-on experience across core SAP modules,
            cloud solutions, analytics, and enterprise digital transformation
            technologies.
          </p>
        </div>

        {/* Technology Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                ⚙️
              </div>

              <h3 className="text-lg font-semibold text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                {tech}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Enterprise-grade SAP expertise for modern business transformation.
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl">
            Explore All SAP Solutions
          </button>
        </div>
      </div>
    </section>
  );
}