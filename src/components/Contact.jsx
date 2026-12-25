import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { CONTACT_CONTENT, PROFILE } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  topic: 'Internship Opportunity',
  message: '',
};

export default function Contact({ onNotify }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    if (PROFILE.emailIsPlaceholder) {
      onNotify?.('Add your real email in src/data/portfolioData.js first.');
      return;
    }
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify?.('Email copied to clipboard.');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify?.(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify?.('Form validated locally (connect a backend/Formspree to send live emails).');
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          number="05"
          eyebrow="Contact"
          title={CONTACT_CONTENT.heading}
          subtitle={CONTACT_CONTENT.subheading}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="glass-panel rounded-2xl p-5 sm:p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-cyan-400/10 border border-cyan-400/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-200 mb-4">
                <Sparkles className="w-3 h-3 text-cyan-400" />
                Open to Internships · 2027
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                Based in {PROFILE.location}. Open to Remote, On-site, and Hybrid internship opportunities where I can contribute and keep improving as a developer.
              </p>

              <div className="flex flex-wrap gap-2">
                {CONTACT_CONTENT.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg bg-[#050d22] border border-slate-800 px-2.5 py-1 text-[11px] text-slate-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            {/* Email Card */}
            <div className="glass-panel glass-panel-hover rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-300">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Email {PROFILE.emailIsPlaceholder ? '(Editable Placeholder)' : ''}
                  </p>
                  <p className="text-sm font-medium text-slate-100 truncate">{PROFILE.email}</p>
                </div>
              </div>
              {!PROFILE.emailIsPlaceholder && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-[#050d22] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-cyan-300" /> : <Copy className="w-4 h-4" />}
                </button>
              )}
            </div>

            {/* LinkedIn Card */}
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass-panel glass-panel-hover rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-300">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-slate-100 truncate">
                    linkedin.com/in/jainil-prajapati
                  </p>
                </div>
              </div>
              <span className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-[#050d22] text-slate-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            {/* GitHub Card */}
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              className="glass-panel glass-panel-hover rounded-2xl px-4 py-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 border border-cyan-400/25 text-cyan-300">
                  <Github className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-slate-100 truncate">
                    github.com/Jainil2302
                  </p>
                </div>
              </div>
              <span className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-[#050d22] text-slate-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </motion.div>

          {/* Right Contact Form UI */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />

              {submitted ? (
                <div className="relative z-10 py-10 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/15 border border-cyan-400/40 text-cyan-300 shadow-[0_0_28px_rgba(0,229,255,0.22)]">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Message Validated (UI Preview)
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-slate-300 leading-relaxed">
                    Thanks, <span className="text-cyan-200 font-medium">{form.name}</span>! Connect this form to Formspree, Web3Forms, or EmailJS later to deliver messages directly to your inbox.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL_FORM);
                    }}
                    className="mt-2 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/20 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative z-10 space-y-5" noValidate>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                    <h3 className="font-display text-lg font-semibold text-slate-100">
                      Send a message
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                      UI Only · Ready for Backend
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-xl bg-[#050d22]/90 border border-slate-700/75 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-xl bg-[#050d22]/90 border border-slate-700/75 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                      Inquiry Type
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full rounded-xl bg-[#050d22]/90 border border-slate-700/75 px-4 py-3 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    >
                      <option>Internship Opportunity</option>
                      <option>Project Collaboration</option>
                      <option>Learning / Mentorship</option>
                      <option>General Hello</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Share details about the internship, project, or opportunity..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl bg-[#050d22]/90 border border-slate-700/75 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all resize-y"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-cyan-200 bg-blue-500/15 border border-blue-400/35 rounded-xl px-3.5 py-2.5">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <span className="font-mono text-[10.5px] text-slate-500">
                      {CONTACT_CONTENT.availabilityNote}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(0,229,255,0.25)] hover:shadow-[0_0_34px_rgba(0,229,255,0.42)] hover:-translate-y-0.5 transition-all cursor-pointer shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
