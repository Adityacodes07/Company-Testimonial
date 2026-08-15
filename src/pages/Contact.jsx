import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  return (
    <>
      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">

          <h1 className="text-5xl font-bold text-white lg:text-6xl">
            Contact Us
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-blue-100">
            We'd love to hear from you. Reach out to our SAP experts and let's
            discuss your business transformation journey.
          </p>

        </div>
      </section>

      {/* Contact Cards */}

      <section className="bg-slate-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
              <FaPhoneAlt className="mx-auto mb-5 text-4xl text-blue-600" />

              <h3 className="mb-3 text-xl font-bold">
                Call Us
              </h3>

              <p className="text-slate-600">
                +91 XXXXX XXXXX
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
              <FaEnvelope className="mx-auto mb-5 text-4xl text-blue-600" />

              <h3 className="mb-3 text-xl font-bold">
                Email
              </h3>

              <p className="text-slate-600">
                info@midhiltechnologies.com
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
              <FaMapMarkerAlt className="mx-auto mb-5 text-4xl text-blue-600" />

              <h3 className="mb-3 text-xl font-bold">
                Office
              </h3>

              <p className="text-slate-600">
                Bhopal, Madhya Pradesh
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
              <FaClock className="mx-auto mb-5 text-4xl text-blue-600" />

              <h3 className="mb-3 text-xl font-bold">
                Working Hours
              </h3>

              <p className="text-slate-600">
                Mon - Sat
                <br />
                9:00 AM - 6:00 PM
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Form */}

      <section className="bg-white py-24">

        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">

          {/* Left */}

          <div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
              Let's Talk
            </span>

            <h2 className="mt-6 text-5xl font-bold">
              Send Us A Message
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Fill out the form and our team will contact you shortly regarding
              SAP consulting, implementation, migration or training.
            </p>

            <div className="mt-10 space-y-6">

              <div>
                <h4 className="font-bold">Address</h4>
                <p className="text-slate-600">
                 3rd floor, Shobha Enclave, beside HDFC bank, Kharmanghat, Telangana 500079

                </p>
              </div>

              <div>
                <h4 className="font-bold">Email</h4>
                <p className="text-slate-600">
                  info@midhiltechnologies.com
                </p>
              </div>

              <div>
                <h4 className="font-bold">Phone</h4>
                <p className="text-slate-600">
                  +91 XXXXX XXXXX
                </p>
              </div>

            </div>

          </div>

          {/* Right */}

          <form className="rounded-3xl bg-slate-50 p-10 shadow-xl">

            <div className="grid gap-6">

              <input
                type="text"
                placeholder="Your Name"
                className="rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <input
                type="text"
                placeholder="Phone Number"
                className="rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <input
                type="text"
                placeholder="Subject"
                className="rounded-xl border p-4 outline-none focus:border-blue-600"
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="rounded-xl border p-4 outline-none focus:border-blue-600"
              ></textarea>

              <button
                className="flex items-center justify-center gap-3 rounded-xl bg-blue-600 py-4 font-semibold text-white transition hover:bg-blue-700"
              >
                Send Message
                <FaPaperPlane />
              </button>

            </div>

          </form>

        </div>

      </section>

      {/* Google Map */}

      <section className="bg-slate-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <h2 className="mb-10 text-center text-4xl font-bold">
            Find Us
          </h2>

          <div className="overflow-hidden rounded-3xl shadow-xl">

            <iframe
              title="Google Map"
              src="https://www.google.com/maps?q=3rd+floor%2C+Shobha+Enclave%2C+beside+HDFC+bank%2C+Kharmanghat%2C+Telangana+500079&output=embed"
              className="h-[500px] w-full border-0"
              loading="lazy"
            ></iframe>

          </div>

        </div>

      </section>

      {/* FAQ */}

      <section className="bg-white py-24">

        <div className="mx-auto max-w-5xl px-6 text-center">

          <h2 className="text-4xl font-bold">
            Need Help?
          </h2>

          <p className="mt-6 text-lg text-slate-600">
            Our SAP specialists are available to answer your questions and help
            you choose the right enterprise solution.
          </p>

          <button className="mt-10 rounded-full bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700">
            Book Free Consultation
          </button>

        </div>

      </section>
    </>
  );
}