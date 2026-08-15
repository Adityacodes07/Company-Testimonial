import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "What SAP services does Midhil Technologies provide?",
    answer:
      "We offer SAP implementation, migration, consulting, support, cloud solutions, SAP S/4HANA migration, SAP BTP, SAP SuccessFactors, and enterprise digital transformation services.",
  },
  {
    question: "Do you provide post implementation support?",
    answer:
      "Yes. Our team provides 24/7 monitoring, maintenance, optimization, and continuous SAP support after project deployment.",
  },
  {
    question: "Which industries do you work with?",
    answer:
      "We serve Manufacturing, Healthcare, Banking, Retail, Logistics, Construction, Energy, and many other industries.",
  },
  {
    question: "Can you migrate from legacy ERP to SAP S/4HANA?",
    answer:
      "Absolutely. We specialize in secure SAP S/4HANA migration with minimal downtime and business disruption.",
  },
  {
    question: "How experienced is your SAP consulting team?",
    answer:
      "Our consultants have years of experience delivering enterprise SAP projects across multiple countries and industries.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-5xl px-6">

        <div className="mb-16 text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            FAQ
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            Everything you need to know about our SAP consulting services.
          </p>

        </div>

        <div className="space-y-5">

          {faqs.map((faq, index) => (

            <div
              key={index}
              className="overflow-hidden rounded-2xl bg-white shadow-lg"
            >

              <button
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between p-6 text-left"
              >

                <span className="text-lg font-semibold text-slate-800">
                  {faq.question}
                </span>

                <FaChevronDown
                  className={`transition duration-300 ${
                    open === index ? "rotate-180" : ""
                  }`}
                />

              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ${
                  open === index ? "max-h-96 px-6 pb-6" : "max-h-0"
                }`}
              >
                <p className="leading-7 text-slate-600">
                  {faq.answer}
                </p>
              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}