"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, Minimize2 } from 'lucide-react';
import { useRobotStore } from '@/store/useRobotStore';

interface Message {
  id: string;
  role: 'user' | 'bot';
  text: string;
}

const KNOWLEDGE_BASE: { pattern: RegExp; answer: string }[] = [
  {
    pattern: /tech|stack|technolog|use|language|framework/i,
    answer: "Salih's core stack is **MERN** (MongoDB, Express, React, Node.js) + **Next.js**, **Flutter** for mobile, and **Tailwind CSS** for styling. He's also proficient with PostgreSQL, Docker, and Firebase! 🚀"
  },
  {
    pattern: /project|work|built|portfolio|app/i,
    answer: "Salih has built School Management Systems, E-Commerce platforms, ERP solutions, Optical shop management apps, and more! Scroll to the Projects section to see them with live demos. 📂"
  },
  {
    pattern: /contact|email|hire|reach|message|whatsapp/i,
    answer: "You can reach Salih via the Contact section on this page, or directly on WhatsApp! He's currently **available for new projects**. 📩"
  },
  {
    pattern: /experience|year|senior|junior/i,
    answer: "Salih has **3+ years** of professional experience building production-grade full-stack applications. He's worked with clients across multiple industries including education, healthcare, and retail. 💼"
  },
  {
    pattern: /flutter|mobile|android|ios/i,
    answer: "Yes! Salih builds cross-platform mobile apps with **Flutter & Dart**. He's delivered apps for Android and iOS, including school management and optical shop solutions. 📱"
  },
  {
    pattern: /erp|school|management/i,
    answer: "Salih has specialized experience building **ERP** and **School Management Systems** — complete with attendance, grading, fee management, and reporting modules. Very impressive! 🎓"
  },
  {
    pattern: /price|cost|rate|charge|freelanc/i,
    answer: "Salih offers **competitive rates** for freelance projects. The best way to get a quote is to reach out via the Contact section with your project requirements. 💰"
  },
  {
    pattern: /skill|good|best|expert|speciali/i,
    answer: "Salih specializes in **React + Node.js** full-stack development. He's particularly strong in building scalable APIs, responsive UIs, and real-time applications. 💪"
  },
  {
    pattern: /hello|hi|hey|greet/i,
    answer: "Hello! 👋 I'm Salih's AI assistant. Ask me anything about his skills, projects, experience, or how to contact him!"
  },
  {
    pattern: /resume|cv|download/i,
    answer: "You can download Salih's resume by clicking the **Download Resume** button in the Hero section at the top of the page! 📄"
  },
];

const SUGGESTIONS = [
  "What technologies does Salih use?",
  "Show me his projects",
  "How can I contact him?",
  "How many years of experience?",
];

const getBotResponse = (input: string): string => {
  for (const entry of KNOWLEDGE_BASE) {
    if (entry.pattern.test(input)) return entry.answer;
  }
  return "Great question! I'm not sure about that specific detail, but you can find more info by exploring the portfolio or reaching out to Salih directly via the Contact section. 😊";
};

export default function ChatBot() {
  const { isChatOpen, toggleChat, setEmotion, showMessage } = useRobotStore();
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'bot', text: "Hi! 👋 I'm Salih's AI Assistant. Ask me anything about his skills, projects, or experience!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    setEmotion('thinking');

    setTimeout(() => {
      const answer = getBotResponse(text);
      const botMsg: Message = { id: (Date.now() + 1).toString(), role: 'bot', text: answer };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
      setEmotion('happy');
      showMessage("Check the chat! 💬", 2000);
    }, 1000 + Math.random() * 500);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleChat}
        className="fixed bottom-[180px] right-4 md:right-8 z-[60] flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] text-white text-xs font-semibold rounded-full shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] transition-shadow"
      >
        <Bot size={14} />
        Ask Salih AI
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="fixed bottom-[230px] right-4 md:right-8 z-[70] w-[320px] md:w-[380px] bg-[#0f172a] border border-[var(--color-brand-blue)]/20 rounded-2xl shadow-[0_0_40px_rgba(34,211,238,0.15)] overflow-hidden flex flex-col"
            style={{ maxHeight: '65vh' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[var(--color-brand-blue)]/10 to-[var(--color-brand-purple)]/10 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Salih AI</p>
                  <p className="text-[10px] text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 bg-green-400 rounded-full inline-block" />Online</p>
                </div>
              </div>
              <button onClick={toggleChat} className="text-white/40 hover:text-white transition-colors"><X size={18} /></button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] text-white rounded-tr-sm'
                      : 'bg-white/5 border border-white/10 text-white/80 rounded-tl-sm'
                  }`}>
                    {/* Render **bold** */}
                    {msg.text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
                      i % 2 === 1 ? <strong key={i} className="text-[var(--color-brand-blue)]">{part}</strong> : part
                    )}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-2xl rounded-tl-sm flex gap-1 items-center">
                    {[0, 1, 2].map(i => (
                      <motion.div key={i} animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.15 }} className="w-1.5 h-1.5 bg-[var(--color-brand-blue)] rounded-full" />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="text-[10px] px-2.5 py-1 rounded-full bg-[var(--color-brand-blue)]/10 border border-[var(--color-brand-blue)]/20 text-[var(--color-brand-blue)] hover:bg-[var(--color-brand-blue)]/20 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-white/5 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder="Ask me anything..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[var(--color-brand-blue)]/50 transition-colors"
              />
              <button
                onClick={() => sendMessage(input)}
                className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--color-brand-blue)] to-[var(--color-brand-purple)] flex items-center justify-center hover:scale-105 transition-transform"
              >
                <Send size={13} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
