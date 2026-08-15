import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaBolt,
  FaBullseye,
  FaHeadset,
  FaChartLine,
  FaHandshake,
} from "react-icons/fa";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Trusted SAP Experts",
      desc: "Certified professionals with years of SAP consulting experience.",
    },
    {
      icon: <FaBolt />,
      title: "Fast Implementation",
      desc: "Quick deployment with minimal business disruption.",
    },
    {
      icon: <FaBullseye />,
      title: "Business Focused",
      desc: "Solutions designed to improve efficiency and productivity.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      desc: "Reliable technical support whenever your business needs it.",
    },
    {
      icon: <FaChartLine />,
      title: "Proven Results",
      desc: "Helping companies achieve measurable business growth.",
    },
    {
      icon: <FaHandshake />,
      title: "Customer First",
      desc: "Building long-term partnerships through quality service.",
    },
  ];

  return (
    <section className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            Why Choose Us
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Why Businesses Trust
            <span className="block text-blue-600">
              Midhil Technologies
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            We combine industry expertise, innovative SAP solutions, and exceptional customer service to help organizations achieve digital transformation.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group rounded-3xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                {item.icon}
              </div>

              <h3 className="mb-4 text-2xl font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="leading-7 text-slate-600">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}