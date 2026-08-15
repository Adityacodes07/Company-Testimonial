import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

import Logo from "./Logo";
import Container from "../common/Container";
import { navigation } from "../../data/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-lg shadow-lg"
            : "bg-transparent"
        }`}
      >
        <Container>
          <nav className="flex h-20 items-center justify-between">
            <Logo />

            {/* Desktop Menu */}

            <div className="hidden items-center gap-8 lg:flex">
              {navigation.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative font-medium transition duration-300
                    ${
                      isActive
                        ? "text-blue-600"
                        : "text-slate-700 hover:text-blue-600"
                    }`
                  }
                >
                  {item.title}
                </NavLink>
              ))}
            </div>

            {/* CTA */}

            <button
              className="
              hidden
              rounded-xl
              bg-blue-600
              px-6
              py-3
              font-semibold
              text-white
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-blue-700
              hover:shadow-xl
              lg:block
            "
            >
              Get Started
            </button>

            {/* Mobile */}

            <button
              onClick={() => setMobileOpen(true)}
              className="text-3xl lg:hidden"
            >
              <HiOutlineMenuAlt3 />
            </button>
          </nav>
        </Container>
      </header>

      {/* Mobile Drawer */}

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/40"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35 }}
              className="fixed right-0 top-0 z-50 h-screen w-72 bg-white shadow-xl"
            >
              <div className="flex items-center justify-between border-b p-5">
                <Logo />

                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-3xl"
                >
                  <IoClose />
                </button>
              </div>

              <div className="flex flex-col p-6">
                {navigation.map((item) => (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-4 py-4 transition
                      ${
                        isActive
                          ? "bg-blue-50 text-blue-600"
                          : "hover:bg-slate-100"
                      }`
                    }
                  >
                    {item.title}
                  </NavLink>
                ))}

                <button className="mt-8 rounded-xl bg-blue-600 py-3 text-white">
                  Get Started
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}