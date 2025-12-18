
import React, { useState, useEffect, useRef } from 'react';
import { Message } from '../types';
import { INTERVIEW_QUESTIONS } from '../constants';

interface ChatProps {
  userName: string;
  onComplete: (messages: Message[]) => void;
}

const Chat: React.FC<ChatProps> = ({ userName, onComplete }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    // Initial welcome
    const welcome = async () => {
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 1200));
      setMessages([{
        id: '1',
        role: 'ai',
        text: `Hello ${userName}. I'm your Compass Mentor. Today we aren't looking for quick answers, but for deep clarity. Let's start.`
      }]);
      setIsTyping(false);
      
      await new Promise(r => setTimeout(r, 800));
      askQuestion(0);
    };
    welcome();
  }, []);

  const askQuestion = async (index: number) => {
    setIsTyping(true);
    await new Promise(r => setTimeout(r, 1500));
    const question = INTERVIEW_QUESTIONS[index];
    setMessages(prev => [...prev, {
      id: Math.random().toString(),
      role: 'ai',
      text: question.question
    }]);
    setIsTyping(false);
  };

  const handleSend = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMsg: Message = { id: Math.random().toString(), role: 'user', text: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');

    if (currentIndex < INTERVIEW_QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
      askQuestion(currentIndex + 1);
    } else {
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 1500));
      setMessages(prev => [...prev, {
        id: 'end',
        role: 'ai',
        text: "Thank you for your honesty. I have enough information to map your trajectory. One moment while I synthesize."
      }]);
      setIsTyping(false);
      await new Promise(r => setTimeout(r, 2000));
      onComplete([...messages, userMsg]);
    }
  };

  return (
    <div className="flex flex-col h-[75vh] md:h-[80vh] max-w-2xl mx-auto glass rounded-[2rem] overflow-hidden border-white/5 shadow-2xl animate-in fade-in zoom-in-95 duration-500">
      
      {/* Header / Progress Indicator */}
      <div className="p-6 border-b border-white/5 bg-white/5 backdrop-blur-md">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
             <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
             <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold">
               {INTERVIEW_QUESTIONS[currentIndex].stage}
             </span>
          </div>
          <span className="text-[10px] text-slate-500 font-medium">Stage {currentIndex + 1} of {INTERVIEW_QUESTIONS.length}</span>
        </div>
        <div className="flex space-x-1">
          {INTERVIEW_QUESTIONS.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 flex-grow rounded-full transition-all duration-700 ${i <= currentIndex ? 'bg-blue-400' : 'bg-white/10'}`}
            />
          ))}
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-grow overflow-y-auto p-6 space-y-6 scroll-smooth">
        {messages.map((m) => (
          <div 
            key={m.id} 
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
          >
            <div className={`max-w-[85%] px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${
              m.role === 'user' 
              ? 'bg-white text-black font-medium rounded-tr-none shadow-lg' 
              : 'bg-white/5 text-slate-300 font-light rounded-tl-none border border-white/5'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/5 px-5 py-4 rounded-2xl rounded-tl-none border border-white/5">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 bg-blue-400/50 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-400/50 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-1.5 h-1.5 bg-blue-400/50 rounded-full animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/5 border-t border-white/5">
        <div className="relative flex items-center">
          <input 
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSend()}
            placeholder="Type your reflection..."
            className="w-full bg-[#0a0b10]/50 border border-white/10 rounded-xl pl-5 pr-14 py-4 focus:border-blue-400/30 outline-none transition-all text-sm placeholder:text-slate-600"
            disabled={isTyping}
          />
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className="absolute right-2 p-2.5 bg-white text-black rounded-lg hover:bg-blue-50 transition-all disabled:opacity-20 disabled:grayscale"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
        <p className="text-[9px] text-center mt-3 text-slate-600 uppercase tracking-widest font-medium">
          Honest reflection leads to deeper clarity
        </p>
      </div>
    </div>
  );
};

export default Chat;
