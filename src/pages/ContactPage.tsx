import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, ShieldCheck } from 'lucide-react';

const SUPPORT_EMAIL = 'mustobamim2@gmail.com';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Bug report');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 12) {
      setError('Please share at least a brief description (12 characters minimum).');
      return;
    }
    setError('');

    const subject = encodeURIComponent(`[${topic}] Moon Knight Support - ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1240px] mx-auto px-6 sm:px-8 pt-28 pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left info column */}
        <div className="lg:col-span-5 space-y-8 stagger-in" style={{ animationDelay: '60ms' }}>
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#E11D48] mb-3">
              Support
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F5F5F7]">
              Contact &amp; Feedback
            </h1>
            <p className="mt-4 text-base text-[#A1A1AA] leading-relaxed">
              Send a bug report, verify a release build, or suggest a new utility for our roadmap.
              Every inquiry is read by the team maintaining the software.
            </p>
          </div>

          <div className="space-y-5 pt-6 border-t border-white/[0.08]">
            {[
              {
                icon: <Mail size={16} className="text-[#E11D48]" />,
                title: 'Direct correspondence',
                body: (
                  <>
                    Reach us directly at{' '}
                    <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#F5F5F7] underline underline-offset-2 hover:text-[#E11D48] transition-colors">
                      {SUPPORT_EMAIL}
                    </a>
                    {' '}or use the form.
                  </>
                ),
              },
              {
                icon: <Clock size={16} className="text-[#E11D48]" />,
                title: 'Message delivery',
                body: 'Submitting the form opens your mail app with your message ready to send to our inbox.',
              },
              {
                icon: <ShieldCheck size={16} className="text-[#E11D48]" />,
                title: 'Security reports',
                body: 'Include the app version and checksum when reporting vulnerabilities.',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3.5">
                <span className="mt-0.5 shrink-0">{item.icon}</span>
                <div>
                  <p className="text-sm font-medium text-[#F5F5F7]">{item.title}</p>
                  <p className="text-xs text-[#A1A1AA] mt-0.5 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right validated form column */}
        <div
          className="lg:col-span-7 mk-glass rounded-2xl p-6 sm:p-8 stagger-in"
          style={{ animationDelay: '150ms' }}
        >
          {submitted ? (
            <div className="py-14 text-center space-y-4 animate-soft-swap">
              <CheckCircle2 size={38} className="text-emerald-400 mx-auto" />
              <h2 className="font-display text-xl font-semibold text-[#F5F5F7]">
                Your mail app is ready
              </h2>
              <p className="text-sm text-[#A1A1AA] max-w-sm mx-auto">
                We opened your email app with your {topic.toLowerCase()} note for{' '}
                <span className="text-[#F5F5F7]">{name}</span>. Just hit send to reach us at{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#F5F5F7] underline underline-offset-2 hover:text-[#E11D48] transition-colors">
                  {SUPPORT_EMAIL}
                </a>.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="mk-glass-subtle mt-2 px-5 py-2.5 rounded-lg text-sm font-medium text-[#F5F5F7] cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rahman"
                    className="w-full h-11 px-3.5 rounded-lg bg-white/[0.035] border border-white/[0.11] focus:border-[#E11D48] text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full h-11 px-3.5 rounded-lg bg-white/[0.035] border border-white/[0.11] focus:border-[#E11D48] text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#D4D4D8] mb-2">
                  Topic
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Bug report', 'Feature request', 'Security', 'General'].map((opt) => (
                    <button
                      type="button"
                      key={opt}
                      onClick={() => setTopic(opt)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        topic === opt
                          ? 'bg-[#E11D48]/18 border-[#E11D48] text-white'
                          : 'bg-white/[0.035] border-white/[0.11] text-[#B4B4BC] hover:text-white hover:border-white/[0.22]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#D4D4D8] mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details, application version, or steps to reproduce..."
                  className="w-full px-3.5 py-3 rounded-lg bg-white/[0.035] border border-white/[0.11] focus:border-[#E11D48] text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:outline-none transition-colors resize-none"
                />
              </div>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              <div className="flex items-center justify-end pt-1">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#E11D48] hover:bg-[#F43F5E] active:scale-[0.98] text-white text-sm font-medium transition-all cursor-pointer"
                >
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
