import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

export default function QuranAI() {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: 'আসসালামু আলাইকুম! আমি আপনার কুরআন শিক্ষা সহকারী। আপনি কুরআন, তাজবীদ বা ইসলাম সম্পর্কে যেকোনো প্রশ্ন করতে পারেন।' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction: "You are a helpful and respectful Quran and Islamic education assistant. You speak primarily in Bengali. Your goal is to help users learn the Quran, understand Tajweed rules, and provide accurate Islamic information based on authentic sources. Always maintain a polite and encouraging tone.",
        },
      });

      const aiResponse = response.text || 'দুঃখিত, আমি উত্তরটি খুঁজে পাচ্ছি না।';
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'দুঃখিত, একটি ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 h-[calc(100vh-160px)] flex flex-col">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-emerald-900 flex items-center">
            এআই টিউটর <Sparkles className="ml-2 text-emerald-500" size={24} />
          </h1>
          <p className="text-emerald-700/70">আপনার কুরআন শিক্ষা বিষয়ক যেকোনো প্রশ্ন করুন</p>
        </div>
      </div>

      <div className="flex-grow bg-white border border-emerald-100 rounded-3xl shadow-sm overflow-hidden flex flex-col">
        {/* Chat Messages */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-emerald-600 text-white' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
                </div>
                <div className={`p-4 rounded-3xl ${
                  msg.role === 'user' 
                    ? 'bg-emerald-600 text-white rounded-tr-none' 
                    : 'bg-emerald-50 text-emerald-900 rounded-tl-none border border-emerald-100'
                }`}>
                  <div className="markdown-body prose prose-emerald max-w-none">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div className="p-4 bg-emerald-50 rounded-3xl rounded-tl-none border border-emerald-100">
                  <Loader2 className="animate-spin text-emerald-600" size={20} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-emerald-50/50 border-t border-emerald-100">
          <div className="relative">
            <input
              type="text"
              placeholder="আপনার প্রশ্নটি এখানে লিখুন..."
              className="w-full pl-6 pr-14 py-4 bg-white border border-emerald-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-emerald-600 text-white rounded-xl flex items-center justify-center hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-all"
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-[10px] text-center text-emerald-400 mt-2">
            এআই ভুল তথ্য দিতে পারে। গুরুত্বপূর্ণ বিষয়ে আলেমদের পরামর্শ নিন।
          </p>
        </div>
      </div>
    </div>
  );
}
