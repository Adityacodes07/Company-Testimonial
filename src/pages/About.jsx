import { motion } from "framer-motion";
import {
  FaBullseye,
  FaEye,
  FaHandshake,
  FaAward,
} from "react-icons/fa";

export default function About() {
  return (
    <>
      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold text-white"
          >
            About Midhil Technologies
          </motion.h1>

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-blue-100">
            We help businesses accelerate digital transformation through
            enterprise SAP consulting, implementation and innovation.
          </p>

        </div>
      </section>

      {/* Story */}

      <section className="py-24">

        <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

          <div>

            <span className="rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-600">
              Our Story
            </span>

            <h2 className="mt-6 text-5xl font-bold">
              Delivering Business Transformation Through SAP
            </h2>

            <p className="mt-8 leading-8 text-slate-600">
              Midhil Technologies specializes in enterprise SAP consulting,
              implementation, migration, cloud transformation and managed
              services. Our mission is to help organizations become more
              efficient, scalable and future-ready.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              We work with clients across multiple industries, delivering
              reliable solutions that improve productivity, reduce costs,
              and support long-term business growth.
            </p>

          </div>

          <div>

            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900"
              alt="Team Meeting"
              className="rounded-3xl shadow-2xl"
            />

          </div>

        </div>

      </section>

      {/* Vision */}

      <section className="bg-slate-50 py-24">

        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <FaBullseye className="mb-6 text-4xl text-blue-600" />
            <h3 className="mb-3 text-2xl font-bold">
              Mission
            </h3>
            <p className="text-slate-600">
              Empower businesses with innovative SAP solutions.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <FaEye className="mb-6 text-4xl text-blue-600" />
            <h3 className="mb-3 text-2xl font-bold">
              Vision
            </h3>
            <p className="text-slate-600">
              Become a globally trusted SAP consulting company.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <FaHandshake className="mb-6 text-4xl text-blue-600" />
            <h3 className="mb-3 text-2xl font-bold">
              Values
            </h3>
            <p className="text-slate-600">
              Integrity, innovation and long-term partnerships.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <FaAward className="mb-6 text-4xl text-blue-600" />
            <h3 className="mb-3 text-2xl font-bold">
              Excellence
            </h3>
            <p className="text-slate-600">
              Delivering enterprise-quality SAP solutions consistently.
            </p>
          </div>

        </div>

      </section>
    </>
  );
}