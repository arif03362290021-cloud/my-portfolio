import React, { useState, useEffect } from "react";
import { personalInfo } from "./data";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import CoursesSection from "./components/CoursesSection";
import CertificationsSection from "./components/CertificationsSection";
import ChatbotSection from "./components/ChatbotSection";
import { User, Cpu, Award, BookOpen, Brain, Terminal, Github, Linkedin, Mail, Sparkles, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Import the generated professional avatar
// @ts-ignore
import arifAvatar from "./assets/images/arif_avatar_1783122936612.jpg";

type TabID = "about" | "skills" | "courses" | "certs";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabID>("about");
  const [isTabLoading, setIsTabLoading] = useState(false);
  const [loadingText, setLoadingText] = useState("Retrieving Bio-Profile & Academic Details...");

  const tabItems = [
    { id: "about", label: "About & Contact", icon: <User className="w-4 h-4" /> },
    { id: "skills", label: "Skills Matrix", icon: <Cpu className="w-4 h-4" /> },
    { id: "courses", label: "Coursework Directory", icon: <BookOpen className="w-4 h-4" /> },
    { id: "certs", label: "Certifications", icon: <Award className="w-4 h-4" /> }
  ];

  const handleTabChange = (tabId: TabID) => {
    if (tabId === activeTab) return;
    setIsTabLoading(true);
    
    if (tabId === "about") {
      setLoadingText("Retrieving Bio-Profile & Academic Details...");
    } else if (tabId === "skills") {
      setLoadingText("Computing Deep Skills Matrix...");
    } else if (tabId === "courses") {
      setLoadingText("Indexing Comprehensive Academic Coursework...");
    } else if (tabId === "certs") {
      setLoadingText("Verifying Credentials & Official Nodes...");
    }

    setTimeout(() => {
      setActiveTab(tabId);
      setIsTabLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#020205] text-[#e0e0e0] flex flex-col font-sans relative selection:bg-cyan-500/30">
      {/* Immersive Atmospheric Glow Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-900/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-cyan-900/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Header Bar */}
      <header className="border-b border-white/10 bg-[#020205]/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded flex items-center justify-center font-bold text-black font-mono shadow-lg shadow-cyan-500/10">
              AS
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight uppercase text-white">Syed Arif Shah</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-mono">Future AI Engineer</p>
            </div>
          </div>

          <div className="hidden sm:flex gap-6 text-[11px] uppercase tracking-widest text-white/60 font-mono">
            <span>KUST Hangu Campus</span>
            <span className="text-cyan-500">/</span>
            <span>Reg: HCS120252008</span>
          </div>

          <div className="flex sm:hidden items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
            <span className="text-[10px] text-cyan-400 uppercase font-mono">Active</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 relative z-10">
        
        {/* Left Grid: Bio Hero & Navigation Resume Panel (8-columns on desktop) */}
        <div className="lg:col-span-8 flex flex-col gap-6 sm:gap-8">
          
          {/* Bio Hero Panel */}
          <div id="bio-hero" className="bg-gradient-to-br from-blue-900/10 to-cyan-900/10 border border-cyan-500/20 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden shadow-2xl">
            {/* Corner Decorative Glowing Light */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-4 right-4 text-[10px] font-mono text-cyan-500/50">MOD_ID: 101-AI</div>
            
            {/* Avatar Container */}
            <div className="relative shrink-0 group">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />
              <div className="relative h-28 w-28 rounded-2xl bg-white/5 overflow-hidden border border-white/10">
                <img
                  src={arifAvatar}
                  alt={personalInfo.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Profile Brief Info */}
            <div className="space-y-4 text-center sm:text-left flex-1">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-[10px] font-mono tracking-widest uppercase">
                  <Brain className="w-3 h-3 animate-pulse" /> BS Computer Science
                </span>
                
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-sans">
                  {personalInfo.name}
                </h2>
                
                <p className="text-xs sm:text-sm text-white/60 font-mono">
                  {personalInfo.university} • <span className="text-cyan-400 font-medium">{personalInfo.semesterCompleted}</span>
                </p>
              </div>

              <p className="text-xs sm:text-sm text-white/70 font-sans leading-relaxed">
                I am Syed Arif Shah, a passionate CS student at KUST and aspiring <span className="text-cyan-400 font-semibold">AI Engineer</span> specializing in Python, Autonomous AI Agents, and Generative Architecture.
              </p>

              {/* Badges bar */}
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/80 font-mono">
                  Reg: {personalInfo.registrationNo}
                </span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/80 font-mono">
                  KUST Hangu
                </span>
                <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/80 font-mono">
                  Father: {personalInfo.fatherName}
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Resume Tabs Container */}
          <div className="space-y-6">
            
            {/* Custom Tab list */}
            <div className="flex flex-wrap gap-2 p-1.5 bg-white/5 border border-white/10 rounded-xl">
              {tabItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabChange(item.id as TabID)}
                    className={`flex-1 min-w-[140px] flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-lg text-xs sm:text-sm font-sans font-medium transition-all ${
                      isActive
                        ? "bg-white/10 text-cyan-400 border border-white/15 shadow-md"
                        : "bg-transparent text-white/60 hover:text-white/90 hover:bg-white/5"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Active Section Screen with Play Store styled loading spinner */}
            <div className="min-h-[420px] flex flex-col justify-stretch">
              <AnimatePresence mode="wait">
                {isTabLoading ? (
                  <motion.div
                    key="tab-loader"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="flex-1 min-h-[380px] bg-white/[0.02] border border-white/5 rounded-xl flex flex-col items-center justify-center p-8 text-center"
                  >
                    <div className="relative w-24 h-24 flex items-center justify-center mb-6">
                      {/* Play Store circular search loading loop */}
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
                      {/* Subtle slower outer glowing halo */}
                      <div className="absolute inset-0 rounded-full border-2 border-white/10 animate-pulse duration-1000" />
                      {/* Pulsing inner star/sparkle representing high quality search/verification */}
                      <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center animate-bounce duration-1000">
                        <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
                      </div>
                    </div>
                    
                    <div className="space-y-2 max-w-sm">
                      <h4 className="text-sm font-extrabold text-white tracking-tight uppercase font-sans animate-pulse">
                        {loadingText}
                      </h4>
                      <p className="text-[10px] text-cyan-400/60 uppercase tracking-[0.2em] font-mono">
                        Securing official portfolio nodes
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="w-full"
                  >
                    {activeTab === "about" && <AboutSection />}
                    {activeTab === "skills" && <SkillsSection />}
                    {activeTab === "courses" && <CoursesSection />}
                    {activeTab === "certs" && <CertificationsSection />}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

        {/* Right Grid: "Arif's AI Twin Representative" Chatbot Panel (4-columns on desktop) */}
        <div id="ai-twin-companion" className="lg:col-span-4 flex flex-col gap-6">
          <div className="sticky top-24 space-y-4">
            
            {/* Header / Brief descriptor for chatbot role */}
            <div className="p-5 bg-white/5 border border-white/10 rounded-xl">
              <h3 className="text-xs font-bold text-cyan-400 uppercase mb-2 tracking-tighter flex items-center gap-2 font-sans">
                <Brain className="w-4 h-4" />
                Ask My AI Representative
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                Rather than reading through lists, ask my interactive AI Twin directly! It is equipped with my official registry, course highlights, and verified credentials.
              </p>
            </div>

            {/* Actual chatbot widget */}
            <ChatbotSection />

          </div>
        </div>

      </main>

      {/* Footer copyright bar */}
      <footer className="h-16 bg-white/5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between px-10 relative z-10 text-center text-white/40 text-xs font-mono gap-2 py-4 sm:py-0">
        <p className="italic">Thank you for visiting my portfolio — Syed Arif Shah</p>
        <div className="flex gap-2 items-center">
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
          <span className="text-[10px] text-cyan-400 uppercase tracking-widest font-mono">System Status: Optimized</span>
        </div>
      </footer>
    </div>
  );
}
