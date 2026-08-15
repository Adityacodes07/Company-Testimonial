import { motion } from "framer-motion";
import {
  FaSearch,
  FaClipboardList,
  FaLaptopCode,
  FaVial,
  FaRocket,
  FaHeadset,
} from "react-icons/fa";

const process = [
  {
    icon: <FaSearch />,
    title: "Discovery",
    desc: "Understand business goals, existing systems, and project requirements.",
  },
  {
    icon: <FaClipboardList />,
    title: "Planning",
    desc: "Prepare architecture, roadmap, milestones, and implementation strategy.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Implementation",
    desc: "Configure SAP solutions and integrate them with existing business processes.",
  },
  {
    icon: <FaVial />,
    title: "Testing",
    desc: "Perform functional, integration, and user acceptance testing.",
  },
  {
    icon: <FaRocket />,
    title: "Go Live",
    desc: "Deploy the solution with minimal business interruption.",
  },
  {
    icon: <FaHeadset />,
    title: "Support",
    desc: "Continuous monitoring, maintenance, and optimization after deployment.",
  },
];

export default function Process() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">

        <div className="mb-20 text-center">
          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-600">
            Our Process
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            How We Deliver Successful SAP Projects
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600">
            A structured and transparent process ensures every SAP implementation
            is delivered on time, within budget, and aligned with business goals.
          </p>
        </div>

        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-6 top-0 h-full w-1 rounded bg-blue-200 lg:left-1/2 lg:-translate-x-1/2"></div>

          {process.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className={`relative mb-16 flex flex-col lg:flex-row ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center`}
            >

              {/* Card */}
              <div className="w-full lg:w-5/12">
                <div className="rounded-3xl bg-white p-8 shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <div className="mb-5 text-4xl text-blue-600">
                    {step.icon}
                  </div>

                  <h3 className="mb-4 text-2xl font-bold">
                    {step.title}
                  </h3>

                  <p className="leading-7 text-slate-600">
                    {step.desc}
                  </p>
                </div>
              </div>

              {/* Timeline Circle */}
              <div className="z-10 my-6 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white shadow-lg lg:my-0">
                {index + 1}
              </div>

              {/* Empty Space */}
              <div className="hidden lg:block lg:w-5/12"></div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}