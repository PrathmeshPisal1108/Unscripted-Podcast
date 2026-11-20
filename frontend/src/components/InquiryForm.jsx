import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { submitInquiry } from '../services/api';
import {
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  Building,
  User,
  Mail,
  Phone,
  Tag,
  Sparkles,
  MessageSquare
} from 'lucide-react';

const packageOptions = [
  'Single Ad Placement (₹15,000)',
  '5 Ads Package (₹75,000)',
  'Creator Referral Special Offer (₹30,000)',
  'Custom Campaign / Other'
];

const InquiryForm = ({ preselectedPackage }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    brandName: '',
    email: '',
    phone: '',
    package: 'Creator Referral Special Offer (₹30,000)',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [successResponse, setSuccessResponse] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  useEffect(() => {
    if (preselectedPackage) {
      setFormData((prev) => ({ ...prev, package: preselectedPackage }));
    }
  }, [preselectedPackage]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessResponse(null);

    if (
      !formData.fullName.trim() ||
      !formData.brandName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      setErrorMessage('Please fill out all required fields before submitting.');
      return;
    }

    setLoading(true);

    try {
      const response = await submitInquiry(formData);
      setSuccessResponse(response.message || 'Inquiry submitted successfully! Our team will contact you within 24 hours.');
      setFormData({
        fullName: '',
        brandName: '',
        email: '',
        phone: '',
        package: 'Creator Referral Special Offer (₹30,000)',
        message: ''
      });
    } catch (err) {
      console.error('[Form Submit Error]:', err);
      setErrorMessage(
        err.message || 'Failed to submit inquiry. Please reach out directly on WhatsApp (+91 81411 12088).'
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappUrl = `https://wa.me/918141112088?text=${encodeURIComponent(
    `Hello Lalit! I am interested in partnering with Unscripted by Lalit. My brand: ${formData.brandName || 'Brand Name'}. Package: ${formData.package}.`
  )}`;

  return (
    <section id="inquiry" className="py-20 sm:py-24 relative overflow-hidden bg-[#F5F7EC]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-[#0C1126] bg-white border border-black/10 shadow-sm mb-4">
            <Sparkles className="w-3.5 h-3.5 text-purple-700" /> Direct Booking Portal
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0C1126] leading-tight mb-4">
            Book your sponsorship{' '}
            <span className="italic-accent text-purple-700 font-serif italic font-normal">
              slot
            </span>
            .
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-[#4E5161]">
            Submit your brand inquiry below. All submissions are stored directly in our database and reviewed personally by Lalit Parghi and team.
          </p>
        </div>

        {/* 3D Form Card */}
        <div className="rounded-3xl p-6 sm:p-10 md:p-12 bg-white border border-black/10 shadow-offrecord-card card-3d">
          
          {/* Success Banner */}
          <AnimatePresence>
            {successResponse && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-8 p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-300 flex items-start gap-3 sm:gap-4 shadow-sm"
              >
                <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-emerald-900 text-sm sm:text-base mb-1">Inquiry Stored in Database!</h4>
                  <p className="text-xs sm:text-sm text-emerald-700">{successResponse}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Banner */}
          <AnimatePresence>
            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-8 p-4 sm:p-5 rounded-2xl bg-rose-50 border border-rose-300 flex items-start gap-3 sm:gap-4 shadow-sm"
              >
                <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-rose-900 text-sm sm:text-base mb-1">Submission Alert</h4>
                  <p className="text-xs sm:text-sm text-rose-700">{errorMessage}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0C1126] mb-2">
                  Full Name <span className="text-purple-700">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm bg-[#F5F7EC] border border-black/10 text-[#0C1126] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0C1126] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Brand Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0C1126] mb-2">
                  Brand / Company Name <span className="text-purple-700">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                    <Building className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    name="brandName"
                    value={formData.brandName}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Black Bagiraa or PCR TVS"
                    className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm bg-[#F5F7EC] border border-black/10 text-[#0C1126] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0C1126] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0C1126] mb-2">
                  Email Address <span className="text-purple-700">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm bg-[#F5F7EC] border border-black/10 text-[#0C1126] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0C1126] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0C1126] mb-2">
                  Phone / WhatsApp Number <span className="text-purple-700">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm bg-[#F5F7EC] border border-black/10 text-[#0C1126] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0C1126] focus:bg-white transition-all"
                  />
                </div>
              </div>

            </div>

            {/* Package Selection */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0C1126] mb-2">
                Selected Sponsorship Package <span className="text-purple-700">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                  <Tag className="w-4 h-4" />
                </div>
                <select
                  name="package"
                  value={formData.package}
                  onChange={handleChange}
                  required
                  className="w-full pl-10 pr-8 py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm bg-[#F5F7EC] border border-black/10 text-[#0C1126] focus:outline-none focus:ring-2 focus:ring-[#0C1126] focus:bg-white transition-all appearance-none cursor-pointer"
                >
                  {packageOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gray-500">
                  <span>▼</span>
                </div>
              </div>
            </div>

            {/* Message / Details */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0C1126] mb-2">
                Brand Goals & Campaign Details <span className="text-purple-700">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Tell us about your target audience, launch dates, or specific creators you want to align with..."
                className="w-full p-4 rounded-2xl text-xs sm:text-sm bg-[#F5F7EC] border border-black/10 text-[#0C1126] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0C1126] focus:bg-white transition-all resize-none"
              />
            </div>

            {/* Submit & Secondary WhatsApp Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3.5">
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-8 rounded-full text-xs font-bold uppercase tracking-wider text-black bg-offrecord-lime hover:bg-offrecord-limeHover btn-3d-lime border border-black/10 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-black" />
                    <span>Saving to Database...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-black" />
                    <span>Submit Sponsorship Inquiry</span>
                  </>
                )}
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 btn-3d shadow-sm"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Instant WhatsApp</span>
              </a>
            </div>

            <p className="text-[11px] text-center text-[#4E5161] pt-2">
              🔒 Inquiries are securely stored in MongoDB and treated with strict confidentiality.
            </p>

          </form>

        </div>

      </div>
    </section>
  );
};

export default InquiryForm;
