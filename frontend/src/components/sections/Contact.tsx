"use client";

import { useState } from "react";
import { CheckCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { SITE } from "@/lib/site";
import { useReveal } from "@/components/useReveal";

const inputClass =
  "w-full rounded-xl border border-[var(--line)] bg-white/[0.03] px-4 py-3 text-sm text-[var(--cool-white)] placeholder:text-[var(--text-muted)] outline-none transition-colors duration-200 focus:border-[rgba(0,194,255,0.55)] focus:bg-white/[0.05]";

const labelClass =
  "mb-2 block font-tight text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]";

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3.5">
      <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.18)] bg-[rgba(0,194,255,0.06)] text-[var(--cyan)]">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="font-tight text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {label}
        </div>
        <div className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  const ref = useReveal<HTMLElement>(95);
  const [formState, setFormState] = useState({ name: "", org: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "";
  const contactApiUrl = apiBase ? `${apiBase}/api/contact` : "/api/contact";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch(contactApiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formState.name,
          org: formState.org,
          email: formState.email,
          message: formState.message,
        }),
      });

      if (!response.ok) throw new Error("Submission failed");
      setSubmitted(true);
    } catch (error) {
      console.error("Contact submission failed:", error);
      alert("Unable to submit inquiry at this time. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      <div className="aurora opacity-60" aria-hidden="true" />

      <div className="container-wide relative">
        {/* Header */}
        <div className="max-w-2xl">
          <span className="pill reveal">07 — Contact</span>
          <h2 className="display reveal delay-100 mt-6 text-3xl sm:text-4xl lg:text-5xl">
            Let&#39;s Build
            <br />
            <span className="gradient-text">Something Meaningful.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact details */}
          <div className="surface-card reveal flex flex-col gap-8 p-7 lg:p-8">
            <div className="font-tight text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cyan)]">
              Get In Touch
            </div>

            <InfoRow icon={<Mail size={14} />} label="Email">
              <a
                href={`mailto:${SITE.email}`}
                className="block transition-colors duration-200 hover:text-[var(--cool-white)]"
              >
                {SITE.email}
              </a>
              <a
                href="mailto:jhariawatch@chakravega.com"
                className="mt-1 block transition-colors duration-200 hover:text-[var(--cool-white)]"
              >
                jhariawatch@chakravega.com
              </a>
            </InfoRow>

            <InfoRow icon={<Phone size={14} />} label="Phone">
              <a href="tel:+917209213003" className="transition-colors duration-200 hover:text-[var(--cool-white)]">
                +91 72092 13003
              </a>
            </InfoRow>

            <InfoRow icon={<MapPin size={14} />} label="Operational Office">
              <address className="not-italic">
                Birsa Institute of Technology (BIT) Sindri,
                <br />
                Sindri, Dhanbad – 828123,
                <br />
                Jharkhand, India
              </address>
            </InfoRow>

            <InfoRow icon={<MapPin size={14} />} label="Registered Office">
              <address className="not-italic">
                C/O Chinta Devi,
                <br />
                Village – Samudih, P.O. – Jhargara, Japla,
                <br />
                District – Palamau, Jharkhand – 822116, India
              </address>
            </InfoRow>

            <InfoRow
              icon={<span className="font-tight text-[9px] font-bold">CIN</span>}
              label="Corporate Identifier"
            >
              <span className="font-semibold text-[var(--cool-white)]">{SITE.cin}</span>
            </InfoRow>

            <div className="mt-auto rounded-xl border-l-2 border-[var(--cyan)] bg-[rgba(0,194,255,0.05)] p-4">
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                We typically respond within{" "}
                <span className="font-semibold text-[var(--cool-white)]">48 business hours</span>. For
                urgent inquiries, please call directly.
              </p>
            </div>
          </div>

          {/* Inquiry form */}
          <div className="surface-card reveal delay-100 p-7 lg:p-8">
            {submitted ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center gap-5 text-center">
                <CheckCircle size={44} className="text-[var(--cyan)]" aria-hidden="true" />
                <div>
                  <h3 className="font-tight text-xl font-bold text-[var(--cool-white)]">
                    Message Received
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">
                    We&#39;ll get back to you within 48 business hours.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formState.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-org" className={labelClass}>
                      Organization
                    </label>
                    <input
                      id="contact-org"
                      name="org"
                      type="text"
                      placeholder="Company / Institution"
                      value={formState.org}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={formState.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Describe your inquiry, project, or how we can collaborate..."
                    value={formState.message}
                    onChange={handleChange}
                    className={`${inputClass} min-h-[150px] resize-y`}
                  />
                </div>

                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-[var(--text-muted)]">
                    By submitting, you agree to our privacy policy.
                  </p>
                  <button type="submit" disabled={submitting} className="btn btn-primary group disabled:opacity-60">
                    {submitting ? "Sending..." : "Send Inquiry"}
                    <Send
                      size={13}
                      className={submitting ? "" : "transition-transform duration-300 group-hover:translate-x-0.5"}
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
