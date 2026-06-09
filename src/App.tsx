import { useState } from 'react';
import ThreeCanvas from './components/ThreeCanvas';
import InteractiveResume from './components/InteractiveResume';

export default function App() {
  const [language, setLanguage] = useState<'vi' | 'en'>('vi');

  return (
    <div className="relative min-h-screen text-zinc-100 flex flex-col justify-between selection:bg-teal-500/30 selection:text-white">
      {/* 3D Interactive WebGL Nodes Constellation Background */}
      <ThreeCanvas />

      {/* Main Interactive Resume Content Grid */}
      <div className="flex-grow flex items-center justify-center py-4">
        <InteractiveResume language={language} setLanguage={setLanguage} />
      </div>

      {/* Modern Minimalist Footer */}
      <footer className="w-full text-center py-6 px-4 border-t border-zinc-900 bg-zinc-950/80 backdrop-blur-md text-[10px] text-zinc-650 font-mono tracking-wider space-y-1 no-print">
        <div>
          {language === 'vi' 
            ? '© 2026 Cuong Nguyen. Đồng bộ hóa với Unity WebGL & React.' 
            : '© 2026 Cuong Nguyen. Synchronized via Unity WebGL & React.'}
        </div>
        <div className="text-zinc-600">
          {language === 'vi'
            ? 'Hồ sơ chuyên nghiệp của kỹ sư phát triển Blockchain / WebGL Games.'
            : 'Professional profile catalog of Blockchain & WebGL Gameplay Specialists.'}
        </div>
      </footer>
    </div>
  );
}
