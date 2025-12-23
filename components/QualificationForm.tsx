
import React, { useState } from 'react';
import { Button } from './Button';
import { CheckCircle2, Globe, Phone, Building2 } from 'lucide-react';

export const QualificationForm: React.FC<{onSuccess: () => void}> = ({ onSuccess }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      onSuccess();
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center animate-in fade-in zoom-in duration-700">
        <div className="flex justify-center mb-6">
          <CheckCircle2 className="w-20 h-20 text-white" />
        </div>
        <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">Onboarding Initiated.</h2>
        <p className="text-zinc-400 text-lg leading-relaxed mb-8">
          Thank you for applying. I will review your business model and phone you shortly to discuss scaling your revenue.
        </p>
        <div className="p-4 bg-zinc-900 border border-zinc-800 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500">
          Expect a response within 24 business hours.
        </div>
      </div>
    );
  }

  return (
    <div id="qualify" className="max-w-3xl mx-auto px-4">
      <div className="bg-zinc-950 border border-zinc-900 p-8 md:p-16">
        <h2 className="text-2xl font-black tracking-widest uppercase mb-12 text-center">Growth Audit Form</h2>
        
        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Identity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2 text-left">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">Full Name</label>
              <input 
                type="text" 
                required 
                placeholder="John Doe"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-white transition-all font-bold"
              />
            </div>
            <div className="space-y-2 text-left">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">Brand / Business Name</label>
              <div className="flex items-center">
                <Building2 className="w-4 h-4 mr-3 text-zinc-700" />
                <input 
                  type="text" 
                  required 
                  placeholder="Acme Co."
                  className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-white transition-all font-bold"
                />
              </div>
            </div>
          </div>

          {/* Contact & Location */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2 text-left">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">Business Email</label>
              <input 
                type="email" 
                required 
                placeholder="john@company.com"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-white transition-all font-bold"
              />
            </div>
            <div className="space-y-2 text-left">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">Phone Number (with country code)</label>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-zinc-700" />
                <input 
                  type="tel" 
                  required 
                  placeholder="+1 234 567 890"
                  className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-white transition-all font-bold"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2 text-left">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">Country</label>
              <div className="flex items-center">
                <Globe className="w-4 h-4 mr-3 text-zinc-700" />
                <input 
                  type="text" 
                  required 
                  placeholder="United States"
                  className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-white transition-all font-bold"
                />
              </div>
            </div>
            <div className="space-y-2 text-left">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">City</label>
              <input 
                type="text" 
                required 
                placeholder="New York"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-white transition-all font-bold"
              />
            </div>
          </div>

          {/* Investment & Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2 text-left">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">Monthly Investment Capacity</label>
              <select className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-white transition-all font-bold appearance-none cursor-pointer">
                <option value="" disabled selected className="bg-black">Select budget range</option>
                <option value="500-1k" className="bg-black">$500 - $1,000</option>
                <option value="1k-5k" className="bg-black">$1,000 - $5,000</option>
                <option value="5k-20k" className="bg-black">$5,000 - $20,000</option>
                <option value="20k+" className="bg-black">$20,000+</option>
              </select>
            </div>
            <div className="space-y-2 text-left">
              <label className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">Desired Outcome</label>
              <select className="w-full bg-transparent border-b border-zinc-800 py-3 text-lg focus:outline-none focus:border-white transition-all font-bold appearance-none cursor-pointer">
                <option value="" disabled selected className="bg-black">Select dream result</option>
                <option value="leads" className="bg-black">High-Volume Lead Gen</option>
                <option value="sales" className="bg-black">Consistent Product Sales</option>
                <option value="scale" className="bg-black">Scale Existing Funnel</option>
                <option value="roas" className="bg-black">Fix Broken ROAS</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-900">
            <label className="flex items-center space-x-4 cursor-pointer group bg-white/5 p-6 border border-zinc-900 hover:border-zinc-700 transition-all">
              <input 
                type="checkbox" 
                required 
                className="w-6 h-6 bg-black border border-zinc-800 checked:bg-white accent-white"
              />
              <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">
                I confirm I am the primary Decision Maker for this Brand.
              </span>
            </label>
          </div>

          <Button type="submit" className="w-full py-8 text-lg font-black" variant="primary">
            {loading ? 'Submitting Application...' : 'START MY AUDIT'}
          </Button>
          
          <p className="text-[9px] text-zinc-600 uppercase tracking-widest text-center font-bold italic">
            *I only work with brands ready to invest a minimum of $500/mo into their ads.
          </p>
        </form>
      </div>
    </div>
  );
};
