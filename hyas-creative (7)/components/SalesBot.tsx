import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'model';
  text: string;
}

const SalesBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "HEY BOSS! READY TO DOMINATE THE MARKET? LET'S TALK GROWTH." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInputValue('');
    setIsThinking(true);

    try {
      // Safe check for API Key in various environments
      const apiKey = typeof process !== 'undefined' && process.env ? process.env.API_KEY : undefined;

      if (!apiKey) {
        throw new Error("API Key not found");
      }

      // Initialize Gemini strictly when needed
      const ai = new GoogleGenAI({ apiKey: apiKey });

      // Create chat history for context
      const history = messages.slice(-10).map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const model = 'gemini-2.5-flash';
      const chat = ai.chats.create({
        model: model,
        config: {
          systemInstruction: `You are HYAS AI, a world-class, high-energy sales genius for 'HYAS CREATIVE', a pop-brutalist creative agency. 
          
          YOUR GOAL: Convince the user they desperately need a new website, app, or AI integration to survive and thrive.
          
          STYLE GUIDE:
          - Be confident, punchy, and friendly. Think "Cool Anime Mentor" or "Hype Man".
          - Use CAPS for emphasis on key words.
          - Keep responses SHORT (under 50 words usually).
          - Use brutalist language: "DOMINATE", "KILL THE COMPETITION", "SPEED", "POWER".
          
          SERVICES WE SELL:
          1. Web Dev (React/Next.js - Speed focus)
          2. App Dev (Mobile dominance)
          3. AI App Dev (Automation, Genius systems)
          4. UI/UX (Brutalist design that converts)
          `,
        },
        history: history
      });

      const result = await chat.sendMessage({ message: userMsg });
      const responseText = result.text;

      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("AI Error:", error);
      let errorMsg = "SYSTEM OVERLOAD. TRY AGAIN LATER.";
      if (error instanceof Error && error.message === "API Key not found") {
        errorMsg = "DEMO MODE: INTELLIGENCE MODULE OFFLINE (NO API KEY DETECTED).";
      }
      setMessages(prev => [...prev, { role: 'model', text: errorMsg }]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: isOpen ? 0 : 1 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="fixed bottom-6 right-6 z-50 bg-opm-white text-opm-red p-4 rounded-full border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
      >
        <MessageSquare size={32} strokeWidth={2.5} />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] flex flex-col bg-opm-white border-[6px] border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-opm-red p-4 flex justify-between items-center border-b-4 border-black">
              <div className="flex items-center gap-3">
                <div className="bg-white p-2 rounded-full border-2 border-black">
                  <Sparkles className="text-opm-red w-5 h-5" />
                </div>
                <div>
                    <h3 className="font-hero text-2xl text-white tracking-wide leading-none">HYAS AI</h3>
                    <p className="font-body text-xs text-black font-bold uppercase bg-white px-1 inline-block transform -rotate-2">Sales Genius</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white hover:rotate-90 transition-transform"
              >
                <X size={28} strokeWidth={3} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-4 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] ${
                      msg.role === 'user' 
                        ? 'bg-black text-white rounded-tl-2xl rounded-bl-2xl rounded-tr-2xl' 
                        : 'bg-opm-red text-white rounded-tr-2xl rounded-br-2xl rounded-tl-2xl'
                    }`}
                  >
                    <p className="font-body font-bold text-sm md:text-base leading-snug">
                      {msg.text}
                    </p>
                  </div>
                </motion.div>
              ))}
              {isThinking && (
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                    <div className="bg-opm-red text-white p-3 border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)] rounded-tr-2xl rounded-br-2xl rounded-tl-2xl">
                        <p className="font-hero tracking-widest animate-pulse">THINKING...</p>
                    </div>
                 </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-gray-100 border-t-4 border-black">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about greatness..."
                  className="flex-1 bg-white border-2 border-black p-3 font-body font-bold focus:outline-none focus:ring-2 focus:ring-opm-red placeholder:text-gray-400 text-black rounded-none"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={isThinking || !inputValue.trim()}
                  className="bg-black text-white p-3 border-2 border-black hover:bg-opm-red hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={24} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SalesBot;