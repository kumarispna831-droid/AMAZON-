import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, AlertTriangle, Send } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Question',
    message: ''
  });

  const [status, setStatus] = useState<{
    type: 'idle' | 'loading' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Submitting your message...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          message: data.message || 'Your message has been sent successfully!'
        });
        setFormData({ name: '', email: '', subject: 'General Question', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Something went wrong. Please check your inputs and try again.'
        });
      }
    } catch (err) {
      console.error('Submit error:', err);
      setStatus({
        type: 'error',
        message: 'Could not connect to the server. Please try again later.'
      });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="contact-page-container">
      
      {/* Contact Information Cards - Left */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Reach Out To Our Staff
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            Have a question about a product review, want us to test specific gear, or need to report pricing errors on Amazon? Fill out the form or write us directly.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3.5 text-sm">
              <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 mt-0.5">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="block font-bold text-gray-750 dark:text-gray-200">Editorial Email</span>
                <a href="mailto:editor@hindidealsreviews.com" className="text-xs text-amber-500 hover:underline">
                  editor@hindidealsreviews.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-sm">
              <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 mt-0.5">
                <Phone className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="block font-bold text-gray-750 dark:text-gray-200">Inquiry Hotline</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">+1 (800) 555-AMZN</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-sm">
              <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 mt-0.5">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="block font-bold text-gray-750 dark:text-gray-200">Headquarters</span>
                <span className="text-xs text-gray-500 dark:text-gray-400">100 Pine Street, San Francisco, CA 94111</span>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Assurance Box */}
        <div className="bg-gray-950 text-white p-6 rounded-2xl border border-gray-800 text-center">
          <h4 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-1.5">Privacy Gurantee</h4>
          <p className="text-[11px] text-gray-400 leading-relaxed">
            We value your inbox safety. We never sell, trade, or distribute your email addresses or private inquiries. Review our Privacy Policy for details.
          </p>
        </div>
      </div>

      {/* Actual Form Panel - Right */}
      <div className="lg:col-span-8 bg-white dark:bg-gray-800 p-6 md:p-8 rounded-2xl border border-gray-150 dark:border-gray-700 shadow-sm space-y-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white pb-3 border-b border-gray-100 dark:border-gray-700">
          Send An Online Message
        </h2>

        {/* Success / Error notification headers */}
        {status.type === 'success' && (
          <div className="flex items-start gap-3 p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 rounded-xl border border-emerald-500/10 text-sm">
            <CheckCircle className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
            <span>{status.message}</span>
          </div>
        )}

        {status.type === 'error' && (
          <div className="flex items-start gap-3 p-4 bg-rose-50 dark:bg-rose-950/20 text-rose-800 dark:text-rose-400 rounded-xl border border-rose-500/10 text-sm">
            <AlertTriangle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
            <span>{status.message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name Input */}
            <div className="space-y-1">
              <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Your Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-850 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
              />
            </div>

            {/* Email Input */}
            <div className="space-y-1">
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-850 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
              />
            </div>
          </div>

          {/* Subject Dropdown */}
          <div className="space-y-1">
            <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Inquiry Subject
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-850 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
            >
              <option value="General Question">General Question</option>
              <option value="Review Request">Review / Testing Request</option>
              <option value="Pricing Correction">Pricing / Dead Link Report</option>
              <option value="Business Inquiry">Advertising / Media Kit</option>
            </select>
          </div>

          {/* Message Area */}
          <div className="space-y-1">
            <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-gray-400">
              Your Message Content
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us what you have in mind..."
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-850 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
            ></textarea>
          </div>

          {/* Submit Trigger */}
          <button
            type="submit"
            disabled={status.type === 'loading'}
            className="py-3 px-6 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-amber-500/10 hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>{status.type === 'loading' ? 'Sending...' : 'Submit Message'}</span>
          </button>
        </form>
      </div>

    </div>
  );
}
