import { motion } from "framer-motion";
import {
  FaIndustry,
  FaHospital,
  FaUniversity,
  FaTruckMoving,
  FaShoppingCart,
  FaBuilding,
} from "react-icons/fa";

const industries = [
  {
    title: "Manufacturing",
    icon: <FaIndustry />,
    desc: "Optimize production, inventory, procurement and operations with SAP solutions.",
  },
  {
    title: "Healthcare",
    icon: <FaHospital />,
    desc: "Improve patient care, compliance and hospital management systems.",
  },
  {
    title: "Banking & Finance",
    icon: <FaUniversity />,
    desc: "Deliver secure financial operations with intelligent SAP platforms.",
  },
  {
    title: "Logistics",
    icon: <FaTruckMoving />,
    desc: "Enhance transportation, warehouse and supply chain efficiency.",
  },
  {
    title: "Retail",
    icon: <FaShoppingCart />,
    desc: "Create seamless customer experiences and smarter inventory control.",
  },
  {
    title: "Construction",
    icon: <FaBuilding />,
    desc: "Manage projects, procurement and resources from a single platform.",
  },
];

export default function Industries() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            Industries
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Industries We Serve
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">
            We empower organizations across multiple industries with scalable SAP
            consulting, implementation, migration and support services.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {industries.map((industry, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -10 }}
              className="group overflow-hidden rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-blue-50 p-8 shadow-lg transition-all duration-300 hover:border-blue-600 hover:shadow-2xl"
            >

              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 text-4xl text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                {industry.icon}
              </div>

              <h3 className="mb-4 text-2xl font-bold text-slate-900">
                {industry.title}
              </h3>

              <p className="leading-7 text-slate-600">
                {industry.desc}
              </p>

              <button className="mt-8 rounded-full border border-blue-600 px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white">
                Learn More
              </button>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}