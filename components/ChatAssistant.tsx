
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { LessonPlan, Language } from '../types';
import { translations } from '../utils/translations';

interface ChatAssistantProps {
  lessonPlan: LessonPlan;
  language: Language;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatAssistant: React.FC<ChatAssistantProps> = ({ lessonPlan, language }) => {
  const t = translations[language];
  const isRTL = language === 'ar';
  
  const [messages, setMessages] = useState<Message[]>([
    { 
        role: 'model', 
        text: language === 'ar' 
            ? `مرحباً! أنا مساعدك التعليمي الذكي لدرس "${lessonPlan.topic}". يمكنني مساعدتك في توسيع الأفكار، أو إنشاء المزيد من أسئلة الاختبار، أو اقتراح استراتيجيات تدريس. كيف يمكنني مساعدتك؟`
            : `Hello! I'm your AI teaching assistant for the lesson on "${lessonPlan.topic}". I can help you expand on ideas, create more quiz questions, or suggest teaching strategies. How can I help?` 
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initialize chat session
  useEffect(() => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const langInstruction = language === 'ar' ? "You must converse in Arabic." : "You must converse in English.";
    
    chatRef.current = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are an expert educational consultant and teaching assistant. 
        You are currently assisting a teacher who has generated a lesson plan with the following details:
        Topic: ${lessonPlan.topic}
        Subject: ${lessonPlan.subject}
        Grade: ${lessonPlan.gradeLevel}
        Summary: ${lessonPlan.summary}
        
        ${langInstruction}
        
        Your goal is to be helpful, encouraging, and provide concrete pedagogical advice. 
        You can generate more content, explain concepts, or suggest modifications. 
        Keep responses concise and practical.`,
      },
    });
  }, [lessonPlan, language]);

  const handleSend = async () => {
    if (!input.trim() || !chatRef.current) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const result: GenerateContentResponse = await chatRef.current.sendMessage({ message: userMsg });
      const responseText = result.text || "I'm sorry, I couldn't generate a response.";
      
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I encountered an error. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden max-w-5xl mx-auto my-6" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="bg-indigo-600 p-4 text-white flex items-center gap-3">
        <div className="bg-white/20 p-2 rounded-full">
          <Bot size={24} />
        </div>
        <div>
          <h2 className="font-bold text-lg">{t.chatTitle}</h2>
          <p className="text-indigo-200 text-xs">{t.chatSubtitle}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              msg.role === 'user' ? 'bg-gray-800 text-white' : 'bg-indigo-100 text-indigo-600'
            }`}>
              {msg.role === 'user' ? <User size={16} /> : <Sparkles size={16} />}
            </div>
            <div className={`p-4 rounded-2xl max-w-[80%] ${
              msg.role === 'user' 
                ? 'bg-gray-800 text-white rounded-tr-none rounded-tl-2xl' 
                : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none rounded-tr-2xl shadow-sm'
            }`}>
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex items-start gap-3">
             <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0">
               <Sparkles size={16} />
             </div>
             <div className="bg-white border border-gray-200 p-4 rounded-2xl rounded-tl-none shadow-sm">
               <Loader2 size={16} className="animate-spin text-indigo-500" />
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t.chatPlaceholder}
            className="flex-1 bg-transparent outline-none py-2 text-gray-700 placeholder:text-gray-400"
            disabled={isTyping}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isRTL ? <Send size={18} className="rotate-180" /> : <Send size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
