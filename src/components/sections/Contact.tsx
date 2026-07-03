import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineEnvelope,
  HiOutlineClock,
  HiArrowRight,
  HiOutlineCheckCircle,
} from "react-icons/hi2";
import { FaWhatsapp } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";
import FormField from "@/components/ui/FormField";
import Reveal from "@/components/ui/Reveal";
import { slideLeft, slideRight } from "@/utils/animations";
import type { ContactFormData } from "@/types";

const INITIAL_FORM: ContactFormData = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production: send `form` to your backend / CRM / email service.
    setSubmitted(true);
    setForm(INITIAL_FORM);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-28 md:py-36 bg-surface border-t border-white/[0.05]">
      <div className="container-arcvil">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's design something exceptional."
          description="Tell us about your project and a senior architect will reach out within one business day."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mt-16">
          <Reveal variants={slideRight}>
            <form onSubmit={handleSubmit} className="card-glass p-8 md:p-10 flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField
                  id="name"
                  name="name"
                  label="Full Name"
                  placeholder="Aditya Sharma"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <FormField
                  id="phone"
                  name="phone"
                  type="tel"
                  label="Phone"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <FormField
                id="email"
                name="email"
                type="email"
                label="Email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
              <FormField
                as="textarea"
                id="message"
                name="message"
                label="Project Details"
                placeholder="Tell us about your plot size, location and vision..."
                value={form.message}
                onChange={handleChange}
                required
              />

              <button type="submit" className="btn-gold mt-2">
                {submitted ? (
                  <>
                    <HiOutlineCheckCircle size={20} /> Message Sent
                  </>
                ) : (
                  <>
                    Book Consultation <HiArrowRight />
                  </>
                )}
              </button>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-gold text-sm text-center"
                >
                  Thank you — our team will be in touch shortly.
                </motion.p>
              )}
            </form>
          </Reveal>

          <Reveal variants={slideLeft} className="flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden border border-white/[0.06] h-64 md:h-72">
              <iframe
                title="ARCVIL Studio Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31097.999!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNyJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(0.85)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="card-glass p-8 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <HiOutlineMapPin className="text-gold text-xl mt-0.5 shrink-0" />
                <div>
                  <div className="text-ink-primary text-sm font-semibold">Studio</div>
                  <div className="text-ink-secondary text-sm">
                    Level 12, Prestige Tower, MG Road, Bengaluru, Karnataka 560001
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <HiOutlinePhone className="text-gold text-xl mt-0.5 shrink-0" />
                <div>
                  <div className="text-ink-primary text-sm font-semibold">Phone</div>
                  <div className="text-ink-secondary text-sm">+91 98450 12345</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <HiOutlineEnvelope className="text-gold text-xl mt-0.5 shrink-0" />
                <div>
                  <div className="text-ink-primary text-sm font-semibold">Email</div>
                  <div className="text-ink-secondary text-sm">studio@arcvil.com</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <HiOutlineClock className="text-gold text-xl mt-0.5 shrink-0" />
                <div>
                  <div className="text-ink-primary text-sm font-semibold">Studio Hours</div>
                  <div className="text-ink-secondary text-sm">Mon – Sat, 10:00 AM – 7:00 PM</div>
                </div>
              </div>

              <a
                href="https://wa.me/919845012345"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] rounded-full py-3 text-sm font-semibold hover:bg-[#25D366]/20 transition-colors"
              >
                <FaWhatsapp size={18} /> Chat on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
