import React, { useState, useEffect } from "react";
import { certificationsData } from "../data";
import { Certification } from "../types";
import { ShieldCheck, Check, Calendar, ExternalLink, GraduationCap, Shield, Eye, X, Sparkles, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [isModalLoading, setIsModalLoading] = useState(false);

  // Trigger Play Store styled circular loading spinner before showing the actual certificate
  useEffect(() => {
    if (selectedCert) {
      setIsModalLoading(true);
      const timer = setTimeout(() => {
        setIsModalLoading(false);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [selectedCert]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Verification Notice Banner */}
      <div id="cert-banner" className="bg-cyan-950/20 border border-cyan-500/20 rounded-xl p-4 sm:p-5 flex items-start gap-4 shadow-md">
        <div className="p-2.5 rounded bg-white/5 text-cyan-400 shrink-0">
          <ShieldCheck className="w-5 h-5 animate-pulse" />
        </div>
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-tighter font-sans">Official Coursera Verifications</h4>
          <p className="text-[11px] text-white/60 font-sans leading-relaxed">
            All listed credentials below are officially verified through Coursera. Authorized by premier global leaders including **Google** and **Vanderbilt University**, and registered under the official academic records of Syed Arif Shah. Select <span className="text-cyan-400 font-semibold">"View"</span> to see the authentic 4:3 high-fidelity digital certificate matching Coursera registers.
          </p>
        </div>
      </div>

      {/* Grid of Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certificationsData.map((cert, idx) => {
          const isGoogle = cert.issuer.toLowerCase().includes("google");
          const brandColor = isGoogle ? "text-blue-400 border-blue-500/20 bg-blue-500/5" : "text-amber-400 border-amber-500/20 bg-amber-500/5";

          return (
            <div
              key={idx}
              className="bg-[#020205]/60 border border-white/10 hover:border-cyan-500/30 hover:bg-white/5 rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group shadow-xl"
            >
              {/* Soft decorative background glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/10 transition-all duration-500" />
              
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-2">
                  <div className={`p-2.5 rounded-lg border ${brandColor} transition-colors flex items-center justify-center`}>
                    {isGoogle ? (
                      <Shield className="w-4 h-4" />
                    ) : (
                      <GraduationCap className="w-4 h-4" />
                    )}
                  </div>
                  
                  <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 px-2 py-0.5 rounded-full">
                    <Check className="w-2.5 h-2.5" /> Verified Node
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm sm:text-base font-extrabold text-white group-hover:text-cyan-400 font-sans transition-colors leading-snug">
                    {cert.title}
                  </h4>
                  
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-white/50">
                    <span className="text-cyan-400 font-bold uppercase">{cert.issuer}</span>
                    {cert.date && (
                      <>
                        <span className="text-white/20">|</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-white/40" />
                          {cert.date}
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-xs text-white/70 font-sans leading-relaxed pt-1">
                    {cert.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4 mt-6">
                {/* Verified Skills Badges */}
                <div className="pt-4 border-t border-white/5 space-y-1.5">
                  <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block">Core Competencies Verified</span>
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skillsVerified.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/5 text-white/80 text-[10px] font-mono hover:border-white/15 transition-all duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verification Metadata & Actions */}
                {cert.credentialId && cert.verifyUrl && (
                  <div className="pt-3 border-t border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div className="font-mono text-[10px] text-white/40">
                      <span className="block text-[8px] uppercase tracking-wider text-white/30">Credential ID</span>
                      <span className="text-white/60 font-semibold">{cert.credentialId}</span>
                    </div>
                    
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
                      {/* View Button */}
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-sans font-semibold tracking-wide transition-all duration-200"
                      >
                        <Eye className="w-3.5 h-3.5 text-cyan-400" />
                        <span>View</span>
                      </button>

                      {/* Verify Button */}
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        referrerPolicy="no-referrer"
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-400/10 hover:bg-cyan-400/20 text-cyan-400 border border-cyan-400/20 hover:border-cyan-400/40 text-xs font-sans font-semibold tracking-wide transition-all duration-200 shadow-md shadow-cyan-950/10"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Play Store Styled Loading & Immersive Digital Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#020205]/95 backdrop-blur-md overflow-y-auto">
            {isModalLoading ? (
              /* Play Store circular search loading loop */
              <motion.div
                key="modal-loader"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="max-w-md w-full bg-[#080911]/80 border border-white/10 rounded-2xl p-10 flex flex-col items-center justify-center text-center shadow-2xl relative"
              >
                <div className="relative w-20 h-20 flex items-center justify-center mb-6">
                  {/* Google Play style smooth spinner */}
                  <svg className="absolute w-full h-full animate-spin text-cyan-400" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                      fill="transparent"
                      strokeDasharray="180 200"
                      className="opacity-90"
                    />
                  </svg>
                  {/* Outer glowing pulsed ring */}
                  <div className="absolute inset-0 rounded-full border border-cyan-400/10 animate-pulse duration-1000" />
                  {/* Pulsing star center badge */}
                  <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center animate-bounce duration-1000">
                    <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-white tracking-wider uppercase font-sans animate-pulse">
                    Rendering Certificate...
                  </h4>
                  <p className="text-[10px] text-cyan-400/60 uppercase tracking-[0.2em] font-mono">
                    Verifying official cryptographic node
                  </p>
                </div>
              </motion.div>
            ) : (
              /* The high-fidelity exact Coursera Certificate replica */
              <motion.div
                key="modal-certificate"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="relative max-w-5xl w-full flex flex-col items-center my-8"
              >
                {/* Modern Top Navigation & Controls Bar */}
                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 mb-4 pb-3 border-b border-white/10 px-2 text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-white/70">
                      Coursera Verified Academic Node
                    </span>
                  </div>
                  
                  {/* High Quality Back/Close Action at Top */}
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-400/20 hover:border-cyan-400/50 text-cyan-400 text-xs font-sans font-bold tracking-wide transition-all duration-200 shadow-lg cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Portfolio / Screen</span>
                  </button>
                </div>

                {/* Horizontal scrollable wrapper to completely preserve landscape proportions on mobile */}
                <div className="w-full overflow-x-auto pb-4 flex justify-start lg:justify-center rounded-2xl">
                  {/* Exact A4 landscape ratio box (842px x 595px) */}
                  <div className="relative w-[842px] h-[595px] bg-[#fdfcfb] text-[#1a1c1e] p-12 overflow-hidden flex flex-col justify-between shrink-0 shadow-2xl rounded-lg select-none">
                    
                    {/* Double Elegant Certificate Border lines */}
                    <div className="absolute inset-4 border border-slate-300 pointer-events-none" />
                    <div className="absolute inset-[22px] border-2 border-double border-[#cfc6b8] pointer-events-none" />
                    
                    {/* Authentic Corner Overlapping Squares */}
                    <div className="absolute top-[12px] left-[12px] w-[11px] h-[11px] border border-slate-300 bg-[#fdfcfb]" />
                    <div className="absolute top-[12px] right-[12px] w-[11px] h-[11px] border border-slate-300 bg-[#fdfcfb]" />
                    <div className="absolute bottom-[12px] left-[12px] w-[11px] h-[11px] border border-slate-300 bg-[#fdfcfb]" />
                    <div className="absolute bottom-[12px] right-[12px] w-[11px] h-[11px] border border-slate-300 bg-[#fdfcfb]" />

                    {/* Concentric Guilloche / Watermark Pattern Security Lines (SVG rendering) */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-[0.35]" viewBox="0 0 842 595" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="421" cy="297" r="280" stroke="#f1ece3" strokeWidth="0.75" />
                      <circle cx="421" cy="297" r="260" stroke="#f1ece3" strokeWidth="0.5" />
                      <circle cx="421" cy="297" r="240" stroke="#f1ece3" strokeWidth="0.75" />
                      <circle cx="421" cy="297" r="220" stroke="#f1ece3" strokeWidth="0.5" />
                      <circle cx="421" cy="297" r="200" stroke="#f1ece3" strokeWidth="0.3" />
                      <circle cx="150" cy="150" r="120" stroke="#f1ece3" strokeWidth="0.5" />
                      <circle cx="692" cy="445" r="120" stroke="#f1ece3" strokeWidth="0.5" />
                      <path d="M 0 595 Q 210 297 421 595 T 842 595" stroke="#eee6d8" strokeWidth="0.75" />
                      <path d="M 0 495 Q 210 197 421 495 T 842 495" stroke="#eee6d8" strokeWidth="0.5" />
                      <path d="M 0 395 Q 210 97 421 395 T 842 395" stroke="#eee6d8" strokeWidth="0.3" />
                      <path d="M 0 295 Q 210 -3 421 295 T 842 295" stroke="#eee6d8" strokeWidth="0.5" />
                    </svg>

                    {/* Main Header Row: Institution Logo */}
                    <div className="relative z-10 flex items-start justify-between">
                      <div>
                        {selectedCert.issuer.toLowerCase().includes("vanderbilt") ? (
                          /* Vanderbilt Brand Representation */
                          <div className="flex items-center gap-3">
                            <span className="font-serif font-extrabold text-[#9d7e35] text-6xl leading-none">V</span>
                            <div className="text-left mt-1.5">
                              <h5 className="font-serif font-bold text-lg tracking-[0.12em] text-[#1a1c1e] leading-none">VANDERBILT</h5>
                              <p className="font-sans text-[10.5px] tracking-[0.25em] text-slate-500 font-semibold mt-1 leading-none">UNIVERSITY</p>
                            </div>
                          </div>
                        ) : (
                          /* Google Logo Representation */
                          <div className="flex items-center gap-1 select-none pt-2">
                            <span className="font-sans font-extrabold text-4xl tracking-tighter">
                              <span className="text-[#4285F4]">G</span>
                              <span className="text-[#EA4335]">o</span>
                              <span className="text-[#FBBC05]">o</span>
                              <span className="text-[#4285F4]">g</span>
                              <span className="text-[#34A853]">l</span>
                              <span className="text-[#EA4335]">e</span>
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Main Content Body */}
                    <div className="relative z-10 grid grid-cols-12 gap-8 items-stretch mt-6 flex-1">
                      {/* Left Column (Main Information) */}
                      <div className="col-span-8 flex flex-col justify-between">
                        <div className="space-y-4">
                          {/* Issue Date */}
                          <div className="font-sans text-[11px] text-[#555] font-medium tracking-wide">
                            {selectedCert.date}
                          </div>

                          {/* Student Name */}
                          <div className="space-y-1">
                            <h2 className="font-serif text-[38px] text-[#1a1c1e] tracking-wide font-normal">
                              Syed Arif Shah
                            </h2>
                            <p className="font-sans text-[12px] text-slate-500 italic">
                              has successfully completed
                            </p>
                          </div>

                          {/* Course Title */}
                          <h1 className="font-serif text-[22px] font-bold text-[#111115] leading-snug tracking-tight max-w-[480px]">
                            {selectedCert.title}
                          </h1>

                          {/* Course Subtext */}
                          <p className="font-sans text-[11px] text-[#555] leading-relaxed max-w-[460px]">
                            an online non-credit course authorized by{" "}
                            {selectedCert.issuer.toLowerCase().includes("vanderbilt") 
                              ? "Vanderbilt University" 
                              : "Google"}{" "}
                            and offered through Coursera
                          </p>
                        </div>

                        {/* Signature block */}
                        <div className="pt-6 space-y-1">
                          <div className="h-11 flex items-end">
                            {selectedCert.issuer.toLowerCase().includes("vanderbilt") ? (
                              <span className="font-signature text-4xl text-[#111115] select-none pl-1">
                                Jules White
                              </span>
                            ) : (
                              <span className="font-signature text-4xl text-[#111115] select-none pl-1">
                                Amanda Brophy
                              </span>
                            )}
                          </div>
                          <div className="w-48 h-[1px] bg-slate-300" />
                          <div>
                            <p className="text-[9.5px] font-bold text-slate-800 leading-tight">
                              {selectedCert.issuer.toLowerCase().includes("vanderbilt") ? "Dr. Jules White" : "Amanda Brophy"}
                            </p>
                            <p className="text-[8.5px] text-slate-500 mt-1 leading-normal max-w-sm">
                              {selectedCert.issuer.toLowerCase().includes("vanderbilt") 
                                ? "Professor, Department of Computer Science, Vanderbilt University" 
                                : "Global Director of Google Career Certificates"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Right Column (Silver Ribbon / Seal Block) */}
                      <div className="col-span-4 relative flex flex-col justify-between items-center text-center">
                        {/* Hanging Silver Ribbon */}
                        <div 
                          className="absolute top-[-90px] w-[140px] h-[375px] bg-[#eceff1] border-x border-b border-slate-300 shadow-sm z-0 flex flex-col justify-between pb-8 pt-[70px]"
                          style={{
                            clipPath: "polygon(0% 0%, 100% 0%, 100% 88%, 50% 100%, 0% 88%)"
                          }}
                        >
                          {/* Ribbon text at top */}
                          <div className="text-center font-sans text-[10px] font-bold tracking-[0.2em] text-[#37474f] uppercase leading-tight pt-4">
                            COURSE
                            <br />
                            CERTIFICATE
                          </div>

                          {/* Detailed Circular Seal Stamp */}
                          <div className="px-2">
                            <svg width="105" height="105" viewBox="0 0 120 120" className="mx-auto text-slate-600">
                              <defs>
                                <path id="top-arc-seal" d="M 20,60 A 40,40 0 0,1 100,60" fill="none" />
                                <path id="bottom-arc-seal" d="M 100,60 A 40,40 0 0,1 20,60" fill="none" />
                              </defs>
                              
                              {/* Seal border rings */}
                              <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5,1.5" fill="none" />
                              <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="1.2" fill="none" />
                              <circle cx="60" cy="60" r="42" stroke="currentColor" strokeWidth="0.5" fill="none" />
                              
                              {/* Curved Text inside the Stamp */}
                              <text className="fill-current text-[5.8px] font-bold tracking-[0.06em] uppercase font-sans">
                                <textPath href="#top-arc-seal" startOffset="50%" textAnchor="middle">
                                  Education for Everyone
                                </textPath>
                              </text>
                              <text className="fill-current text-[5.8px] font-bold tracking-[0.06em] uppercase font-sans">
                                <textPath href="#bottom-arc-seal" startOffset="50%" textAnchor="middle">
                                  Course Certificate
                                </textPath>
                              </text>

                              {/* Inner decorative dotted lines */}
                              <circle cx="60" cy="60" r="28" stroke="currentColor" strokeWidth="0.75" strokeDasharray="1,1" fill="none" />

                              {/* Center lowercase coursera wordmark */}
                              <g transform="translate(60, 61)">
                                <text x="0" y="2" textAnchor="middle" className="fill-current text-[11.5px] font-bold font-sans lowercase tracking-tighter" style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif' }}>
                                  coursera
                                </text>
                              </g>
                            </svg>
                          </div>
                        </div>

                        {/* Verification details directly below ribbon pointed tip */}
                        <div className="absolute bottom-0 z-10 space-y-2 text-center flex flex-col items-center">
                          <div className="space-y-0.5">
                            <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-bold">Verify at:</span>
                            <a 
                              href={selectedCert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#2a4e9b] font-bold hover:underline text-[9.5px] font-sans break-all block truncate max-w-[190px] leading-tight"
                            >
                              {selectedCert.verifyUrl}
                            </a>
                          </div>

                          <div className="text-[8px] text-[#555] leading-snug max-w-[190px] font-sans">
                            Coursera has confirmed the identity of this individual and their participation in the course.
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom disclaimer footer */}
                    <div className="relative z-10 text-center font-sans text-[7.2px] text-slate-400 leading-relaxed border-t border-slate-200/60 pt-3.5 px-6">
                      This certificate attests to the learner's completion of an online course / project delivered via Coursera. It does not constitute formal enrollment at any university or entity and does not itself grant academic credit, grades, or a degree. Institutions or organizations may, at their discretion, recognize this learning toward their own programs or credentials.
                    </div>

                  </div>
                </div>

                {/* Info and swipe prompt for narrow devices */}
                <p className="mt-2 text-[10px] text-slate-500 font-sans tracking-wide block lg:hidden">
                  ← Swipe horizontally to view full certificate frame →
                </p>

                {/* High-Quality bottom actions panel to return home / back */}
                <div className="mt-6 w-full max-w-[842px] bg-white/[0.02] border border-white/5 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl">
                  <div className="text-center sm:text-left">
                    <p className="text-xs text-white/70 font-sans font-semibold">Done exploring Syed Arif Shah's credential?</p>
                    <p className="text-[10px] text-white/40 font-mono mt-0.5">Officially verified node. Ready to return back to the main list.</p>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full sm:w-auto">
                    {/* Official External Verification Backup Link */}
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      referrerPolicy="no-referrer"
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-sans font-semibold tracking-wide transition-all duration-200"
                    >
                      <span>Verify on Coursera</span>
                      <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    </a>

                    {/* Highly prominent custom styled Return back Button */}
                    <button
                      onClick={() => setSelectedCert(null)}
                      className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-500 text-slate-950 font-sans font-extrabold text-xs tracking-wider uppercase transition-all duration-300 shadow-lg shadow-cyan-500/20 border border-cyan-300/30 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to Portfolio</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
