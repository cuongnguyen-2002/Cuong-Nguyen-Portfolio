import { useState, useEffect, useRef } from 'react';
import { Play, Download, Terminal, Settings, CheckCircle2, ChevronRight, RefreshCw } from 'lucide-react';
import { Project } from '../types';

interface ConsoleProps {
  activeProject: Project;
  language: 'vi' | 'en';
}

export default function GamedevConsole({ activeProject, language }: ConsoleProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [isCompiling, setIsCompiling] = useState(false);
  const [compileType, setCompileType] = useState<'WebGL' | 'Android' | null>(null);
  const [progress, setProgress] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of logs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const startCompilation = (type: 'WebGL' | 'Android') => {
    if (isCompiling) return;
    setIsCompiling(true);
    setCompileType(type);
    setProgress(0);
    setIsSuccess(false);
    
    const projectTitle = activeProject.title.toUpperCase();
    
    const lines = [
      `[UNITY BUILD SYSTEM] Initializing pipeline for target: ${type.toUpperCase()}`,
      `[UNITY BUILD SYSTEM] Selected Project: ${projectTitle}`,
      `[COMPILER] Fetching source tree from main workspace...`,
      `[COMPILER] Target Scripting Backend: IL2CPP (C++ Compilation)`,
      `[COMPILER] Stripping engine code for optimized overhead...`,
      `[ASSETS] Compacting high-resolution sprites under ASTC 6x6 compression...`,
      `[ASSETS] Slicing client layouts: UI Toolkit configuration read from registry...`,
      `[WEB3] Verifying Wallet Connection hooks & REST API endpoints...`,
      `[NETWORKING] Bootstrapping real-time WebSocket packet routes...`,
      `[OPTIMIZER] Initializing object pool indexes for 60 FPS runtime overhead...`,
      `[COMPILER] Compiling assemblies into virtual machine instructions (WASM)...`,
      `[COMPILER] Running dead code elimination & tree-shaking passes...`,
      `[OPTIMIZER] Running lazy scene loading split parameters...`,
      `[PACKAGER] Bundling binary blobs and content assets...`,
      `[SIGNING] Signing application package with Cuong Nguyen's workspace signature...`,
      `[SUCCESS] Compilation complete. Target file committed to local storage index.`
    ];

    setLogs([`$ run-build --project=${activeProject.id} --platform=${type.toLowerCase()}`]);

    let logIndex = 0;
    const interval = setInterval(() => {
      if (logIndex < lines.length) {
        setLogs(prev => [...prev, lines[logIndex]]);
        logIndex++;
        setProgress(prev => Math.min(Math.floor((logIndex / lines.length) * 100), 98));
      } else {
        clearInterval(interval);
        setProgress(100);
        setIsSuccess(true);
        setIsCompiling(false);
        setLogs(prev => [...prev, `[STATUS] Done! Artifact ready for deployment (${activeProject.downloadSize}).`]);
      }
    }, 450);
  };

  return (
    <div id="gamedev-console" className="w-full bg-zinc-950/90 border border-zinc-800 rounded-lg overflow-hidden font-mono text-xs shadow-2xl relative">
      {/* Header Bar */}
      <div className="bg-zinc-900 px-4 py-2 flex items-center justify-between border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyber-teal" />
          <span className="text-zinc-300 text-[11px] uppercase tracking-wider font-semibold font-display">
            {language === 'vi' ? 'Bộ Biên Dịch Dự Án - Unity Build Desk v2.4' : 'Unity Project Build Desk v2.4'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500/80 animate-pulse"></span>
          <span className="w-2 h-2 rounded-full bg-yellow-500/80"></span>
          <span className="w-2 h-2 rounded-full bg-green-500/80"></span>
        </div>
      </div>

      {/* Target Game Specs Banner */}
      <div className="bg-zinc-900/50 p-3 border-b border-zinc-800/60 grid grid-cols-2 lg:grid-cols-4 gap-4 text-[10px] text-zinc-400">
        <div>
          <span className="text-zinc-600 block uppercase font-bold text-[9px] tracking-wider">PROJECT</span>
          <span className="text-zinc-200 font-semibold text-xs leading-5">{activeProject.title}</span>
        </div>
        <div>
          <span className="text-zinc-600 block uppercase font-bold text-[9px] tracking-wider">ENGINE TARGET</span>
          <span className="text-zinc-200 font-semibold text-xs leading-5">Unity 2022.3 LTS</span>
        </div>
        <div>
          <span className="text-zinc-600 block uppercase font-bold text-[9px] tracking-wider">GRAPHICS API</span>
          <span className="text-cyan-400 font-semibold text-xs leading-5">WebGL 2.0 / Vulkan</span>
        </div>
        <div>
          <span className="text-zinc-600 block uppercase font-bold text-[9px] tracking-wider">ARTIFACT WEIGHT</span>
          <span className="text-cyber-teal font-semibold text-xs leading-5">{activeProject.downloadSize}</span>
        </div>
      </div>

      {/* Compiler Action Desk */}
      <div className="p-4 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-zinc-900/20 border-b border-zinc-800/40">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => startCompilation('WebGL')}
            disabled={isCompiling}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-semibold tracking-wide transition-all ${
              isCompiling
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                : 'bg-teal-500/10 text-cyber-teal hover:bg-teal-500/20 border border-teal-500/20 active:scale-95'
            }`}
          >
            <Play className="w-3 h-3" />
            {language === 'vi' ? 'BIÊN DỊCH WEBGL BUILD' : 'COMPILE WEBGL BUILD'}
          </button>
          
          <button
            onClick={() => startCompilation('Android')}
            disabled={isCompiling}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-[11px] font-semibold tracking-wide transition-all ${
              isCompiling
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                : 'bg-cyan-500/10 text-cyber-cyan hover:bg-cyber-cyan/20 border border-cyan-500/20 active:scale-95'
            }`}
          >
            <Settings className="w-3 h-3" />
            {language === 'vi' ? 'ĐÓNG GÓI ANDROID APK' : 'BUILD ANDROID APK'}
          </button>
        </div>

        <div className="w-full md:w-48">
          <div className="flex items-center justify-between text-[10px] text-zinc-500 mb-1">
            <span>{isCompiling ? (language === 'vi' ? 'Đang biên dịch...' : 'Compiling...') : (language === 'vi' ? 'Tiến trình rỗi' : 'Engine Idle')}</span>
            <span className="text-zinc-300 font-bold">{progress}%</span>
          </div>
          <div className="w-full bg-zinc-800 h-1.5 rounded overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                compileType === 'WebGL' ? 'bg-cyber-teal' : 'bg-cyber-cyan'
              }`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Terminal Screen output */}
      <div 
        ref={scrollRef}
        className="h-48 p-4 bg-zinc-950/95 overflow-y-auto leading-relaxed text-zinc-400 scroll-smooth select-text"
      >
        {logs.length === 0 ? (
          <div className="text-zinc-600 italic h-full flex flex-col justify-center items-center gap-1.5">
            <Terminal className="w-5 h-5 text-zinc-700" />
            <span>
              {language === 'vi' 
                ? 'Chọn một phương thức biên dịch ở trên để xuất bản mã nguồn.' 
                : 'Select a build configuration above to compile and run scripts.'}
            </span>
          </div>
        ) : (
          logs.map((log, idx) => {
            let textColor = 'text-zinc-400';
            if (log.startsWith('$')) textColor = 'text-zinc-200 font-bold';
            else if (log.includes('[SUCCESS]')) textColor = 'text-green-400 font-semibold';
            else if (log.includes('[STATUS]')) textColor = 'text-cyber-cyan font-bold';
            else if (log.includes('[ASSETS]')) textColor = 'text-purple-400';
            else if (log.includes('[WEB3]')) textColor = 'text-amber-400';
            
            return (
              <div key={idx} className={`flex items-start gap-1 py-0.5 ${textColor}`}>
                <ChevronRight className="w-3.5 h-3.5 text-zinc-600 mt-0.5 shrink-0" />
                <span className="break-all whitespace-pre-wrap">{log}</span>
              </div>
            );
          })
        )}
        {isCompiling && (
          <div className="flex items-center gap-1.5 text-cyber-teal font-medium mt-1 animate-pulse">
            <RefreshCw className="w-3 h-3 animate-spin" />
            <span>Compiling in progress...</span>
          </div>
        )}
      </div>

      {/* Simulated physical Download File overlay on compilation success */}
      {isSuccess && (
        <div className="bg-zinc-900 border-t border-zinc-800 p-4 flex flex-col sm:flex-row items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
            <div>
              <span className="text-zinc-200 text-[11px] font-semibold block leading-tight">
                {language === 'vi' ? 'Biên dịch hoàn tất thành công!' : 'Compilation Completed Successfully!'}
              </span>
              <span className="text-zinc-500 text-[10px]">
                {language === 'vi' 
                  ? `Xuất bản tệp tin: ${activeProject.id}_build_${compileType?.toLowerCase()}.${compileType === 'WebGL' ? 'zip' : 'apk'}`
                  : `Exported: ${activeProject.id}_build_${compileType?.toLowerCase()}.${compileType === 'WebGL' ? 'zip' : 'apk'}`}
              </span>
            </div>
          </div>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              alert(
                language === 'vi'
                  ? `Đang giả lập tải xuống file thực tế (${activeProject.downloadSize}) cho dự án ${activeProject.title}! Để dự án tối ưu dung lượng, tệp tin đang được giải nén.`
                  : `Simulating high-speed asset download of ${activeProject.title} ${compileType} Package (${activeProject.downloadSize})!`
              );
            }}
            className="flex items-center gap-1.5 bg-cyber-teal hover:bg-teal-500 text-zinc-950 font-semibold px-4 py-1.5 rounded text-[11px] transition-all whitespace-nowrap active:scale-95"
          >
            <Download className="w-3.5 h-3.5" />
            {language === 'vi' ? 'TẢI TỆP TIN XUỐNG' : 'DOWNLOAD COMPILED BUILD'}
          </a>
        </div>
      )}
    </div>
  );
}
