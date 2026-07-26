import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, CheckCircle, ChevronRight, ChevronLeft, Sparkles, User, Mail, Phone, MapPin, GraduationCap, FileCheck } from 'lucide-react';
import { schoolInfo } from '../data/schoolData';

export default function AdmissionsModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    studentName: '',
    dob: '',
    gender: 'Male',
    grade: 'Pre-School',
    curriculum: 'CBSE',
    parentName: '',
    email: '',
    phone: '',
    address: '',
    siblingInSchool: 'No'
  });
  const [applicationId, setApplicationId] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    } else {
      const generatedId = `VVS-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      setApplicationId(generatedId);
      
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log('Confetti error:', err);
      }
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const resetForm = () => {
    setStep(1);
    setApplicationId(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="glass-card max-w-2xl w-full max-h-[92vh] flex flex-col rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-gold-500/30 bg-white dark:bg-slate-900">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-maroon-900 to-maroon-950 text-white p-4 sm:p-6 relative flex items-center justify-between shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-gold-400 bg-white/10 px-2 sm:px-2.5 py-0.5 rounded-full">
              <Sparkles size={11} /> Application Portal 2026-27
            </div>
            <h3 className="text-lg sm:text-xl font-serif font-bold text-white mt-0.5">
              Online Admission Registration
            </h3>
          </div>
          <button
            onClick={resetForm}
            className="text-slate-300 hover:text-white p-1.5 sm:p-2 rounded-full hover:bg-white/10 transition"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Wizard Progress Bar */}
        {!applicationId && (
          <div className="bg-slate-100 dark:bg-slate-800 px-4 py-3 border-b border-slate-200 dark:border-slate-700 shrink-0">
            <div className="flex items-center justify-between text-[10px] sm:text-xs font-bold text-slate-600 dark:text-slate-300">
              <span className={step >= 1 ? 'text-maroon-800 dark:text-gold-400' : ''}>1. Student</span>
              <span className={step >= 2 ? 'text-maroon-800 dark:text-gold-400' : ''}>2. Parent</span>
              <span className={step >= 3 ? 'text-maroon-800 dark:text-gold-400' : ''}>3. Grade</span>
              <span className={step >= 4 ? 'text-maroon-800 dark:text-gold-400' : ''}>4. Submit</span>
            </div>
            <div className="mt-1.5 w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-gold-500 to-maroon-800 h-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Scrollable Form Body */}
        <div className="p-4 sm:p-8 overflow-y-auto flex-1 space-y-4">
          {applicationId ? (
            <div className="text-center py-4 sm:py-6 space-y-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle size={32} />
              </div>
              <h4 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 dark:text-white">
                Application Submitted!
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Thank you for applying to {schoolInfo.name}. Your tracking ID:
              </p>

              <div className="p-3 sm:p-4 bg-maroon-50 dark:bg-slate-800 rounded-2xl border-2 border-gold-500 inline-block">
                <span className="text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400">Application Reference ID</span>
                <p className="text-xl sm:text-2xl font-mono font-bold text-maroon-900 dark:text-gold-400 mt-0.5">
                  {applicationId}
                </p>
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Confirmation sent to <strong>{formData.email}</strong>.
              </p>

              <div className="pt-2">
                <button
                  onClick={resetForm}
                  className="px-5 py-2.5 text-xs font-bold text-maroon-950 bg-gold-400 hover:bg-gold-300 rounded-xl shadow"
                >
                  Return to Website
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleNextStep} className="space-y-4">
              
              {step === 1 && (
                <div className="space-y-3 sm:space-y-4 animate-fade-in">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <User size={16} className="text-maroon-800 dark:text-gold-400" /> Student Information
                  </h4>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Student Full Name *</label>
                    <input
                      type="text"
                      name="studentName"
                      required
                      placeholder="e.g. Aarav Sharma"
                      value={formData.studentName}
                      onChange={handleChange}
                      className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Date of Birth *</label>
                      <input
                        type="date"
                        name="dob"
                        required
                        value={formData.dob}
                        onChange={handleChange}
                        className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Gender *</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                      >
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3 sm:space-y-4 animate-fade-in">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Mail size={16} className="text-maroon-800 dark:text-gold-400" /> Parent / Guardian Details
                  </h4>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Parent Name *</label>
                    <input
                      type="text"
                      name="parentName"
                      required
                      placeholder="e.g. Dr. Vikram Sharma"
                      value={formData.parentName}
                      onChange={handleChange}
                      className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="parent@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Mobile Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Address (Delhi NCR) *</label>
                    <input
                      type="text"
                      name="address"
                      required
                      placeholder="Sector / Colony, City"
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-3 sm:space-y-4 animate-fade-in">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <GraduationCap size={16} className="text-maroon-800 dark:text-gold-400" /> Grade Choice
                  </h4>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Grade Applying For *</label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      className="w-full p-2.5 sm:p-3 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none text-slate-900 dark:text-white"
                    >
                      <option>Pre-School / Pre-Primary</option>
                      <option>Class I - V (Junior School)</option>
                      <option>Class VI - VIII (Middle School)</option>
                      <option>Class IX (CBSE Senior)</option>
                      <option>Class IX (Cambridge IGCSE)</option>
                      <option>Class XI (Science Stream)</option>
                      <option>Class XI (Commerce Stream)</option>
                      <option>Class XI (Humanities Stream)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] sm:text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Curriculum Preference *</label>
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, curriculum: 'CBSE' })}
                        className={`p-2.5 sm:p-3 rounded-xl border text-[11px] sm:text-xs font-bold transition ${
                          formData.curriculum === 'CBSE'
                            ? 'bg-maroon-800 text-white border-maroon-800'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        CBSE (Central Board)
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, curriculum: 'CAIE Cambridge' })}
                        className={`p-2.5 sm:p-3 rounded-xl border text-[11px] sm:text-xs font-bold transition ${
                          formData.curriculum === 'CAIE Cambridge'
                            ? 'bg-maroon-800 text-white border-maroon-800'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                        }`}
                      >
                        Cambridge IGCSE / A-Levels
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-3 sm:space-y-4 animate-fade-in">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <FileCheck size={16} className="text-maroon-800 dark:text-gold-400" /> Application Summary
                  </h4>

                  <div className="bg-slate-50 dark:bg-slate-800 p-3 sm:p-4 rounded-xl space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <p><strong>Student Name:</strong> {formData.studentName || 'N/A'}</p>
                    <p><strong>DOB & Gender:</strong> {formData.dob} ({formData.gender})</p>
                    <p><strong>Grade & Board:</strong> {formData.grade} — {formData.curriculum}</p>
                    <p><strong>Parent Name:</strong> {formData.parentName}</p>
                    <p><strong>Contact Info:</strong> {formData.email} | {formData.phone}</p>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-3 flex justify-between gap-3 border-t border-slate-200 dark:border-slate-800">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-200 dark:bg-slate-800 rounded-xl hover:bg-slate-300 transition flex items-center gap-1"
                  >
                    <ChevronLeft size={16} /> Back
                  </button>
                ) : <div />}

                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-maroon-950 bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 rounded-xl shadow transition flex items-center gap-1"
                >
                  {step === 4 ? 'Submit Application' : 'Continue'} <ChevronRight size={16} />
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
