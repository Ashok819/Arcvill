import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
} from "react-icons/hi2";
import {
  FaInstagram,
  FaLinkedinIn,
  FaPinterestP,
  FaFacebookF,
} from "react-icons/fa";
import { NAV_LINKS } from "@/data/navigation";
import { SERVICES } from "@/data/services";

const SOCIALS = [
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaPinterestP, href: "https://pinterest.com", label: "Pinterest" },
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-white/[0.06] pt-20 pb-8">
      <div className="container-arcvil">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          <div className="lg:col-span-1">
            <span className="font-display text-2xl tracking-[0.15em] text-ink-primary">
              ARC<span className="text-gold">VIL</span>
            </span>
            <p className="text-ink-secondary text-sm mt-5 leading-relaxed max-w-xs">
              A studio of architects, engineers and builders crafting
              precision-built spaces of lasting value.
            </p>
            <div className="flex gap-3 mt-6">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ink-secondary hover:text-gold hover:border-gold transition-colors duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-ink-primary font-semibold mb-5 tracking-wide text-sm uppercase">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-ink-secondary text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-ink-primary font-semibold mb-5 tracking-wide text-sm uppercase">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {SERVICES.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-ink-secondary text-sm hover:text-gold transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-ink-primary font-semibold mb-5 tracking-wide text-sm uppercase">
              Contact
            </h4>
            <ul className="flex flex-col gap-4 text-sm text-ink-secondary">
              <li className="flex items-start gap-3">
                <HiOutlineMapPin className="text-gold mt-0.5 shrink-0" />
                <span>Level 12, Prestige Tower, Bengaluru, Karnataka 560001</span>
              </li>
              <li className="flex items-center gap-3">
                <HiOutlinePhone className="text-gold shrink-0" />
                <span>+91 98450 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <HiOutlineEnvelope className="text-gold shrink-0" />
                <span>studio@arcvil.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ink-muted text-xs">
            © {year} ARCVIL Studio. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-ink-muted">
            <a href="#" className="hover:text-gold transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
