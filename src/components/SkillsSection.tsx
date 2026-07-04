import React, { useState } from "react";
import { skillsData } from "../data";
import { Cpu, Code, Globe, HelpCircle, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Helper icon selector based on category title
  const getCategoryIcon = (title: string) => {
    if (title.toLowerCase().includes("ai")) return <Cpu className="w-4 h-4 text-cyan-400" />;
    if (title.toLowerCase().includes("core")) return <Code className="w-4 h-4 text-cyan-400" />;
    return <Globe className="w-4 h-4 text-cyan-400" />;
  };

  const getCategoryBorder = (title: string) => {
    if (title.toLowerCase().includes("ai")) return "border-white/10 hover:border-cyan-500/30";
    if (title.toLowerCase().includes("core")) return "border-white/10 hover:border-blue-500/30";
    return "border-white/10 hover:border-cyan-500/20";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Intro Subtitle Banner - Academic Status Quick Widget Style */}
      <div className="flex items-center justify-between bg-cyan-950/20 border border-cyan-500/20 rounded-xl p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-white/5 text-cyan-400">
            <Sparkles className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-tighter">Interactive Skills Matrix</h4>
            <p className="text-[10px] text-white/60 uppercase tracking-wider">Hover or click a node to load granular capability parameters.</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {skillsData.map((category, catIdx) => (
          <div 
            key={catIdx} 
            className={`bg-white/5 border rounded-xl p-6 transition-all duration-300 ${getCategoryBorder(category.title)}`}
          >
            <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-3">
              {getCategoryIcon(category.title)}
              <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-tighter">{category.title}</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.skills.map((skill, skillIdx) => {
                const isSelected = selectedSkill === skill.name;
                return (
                  <div
                    key={skillIdx}
                    onMouseEnter={() => setSelectedSkill(skill.name)}
                    onMouseLeave={() => setSelectedSkill(null)}
                    onClick={() => setSelectedSkill(isSelected ? null : skill.name)}
                    className={`p-4 rounded-lg transition-all duration-300 cursor-pointer ${
                      isSelected 
                        ? "bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-cyan-500/30 shadow-lg shadow-cyan-950/10" 
                        : "bg-white/5 border border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-sans font-bold text-white text-sm">{skill.name}</span>
                      <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                        skill.level === "Advanced"
                          ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/25"
                          : "bg-white/5 text-white/80 border border-white/10"
                      }`}>
                        {skill.level}
                      </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="w-full bg-white/10 rounded h-1 mb-3 overflow-hidden">
                      <div 
                        className="h-full rounded bg-cyan-400 transition-all duration-500"
                        style={{ width: `${skill.percentage}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono text-white/40 uppercase">Proficiency level</span>
                      <span className="text-xs font-mono font-semibold text-cyan-400">{skill.percentage}%</span>
                    </div>

                    {/* Expandable description block */}
                    <div className={`mt-2 overflow-hidden transition-all duration-300 ${
                      isSelected ? "max-h-24 opacity-100 mt-3 pt-2 border-t border-white/10" : "max-h-0 opacity-0 pointer-events-none"
                    }`}>
                      <p className="text-xs text-white/60 font-sans leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
