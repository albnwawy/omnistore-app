
import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage, Blob } from '@google/genai';
import { Language, Product } from '../types';
import { TRANSLATIONS, PRODUCTS } from '../constants';

// Added missing interface for component props
interface AIAssistantProps {
  lang: Language;
  onSelectProduct: (product: Product) => void;
}

const AIAssistant = ({ lang, onSelectProduct }: AIAssistantProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string; products?: Product[]; links?: any[] }[]>([]);
  const [loading, setLoading] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  
  const scrollRef = useRef<HTMLDivElement>(null);
  const liveSessionRef = useRef<any>(null);
  const t = TRANSLATIONS[lang];

  // Audio Context Refs
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef(new Set<AudioBufferSourceNode>());

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  // LIVE API UTILS
  function decode(base64: string) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  function encode(bytes: Uint8Array) {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  }

  const createBlob = (data: Float32Array): Blob => {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) { int16[i] = data[i] * 32768; }
    return {
      data: encode(new Uint8Array(int16.buffer)),
      mimeType: 'audio/pcm;rate=16000',
    };
  };

  const startLiveCall = async () => {
    setIsConnecting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
          onopen: () => {
            setIsConnecting(false);
            setIsLiveActive(true);
            const source = inputAudioContextRef.current!.createMediaStreamSource(stream);
            const scriptProcessor = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputAudioContextRef.current!.destination);
            (window as any).omniScriptProcessor = scriptProcessor; 
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && outputAudioContextRef.current) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContextRef.current.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContextRef.current, 24000, 1);
              const source = outputAudioContextRef.current.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputAudioContextRef.current.destination);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
              source.onended = () => sourcesRef.current.delete(source);
            }
            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onclose: () => endLiveCall(),
          onerror: (e) => { console.error(e); endLiveCall(); }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: lang === 'ar' ? 'Puck' : 'Zephyr' } } },
          systemInstruction: `You are OmniStore Support. Speak friendly in ${lang === 'en' ? 'English' : 'Arabic'}. Catalog: ${PRODUCTS.map(p => p.name.en).join(', ')}`
        }
      });
      liveSessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setIsConnecting(false);
    }
  };

  const endLiveCall = () => {
    if (liveSessionRef.current) liveSessionRef.current.close();
    if ((window as any).omniScriptProcessor) (window as any).omniScriptProcessor.disconnect();
    sourcesRef.current.forEach(s => s.stop());
    setIsLiveActive(false);
    setIsConnecting(false);
  };

  const handleSend = async () => {
    if (!query.trim() || loading) return;
    const userMsg = query;
    setQuery('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `You are OmniStore's expert Assistant. Help customers find products. Respond in ${lang === 'en' ? 'English' : 'Arabic'}. Catalog: ${PRODUCTS.map(p => p.name.en).join(', ')}`,
          tools: [{ googleSearch: {} }]
        },
      });
      const aiText = response.text || "";
      const suggestedProducts = PRODUCTS.filter(p => aiText.toLowerCase().includes(p.name.en.toLowerCase()));
      // Fix: Extract grounding chunks to comply with Search Grounding requirements
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      setMessages(prev => [...prev, { 
        role: 'ai', 
        text: aiText, 
        products: suggestedProducts.length > 0 ? suggestedProducts : undefined,
        links: groundingChunks 
      }]);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  return (
    <div className={`fixed bottom-4 md:bottom-6 ${lang === 'ar' ? 'left-4 md:left-6' : 'right-4 md:right-6'} z-[150] flex flex-col items-end`}>
      {isOpen && (
        <div className="mb-4 w-[calc(100vw-2rem)] sm:w-80 md:w-96 h-[450px] md:h-[500px] bg-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-300">
          <div className="p-4 bg-primary flex justify-between items-center">
            <h3 className="text-white font-bold flex items-center gap-2 text-sm md:text-base">
              <span className={`w-2 h-2 rounded-full ${isLiveActive ? 'bg-red-500 animate-pulse' : 'bg-green-400'}`}></span>
              {isLiveActive ? t.callActive : t.aiAssistant}
            </h3>
            <div className="flex items-center gap-2">
               {!isLiveActive && !isConnecting && (
                 <button onClick={startLiveCall} className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                 </button>
               )}
               <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-900/50">
            {isConnecting ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="text-white font-bold animate-pulse">{t.connecting}</p>
              </div>
            ) : isLiveActive ? (
              <div className="flex flex-col items-center justify-center h-full space-y-8 animate-in zoom-in duration-500">
                <div className="relative">
                  <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center animate-pulse">
                     <div className="w-24 h-24 bg-primary/40 rounded-full flex items-center justify-center animate-ping"></div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-20a3 3 0 013 3v10a3 3 0 01-6 0V5a3 3 0 013-3z"/></svg>
                  </div>
                </div>
                <p className="text-slate-400 text-sm font-bold text-center px-8">{lang === 'ar' ? 'المساعد يسمعك الآن... تحدث بوضوح' : 'Assistant is listening... speak clearly'}</p>
                <button onClick={endLiveCall} className="px-8 py-3 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition-all shadow-xl shadow-red-600/20 active:scale-95">
                  {t.endCall}
                </button>
              </div>
            ) : (
              <>
                <div className="bg-primary/20 p-3 rounded-2xl rounded-tl-none text-slate-200 text-xs md:text-sm max-w-[85%]">
                  {t.aiGreeting}
                </div>
                {messages.map((m, i) => (
                  <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-3 rounded-2xl text-xs md:text-sm max-w-[85%] ${m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white/5 text-slate-200 border border-white/10 rounded-tl-none'}`}>
                      {m.text}
                      {/* Fix: Render grounding links to comply with Gemini API Search Grounding requirements */}
                      {m.links && (
                        <div className="mt-2 pt-2 border-t border-white/10 space-y-1">
                          {m.links.map((link, lIdx) => (
                            link.web && (
                              <a 
                                key={lIdx} 
                                href={link.web.uri} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className="block text-[10px] text-primary hover:underline truncate"
                              >
                                {link.web.title || link.web.uri}
                              </a>
                            )
                          ))}
                        </div>
                      )}
                    </div>
                    {m.products && (
                      <div className="flex gap-2 overflow-x-auto py-2 w-full">
                        {m.products.map(p => (
                          <div key={p.id} onClick={() => onSelectProduct(p)} className="min-w-[120px] bg-white/5 p-2 rounded-xl cursor-pointer hover:bg-white/10 transition-all border border-white/5">
                            <img src={p.imageUrl} className="w-full h-16 object-cover rounded-lg mb-1" alt="" />
                            <p className="text-[10px] text-white font-bold truncate">{p.name[lang]}</p>
                            <p className="text-[10px] text-primary font-black">{(p.price || 0).toLocaleString()} {t.iqDinar}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start"><div className="bg-white/5 p-3 rounded-2xl rounded-tl-none flex gap-1"><div className="w-1 h-1 bg-primary rounded-full animate-bounce"></div><div className="w-1 h-1 bg-primary rounded-full animate-bounce delay-75"></div><div className="w-1 h-1 bg-primary rounded-full animate-bounce delay-150"></div></div></div>
                )}
              </>
            )}
          </div>

          {!isLiveActive && !isConnecting && (
            <div className="p-4 bg-slate-900 border-t border-white/10">
              <div className="flex gap-2">
                <input 
                  type="text" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={t.askAI} className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-2 text-white text-xs md:text-sm outline-none"
                />
                <button onClick={handleSend} disabled={loading} className="p-2 bg-primary text-white rounded-xl hover:bg-opacity-90 disabled:opacity-50 transition-all">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <button onClick={() => setIsOpen(!isOpen)} className="w-12 h-12 md:w-14 md:h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 hover:scale-110 transition-all active:scale-95">
        {isOpen ? (
          <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
        ) : (
          <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
        )}
      </button>
    </div>
  );
};

export default AIAssistant;
