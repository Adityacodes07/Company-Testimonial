import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import Images from "../../assets/images/images.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 pt-32 pb-20">
      {/* Background Blur */}
      <div className="absolute left-20 top-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-cyan-300/20 blur-3xl" />

      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 lg:flex-row">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          className="flex-1"
        >
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            Enterprise SAP Solutions
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight text-slate-900 lg:text-6xl">
            Accelerate Your
            <span className="block text-blue-600">
              Digital Transformation
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Midhil Technologies empowers organizations with enterprise-grade
            SAP consulting, implementation, migration, support, and digital
            transformation services that drive long-term business growth.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700">
              Get Started
              <ArrowRight size={18} />
            </button>

            <button className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold transition hover:border-blue-600 hover:text-blue-600">
              <PlayCircle size={20} />
              Watch Video
            </button>
          </div>

          {/* Stats */}
          <div className="mt-14 grid grid-cols-3 gap-8">
            <div>
              <h2 className="text-3xl font-bold text-blue-600">150+</h2>
              <p className="text-slate-500">Projects Delivered</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-600">20+</h2>
              <p className="text-slate-500">Countries Served</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-blue-600">99%</h2>
              <p className="text-slate-500">Client Satisfaction</p>
            </div>
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          className="relative flex-1"
        >
          <div className="relative mx-auto max-w-lg">
            {/* soft gradient backdrop peeking from behind the frame */}
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-600/20 via-cyan-400/10 to-transparent blur-2xl" />

            {/* framed, cropped, color-matched photo */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/60 shadow-2xl shadow-blue-900/20 sm:aspect-[5/4]">
              <img
                src={Images}
                alt="SAP Illustration"
                className="h-full w-full object-cover"
              />
              {/* tint overlay so the photo sits in the same blue family as the rest of the page */}
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 via-blue-900/0 to-blue-900/10 mix-blend-multiply" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/20" />
            </div>
          </div>

          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 3
            }}
            className="absolute -left-6 top-6 rounded-2xl bg-white p-5 shadow-xl"
          >
            <h4 className="font-bold">SAP Success Rate</h4>

            <p className="mt-2 text-3xl font-bold text-blue-600">
              98%
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              repeat: Infinity,
              duration: 4
            }}
            className="absolute -bottom-6 -right-6 rounded-2xl bg-white p-5 shadow-xl"
          >
            <h4 className="font-bold">Global Clients</h4>

            <p className="mt-2 text-3xl font-bold text-blue-600">
              250+
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}