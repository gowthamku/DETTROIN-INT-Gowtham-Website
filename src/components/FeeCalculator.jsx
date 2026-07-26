import React, { useState } from 'react';
import { feeBreakdown } from '../data/schoolData';
import { Calculator, Check, Info, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';

export default function FeeCalculator({ onOpenAdmissions }) {
  const [selectedGradeIndex, setSelectedGradeIndex] = useState(0);
  const [selectedTransportIndex, setSelectedTransportIndex] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [isScholarshipApplied, setIsScholarshipApplied] = useState(false);

  const currentGrade = feeBreakdown.grades[selectedGradeIndex];
  const currentTransport = feeBreakdown.transportZones[selectedTransportIndex];

  const addonsTotal = selectedAddons.reduce((acc, name) => {
    const item = feeBreakdown.optionalAddons.find(a => a.name === name);
    return acc + (item ? item.fee : 0);
  }, 0);

  const rawQuarterlyTuition = currentGrade.quarterlyTuition;
  const scholarshipDiscount = isScholarshipApplied ? Math.round(rawQuarterlyTuition * 0.20) : 0;
  const netQuarterlyTuition = rawQuarterlyTuition - scholarshipDiscount;

  const totalQuarterly = netQuarterlyTuition + currentTransport.fee + addonsTotal;
  const totalAnnualFirstYear = (totalQuarterly * 4) + currentGrade.annualCharges + currentGrade.admissionFee;

  const toggleAddon = (name) => {
    if (selectedAddons.includes(name)) {
      setSelectedAddons(selectedAddons.filter(item => item !== name));
    } else {
      setSelectedAddons([...selectedAddons, name]);
    }
  };

  return (
    <section id="fees" className="py-20 bg-white dark:bg-slate-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-maroon-800 dark:text-gold-400 bg-maroon-100 dark:bg-maroon-900/40 px-3.5 py-1 rounded-full border border-maroon-200 dark:border-maroon-800">
            Transparent Financial Information
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white">
            Interactive Fee <span className="text-maroon-800 dark:text-gold-400">Estimator</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light">
            Calculate estimated tuition, transportation, and co-curricular fees tailored to your child's grade level.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-3xl border border-gold-500/20 shadow-lg space-y-6">
            
            {/* 1. Select Grade */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                1. Select Academic Grade Level
              </label>
              <select
                value={selectedGradeIndex}
                onChange={(e) => setSelectedGradeIndex(Number(e.target.value))}
                className="w-full p-3 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none"
              >
                {feeBreakdown.grades.map((g, idx) => (
                  <option key={idx} value={idx}>
                    {g.grade} — ₹{g.quarterlyTuition.toLocaleString()}/quarter
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Select Transportation Zone */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                2. Select Transportation Zone
              </label>
              <select
                value={selectedTransportIndex}
                onChange={(e) => setSelectedTransportIndex(Number(e.target.value))}
                className="w-full p-3 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-maroon-800 outline-none"
              >
                {feeBreakdown.transportZones.map((t, idx) => (
                  <option key={idx} value={idx}>
                    {t.zone} — {t.fee === 0 ? "No Transport Fee" : `₹${t.fee.toLocaleString()}/quarter`}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Optional Co-Curricular Addons */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                3. Optional Co-curricular Add-ons (Quarterly)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {feeBreakdown.optionalAddons.map((addon, idx) => {
                  const isChecked = selectedAddons.includes(addon.name);
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleAddon(addon.name)}
                      className={`p-3 rounded-xl cursor-pointer border text-xs font-medium transition flex items-center justify-between ${
                        isChecked
                          ? 'bg-maroon-50 dark:bg-maroon-900/30 border-maroon-700 dark:border-gold-400 text-maroon-900 dark:text-gold-300'
                          : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>{addon.name}</span>
                      <span className="font-bold shrink-0 ml-2">
                        +₹{addon.fee.toLocaleString()}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. Merit Scholarship Checkbox */}
            <div className="p-4 rounded-xl bg-gold-100/60 dark:bg-gold-900/20 border border-gold-400/40 flex items-center gap-3">
              <input
                type="checkbox"
                id="scholarship"
                checked={isScholarshipApplied}
                onChange={(e) => setIsScholarshipApplied(e.target.checked)}
                className="w-4 h-4 text-maroon-800 rounded focus:ring-maroon-800 cursor-pointer"
              />
              <label htmlFor="scholarship" className="text-xs font-bold text-slate-800 dark:text-slate-200 cursor-pointer">
                Apply Merit / Talent Scholarship Waiver (20% Tuition Subsidy)
              </label>
            </div>

          </div>

          {/* Results Summary Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-maroon-950 via-maroon-900 to-slate-950 text-white p-8 rounded-3xl shadow-2xl border border-gold-500/30 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-gold-500/10 pointer-events-none">
              <Calculator size={140} />
            </div>

            <div className="border-b border-white/10 pb-4">
              <span className="text-xs font-bold text-gold-400 uppercase tracking-widest">
                Estimated Fee Summary
              </span>
              <h3 className="text-xl font-serif font-bold text-white mt-1">
                {currentGrade.grade}
              </h3>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center text-slate-300">
                <span>Quarterly Tuition Fee</span>
                <span className="font-mono font-semibold">₹{rawQuarterlyTuition.toLocaleString()}</span>
              </div>

              {isScholarshipApplied && (
                <div className="flex justify-between items-center text-gold-400 text-xs font-semibold">
                  <span>Merit Scholarship (20% Off)</span>
                  <span className="font-mono">-₹{scholarshipDiscount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between items-center text-slate-300">
                <span>Quarterly Transport Fee</span>
                <span className="font-mono font-semibold">₹{currentTransport.fee.toLocaleString()}</span>
              </div>

              {addonsTotal > 0 && (
                <div className="flex justify-between items-center text-slate-300">
                  <span>Quarterly Add-ons Total</span>
                  <span className="font-mono font-semibold">₹{addonsTotal.toLocaleString()}</span>
                </div>
              )}

              <div className="pt-3 border-t border-white/10 flex justify-between items-center text-base font-bold text-white">
                <span>Total Payable / Quarter</span>
                <span className="font-mono text-xl text-gold-400">₹{totalQuarterly.toLocaleString()}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-300">
                <span>One-Time Admission Fee (1st Year):</span>
                <span className="font-bold text-white">₹{currentGrade.admissionFee.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Annual Maintenance Charges:</span>
                <span className="font-bold text-white">₹{currentGrade.annualCharges.toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between font-bold text-gold-300">
                <span>Est. 1st Year Grand Total:</span>
                <span>₹{totalAnnualFirstYear.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={onOpenAdmissions}
              className="w-full py-3.5 text-xs sm:text-sm font-bold text-maroon-950 bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-500 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
            >
              Proceed to Admission Form <ArrowRight size={16} />
            </button>

            <p className="text-[11px] text-slate-400 text-center italic">
              * Note: Fees are subject to official confirmation by Vasant Valley School administration during physical document verification.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
