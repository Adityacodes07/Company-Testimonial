import { motion } from "framer-motion";
import { services } from "../../data/services";
import ServiceCard from "../common/ServiceCard";

export default function Services() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            Our Services
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Enterprise SAP Services
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We provide end-to-end SAP consulting, implementation,
            migration, support, and training solutions to help
            businesses accelerate digital transformation.
          </p>
        </motion.div>

        {/* Grid */}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}