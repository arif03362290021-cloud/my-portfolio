import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Bot, User, Sparkles, AlertCircle, RefreshCw, Compass } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: Date;
}

const QUICK_PROMPTS = [
  "What is Arif's career objective?",
  "List Arif's Python and AI Agent skills.",
  "Which university does Arif attend?",
  "What certifications has Arif earned?",
  "Can you write a short summary of his 2nd Semester completed?"
];

export default function ChatbotSection() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Aslam-o-Alikum! I am Syed Arif Shah's digital AI Twin representation. 🤖✨\n\nI am fully configured with all details regarding Arif's courses, registration details, skills in Python & AI agent architecture, and certified achievements.\n\nAsk me anything about his credentials, university life at KUST, or his ambitions to become a professional AI Engineer!",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorState, setErrorState] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto Scroll to Bottom on message update
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    setErrorState(null);
    const userMsgId = `user-${Date.now()}`;
    const userMessage: Message = {
      id: userMsgId,
      sender: "user",
      text: text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });

      if (!response.ok) {
        throw new Error("Could not connect to Arif's server API.");
      }

      const data = await response.json();
      
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.text,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err: any) {
      console.error("Chat Error:", err);
      setErrorState("Connection slow. I will stand by in fallback mode.");
      
      // Fallback Answer using local context matching to maintain high availability
      let localAnswer = "I am currently standing by. I am Syed Arif Shah, a BS CS student at KUST Hangu Campus (Reg No: HCS120252008). My skills include Python, AI Agents development, and Generative AI. You can reach me directly at arif03362290021@gmail.com or 03328009849.";
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes("objective") || lowerText.includes("career") || lowerText.includes("goal")) {
        localAnswer = "My career objective is to become a professional AI Engineer by applying my knowledge in Artificial Intelligence, Machine Learning, Python Programming, and Software Development while continuously learning and implementing modern cutting-edge technologies.";
      } else if (lowerText.includes("skills") || lowerText.includes("python") || lowerText.includes("agent")) {
        localAnswer = "I have advanced skills in Python, AI Agent Architecture, Generative AI & LLMs, and Microsoft Data Analysis with Python, combined with OOP and C++ system concepts.";
      } else if (lowerText.includes("certification") || lowerText.includes("certificate")) {
        localAnswer = "I hold verified certifications in: 1. AI Agent Architecture in Python, 2. AI Agents with Python & Generative AI, 3. OpenAI Custom GPTs Developer, 4. AI for Content Creation, and 5. AI Fundamentals Specialist.";
      } else if (lowerText.includes("university") || lowerText.includes("kust") || lowerText.includes("campus")) {
        localAnswer = "I am a BS Computer Science student at Kohat University of Science and Technology (KUST), Hangu Campus. I have successfully completed my 2nd Semester with excellence!";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-fallback-${Date.now()}`,
          sender: "ai",
          text: localAnswer,
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl flex flex-col h-[520px] sm:h-[600px] overflow-hidden shadow-xl relative">
      {/* Decorative Top Accent Light */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 opacity-60" />

      {/* Header Panel */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-[#020205]/45 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded bg-white/5 text-cyan-400 border border-white/10 relative">
            <Bot className="w-5 h-5" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-cyan-400 border-2 border-[#020205] animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-tighter flex items-center gap-1.5">
              Arif's AI Twin
              <span className="text-[9px] font-mono font-medium px-1.5 py-0.5 rounded bg-white/5 text-cyan-400 border border-white/10">v1.2</span>
            </h4>
            <p className="text-[10px] text-white/40 uppercase tracking-wider font-mono">Conversational Agent representative</p>
          </div>
        </div>

        {/* Reset Conversation Button */}
        <button
          onClick={() => {
            setMessages([
              {
                id: "welcome",
                sender: "ai",
                text: "Conversation refreshed! Ask me anything regarding Syed Arif Shah's portfolio, Python credentials, or academic enrollment at KUST Hangu Campus.",
                timestamp: new Date()
              }
            ]);
            setErrorState(null);
          }}
          className="p-1.5 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white transition-all"
          title="Reset Chat"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Message Output Thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 relative scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        <div className="absolute inset-0 bg-[#020205]/5 pointer-events-none" />
        
        {messages.map((msg) => {
          const isAI = msg.sender === "ai";
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${isAI ? "" : "flex-row-reverse"}`}
            >
              {/* Bubble Avatar */}
              <div className={`p-1.5 rounded shrink-0 border ${
                isAI 
                  ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" 
                  : "bg-white/5 text-white/80 border-white/10"
              }`}>
                {isAI ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              {/* Text Container */}
              <div className={`max-w-[85%] rounded-xl p-3 sm:p-4 text-xs sm:text-sm font-sans whitespace-pre-line leading-relaxed ${
                isAI 
                  ? "bg-white/5 border border-white/5 text-white/90" 
                  : "bg-gradient-to-br from-cyan-400 to-blue-600 text-black font-bold shadow-md shadow-cyan-400/10"
              }`}>
                {msg.text}
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="p-1.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0">
              <Bot className="w-4 h-4 animate-spin-slow" />
            </div>
            <div className="bg-white/5 border border-white/5 rounded-xl px-4 py-3 text-white/60 text-xs sm:text-sm font-sans flex items-center gap-2">
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "300ms" }} />
              </span>
              Arif's Twin is thinking...
            </div>
          </div>
        )}

        {/* Connection Notice banner inside stream */}
        {errorState && (
          <div className="bg-[#020205] border border-cyan-500/20 text-cyan-400 rounded-lg p-3 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-cyan-400" />
            <span>{errorState}</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Clickable Quick-Prompts Row */}
      {messages.length < 3 && (
        <div className="p-3 border-t border-white/10 bg-white/5">
          <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest block mb-2">Recommended Queries</span>
          <div className="flex flex-wrap gap-1.5 max-h-[100px] overflow-y-auto pr-1">
            {QUICK_PROMPTS.map((promptText, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(promptText)}
                className="text-[10px] sm:text-xs font-sans text-white/70 hover:text-cyan-400 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-2.5 py-1.5 transition-all text-left truncate max-w-full"
              >
                {promptText}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Text Input Panel */}
      <div className="p-3 border-t border-white/10 bg-[#020205]/40 relative z-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputValue);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            placeholder="Ask me about Arif's skills, qualifications, or goals..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-[#020205]/65 border border-white/10 focus:border-cyan-500/40 rounded-lg px-4 py-2 text-xs sm:text-sm text-white placeholder-white/30 outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="p-2.5 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 text-black border border-cyan-500/20 disabled:opacity-40 disabled:hover:bg-cyan-400 transition-all shrink-0 shadow-lg shadow-cyan-950/20"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
