import { motion } from "framer-motion";
import aboutImage from "../../assets/images/about.jpg";
import { aboutFeatures } from "../../data/about";

export default function About() {
    return (
        <section className="bg-slate-50 py-24">
            <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">

                {/* LEFT */}

                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .7 }}
                    className="relative"
                >
                    <img
                        src={aboutImage}
                        alt="About"
                        className="rounded-3xl shadow-2xl"
                    />

                    <div className="absolute -bottom-8 left-8 rounded-2xl bg-white p-6 shadow-xl">
                        <h2 className="text-4xl font-bold text-blue-600">
                            10+
                        </h2>

                        <p className="mt-2 text-slate-600">
                            Years of Excellence
                        </p>
                    </div>
                </motion.div>

                {/* RIGHT */}

                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .7 }}
                >
                    <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
                        About Us
                    </span>

                    <h2 className="mt-6 text-5xl font-bold leading-tight text-slate-900">
                        Empowering Businesses Through
                        <span className="block text-blue-600">
                            Enterprise SAP Solutions
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        Midhil Technologies specializes in SAP consulting,
                        implementation, migration, and enterprise support.
                        Our mission is to help businesses embrace digital
                        transformation with scalable and innovative ERP solutions.
                    </p>

                    <div className="mt-10 space-y-6">
                        {aboutFeatures.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.id}
                                    className="flex gap-5"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                                        <Icon
                                            className="text-blue-600"
                                            size={28}
                                        />
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-semibold">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-1 text-slate-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <button className="mt-10 rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:-translate-y-1 hover:bg-blue-700">
                        Learn More
                    </button>
                </motion.div>

            </div>
        </section>
    );
}