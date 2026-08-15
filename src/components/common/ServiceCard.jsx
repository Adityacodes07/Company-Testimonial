import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:border-blue-500 hover:shadow-2xl"
    >
      {/* Background Hover Effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-50 to-cyan-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 transition group-hover:bg-blue-600">
        <Icon
          size={32}
          className="text-blue-600 transition group-hover:text-white"
        />
      </div>

      <h3 className="mb-4 text-2xl font-bold text-slate-900">
        {service.title}
      </h3>

      <p className="mb-8 leading-7 text-slate-600">
        {service.description}
      </p>

      <button className="flex items-center gap-2 font-semibold text-blue-600">
        Learn More

        <ArrowRight
          size={18}
          className="transition-transform group-hover:translate-x-2"
        />
      </button>
    </motion.div>
  );
}