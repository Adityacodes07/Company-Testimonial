import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative bg-slate-950 text-white">

      {/* Top */}
      <div className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>

            <img
              src="/logo.png"
              alt="Midhil Technologies"
              className="mb-6 h-14"
            />

            <p className="leading-7 text-slate-400">
              Midhil Technologies delivers enterprise SAP consulting,
              implementation, migration, cloud transformation and digital
              solutions for businesses across the globe.
            </p>

            <div className="mt-8 flex gap-4">

              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-600"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-600"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-600"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-800 transition hover:bg-blue-600"
              >
                <FaTwitter />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-6 text-2xl font-bold">
              Quick Links
            </h3>

            <ul className="space-y-4 text-slate-400">

              <li><a href="#" className="transition hover:text-white">Home</a></li>
              <li><a href="#" className="transition hover:text-white">About</a></li>
              <li><a href="#" className="transition hover:text-white">Services</a></li>
              <li><a href="#" className="transition hover:text-white">Technologies</a></li>
              <li><a href="#" className="transition hover:text-white">Contact</a></li>

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="mb-6 text-2xl font-bold">
              Services
            </h3>

            <ul className="space-y-4 text-slate-400">

              <li>SAP Implementation</li>
              <li>SAP S/4HANA</li>
              <li>SAP Migration</li>
              <li>SAP Support</li>
              <li>Cloud Solutions</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-2xl font-bold">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-4">

                <FaMapMarkerAlt className="mt-1 text-blue-500" />

                <p className="text-slate-400">
                  3rd floor, Shobha Enclave, beside HDFC bank, Kharmanghat, Telangana 500079

                </p>

              </div>

              <div className="flex items-center gap-4">

                <FaPhoneAlt className="text-blue-500" />

                <p className="text-slate-400">
                  +91 XXXXX XXXXX
                </p>

              </div>

              <div className="flex items-center gap-4">

                <FaEnvelope className="text-blue-500" />

                <p className="text-slate-400">
                  info@midhiltechnologies.com
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-slate-800">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">

          <p className="text-sm text-slate-500">
            © 2026 Midhil Technologies. All Rights Reserved.
          </p>

          <button
            onClick={scrollTop}
            className="rounded-full bg-blue-600 p-3 transition hover:scale-110 hover:bg-blue-700"
          >
            <FaArrowUp />
          </button>

        </div>

      </div>

    </footer>
  );
}