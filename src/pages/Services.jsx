import { motion } from "framer-motion";
import {
  FaCloud,
  FaDatabase,
  FaCogs,
  FaTools,
  FaChartLine,
  FaUserCog,
} from "react-icons/fa";

const services = [
  {
    icon: <FaCogs />,
    title: "SAP Implementation",
    desc: "Complete end-to-end SAP implementation tailored to your business requirements.",
  },
  {
    icon: <FaDatabase />,
    title: "SAP S/4HANA Migration",
    desc: "Secure migration from legacy ERP systems to SAP S/4HANA with minimal downtime.",
  },
  {
    icon: <FaCloud />,
    title: "SAP Cloud Solutions",
    desc: "Cloud migration and enterprise cloud transformation using SAP technologies.",
  },
  {
    icon: <FaTools />,
    title: "Application Support",
    desc: "24/7 SAP support, monitoring, maintenance, and issue resolution.",
  },
  {
    icon: <FaChartLine />,
    title: "Business Analytics",
    desc: "Interactive dashboards, reports, and business intelligence solutions.",
  },
  {
    icon: <FaUserCog />,
    title: "SAP Consulting",
    desc: "Expert consulting to optimize business processes and maximize ROI.",
  },
];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <h1 className="text-5xl font-bold text-white lg:text-6xl">
            Our Services
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
            Enterprise SAP services designed to accelerate digital transformation
            and business growth.
          </p>

        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-3xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl text-blue-600">
                  {service.icon}
                </div>

                <h3 className="mb-4 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {service.desc}
                </p>

                <button className="mt-8 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
                  Learn More
                </button>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-8 py-16 text-center text-white shadow-2xl">

          <h2 className="text-4xl font-bold">
            Ready to Transform Your Business?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-blue-100">
            Our SAP experts are ready to help your organization implement
            scalable enterprise solutions.
          </p>

          <button className="mt-8 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105">
            Contact Our Experts
          </button>

        </div>
      </section>
    </>
  );
}