import { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Radio, Cpu, RefreshCw, Zap } from 'lucide-react';

interface GameCardProps {
  project: any;
  projectVi: any;
  language: 'vi' | 'en';
  key?: string | number;
}

export default function GameCard({ project, projectVi, language }: GameCardProps) {
  const [hovered, setHovered] = useState(false);
  const currentProject = language === 'vi' ? projectVi : project;

  // Modern procedural monochrome vector starlinks for each game
  const renderCardArt = () => {
    switch (project.id) {
      case 'trumpprison':
        return (
          <svg className="w-full h-full text-white/5" viewBox="0 0 100 40" fill="none" stroke="currentColor">
            <line x1="10" y1="0" x2="10" y2="40" strokeWidth="0.3" stroke="rgba(255,255,255,0.15)" />
            <line x1="25" y1="0" x2="25" y2="40" strokeWidth="0.3" stroke="rgba(255,255,255,0.15)" />
            <line x1="40" y1="0" x2="40" y2="40" strokeWidth="0.3" stroke="rgba(255,255,255,0.15)" />
            <line x1="55" y1="0" x2="55" y2="40" strokeWidth="0.3" stroke="rgba(255,255,255,0.15)" />
            <line x1="70" y1="0" x2="70" y2="40" strokeWidth="0.3" stroke="rgba(255,255,255,0.15)" strokeDasharray="1 1" />
            <line x1="85" y1="0" x2="85" y2="40" strokeWidth="0.3" stroke="rgba(255,255,255,0.15)" />
            <rect x="30" y="8" width="40" height="24" rx="2" stroke="#ffffff" strokeWidth="0.8" className="animate-pulse" />
            <text x="50" y="22" fill="#ffffff" fontSize="4.5" fontFamily="monospace" textAnchor="middle" letterSpacing="0.5">SECURE_NODE</text>
            <circle cx="50" cy="15" r="1.5" fill="#ffffff" />
          </svg>
        );
      case 'pricechaser':
        return (
          <svg className="w-full h-full text-white/5" viewBox="0 0 100 40" fill="none" stroke="currentColor">
            <path d="M 0 35 L 40 15 L 60 15 L 100 35" strokeWidth="0.5" stroke="rgba(255,255,255,0.3)" strokeDasharray="2 2" />
            <polygon points="45,12 55,12 58,16 42,16" stroke="#ffffff" strokeWidth="0.8" fill="rgba(255,255,255,0.1)" />
            <line x1="50" y1="0" x2="50" y2="40" strokeWidth="0.2" stroke="rgba(255,255,255,0.1)" />
            <circle cx="50" cy="20" r="8" stroke="#ffffff" strokeWidth="0.3" strokeDasharray="1 1" />
            <text x="50" y="29" fill="#ffffff" fontSize="4.5" fontFamily="monospace" textAnchor="middle">100ms_SYNC</text>
          </svg>
        );
      case 'exodia':
        return (
          <svg className="w-full h-full text-white/5" viewBox="0 0 100 40" fill="none" stroke="currentColor">
            <circle cx="50" cy="20" r="14" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
            <circle cx="50" cy="20" r="10" stroke="#ffffff" strokeWidth="0.5" strokeDasharray="3 1" />
            <polygon points="50,13 54,23 46,23" fill="#ffffff" />
            <circle cx="50" cy="20" r="2" fill="#ffffff" />
            <text x="50" y="38" fill="#ffffff" fontSize="4" fontFamily="monospace" textAnchor="middle">DETERMINISTIC_CORE</text>
          </svg>
        );
      default: // etherforge
        return (
          <svg className="w-full h-full text-white/5" viewBox="0 0 100 40" fill="none" stroke="currentColor">
            <rect x="25" y="10" width="50" height="20" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
            <line x1="30" y1="20" x2="70" y2="20" stroke="#ffffff" strokeWidth="0.8" />
            <circle cx="35" cy="20" r="1.5" fill="#ffffff" />
            <circle cx="65" cy="20" r="1.5" fill="#ffffff" />
            <line x1="50" y1="5" x2="50" y2="35" stroke="rgba(255,255,255,0.15)" strokeWidth="0.3" strokeDasharray="1 1" />
            <text x="50" y="26" fill="#ffffff" fontSize="4.5" fontFamily="monospace" textAnchor="middle">FORMULA_SYS</text>
          </svg>
        );
    }
  };

  // Modern silver/white icons representing game technical systems
  const renderTypeIcon = () => {
    switch (project.id) {
      case 'trumpprison': return <Shield className="w-4 h-4 text-white" />;
      case 'pricechaser': return <Zap className="w-4 h-4 text-white" />;
      case 'exodia': return <Cpu className="w-4 h-4 text-white" />;
      default: return <RefreshCw className="w-4 h-4 text-white" />;
    }
  };

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -5, scale: 1.02, borderColor: "rgba(255,255,255,0.45)", boxShadow: "0 10px 30px rgba(0,0,0,0.6)" }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="group border border-zinc-900 rounded-xl overflow-hidden flex flex-col h-full bg-zinc-950/40 backdrop-blur-sm transition-colors duration-300"
    >
      {/* Dynamic 2D-mesh graphic header */}
      <div className="h-28 bg-zinc-950 relative flex items-center justify-center border-b border-zinc-900 overflow-hidden">
        {/* Wireframe backing */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent)] z-0" />
        <div className="absolute inset-0 flex items-center justify-center opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">
          {renderCardArt()}
        </div>

        {/* Floating game stat nodes */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-zinc-950 border border-zinc-850 px-2.5 py-1 rounded-md text-[9px] font-mono font-bold text-zinc-300">
          {renderTypeIcon()}
          <span>{project.type.toUpperCase()}</span>
        </div>

        <div className="absolute top-3 right-3 bg-zinc-950/80 px-2 py-0.5 border border-zinc-900 rounded text-[8px] font-mono text-zinc-500 uppercase tracking-widest">
          {project.downloadSize}
        </div>
      </div>

      {/* Main Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <h3 className="font-display font-bold text-sm text-white group-hover:text-white transition-colors">
              {currentProject.title}
            </h3>
          </div>
          
          <p className="text-[10px] text-zinc-300 font-mono mb-2.5 leading-relaxed tracking-wide">
            {currentProject.tagline}
          </p>
          
          <p className="text-[11px] text-zinc-400 leading-relaxed line-clamp-3 mb-4">
            {currentProject.description}
          </p>
        </div>

        <div>
          {/* Bullet achievements condensed summary */}
          <div className="border-t border-zinc-900/60 pt-3.5 mb-3.5">
            <span className="text-[9px] text-zinc-500 uppercase font-mono tracking-wider block mb-1">
              {language === 'vi' ? 'VAI TRÒ CHÍNH' : 'CORE ROLE'}
            </span>
            <p className="text-[10.5px] text-zinc-300 font-bold leading-normal">
              {currentProject.role}
            </p>
          </div>

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[9px] font-mono bg-zinc-950 text-zinc-400 border border-zinc-900 px-2 py-0.5 rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
