import React from "react";
import { personalInfo } from "../data";
import { User, Shield, BookOpen, Hash, MapPin, Heart, Compass, Mail, Phone, Github, Linkedin } from "lucide-react";
import { motion } from "motion/react";

export default function AboutSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Introduction Card with Immersive Theme Gradient */}
      <div id="intro-card" className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-xs font-mono">
            <Compass className="w-3.5 h-3.5 animate-spin-slow" />
            Objective Module
          </div>
          
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-sans">
            Career Objective Statement
          </h2>
          
          <p className="text-white/80 leading-relaxed text-sm sm:text-base font-sans italic border-l-4 border-cyan-500 pl-4 py-1">
            "{personalInfo.careerObjective}"
          </p>
        </div>
      </div>

      {/* Structured Biography & Personal Credentials */}
      <div id="bio-grid" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Core Personal Details */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all shadow-lg">
          <h3 className="text-xs font-bold text-cyan-400 uppercase mb-5 tracking-tighter flex items-center gap-2 font-sans border-b border-white/10 pb-3">
            <User className="w-4 h-4" />
            Personal Profile Nodes
          </h3>
          
          <div className="space-y-4 font-mono text-xs sm:text-sm text-white/90">
            <div className="flex justify-between items-center py-1 border-b border-white/5">
              <span className="text-white/40 text-[10px] uppercase">Name</span>
              <span className="text-white font-semibold">{personalInfo.name}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/5">
              <span className="text-white/40 text-[10px] uppercase">Father Name</span>
              <span className="text-white">{personalInfo.fatherName}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/5">
              <span className="text-white/40 text-[10px] uppercase">University</span>
              <span className="text-cyan-400 text-right">{personalInfo.university}</span>
            </div>
            <div className="flex justify-between items-center py-1 border-b border-white/5">
              <span className="text-white/40 text-[10px] uppercase">Reg Number</span>
              <span className="text-cyan-400 font-semibold">{personalInfo.registrationNo}</span>
            </div>
            <div className="flex justify-between items-center py-1">
              <span className="text-white/40 text-[10px] uppercase">Location</span>
              <span className="text-white/80">{personalInfo.primaryLocation}</span>
            </div>
          </div>
        </div>

        {/* Academic Details & Interests */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase mb-5 tracking-tighter flex items-center gap-2 font-sans border-b border-white/10 pb-3">
              <Heart className="w-4 h-4" />
              Fields of Exploration
            </h3>
            
            <p className="text-white/70 text-sm mb-4 font-sans leading-relaxed">
              Enrolled in Computer Science at <span className="text-white font-semibold">KUST Hangu Campus</span>. Currently specialized in Python-based agent architecture, cognitive design patterns, and Generative LLM logic streams.
            </p>
          </div>

          <div className="space-y-2">
            <span className="text-[10px] uppercase text-white/40 tracking-wider block">Secondary Core Focus:</span>
            <div className="flex flex-wrap gap-2">
              {personalInfo.interests.map((interest, idx) => (
                <span 
                  key={idx}
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-white/80 hover:border-cyan-500/30 hover:bg-white/10 transition-colors"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Instant Contact Details Row */}
      <div id="quick-contact" className="bg-white/5 border border-white/10 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <a 
          href={`mailto:${personalInfo.email}`} 
          className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all group"
        >
          <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 transition-colors">
            ✉
          </div>
          <div className="overflow-hidden">
            <span className="block text-white/40 text-[10px] uppercase">Email</span>
            <span className="block text-white/95 text-xs truncate font-mono">{personalInfo.email}</span>
          </div>
        </a>

        <a 
          href={`tel:${personalInfo.phone}`} 
          className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-all group"
        >
          <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/10 transition-colors">
            ☏
          </div>
          <div>
            <span className="block text-white/40 text-[10px] uppercase">Phone</span>
            <span className="block text-white/95 text-xs font-mono font-semibold">{personalInfo.phone}</span>
          </div>
        </a>

        <div className="flex items-center gap-2">
          <a 
            href={`https://github.com/${personalInfo.github}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 text-white/80 hover:text-white transition-all text-xs font-sans font-medium"
          >
            <Github className="w-4 h-4 text-white/60" />
            GitHub
          </a>
          <a 
            href={`https://linkedin.com/in/${personalInfo.linkedin}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-white/5 border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-950/20 text-white/80 hover:text-cyan-400 transition-all text-xs font-sans font-medium"
          >
            <Linkedin className="w-4 h-4 text-cyan-400" />
            LinkedIn
          </a>
        </div>
      </div>
    </motion.div>
  );
}
