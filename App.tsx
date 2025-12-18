
import React, { useState, useEffect } from 'react';
import { AppStage, UserData, Message, PersonalityProfile, Direction } from './types';
import Landing from './components/Landing';
import Onboarding from './components/Onboarding';
import Chat from './components/Chat';
import Analysis from './components/Analysis';
import Results from './components/Results';
import Philosophy from './components/Philosophy';
import Methodology from './components/Methodology';
import Pricing from './components/Pricing';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>('landing');
  const [userData, setUserData] = useState<UserData | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [profile, setProfile] = useState<PersonalityProfile | null>(null);
  const [directions, setDirections] = useState<Direction[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  useEffect(() => {
    scrollToTop();
    setIsMenuOpen(false);
  }, [stage]);

  const handleOnboardingComplete = (data: UserData) => {
    setUserData(data);
    setStage('chat');
  };

  const handleInterviewComplete = (interviewMessages: Message[]) => {
    setMessages(interviewMessages);
    setStage('analysis');
  };

  const handleAnalysisComplete = (p: PersonalityProfile, d: Direction[]) => {
    setProfile(p);
    setDirections(d);
    setStage('results');
  };

  const NavLink = ({ target, label }: { target: AppStage, label: string }) => (
    <button 
      onClick={() => setStage(target)}
      className={`text-xs tracking-widest uppercase transition-colors ${stage === target ? 'text-blue-400 font-bold' : 'text-slate-400 hover:text-white'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-5 bg-[#0a0b10]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button onClick={() => setStage('landing')} className="flex items-center space-x-2 group">
            <div className="w-7 h-7 rounded-full border border-blue-400 flex items-center justify-center transition-transform group-hover:rotate-45">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
            </div>
            <span className="font-bold tracking-[0.2em] text-sm">FUTURE COMPASS</span>
          </button>
          
          <div className="hidden md:flex space-x-8 items-center">
            <NavLink target="philosophy" label="Philosophy" />
            <NavLink target="methodology" label="Methodology" />
            <NavLink target="pricing" label="Access" />
            <button 
              onClick={() => setStage('onboarding')}
              className="px-5 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-all"
            >
              Start Session
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#0a0b10] border-b border-white/5 p-6 flex flex-col space-y-6 animate-in fade-in slide-in-from-top-4">
            <button onClick={() => setStage('philosophy')} className="text-left text-lg">Philosophy</button>
            <button onClick={() => setStage('methodology')} className="text-left text-lg">Methodology</button>
            <button onClick={() => setStage('pricing')} className="text-left text-lg">Pricing</button>
            <button onClick={() => setStage('onboarding')} className="bg-white text-black py-4 rounded-xl font-bold uppercase tracking-widest">Start Session</button>
          </div>
        )}
      </nav>

      <main className="max-w-5xl mx-auto px-4 pt-32 pb-20">
        {stage === 'landing' && <Landing onStart={() => setStage('onboarding')} />}
        {stage === 'onboarding' && <Onboarding onComplete={handleOnboardingComplete} />}
        {stage === 'chat' && <Chat onComplete={handleInterviewComplete} userName={userData?.name || 'Explorer'} />}
        {stage === 'analysis' && <Analysis userData={userData!} messages={messages} onComplete={handleAnalysisComplete} />}
        {stage === 'results' && <Results profile={profile!} directions={directions} />}
        {stage === 'philosophy' && <Philosophy onStart={() => setStage('onboarding')} />}
        {stage === 'methodology' && <Methodology onStart={() => setStage('onboarding')} />}
        {stage === 'pricing' && <Pricing onStart={() => setStage('onboarding')} />}
      </main>

      <footer className="border-t border-white/5 bg-black/20 pt-20 pb-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-5 h-5 rounded-full border border-blue-400 flex items-center justify-center">
                <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
              </div>
              <span className="font-bold tracking-widest text-xs">FUTURE COMPASS</span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed">
              Premium AI-powered mentor platform for students, founders, and growth-seekers.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Platform</h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li><button onClick={() => setStage('methodology')} className="hover:text-white transition-colors">How it Works</button></li>
              <li><button onClick={() => setStage('pricing')} className="hover:text-white transition-colors">Pricing</button></li>
              <li><button className="hover:text-white transition-colors">Mentor Insights</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Philosophy</h4>
            <ul className="space-y-2 text-xs text-slate-500">
              <li><button onClick={() => setStage('philosophy')} className="hover:text-white transition-colors">Our Values</button></li>
              <li><button className="hover:text-white transition-colors">Privacy First</button></li>
              <li><button className="hover:text-white transition-colors">Logical Growth</button></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Access</h4>
            <button 
              onClick={() => setStage('onboarding')}
              className="w-full py-3 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              Start Free Session
            </button>
          </div>
        </div>
        <div className="mt-20 text-center text-[10px] text-slate-700 tracking-[0.5em] uppercase">
          &copy; 2025 Future Compass | Designed for clarity
        </div>
      </footer>
    </div>
  );
};

export default App;
