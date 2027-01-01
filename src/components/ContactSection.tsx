import { useState } from "react";
import { motion } from "motion/react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  MessageCircle,
  Facebook,
  Github,
  Send,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { trackFormSubmission, trackEvent } from "../utils/analytics";

const CONTACT_ROWS = [
  {
    label: "Email",
    href: "mailto:mohibur.rahman2003@gmail.com",
    text: "mohibur.rahman2003@gmail.com",
    icon: <Mail size={18} />,
  },
  {
    label: "Phone / WhatsApp",
    href: "tel:+8801849314613",
    text: "+8801849314613",
    icon: <Phone size={18} />,
  },
  {
    label: "WhatsApp direct",
    href: "https://wa.me/8801849314613",
    text: "Chat on WhatsApp",
    icon: <MessageCircle size={18} />,
  },
  {
    label: "Facebook",
    href: "https://facebook.com/mdmohib01",
    text: "fb.com/mdmohib01",
    icon: <Facebook size={18} />,
  },
  {
    label: "GitHub",
    href: "https://github.com/shekhmohibur",
    text: "github.com/shekhmohibur",
    icon: <Github size={18} />,
  },
];

export const ContactSection = () => {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleContactSubmit = async (e) => {
    e.preventDefault();

    try {
      await emailjs.send(
        "smrxMail",
        "template_9psctrt",
        {
          name: contactForm.name,
          email: contactForm.email,
          message: contactForm.message,
        },
        "w8Il48fkVMoHG4FM3",
      );

      // Track form submission
      trackFormSubmission("contact_form");
      trackEvent("contact_message_sent", {
        event_category: "engagement",
        event_label: "contact_form",
      });

      alert("Message sent successfully!");

      // send optional Google Ads conversion event if you have an Ads conversion ID
      if ((window as any).gtag && process.env.NODE_ENV === "production") {
        // replace with your own send_to value from Google Ads (e.g. "AW‑XXXXXXXXX/abcdefg")
        (window as any).gtag("event", "conversion", {
          send_to: "AW-CONVERSION_ID/PAGE_LABEL",
        });
      }

      // reset form and redirect to a thank‑you page so you can use the URL in Google Ads
      setContactForm({
        name: "",
        email: "",
        message: "",
      });
      window.location.href = "/thank-you.html";
    } catch (error) {
      console.error("EmailJS error:", error);
      trackEvent("contact_form_error", {
        event_category: "error",
        event_label: "contact_form",
      });
      alert("Something went wrong. Please try again.");
    }
  };

  const inputClass =
    "w-full bg-transparent border border-line rounded-lg px-4 py-3 focus:outline-none focus:border-accent transition-colors placeholder:text-faint/60";

  return (
    <section id="contact" className="py-20 md:py-28 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div>
          <SectionHeading
            title="Let's build something great"
            subtitle="Contact"
          />
          <p className="text-lg text-faint leading-relaxed -mt-4 mb-8">
            I&rsquo;m currently looking for new opportunities. Whether you
            have a question or just want to say hi, I&rsquo;ll try my best to
            get back to you!
          </p>
          <ul className="divide-y divide-[var(--line)] border-t border-b border-line">
            {CONTACT_ROWS.map((row) => (
              <li key={row.label}>
                <a
                  href={row.href}
                  target={row.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    row.href.startsWith("http") ? "noreferrer" : undefined
                  }
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-accent">
                    {row.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.15em] text-faint">
                      {row.label}
                    </span>
                    <span className="block truncate font-semibold group-hover:text-accent transition-colors">
                      {row.text}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleContactSubmit}
          className="rounded-2xl border border-line bg-card p-7 md:p-9 space-y-5 self-start"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="font-mono text-[11px] uppercase tracking-[0.15em] text-faint">
                Name
              </label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) =>
                  setContactForm({ ...contactForm, name: e.target.value })
                }
                className={inputClass}
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[11px] uppercase tracking-[0.15em] text-faint">
                Email
              </label>
              <input
                type="email"
                required
                value={contactForm.email}
                onChange={(e) =>
                  setContactForm({ ...contactForm, email: e.target.value })
                }
                className={inputClass}
                placeholder="john@example.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="font-mono text-[11px] uppercase tracking-[0.15em] text-faint">
              Message
            </label>
            <textarea
              required
              rows={4}
              value={contactForm.message}
              onChange={(e) =>
                setContactForm({ ...contactForm, message: e.target.value })
              }
              className={`${inputClass} resize-none`}
              placeholder="Tell me about your project..."
            />
          </div>
          <button
            type="submit"
            className="w-full py-3.5 bg-ink text-paper font-semibold rounded-full hover:opacity-85 transition-opacity flex items-center justify-center gap-2 group"
          >
            Send Message{" "}
            <Send
              size={17}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </button>
        </motion.form>
      </div>
    </section>
  );
};
