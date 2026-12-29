import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FormValues {
  name: string;
  company: string;
  projectType: string;
  budgetTimeline: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_FORM: FormValues = {
  name: '',
  company: '',
  projectType: 'Digital Marketing Reels',
  budgetTimeline: '',
  message: '',
};

export const Contact: React.FC = () => {
  const [values, setValues] = useState<FormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.company.trim()) next.company = 'Please add your brand or agency name.';
    if (!values.budgetTimeline.trim())
      next.budgetTimeline = 'Share a rough budget range or deadline.';
    if (values.message.trim().length < 12)
      next.message = 'Tell me a little about the project (at least 12 characters).';
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const briefText = `Hi Dinesh,\n\nName: ${values.name}\nCompany/Brand: ${values.company}\nProject Type: ${values.projectType}\nBudget / Timeline: ${values.budgetTimeline}\n\nBrief:\n${values.message}`;
  const whatsappBriefUrl = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(briefText)}`;
  const mailtoBriefUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Video Inquiry — ${values.company || values.name}`
  )}&body=${encodeURIComponent(briefText)}`;

  const inputBase =
    'w-full rounded-xl border bg-[#0E0E0E] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#52525B] outline-none transition-colors focus:border-[#F59E0B]';

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Direct contact info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F59E0B]">
              Let&apos;s Work Together
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-[#F5F5F5] sm:text-5xl">
              Have a campaign?
              <br />
              <span className="text-[#F59E0B]">Let&apos;s roll.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Book an iPhone shoot in Hyderabad or send raw footage from anywhere for
              high-retention editing and color grading. Replies within a few hours.
            </p>

            {/* Direct CTA buttons */}
            <div className="mt-8 space-y-3">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#F59E0B]/35 bg-[#F59E0B]/10 p-4 transition-all hover:border-[#F59E0B] hover:bg-[#F59E0B]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F59E0B] text-[#0A0A0A] transition-colors group-hover:bg-[#0A0A0A] group-hover:text-[#F59E0B]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FBBF24] group-hover:text-[#0A0A0A]/80">
                      WhatsApp Direct
                    </p>
                    <p className="font-display text-base font-semibold text-[#F5F5F5] group-hover:text-[#0A0A0A]">
                      {PROFILE.phoneDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#F59E0B] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0A0A0A]" />
              </a>

              <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#141414] p-4 transition-colors hover:border-white/25">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1C1C1C] text-[#F59E0B]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                      Email
                    </p>
                    <p className="truncate font-display text-sm font-semibold text-[#F5F5F5] sm:text-base">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1C1C1C] text-[#A1A1AA] transition-colors hover:border-[#F59E0B]/60 hover:text-[#F5F5F5]"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-[#F59E0B]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Social links */}
            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
                Elsewhere
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#141414] px-4 py-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#F59E0B]/50 hover:text-[#F5F5F5]"
                  >
                    {social.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#71717A]" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/10 bg-[#141414] p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 text-center sm:py-12">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/15 text-[#F59E0B]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#F5F5F5]">
                    Brief Ready to Send
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#A1A1AA]">
                    Thanks, <span className="text-[#F5F5F5]">{values.name}</span>. Send your
                    validated brief straight to Dinesh on WhatsApp or Email for the fastest
                    response.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappBriefUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#FBBF24]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send on WhatsApp
                    </a>
                    <a
                      href={mailtoBriefUrl}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1C1C1C] px-6 py-3 text-sm font-semibold text-[#F5F5F5] transition-colors hover:border-[#F59E0B]/60"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setValues(INITIAL_FORM);
                    }}
                    className="mt-6 text-xs text-[#71717A] underline-offset-4 hover:text-[#F5F5F5] hover:underline"
                  >
                    Start another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold text-[#F5F5F5]">
                      Project Inquiry
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                      24–48h Response
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                      >
                        Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`${inputBase} ${
                          errors.name ? 'border-red-500/70' : 'border-white/10'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                      >
                        Company / Brand *
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={values.company}
                        onChange={handleChange}
                        placeholder="Brand or agency name"
                        className={`${inputBase} ${
                          errors.company ? 'border-red-500/70' : 'border-white/10'
                        }`}
                      />
                      {errors.company && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.company}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="projectType"
                        className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                      >
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={values.projectType}
                        onChange={handleChange}
                        className={`${inputBase} border-white/10`}
                      >
                        <option>Digital Marketing Reels</option>
                        <option>Event Reels &amp; Highlights</option>
                        <option>iPhone On-Site Shoot + Edit</option>
                        <option>Brand Promo / Product Launch</option>
                        <option>Color Grading &amp; Sound Design</option>
                        <option>Monthly Content Retainer</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="budgetTimeline"
                        className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                      >
                        Budget / Timeline *
                      </label>
                      <input
                        id="budgetTimeline"
                        name="budgetTimeline"
                        type="text"
                        value={values.budgetTimeline}
                        onChange={handleChange}
                        placeholder="e.g., ₹15k · Needed this week"
                        className={`${inputBase} ${
                          errors.budgetTimeline ? 'border-red-500/70' : 'border-white/10'
                        }`}
                      />
                      {errors.budgetTimeline && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.budgetTimeline}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-medium text-[#D4D4D8]"
                    >
                      Project Brief *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={handleChange}
                      placeholder="Share your deliverable count, target platform (Reels/YouTube), reference mood, or shoot date..."
                      className={`${inputBase} resize-none ${
                        errors.message ? 'border-red-500/70' : 'border-white/10'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F59E0B] px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] transition-colors hover:bg-[#FBBF24] sm:w-auto sm:px-8"
                  >
                    <Send className="h-4 w-4" />
                    Send Project Inquiry
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
