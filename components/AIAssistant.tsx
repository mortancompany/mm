
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, Loader2, MessageCircle, Diamond } from 'lucide-react';
import { ChatMessage } from '../types';
import { chatWithAssistant } from '../services/geminiService';

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Merhaba! Eren Durmuş Kuyumculuk VIP asistanınıza hoş geldiniz. Size nasıl yardımcı olabilirim?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const result = await chatWithAssistant([], input);

    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: result.text,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);
    }, 800);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 bg-gradient-to-br from-gold-600 to-gold-400 text-white p-5 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Sparkles className="h-6 w-6" />
      </button>

      <div 
        className={`fixed z-50 bottom-6 right-6 w-[420px] max-w-[calc(100vw-2rem)] h-[650px] max-h-[calc(100vh-4rem)] bg-white rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.15)] flex flex-col transition-all duration-500 transform border border-gray-100 ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-10 pointer-events-none'}`}
      >
        {/* Header */}
        <div className="bg-white text-charcoal p-10 rounded-t-[3rem] flex justify-between items-center shrink-0 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gold-500 rounded-2xl shadow-lg">
              <Diamond className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-xl tracking-tight">VIP Danışman</h3>
              <p className="text-[10px] text-gold-600 uppercase tracking-widest font-black">7/24 Aktif Hizmet</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-charcoal p-3 hover:bg-gray-100 rounded-2xl transition-all">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-gray-50/50 scrollbar-hide">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-6 rounded-[2rem] text-sm leading-relaxed ${msg.role === 'user' ? 'bg-gray-900 text-white rounded-br-none shadow-lg' : 'bg-white text-gray-700 border border-gray-100 rounded-bl-none shadow-sm'}`}>
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-3">
                <Loader2 className="h-5 w-5 animate-spin text-gold-500" />
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Danışman Yazıyor...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-10 border-t border-gray-100 bg-white rounded-b-[3rem] shrink-0">
          <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-2xl border border-gray-200 focus-within:border-gold-500 transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Mesajınızı buraya bırakın..."
              className="flex-1 bg-transparent border-none px-4 py-3 text-sm text-charcoal focus:outline-none"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-gold-500 hover:bg-gold-600 text-white p-4 rounded-xl transition-all shadow-md"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIAssistant;
