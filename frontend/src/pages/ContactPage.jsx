import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, MapPin, Mail, Phone, MessageSquare, Send, CheckCircle2, AlertCircle, Clock, ShieldCheck, ArrowUpRight, Copy, Check } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import YouTubeIcon from '../components/common/YouTubeIcon';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    purpose: 'General Inquiry',
    packageInterest: 'General Inquiry',
    message: '',
    honeypot: '' // Hidden spam trap field
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const formLoadedAt = useRef(Date.now());
  const lastSubmitAt = useRef(0);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('unscriptedlalit@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (errorMsg) setErrorMsg('');
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!formData.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
    }
    if (!formData.phone.trim() || formData.phone.replace(/\D/g, '').length < 8) {
      errors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    // Spam protection 1: Honeypot check
    if (formData.honeypot) {
      setSubmitted(true);
      return;
    }

    // Spam protection 2: Minimum human fill-time check (2 seconds)
    if (Date.now() - formLoadedAt.current < 2000) {
      setErrorMsg('Submission too fast. Please take a moment to review your details and try again.');
      return;
    }

    // Spam protection 3: Cooldown rate limit (30 seconds)
    if (lastSubmitAt.current && Date.now() - lastSubmitAt.current < 30000) {
      setErrorMsg('Please wait 30 seconds before sending another message.');
      return;
    }

    if (!validateForm()) {
      setErrorMsg('Please fix the highlighted fields below before submitting.');
      return;
    }

    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      await axios.post(`${apiUrl}/inquiries`, {
        brandName: formData.name.trim(),
        contactPerson: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        packageInterest: formData.purpose,
        message: formData.message.trim(),
        budget: 'Not Specified'
      });

      lastSubmitAt.current = Date.now();
      setSubmitted(true);
    } catch (err) {
      console.error('Contact form submission error:', err);
      const serverMsg = err?.response?.data?.message;
      setErrorMsg(
        serverMsg ||
          'Unable to send your message right now. Please try again or email us directly at unscriptedlalit@gmail.com.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F5F7EC] text-[#0C1126]">
      <Navbar />

      <main className="pt-24 sm:pt-28 md:pt-32 pb-20 overflow-x-hidden">
        
        {/* Page Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 sm:mb-20">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-purple-700 mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-[#4E5161]">Contact & Studio Booking</span>
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
              <Sparkles className="w-3.5 h-3.5 text-purple-700" />
              <span>Let's Build Something Memorable</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
              Get in Touch with{' '}
              <span className="italic-accent font-serif font-normal text-purple-700">
                Unscripted
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#3B4056] leading-relaxed">
              Whether you want to nominate an inspiring guest, partner your brand, book our recording studio, or simply say hello — we’d love to connect.
            </p>
          </div>
        </section>

        {/* Contact Grid: Cards + Form */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left: Contact Info Channels */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Studio Location Card */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-black/10 shadow-sm card-3d">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-700 border border-purple-100 mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#0C1126] mb-1">Recording Studio</h3>
                <p className="text-xs sm:text-sm text-[#4E5161] leading-relaxed mb-3">
                  Vadodara, Gujarat, India. (Private recording facility available by confirmed appointment).
                </p>
                <span className="inline-block text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 text-[#0C1126]">
                  Studio Consultations Available
                </span>
              </div>

              {/* Direct WhatsApp Channel */}
              <a
                href="https://wa.me/918141112088?text=Hi%20Lalit,%20I%20am%20reaching%20out%20via%20the%20Unscripted%20Podcast%20website"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 sm:p-7 rounded-3xl bg-white border border-black/10 shadow-sm card-3d block group hover:border-emerald-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-emerald-600 transition-colors" />
                </div>
                <h3 className="font-bold text-lg text-[#0C1126] mb-1">Direct WhatsApp Chat</h3>
                <p className="text-xs sm:text-sm text-[#4E5161] leading-relaxed mb-2">
                  Fastest response for booking inquiries, quick queries, and creator introductions.
                </p>
                <span className="text-xs font-bold text-emerald-600">+91 81411 12088</span>
              </a>

              {/* Direct Official Email Card with 1-Click Working Actions */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-black/10 shadow-sm card-3d">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 border border-sky-100">
                    <Mail className="w-6 h-6" />
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy Email Address"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 hover:bg-purple-100 text-[#0C1126] transition-colors border border-black/5"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-purple-700" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
                <h3 className="font-bold text-lg text-[#0C1126] mb-1">Direct Official Email</h3>
                <p className="text-xs sm:text-sm text-[#4E5161] leading-relaxed mb-3">
                  Send official decks, partnership proposals, guest pitches, and studio booking requests.
                </p>
                <div className="p-3.5 rounded-2xl bg-[#F5F7EC] border border-black/5 mb-4">
                  <span className="block text-[10px] uppercase tracking-wider font-bold text-purple-700 mb-0.5">Primary Inbox</span>
                  <a
                    href="mailto:unscriptedlalit@gmail.com?subject=Inquiry%20-%20Unscripted%20Podcast"
                    className="text-sm sm:text-base font-black text-[#0C1126] hover:text-purple-700 break-all transition-colors"
                  >
                    unscriptedlalit@gmail.com
                  </a>
                </div>
                
                {/* 1-Click Working Action Buttons */}
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=unscriptedlalit@gmail.com&su=Inquiry%20-%20Unscripted%20Podcast"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover transition-colors border border-black/10 btn-3d-lime"
                  >
                    <span>Open in Gmail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="mailto:unscriptedlalit@gmail.com?subject=Inquiry%20-%20Unscripted%20Podcast"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-semibold text-[#4E5161] hover:text-[#0C1126] hover:bg-slate-100 transition-colors"
                  >
                    <span>Default Mail App</span>
                  </a>
                </div>
              </div>

              {/* Studio Hours */}
              <div className="p-6 rounded-3xl bg-[#0C1126] text-white">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-offrecord-lime mb-2">
                  <Clock className="w-4 h-4" />
                  <span>Production Operating Hours</span>
                </div>
                <p className="text-xs text-gray-300">
                  Monday to Saturday: 10:00 AM – 7:00 PM IST
                </p>
                <p className="text-[11px] text-gray-400 mt-1">
                  Sundays reserved for dedicated uncut episode recordings.
                </p>
              </div>

            </div>

            {/* Right: Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl bg-white border border-black/10 shadow-xl card-3d">
                
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-black text-[#0C1126]">Message Received!</h3>
                    <p className="text-sm text-[#4E5161] max-w-md mx-auto">
                      Thank you for contacting Unscripted by Lalit. Our team will review your message and respond within 24 hours. You can also reach Lalit directly at{' '}
                      <strong className="text-[#0C1126]">unscriptedlalit@gmail.com</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => { setSubmitted(false); setFieldErrors({}); setErrorMsg(''); setFormData({ name: '', email: '', phone: '', purpose: 'General Inquiry', packageInterest: 'General', message: '', honeypot: '' }); }}
                      className="px-6 py-2.5 rounded-full text-xs font-bold bg-[#0C1126] text-white"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h3 className="text-2xl font-black text-[#0C1126] mb-1">Send a Direct Message</h3>
                      <p className="text-xs text-[#4E5161]">Fill out the details below and we will get back to you shortly.</p>
                    </div>

                    {/* Honeypot Spam Trap (hidden from real users) */}
                    <div className="absolute -left-[9999px] opacity-0 pointer-events-none" aria-hidden="true">
                      <label htmlFor="honeypot">Leave this field empty</label>
                      <input
                        id="honeypot"
                        type="text"
                        name="honeypot"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.honeypot}
                        onChange={handleChange}
                      />
                    </div>

                    {errorMsg && (
                      <div role="alert" className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-semibold flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0C1126] uppercase tracking-wider mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Rahul Patel"
                          className={`w-full px-4 py-3 rounded-2xl bg-[#F5F7EC] border text-sm font-medium focus:outline-none focus:ring-2 ${
                            fieldErrors.name ? 'border-red-400 focus:ring-red-500' : 'border-black/10 focus:ring-purple-600'
                          }`}
                        />
                        {fieldErrors.name && (
                          <p className="text-[11px] text-red-600 font-semibold mt-1">{fieldErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0C1126] uppercase tracking-wider mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@company.com"
                          className={`w-full px-4 py-3 rounded-2xl bg-[#F5F7EC] border text-sm font-medium focus:outline-none focus:ring-2 ${
                            fieldErrors.email ? 'border-red-400 focus:ring-red-500' : 'border-black/10 focus:ring-purple-600'
                          }`}
                        />
                        {fieldErrors.email && (
                          <p className="text-[11px] text-red-600 font-semibold mt-1">{fieldErrors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0C1126] uppercase tracking-wider mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className={`w-full px-4 py-3 rounded-2xl bg-[#F5F7EC] border text-sm font-medium focus:outline-none focus:ring-2 ${
                            fieldErrors.phone ? 'border-red-400 focus:ring-red-500' : 'border-black/10 focus:ring-purple-600'
                          }`}
                        />
                        {fieldErrors.phone && (
                          <p className="text-[11px] text-red-600 font-semibold mt-1">{fieldErrors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#0C1126] uppercase tracking-wider mb-1.5">
                          Purpose of Contact
                        </label>
                        <select
                          name="purpose"
                          value={formData.purpose}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-2xl bg-[#F5F7EC] border border-black/10 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-600"
                        >
                          <option value="Brand Sponsorship">Brand Sponsorship Inquiry</option>
                          <option value="Guest Nomination">Guest Nomination / Story Pitch</option>
                          <option value="Studio Booking">Studio Space & Recording</option>
                          <option value="General Inquiry">General Inquiry / Media</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0C1126] uppercase tracking-wider mb-1.5">
                        Your Message / Brief *
                      </label>
                      <textarea
                        required
                        rows={4}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your brand, guest suggestion, or what you'd like to collaborate on..."
                        className={`w-full px-4 py-3 rounded-2xl bg-[#F5F7EC] border text-sm font-medium focus:outline-none focus:ring-2 resize-none ${
                          fieldErrors.message ? 'border-red-400 focus:ring-red-500' : 'border-black/10 focus:ring-purple-600'
                        }`}
                      />
                      {fieldErrors.message && (
                        <p className="text-[11px] text-red-600 font-semibold mt-1">{fieldErrors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10 flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Message</span>
                        </>
                      )}
                    </button>

                    <div className="text-center pt-2 space-y-1.5">
                      <p className="text-xs text-[#4E5161]">
                        Prefer your own email client?{' '}
                        <a
                          href="https://mail.google.com/mail/?view=cm&fs=1&to=unscriptedlalit@gmail.com&su=Inquiry%20-%20Unscripted%20Podcast"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-purple-700 hover:underline"
                        >
                          Email unscriptedlalit@gmail.com directly →
                        </a>
                      </p>
                      <span className="block text-[11px] text-gray-500">
                        🔒 We respect your privacy. No spam. Lalit's team responds within 24 hours.
                      </span>
                    </div>

                  </form>
                )}

              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
