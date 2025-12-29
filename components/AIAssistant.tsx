
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Language, Product } from '../types';
import { TRANSLATIONS, PRODUCTS } from '../constants';

interface AIAssistantProps {
  lang: Language;
  onSelectProduct: (p: Product) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ lang, onSelectProduct }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string; products?: Product[]; links?: any[] }[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    // The Gemini SDK requires the key to be accessed via process.env.API_KEY
    if (!query.trim() || loading) return;

    // Check for API key availability directly from process.env
    if (!process.env.API_KEY) {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: lang === 'en' ? 'AI Assistant is currently unavailable (API Key missing).' : 'مساعد الذكاء الاصطناعي غير متوفر حالياً (مفتاح البرمجة مفقود).' 
      }]);
      return;
    }

    const userMsg = query;
    setQuery('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      // Fix: Use process.env.API_KEY directly in initialization per GenAI SDK guidelines
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const productContext = PRODUCTS.map(p => 
        `ID: ${p.id}, Name: ${p.name.en}, Category: ${p.category}, Price: ${p.price} IQD`
      ).join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are OmniStore's expert AI Shopping Assistant for Iraq. 
          Help customers find products from our catalog. Respond in ${lang === 'en' ? 'English' : 'Arabic'}.
          Product Catalog:
          ${productContext}`,
          tools: [{ googleSearch: {} }]
        },
      });

      const aiText = response.text || "";
      const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      
      const suggestedProducts = PRODUCTS.filter(p => 
        aiText.toLowerCase().includes(p.name.en.toLowerCase()) || 
        aiText.includes(p.id)
      );

      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: aiText, 
        products: suggestedProducts.length > 0 ? suggestedProducts : undefined,
        links: links.length > 0 ? links : undefined
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: lang === 'en' ? 'Sorry, I encountered an error. Please try again.' : 'عذراً، واجهت مشكلة. يرجى المحاولة لاحقاً.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`fixed bottom-6 ${lang === 'ar' ? 'left-6' : 'right-6'} z-[150] flex flex-col items-end`}>
      {isOpen && (
        <div className="mb-4 w-80 md:w-96 h-[500px] bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-300">
          <div className="p-4 bg-indigo-600 flex justify-between items-center">
            <h3 className="text-white font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              {t.aiAssistant}
            </h3>
            <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-900/50">
            <div className="bg-indigo-600/20 p-3 rounded-2xl rounded-tl-none text-slate-200 text-sm max-w-[85%]">
              {t.aiGreeting}
            </div>
            
            {messages.map((m, i) => (
              <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`p-3 rounded-2xl text-sm max-w-[85%] ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white/5 text-slate-200 border border-white/10 rounded-tl-none'}`}>
                  {m.text}
                </div>
                {m.products && (
                  <div className="mt-2 grid grid-cols-2 gap-2 w-full">
                    {m.products.map(p => (
                      <div key={p.id} onClick={() => onSelectProduct(p)} className="p-2 bg-white/10 rounded-xl cursor-pointer hover:bg-white/20 transition-all border border-white/5">
                        <img src={p.imageUrl} className="w-full h-20 object-cover rounded-lg mb-1" alt="" />
                        <p className="text-[10px] font-bold text-white truncate">{p.name[lang]}</p>
                      </div>
                    ))}
                  </div>
                )}
                {m.links && (
                  <div className="mt-2 space-y-1 w-full">
                    {m.links.map((link, idx) => (
                      link.web && (
                        <a key={idx} href={link.web.uri} target="_blank" rel="noopener noreferrer" className="block text-[10px] text-indigo-400 hover:underline truncate">
                          {link.web.title || link.web.uri}
                        </a>
                      )
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none flex gap-1">
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-900 border-t border-white/10">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t.askAI}
                className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button 
                onClick={handleSend}
                disabled={loading}
                className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 disabled:opacity-50 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
              </button>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-indigo-600/40 hover:scale-110 transition-all active:scale-95"
      >
        {isOpen ? (
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
        ) : (
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
        )}
      </button>
    </div>
  );
};

export default AIAssistant;
