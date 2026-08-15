export default function Stats() {
  return (
    <section className="bg-blue-700 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-5xl font-bold text-white">
          Numbers That Speak For Our Success
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="text-5xl font-bold text-blue-600">150+</h3>
            <p className="mt-4">Projects Delivered</p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="text-5xl font-bold text-blue-600">50+</h3>
            <p className="mt-4">SAP Experts</p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="text-5xl font-bold text-blue-600">20+</h3>
            <p className="mt-4">Countries Served</p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <h3 className="text-5xl font-bold text-blue-600">99%</h3>
            <p className="mt-4">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}