import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { NAV_LINKS } from "@/data/navigation";
import { useScrolled } from "@/hooks/useScrollProgress";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-base/80 backdrop-blur-xl border-b border-white/[0.06] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="container-arcvil flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="font-display text-2xl tracking-[0.15em] text-ink-primary select-none"
        >
          ARC<span className="text-gold">VIL</span>
        </a>

        <ul className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm text-ink-secondary hover:text-gold transition-colors duration-300 tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button
            className="!px-6 !py-3 !text-sm"
            onClick={() => handleNavClick("#contact")}
          >
            Book Consultation
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden text-ink-primary text-2xl"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiXMark /> : <HiBars3 />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-base/95 backdrop-blur-xl border-t border-white/[0.06] mt-4"
          >
            <ul className="container-arcvil flex flex-col gap-6 py-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-lg text-ink-secondary hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <Button onClick={() => handleNavClick("#contact")} className="mt-2 w-full">
                Book Consultation
              </Button>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
