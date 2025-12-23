import React from 'react';
import { ExternalLink, Target } from 'lucide-react';

interface BrandResultProps {
  brandName: string;
  cpa: string;
  landingPageUrl: string;
  niche: string;
  category: string;
  videoUrl: string;
  image1Url: string;
  image2Url: string;
}

export const BrandResult: React.FC<BrandResultProps> = ({
  brandName,
  cpa,
  landingPageUrl,
  niche,
  category,
  videoUrl,
  image1Url,
  image2Url
}) => {
  const getWistiaId = (url: string) => {
    const match = url.match(/medias\/([a-z0-9]+)/);
    return match ? match[1] : null;
  };

  const getThumbnail = (url: string) => {
    const wistiaId = getWistiaId(url);
    if (wistiaId) {
       return `https://fast.wistia.net/embed/medias/${wistiaId}/swatches?width=1000`;
    }
    const id = url.match(/\/d\/(.+?)\//)?.[1];
    return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1000` : url;
  };

  const getEmbedUrl = (url: string) => {
    const wistiaId = getWistiaId(url);
    if (wistiaId) {
       // Using videoFoam for responsiveness and autoplay=true for immediate load playback
       return `https://fast.wistia.net/embed/iframe/${wistiaId}?videoFoam=true&autoplay=true`;
    }
    const id = url.match(/\/d\/(.+?)\//)?.[1];
    return id ? `https://drive.google.com/file/d/${id}/preview?autoplay=1` : url;
  };

  return (
    <div className="group border border-zinc-900 bg-zinc-950/20 p-8 md:p-16 transition-all hover:border-zinc-500 max-w-7xl mx-auto w-full mb-16 text-center shadow-2xl">
      <div className="mb-16 space-y-4">
        <span className="text-zinc-600 text-[11px] font-black uppercase tracking-[0.5em] block">{category}</span>
        <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase text-white">{brandName}</h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-center">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:row-span-2">
            <div 
              className="block w-full aspect-[9/16] bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center relative overflow-hidden ring-1 ring-zinc-800"
            >
              <iframe 
                src={getEmbedUrl(videoUrl)} 
                className="w-full h-full border-none"
                allow="autoplay; fullscreen"
                title={`${brandName} case study`}
              ></iframe>
            </div>
          </div>

          <div className="space-y-6">
            <div className="w-full aspect-square bg-zinc-900 border border-zinc-800 relative overflow-hidden ring-1 ring-zinc-800">
               <div className="absolute inset-0 opacity-90 transition-opacity duration-700">
                  <img src={getThumbnail(image1Url)} alt="Winning Static 1" className="w-full h-full object-cover transition-all" />
               </div>
               <div className="absolute bottom-4 left-4 z-20">
                 <p className="text-[9px] uppercase tracking-widest font-black text-white/50 bg-black/50 px-2 py-1">Static Asset 1</p>
               </div>
            </div>
            <div className="w-full aspect-square bg-zinc-900 border border-zinc-800 relative overflow-hidden ring-1 ring-zinc-800">
               <div className="absolute inset-0 opacity-90 transition-opacity duration-700">
                  <img src={getThumbnail(image2Url)} alt="Winning Static 2" className="w-full h-full object-cover transition-all" />
               </div>
               <div className="absolute bottom-4 left-4 z-20">
                 <p className="text-[9px] uppercase tracking-widest font-black text-white/50 bg-black/50 px-2 py-1">Static Asset 2</p>
               </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between text-left space-y-10">
          <div className="space-y-10">
            <div className="p-10 border border-zinc-900 bg-zinc-950/50">
              <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 flex items-center">
                <Target className="w-4 h-4 mr-2 text-white" /> Performance Metric
              </p>
              <div className="space-y-1">
                <p className="text-6xl font-mono font-black text-white tracking-tighter">{cpa}</p>
                <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest italic">CPA Benchmark</p>
              </div>
            </div>

            <div className="p-10 border border-zinc-900 bg-zinc-950/50">
              <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Niche</p>
              <p className="text-xl text-zinc-300 font-black italic leading-relaxed uppercase tracking-tighter">
                {niche}
              </p>
            </div>
          </div>

          <a 
            href={landingPageUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group/btn w-full inline-flex items-center justify-center text-[11px] font-black uppercase tracking-[0.4em] bg-white text-black px-8 py-8 hover:bg-zinc-200 transition-all border border-transparent shadow-2xl"
          >
            Visit Landing Page <ExternalLink className="w-4 h-4 ml-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
};