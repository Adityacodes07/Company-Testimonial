import { motion } from "framer-motion";
import { clients } from "../../data/clients";

export default function TrustedCompanies() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="mb-12 text-center text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
            Trusted Technology Partners
          </p>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
            {clients.map((client) => (
              <motion.div
                key={client.id}
                whileHover={{
                  scale: 1.08,
                }}
                className="flex h-28 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 transition-all hover:border-blue-500 hover:shadow-xl"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-10 object-contain grayscale transition-all duration-300 hover:grayscale-0"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}