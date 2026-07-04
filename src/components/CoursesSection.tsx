import React, { useState, useMemo } from "react";
import { coursesData } from "../data";
import { Course } from "../types";
import { Search, Grid, Info, Filter, BookOpen, Brain, CheckCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CoursesSection() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<"All" | "AI & Tech" | "Core CS & Math" | "General & Business">("All");
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // Filter list based on both active tab category and search query
  const filteredCourses = useMemo(() => {
    return coursesData.filter((course) => {
      const matchesCategory = activeCategory === "All" || course.category === activeCategory;
      const matchesSearch = 
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.keyTopics.some((topic) => topic.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, activeCategory]);

  const categories: ("All" | "AI & Tech" | "Core CS & Math" | "General & Business")[] = [
    "All",
    "AI & Tech",
    "Core CS & Math",
    "General & Business"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Search & Tabs Filtering Header */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-white/40">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search 26+ courses (e.g. Agents, OOP, Math, Python)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#020205]/65 border border-white/10 focus:border-cyan-500/50 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white placeholder-white/30 outline-none transition-all font-sans"
            />
          </div>
          
          {/* Clear Search Indicator */}
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm("")}
              className="px-3 py-2 text-xs font-mono bg-white/5 border border-white/10 hover:bg-white/10 text-white rounded-lg transition-colors"
            >
              Reset Search
            </button>
          )}
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-3 sm:pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-sans font-medium transition-all ${
                activeCategory === cat
                  ? "bg-white/10 text-cyan-400 border border-white/15"
                  : "bg-transparent text-white/60 border border-transparent hover:text-white/90 hover:bg-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course, idx) => {
            const isAI = course.category === "AI & Tech";
            const isMath = course.category === "Core CS & Math";
            return (
              <motion.div
                layout
                key={course.name}
                className="bg-white/5 border border-white/10 hover:border-cyan-500/20 hover:bg-white/10 rounded-xl p-4 flex flex-col justify-between transition-all duration-300 group shadow-md"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded ${
                      isAI 
                        ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/25" 
                        : isMath 
                        ? "bg-white/5 text-white/80 border border-white/10"
                        : "bg-white/5 text-white/60 border border-white/10"
                    }`}>
                      {course.category}
                    </span>
                    <button 
                      onClick={() => setSelectedCourse(course)}
                      className="text-white/40 hover:text-cyan-400 p-1 rounded-md hover:bg-white/5 transition-colors"
                      title="View Details"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-400 font-sans line-clamp-1 mb-1 transition-colors">
                    {course.name}
                  </h4>
                  <p className="text-xs text-white/60 font-sans line-clamp-2 leading-relaxed mb-4">
                    {course.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedCourse(course)}
                  className="w-full py-1.5 px-3 rounded-lg bg-white/5 hover:bg-cyan-950/20 hover:text-cyan-400 border border-white/10 hover:border-cyan-500/30 text-white/80 text-[11px] font-sans font-medium transition-all flex items-center justify-center gap-1.5"
                >
                  Syllabus & Relevance
                </button>
              </motion.div>
            );
          })
        ) : (
          <div className="col-span-full py-12 text-center border border-dashed border-white/10 rounded-xl">
            <BookOpen className="w-8 h-8 text-white/30 mx-auto mb-2" />
            <h5 className="text-xs font-bold text-cyan-400 uppercase tracking-tighter">No courses match your query</h5>
            <p className="text-[10px] text-white/40 mt-1 uppercase tracking-wider">Try resetting the filters or modifying your search.</p>
          </div>
        )}
      </div>

      {/* Course Detail Interactive Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourse(null)}
              className="absolute inset-0 bg-[#020205]/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#020205] border border-cyan-500/20 rounded-xl max-w-lg w-full p-6 relative z-10 shadow-2xl overflow-hidden"
            >
              {/* Corner Ambient lights */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/15 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-5 relative z-10">
                <div>
                  <span className="inline-block text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-cyan-400/10 text-cyan-400 border border-cyan-400/20 mb-3">
                    {selectedCourse.category}
                  </span>
                  <h3 className="text-lg font-bold text-white font-sans">{selectedCourse.name}</h3>
                  <p className="text-white/80 text-xs sm:text-sm font-sans mt-2 leading-relaxed">
                    {selectedCourse.description}
                  </p>
                </div>

                {/* Topics Covered */}
                <div className="space-y-2">
                  <span className="text-white/40 text-[9px] font-mono uppercase tracking-wider block">Key Syllabus Topics</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedCourse.keyTopics.map((topic, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 rounded bg-white/5 border border-white/5">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="text-white/90 text-xs font-sans truncate">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Engineering Relevance */}
                <div className="bg-cyan-950/20 border border-cyan-500/20 rounded-xl p-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-cyan-400 font-sans font-semibold text-xs sm:text-sm">
                    <Brain className="w-4 h-4" />
                    AI Engineering Relevance
                  </div>
                  <p className="text-white/80 text-xs font-sans leading-relaxed">
                    {selectedCourse.relevanceToAI}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedCourse(null)}
                  className="w-full py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/15 text-xs font-sans font-medium transition-colors"
                >
                  Close Details
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
