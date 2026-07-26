import React, { useState } from 'react';
import { schoolInfo } from '../data/schoolData';
import { Mail, Phone, MapPin, Calendar, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState('inquiry'); // 'inquiry' or 'visit'
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    visitDate: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', visitDate: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-maroon-800 dark:text-gold-400 bg-maroon-100 dark:bg-maroon-900/40 px-3.5 py-1 rounded-full border border-maroon-200 dark:border-maroon-800">
            Get In Touch
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
            Connect & <span className="text-maroon-800 dark:text-gold-400">Visit Us</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light">
            We welcome prospective parents, visitors, and alumni to reach out or schedule a campus walkthrough.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info & Location */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-gold-500/20 shadow-lg space-y-6">
              <h3 className="text-xl font-serif font-bold text-slate-900 dark:text-white">
                Campus Contact Details
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-maroon-100 dark:bg-slate-800 text-maroon-800 dark:text-gold-400 flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 dark:text-white font-semibold">Address</strong>
                    <p className="text-slate-600 dark:text-slate-300 text-xs mt-0.5">{schoolInfo.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-maroon-100 dark:bg-slate-800 text-maroon-800 dark:text-gold-400 flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 dark:text-white font-semibold">Phone Lines</strong>
                    <p className="text-slate-600 dark:text-slate-300 text-xs mt-0.5">{schoolInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-maroon-100 dark:bg-slate-800 text-maroon-800 dark:text-gold-400 flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 dark:text-white font-semibold">Official Emails</strong>
                    <p className="text-slate-600 dark:text-slate-300 text-xs mt-0.5">{schoolInfo.email}</p>
                    <p className="text-slate-600 dark:text-slate-300 text-xs">{schoolInfo.admissionsEmail}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-maroon-100 dark:bg-slate-800 text-maroon-800 dark:text-gold-400 flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 dark:text-white font-semibold">Visiting Hours</strong>
                    <p className="text-slate-600 dark:text-slate-300 text-xs mt-0.5">Monday – Friday: 8:00 AM – 3:30 PM</p>
                    <p className="text-slate-600 dark:text-slate-300 text-xs">Saturday: 9:00 AM – 1:00 PM (By Appointment)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Preview Card */}
            <div className="glass-card p-4 rounded-3xl border border-gold-500/20 overflow-hidden shadow-md">
              <div className="relative h-48 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800">
                <iframe
                  title="Vasant Valley School Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.0125432!2d77.1512!3d28.5285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1e2e13296c09%3A0x6b1070868f773418!2sVasant%20Valley%20School!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 filter grayscale dark:invert dark:opacity-80"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form & Booking */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-10 rounded-3xl border border-gold-500/20 shadow-xl">
            
            {/* Form Mode Selector */}
            <div className="flex gap-3 mb-6 p-1 bg-slate-100 dark:bg-slate-800 rounded-2xl">
              <button
                onClick={() => setActiveTab('inquiry')}
                className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition ${
                  activeTab === 'inquiry'
                    ? 'bg-maroon-800 text-white shadow'
                    : 'text-slate-700 dark:text-slate-300 hover:text-maroon-800'
                }`}
              >
                Send General Inquiry
              </button>
              <button
                onClick={() => setActiveTab('visit')}
                className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition ${
                  activeTab === 'visit'
                    ? 'bg-maroon-800 text-white shadow'
                    : 'text-slate-700 dark:text-slate-300 hover:text-maroon-800'
                }`}
              >
                Book Campus Visit
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-10 space-y-3 animate-fade-in">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white">
                  {activeTab === 'inquiry' ? 'Inquiry Sent Successfully!' : 'Campus Visit Requested!'}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Our admissions office will reach out to you within 24 business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priya Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-3 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                    />
                  </div>

                  {activeTab === 'inquiry' ? (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Inquiry Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full p-3 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                      >
                        <option>General Inquiry</option>
                        <option>Admissions & Eligibility</option>
                        <option>Cambridge IGCSE & A-Levels</option>
                        <option>Sports & Extra-Curriculars</option>
                        <option>Alumni Association</option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Preferred Visit Date *</label>
                      <input
                        type="date"
                        required
                        value={formData.visitDate}
                        onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                        className="w-full p-3 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Message / Special Notes *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Write your message or question here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 text-xs sm:text-sm font-bold text-maroon-950 bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 rounded-xl shadow-md transition flex items-center justify-center gap-2"
                >
                  <Send size={16} /> {activeTab === 'inquiry' ? 'Submit Inquiry' : 'Confirm Visit Booking'}
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
