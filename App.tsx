import React, { useState, useEffect, useRef } from 'react';
import { Button } from './components/Button';
import { QualificationForm } from './components/QualificationForm';
import { BrandResult } from './components/BrandResult';
import { 
  Zap,
  Search,
  PenTool,
  Maximize2,
  TrendingUp,
  X,
  Instagram,
  Linkedin,
  Twitter,
  Clock,
  BarChart3
} from 'lucide-react';

const App: React.FC = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 mins
  const [showThankYou, setShowThankYou] = useState(false);
  
  const popupShownRef = useRef(false);

  useEffect(() => {
    if (showPopup && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [showPopup, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !popupShownRef.current && !showThankYou) {
        setShowPopup(true);
        popupShownRef.current = true;
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [showThankYou]);

  const scrollToSection = (id: string) => {
    setShowPopup(false);
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const brandResults = [
    {
      brandName: "Dolcinity",
      cpa: "$6.00",
      landingPageUrl: "https://villa.dolcinity.com",
      niche: "Interior Design and Renovation",
      category: "Luxury Living Protocol",
      videoUrl: "https://soufien-mosad97.wistia.com/medias/e2iq0v0es9",
      image1Url: "https://drive.google.com/file/d/1gz4Qd7vFSeFN6IlbE_TgXsxUa6yxdf7j/view?usp=sharing",
      image2Url: "https://drive.google.com/file/d/1TsbFB5dmOl0gIpFqp_ul-rtl-QS4ni45/view?usp=sharing"
    },
    {
      brandName: "ZeroEau",
      cpa: "$4.00",
      landingPageUrl: "https://wash.zeroeau.com",
      niche: "Car Wash Services",
      category: "Premium Auto Care",
      videoUrl: "https://soufien-mosad97.wistia.com/medias/ervke7p1v6",
      image1Url: "https://drive.google.com/file/d/1v0ilEN2fbqCLnFI3CYrQQR6dmkYUvYEA/view?usp=sharing",
      image2Url: "https://drive.google.com/file/d/1PsVU1XE9sysMSJky1yBHnlocp67cOhEu/view?usp=sharing"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-display text-center flex flex-col items-center overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-900 bg-black/80 backdrop-blur-xl px-6 py-4 flex justify-between items-center text-left">
        <div className="text-sm font-black tracking-tighter uppercase flex items-center">
          <Zap className="w-4 h-4 mr-1 text-white" /> SOUFIENADS
        </div>
        <div className="hidden md:flex items-center space-x-10 text-[9px] uppercase tracking-[0.4em] font-bold text-zinc-600">
          <a onClick={() => scrollToSection('results')} className="cursor-pointer hover:text-white transition-colors">Case Studies</a>
          <a onClick={() => scrollToSection('process')} className="cursor-pointer hover:text-white transition-colors">Method</a>
          <a onClick={() => scrollToSection('qualify')} className="cursor-pointer hover:text-white transition-colors">Audit</a>
        </div>
        <Button variant="outline" className="hidden md:block py-2 px-6 border-zinc-800 text-[9px]" onClick={() => scrollToSection('qualify')}>
          REQUEST AUDIT
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6 max-w-5xl mx-auto flex flex-col items-center">
        <div className="relative mb-12">
          <div className="absolute inset-0 bg-white/5 blur-[80px] rounded-full"></div>
          <img 
            src="https://drive.google.com/thumbnail?id=1yPI_Mk_i78U77gGHA5KWfe8V4f97gvA-&sz=w1000" 
            alt="Soufien" 
            className="relative z-10 w-28 h-28 md:w-40 md:h-40 rounded-full border border-zinc-800 object-cover ring-4 ring-zinc-950 shadow-2xl"
          />
        </div>

        <div className="z-10 w-full">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8 uppercase text-balance">
            TIRED OF WASTED <br/>
            <span className="bg-white text-black px-6 inline-block transform -rotate-1 mt-4">AD SPEND?</span>
          </h1>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-12">
            {['Meta Ads', 'Sales', 'Qualified Leads', 'Conversion Rate Optimization'].map((tag) => (
              <span key={tag} className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 border border-zinc-900 px-4 py-1.5 bg-zinc-950/50">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
            I engineer data-driven acquisition structures that eliminate guesswork and turn Meta Ads into a high-performance revenue engine.
          </p>

          <div className="flex flex-col items-center gap-6 mb-20">
            <Button onClick={() => scrollToSection('qualify')} className="px-16 py-8 text-sm font-black border-2 border-white uppercase tracking-[0.2em] shadow-[0_0_50px_rgba(255,255,255,0.1)]">
              Work with Soufien
            </Button>
            <div className="flex items-center text-zinc-600 text-[10px] uppercase tracking-[0.3em] font-bold">
              <BarChart3 className="w-3 h-3 mr-2" /> Performance Based Protocol
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="results" className="py-32 px-6 bg-[#030303] border-y border-zinc-900 w-full">
        <div className="max-w-4xl mx-auto mb-20">
          <h2 className="text-[10px] uppercase tracking-[0.5em] font-black text-zinc-700 mb-6">Performance Evidence</h2>
          <p className="text-4xl md:text-6xl font-black tracking-tighter uppercase">Case Studies.</p>
          <p className="text-zinc-500 mt-6 max-w-xl mx-auto text-sm italic font-medium leading-relaxed text-center">
            Every pixel, every word, and every dollar is tracked to the cent. No vanity metrics, only revenue.
          </p>
        </div>
        
        <div className="space-y-4 w-full">
          {brandResults.map((result, idx) => (
            <BrandResult 
              key={idx} 
              {...result} 
            />
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-32 px-6 max-w-7xl mx-auto w-full">
        <div className="mb-24">
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase mb-6 text-zinc-700">The Method</h2>
          <p className="text-zinc-500 text-lg max-w-xl mx-auto leading-relaxed uppercase tracking-widest font-black">
            Mechanical Scaling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <ProcessCard step="01" title="Audit" desc="Identifying leaks in your current funnel and offer economics." icon={<Search className="w-5 h-5" />} />
          <ProcessCard step="02" title="Blueprint" desc="Designing a custom acquisition structure for your brand." icon={<PenTool className="w-5 h-5" />} />
          <ProcessCard step="03" title="Build" desc="Producing high-intent creatives and fast-loading pages." icon={<Maximize2 className="w-5 h-5" />} />
          <ProcessCard step="04" title="Scale" desc="Accelerating spend while protecting your target CPA." icon={<TrendingUp className="w-5 h-5" />} />
        </div>
      </section>

      {/* Application Form Section */}
      <section id="qualify" className="py-32 border-b border-zinc-900 w-full">
        {!showThankYou ? (
          <>
            <div className="max-w-3xl mx-auto px-6 mb-16">
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase mb-4">Request Audit</h2>
              <p className="text-zinc-600 uppercase tracking-[0.4em] text-[9px] font-bold">Serious Brands Only</p>
            </div>
            <QualificationForm onSuccess={() => setShowThankYou(true)} />
          </>
        ) : (
          <div className="max-w-3xl mx-auto py-20 animate-in fade-in slide-in-from-bottom-10 duration-1000">
             <h2 className="text-6xl font-black uppercase tracking-tighter mb-6">Confirmed.</h2>
             <p className="text-zinc-400 text-xl leading-relaxed mb-10 max-w-lg mx-auto">
               Your application is being prioritized. Soufien will review your assets and call you personally within 24 hours.
             </p>
             <Button variant="outline" onClick={() => window.location.reload()} className="px-12">Return Home</Button>
          </div>
        )}
      </section>

      {/* Footer / Social Icons */}
      <section className="py-24 px-6 flex flex-col items-center w-full">
        <div className="flex space-x-12 mb-16">
          <a href="#" className="text-zinc-700 hover:text-white transition-all transform hover:scale-125"><Instagram className="w-8 h-8" /></a>
          <a href="#" className="text-zinc-700 hover:text-white transition-all transform hover:scale-125"><Linkedin className="w-8 h-8" /></a>
          <a href="#" className="text-zinc-700 hover:text-white transition-all transform hover:scale-125"><Twitter className="w-8 h-8" /></a>
        </div>
        
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-[10px] text-zinc-800 uppercase tracking-[0.2em] leading-loose font-bold mb-12 text-center">
            This site is not a part of the Facebook website or Facebook Inc. Additionally, this site is NOT endorsed by Facebook in any way. FACEBOOK is a trademark of FACEBOOK, Inc. All results shared are illustrative and do not guarantee future revenue.
          </p>
          <div className="text-zinc-900 text-[10px] font-black uppercase tracking-[0.5em] text-center">
            © 2026 SOUFIENADS | PERFORMANCE PARTNER
          </div>
        </div>
      </section>

      {/* Exit Intent Popup */}
      {showPopup && !showThankYou && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/98 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white text-black p-8 md:p-12 max-w-lg w-full relative border-[8px] border-black shadow-[0_0_150px_rgba(255,255,255,0.1)] max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-black/20 hover:text-black transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="text-center">
              <div className="inline-flex items-center bg-black text-white text-[9px] font-black uppercase tracking-[0.3em] px-5 py-2 mb-8">
                <Clock className="w-4 h-4 mr-2" /> EXPIRES: {formatTime(timeLeft)}
              </div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 uppercase leading-tight">ACT NOW.</h2>
              <p className="text-zinc-900 text-lg md:text-xl font-bold mb-10 leading-snug uppercase tracking-tight">
                Claim your Growth Blueprint for 20% OFF if you request your audit today.
              </p>
              <button 
                onClick={() => { setShowPopup(false); scrollToSection('qualify'); }} 
                className="w-full py-6 text-sm font-black bg-black text-white rounded-none tracking-[0.2em] uppercase border-none outline-none active:scale-95 transition-transform"
              >
                CLAIM DISCOUNT NOW
              </button>
              <p className="mt-8 text-zinc-400 text-[8px] uppercase tracking-[0.2em] font-black">Qualified high-ticket partners only ($500+ spend).</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ProcessCard: React.FC<{step: string, title: string, desc: string, icon: React.ReactNode}> = ({step, title, desc, icon}) => (
  <div className="group p-10 bg-zinc-950 border border-zinc-900 hover:border-white transition-all duration-700 flex flex-col justify-between h-full items-center text-center">
    <div className="w-full">
      <div className="text-zinc-900 group-hover:text-zinc-400 font-black text-6xl mb-6 transition-all">{step}</div>
      <div className="text-zinc-700 group-hover:text-white transition-colors mb-6 flex justify-center">{icon}</div>
      <h4 className="text-lg font-black uppercase tracking-widest mb-4">{title}</h4>
      <p className="text-zinc-600 text-xs leading-relaxed group-hover:text-zinc-400 transition-colors font-bold uppercase">{desc}</p>
    </div>
  </div>
);

export default App;