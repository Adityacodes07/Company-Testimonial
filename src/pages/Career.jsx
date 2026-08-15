import { motion } from "framer-motion";
import {
  FaUsers,
  FaLaptopCode,
  FaGraduationCap,
  FaMoneyBillWave,
  FaHeart,
  FaBriefcase,
  FaArrowRight,
} from "react-icons/fa";

const benefits = [
  {
    icon: <FaLaptopCode />,
    title: "Latest Technologies",
    desc: "Work on enterprise SAP solutions with modern technologies.",
  },
  {
    icon: <FaGraduationCap />,
    title: "Learning & Growth",
    desc: "Continuous learning programs and certification support.",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Competitive Salary",
    desc: "Performance-based compensation and annual appraisals.",
  },
  {
    icon: <FaHeart />,
    title: "Healthy Work Culture",
    desc: "Collaborative environment with work-life balance.",
  },
];

const jobs = [
  {
    title: "SAP ABAP Developer",
    experience: "2-4 Years",
    location: "Bhopal / Remote",
    type: "Full Time",
  },
  {
    title: "SAP FICO Consultant",
    experience: "3-5 Years",
    location: "Hybrid",
    type: "Full Time",
  },
  {
    title: "React Frontend Developer",
    experience: "0-2 Years",
    location: "Bhopal",
    type: "Full Time",
  },
  {
    title: "Node.js Developer",
    experience: "1-3 Years",
    location: "Remote",
    type: "Full Time",
  },
];

const process = [
  "Apply Online",
  "HR Screening",
  "Technical Interview",
  "Final Discussion",
  "Offer Letter",
];

export default function Careers() {
  return (
    <>
      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <FaUsers className="mx-auto mb-6 text-6xl text-white" />

          <h1 className="text-5xl font-bold text-white lg:text-6xl">
            Careers
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
            Join our passionate team and build innovative SAP solutions that
            transform businesses worldwide.
          </p>

        </div>
      </section>

      {/* Benefits */}

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-16 text-center">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              Why Join Us
            </span>

            <h2 className="mt-6 text-5xl font-bold">
              Grow Your Career With Us
            </h2>

          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {benefits.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl text-blue-600">
                  {item.icon}
                </div>

                <h3 className="mb-3 text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-slate-600 leading-7">
                  {item.desc}
                </p>

              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* Open Positions */}

      <section className="bg-white py-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-16 text-center">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              Open Positions
            </span>

            <h2 className="mt-6 text-5xl font-bold">
              Current Opportunities
            </h2>

          </div>

          <div className="space-y-8">

            {jobs.map((job, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 p-8 shadow-lg transition hover:border-blue-600 hover:shadow-2xl lg:flex-row lg:items-center"
              >

                <div>

                  <h3 className="text-2xl font-bold">
                    {job.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-4 text-slate-600">

                    <span>💼 {job.type}</span>
                    <span>📍 {job.location}</span>
                    <span>⭐ {job.experience}</span>

                  </div>

                </div>

                <button className="flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
                  Apply Now
                  <FaArrowRight />
                </button>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* Hiring Process */}

      <section className="bg-slate-50 py-24">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-16 text-center">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              Hiring Process
            </span>

            <h2 className="mt-6 text-5xl font-bold">
              Our Recruitment Process
            </h2>

          </div>

          <div className="grid gap-8 md:grid-cols-5">

            {process.map((step, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center"
              >

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-3xl font-bold text-white">
                  {index + 1}
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {step}
                </h3>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-24">

        <div className="mx-auto max-w-4xl px-6 text-center text-white">

          <FaBriefcase className="mx-auto mb-6 text-5xl" />

          <h2 className="text-5xl font-bold">
            Ready to Join Our Team?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
            Build your future with Midhil Technologies and work on exciting
            enterprise SAP projects with an experienced team.
          </p>

          <button className="mt-10 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105">
            View All Jobs
          </button>

        </div>

      </section>
    </>
  );
}