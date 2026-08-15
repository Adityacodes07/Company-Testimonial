import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaCertificate,
  FaUserTie,
  FaClock,
  FaBriefcase,
} from "react-icons/fa";

const courses = [
  {
    icon: <FaLaptopCode />,
    title: "SAP S/4HANA",
    desc: "Learn the next-generation ERP platform with real-world business scenarios.",
  },
  {
    icon: <FaCertificate />,
    title: "SAP FICO",
    desc: "Master Financial Accounting and Controlling with practical examples.",
  },
  {
    icon: <FaBriefcase />,
    title: "SAP MM",
    desc: "Gain expertise in procurement, inventory, and material management.",
  },
  {
    icon: <FaUserTie />,
    title: "SAP SD",
    desc: "Understand sales processes, billing, shipping, and customer management.",
  },
];

const benefits = [
  "Industry Experienced Trainers",
  "Hands-on Live Projects",
  "Placement Assistance",
  "Interview Preparation",
  "Certification Guidance",
  "Flexible Online & Offline Batches",
];

export default function Training() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <FaGraduationCap className="mx-auto mb-6 text-6xl text-white" />

          <h1 className="text-5xl font-bold text-white lg:text-6xl">
            SAP Training Programs
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
            Learn industry-leading SAP technologies from experienced
            professionals through practical training and real-world projects.
          </p>

        </div>
      </section>

      {/* Courses */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-16 text-center">
            <h2 className="text-4xl font-bold text-slate-900">
              Training Programs
            </h2>

            <p className="mt-4 text-lg text-slate-600">
              Choose the SAP module that matches your career goals.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {courses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-3xl bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl text-blue-600">
                  {course.icon}
                </div>

                <h3 className="mb-4 text-2xl font-bold">
                  {course.title}
                </h3>

                <p className="leading-7 text-slate-600">
                  {course.desc}
                </p>
              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* Why Join */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 grid gap-16 lg:grid-cols-2 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
              alt="Training"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              Why Choose Our Training
            </span>

            <h2 className="mt-6 text-5xl font-bold text-slate-900">
              Learn From Industry Experts
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Our SAP training programs are designed for students,
              professionals, and organizations looking to build practical
              SAP skills through project-based learning.
            </p>

            <div className="mt-10 grid gap-4">

              {benefits.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 rounded-xl bg-slate-50 p-4"
                >
                  <div className="text-green-600 text-xl">✔</div>
                  <span className="font-medium">{item}</span>
                </div>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* Training Stats */}

      <section className="bg-blue-700 py-20">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-8 text-center text-white md:grid-cols-3">

            <div>
              <FaClock className="mx-auto mb-4 text-5xl" />
              <h3 className="text-4xl font-bold">500+</h3>
              <p className="mt-2">Hours of Training Delivered</p>
            </div>

            <div>
              <FaCertificate className="mx-auto mb-4 text-5xl" />
              <h3 className="text-4xl font-bold">1000+</h3>
              <p className="mt-2">Students Trained</p>
            </div>

            <div>
              <FaBriefcase className="mx-auto mb-4 text-5xl" />
              <h3 className="text-4xl font-bold">95%</h3>
              <p className="mt-2">Placement Assistance</p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-blue-700 to-indigo-700 px-10 py-16 text-center text-white shadow-2xl">

          <h2 className="text-4xl font-bold">
            Start Your SAP Career Today
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-blue-100">
            Join our expert-led SAP training programs and gain practical
            skills that prepare you for real-world enterprise projects.
          </p>

          <button className="mt-8 rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105">
            Enroll Now
          </button>

        </div>
      </section>
    </>
  );
}