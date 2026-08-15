import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700"></div>

      {/* Decorative Circles */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
      <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <span className="rounded-full bg-white/20 px-5 py-2 text-sm font-semibold text-white">
            Ready to Get Started?
          </span>

          <h2 className="mt-8 text-5xl font-bold leading-tight text-white lg:text-6xl">
            Let's Build Your Next
            <span className="block text-cyan-300">
              SAP Success Story
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-blue-100">
            Whether you're planning a new SAP implementation, migrating to
            SAP S/4HANA, or looking for expert consulting, our team is ready
            to help you achieve your digital transformation goals.
          </p>

          <div className="mt-12 flex flex-col justify-center gap-5 sm:flex-row">

            <button className="rounded-full bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105 hover:bg-slate-100">
              Schedule Consultation
            </button>

            <button className="flex items-center justify-center gap-3 rounded-full border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-blue-700">
              Contact Us
              <FaArrowRight />
            </button>

          </div>

        </motion.div>

      </div>
    </section>
  );
}