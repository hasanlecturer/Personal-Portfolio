'use client';

import { useState, type FormEvent } from 'react';
import {
  Mail,
  MapPin,
  Briefcase,
  Code2,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Loader2,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (!name.trim() || !email.trim() || !email.includes('@') || !subject.trim() || !message.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please complete all fields with a valid email address before sending.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setFeedback({
          type: 'error',
          text: data.error || 'Could not send your message. Please try again.',
        });
      } else {
        setFeedback({
          type: 'success',
          text: `Thanks ${name.trim()}! Your inquiry (${data.referenceId}) has been received.`,
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Network error while sending your message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="no-print bg-surface-secondary border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-7">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-2xl sm:text-4xl font-bold tracking-tight text-text-primary text-balance">
                Let&apos;s Build Something Great Together
              </h2>
              <p className="text-[15px] leading-relaxed text-text-secondary text-pretty">
                Have a project in mind, an engineering role, or just want to connect? I&apos;d love to hear from you.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-electric-blue shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-mono text-xs text-text-secondary">Email</span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-text-primary hover:text-cyan-accent transition-colors truncate"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border-subtle text-xs font-medium text-text-secondary hover:text-text-primary hover:border-border-strong transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-success" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-cyan-accent shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-text-secondary">Location</span>
                  <span className="text-sm font-semibold text-text-primary">
                    {PROFILE.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-electric-blue shrink-0">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-text-secondary">LinkedIn</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-electric-blue hover:text-cyan-accent transition-colors"
                  >
                    {PROFILE.linkedinLabel}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-cyan-accent shrink-0">
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-text-secondary">GitHub</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-electric-blue hover:text-cyan-accent transition-colors"
                  >
                    {PROFILE.githubLabel}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-surface border border-border-subtle rounded-xl p-6 sm:p-8 flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-text-primary">Full Name</span>
                  <input
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg bg-surface-secondary border border-border-subtle px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-electric-blue focus:ring-1 focus:ring-electric-blue focus:outline-none transition-colors"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-text-primary">
                    Email Address
                  </span>
                  <input
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-lg bg-surface-secondary border border-border-subtle px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-electric-blue focus:ring-1 focus:ring-electric-blue focus:outline-none transition-colors"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-text-primary">Subject</span>
                <input
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Engineering opportunity or project inquiry"
                  className="w-full rounded-lg bg-surface-secondary border border-border-subtle px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-electric-blue focus:ring-1 focus:ring-electric-blue focus:outline-none transition-colors"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-text-primary">Message</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a bit about the role, project scope, or timeline..."
                  className="w-full rounded-lg bg-surface-secondary border border-border-subtle px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-electric-blue focus:ring-1 focus:ring-electric-blue focus:outline-none transition-colors resize-y"
                />
              </label>

              {feedback && (
                <div
                  role="alert"
                  className={`rounded-lg px-4 py-3 text-sm flex items-center gap-2.5 ${
                    feedback.type === 'success'
                      ? 'bg-success text-on-success'
                      : 'bg-error text-on-error'
                  }`}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="pt-1 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-electric-blue text-on-electric-blue text-sm font-semibold hover:bg-cyan-accent hover:text-on-cyan-accent disabled:opacity-60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
