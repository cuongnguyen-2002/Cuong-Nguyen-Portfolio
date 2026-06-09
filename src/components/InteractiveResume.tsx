import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Briefcase, Cpu, Award, Download, Printer, 
  Mail, Phone, Github, MapPin, Milestone, ExternalLink, 
  Sparkles, Code2, GraduationCap
} from 'lucide-react';

import { 
  PERSONAL_INFO, PROJECTS, PROJECTS_VI, 
  EXPERIENCE, EXPERIENCE_VI, SKILL_CATEGORIES, 
  EDUCATION, EDUCATION_VI, AWARDS, AWARDS_VI 
} from '../data';
import GameCard from './GameCard';

interface ResumeProps {
  language: 'vi' | 'en';
  setLanguage: (lang: 'vi' | 'en') => void;
}

type TabType = 'overview' | 'projects' | 'timeline' | 'skills' | 'downloads';

export default function InteractiveResume({ language, setLanguage }: ResumeProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const info = PERSONAL_INFO;
  const currentProjects = PROJECTS;
  const currentExperience = language === 'vi' ? EXPERIENCE_VI : EXPERIENCE;
  const currentEducation = language === 'vi' ? EDUCATION_VI : EDUCATION;
  const currentAwards = language === 'vi' ? AWARDS_VI : AWARDS;

  // Helper to trigger clean PDF prints
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6 md:py-12 z-10 relative">
      
      {/* 1. Header Hero Panel */}
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-zinc-800/50 pb-8 no-print">
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-white/10 text-white text-[10px] font-mono font-bold px-2.5 py-0.5 rounded tracking-widest uppercase border border-white/20">
              {language === 'vi' ? 'SẴN SÀNG NHẬN VIỆC' : 'OPEN FOR OFFERS'}
            </span>
            <span className="text-zinc-500 font-mono text-[10px]">• 60 FPS WebGL Specialist</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white tracking-tight mb-2">
            {info.name}
          </h1>
          
          <p className="text-sm md:text-base text-zinc-300 font-mono font-medium max-w-xl leading-relaxed">
            {language === 'vi' ? info.title.vi : info.title.en}
          </p>
        </motion.div>

        {/* Action center keys (Language Switch & Exporters) */}
        <motion.div 
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-wrap items-center gap-3.5"
        >
          {/* Language slide toggle - beautifully styled monochrome slider */}
          <div className="relative bg-zinc-950 border border-zinc-800/80 p-1.5 rounded-lg flex gap-1 text-[10px] uppercase tracking-wider font-mono font-bold select-none">
            <button
              onClick={() => setLanguage('vi')}
              className={`relative px-3.5 py-1.5 rounded transition-colors duration-300 z-10 ${
                language === 'vi' ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-150'
              }`}
            >
              {language === 'vi' && (
                <motion.div
                  layoutId="activeLangIndicator"
                  className="absolute inset-0 bg-white rounded-md z-[-1]"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}
              TIẾNG VIỆT
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`relative px-3.5 py-1.5 rounded transition-colors duration-300 z-10 ${
                language === 'en' ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-150'
              }`}
            >
              {language === 'en' && (
                <motion.div
                  layoutId="activeLangIndicator"
                  className="absolute inset-0 bg-white rounded-md z-[-1]"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}
              ENGLISH
            </button>
          </div>

          <motion.button
            whileHover={{ scale: 1.03, borderColor: "rgba(255,255,255,0.8)", color: "#ffffff", backgroundColor: "rgba(10,10,10,0.8)" }}
            whileTap={{ scale: 0.97 }}
            onClick={handlePrint}
            className="flex items-center gap-1.5 bg-zinc-950 text-zinc-300 transition-all border border-zinc-800/80 py-2.5 px-4 rounded-lg text-[11px] font-semibold tracking-wide font-mono hover:text-white cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            {language === 'vi' ? 'XUẤT FILE PDF' : 'EXPORT PDF / PRINT'}
          </motion.button>
        </motion.div>
      </header>

      {/* 2. Responsive Segment Navigation Bar */}
      <nav className="relative flex flex-wrap items-center gap-1 bg-zinc-950/90 p-1.5 border border-zinc-900 rounded-xl mb-10 no-print select-none">
        
        {/* Tab 1: Overview */}
        <button
          onClick={() => setActiveTab('overview')}
          className={`relative flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[11px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 flex-1 min-w-[120px] justify-center z-10 cursor-pointer ${
            activeTab === 'overview' ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          {activeTab === 'overview' && (
            <motion.div
              layoutId="activeTabIndicator"
              className="absolute inset-0 bg-white rounded-lg z-[-1]"
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
            />
          )}
          <User className="w-3.5 h-3.5" />
          <span>{language === 'vi' ? 'HỒ SƠ' : 'OVERVIEW'}</span>
        </button>

        {/* Tab 2: Projects */}
        <button
          onClick={() => setActiveTab('projects')}
          className={`relative flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[11px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 flex-1 min-w-[120px] justify-center z-10 cursor-pointer ${
            activeTab === 'projects' ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          {activeTab === 'projects' && (
            <motion.div
              layoutId="activeTabIndicator"
              className="absolute inset-0 bg-white rounded-lg z-[-1]"
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
            />
          )}
          <Code2 className="w-3.5 h-3.5" />
          <span>{language === 'vi' ? 'DỰ ÁN' : 'ARCADE / PROJECTS'}</span>
        </button>

        {/* Tab 3: Timeline */}
        <button
          onClick={() => setActiveTab('timeline')}
          className={`relative flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[11px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 flex-1 min-w-[120px] justify-center z-10 cursor-pointer ${
            activeTab === 'timeline' ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          {activeTab === 'timeline' && (
            <motion.div
              layoutId="activeTabIndicator"
              className="absolute inset-0 bg-white rounded-lg z-[-1]"
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
            />
          )}
          <Briefcase className="w-3.5 h-3.5" />
          <span>{language === 'vi' ? 'KINH NGHIỆM' : 'WORK TIMELINE'}</span>
        </button>

        {/* Tab 4: Skills */}
        <button
          onClick={() => setActiveTab('skills')}
          className={`relative flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[11px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 flex-1 min-w-[120px] justify-center z-10 cursor-pointer ${
            activeTab === 'skills' ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          {activeTab === 'skills' && (
            <motion.div
              layoutId="activeTabIndicator"
              className="absolute inset-0 bg-white rounded-lg z-[-1]"
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
            />
          )}
          <Cpu className="w-3.5 h-3.5" />
          <span>{language === 'vi' ? 'KỸ NĂNG' : 'SPECS / SKILLS'}</span>
        </button>

        {/* Tab 5: Downloads */}
        <button
          onClick={() => setActiveTab('downloads')}
          className={`relative flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[11px] font-mono font-bold tracking-wider uppercase transition-colors duration-300 flex-1 min-w-[120px] justify-center z-10 cursor-pointer ${
            activeTab === 'downloads' ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          {activeTab === 'downloads' && (
            <motion.div
              layoutId="activeTabIndicator"
              className="absolute inset-0 bg-white rounded-lg z-[-1]"
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
            />
          )}
          <Download className="w-3.5 h-3.5" />
          <span>{language === 'vi' ? 'TẢI XUỐNG' : 'DOWNLOADS'}</span>
        </button>

      </nav>

      {/* 3. Primary Content Engine (Displays Active Tabs with Graceful Cross-Fade Transitions) */}
      <main className="no-print">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
          >
            {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Info Columns */}
            <div className="space-y-6 lg:col-span-1">
              {/* Contact card */}
              <motion.div 
                whileHover={{ y: -3, borderColor: "rgba(255,255,255,0.3)" }}
                className="bg-zinc-950/40 backdrop-blur-sm border border-zinc-900 p-5 rounded-xl space-y-4 transition-colors duration-300"
              >
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-zinc-500 font-mono">
                  {language === 'vi' ? 'THÔNG TIN BẢN THÂN' : 'IDENTITY OVERVIEW'}
                </h3>
                
                <div className="space-y-3 font-mono text-[11.5px] text-zinc-300">
                  <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-white" />
                    <a href={`mailto:${info.email}`} className="hover:text-white transition-colors">{info.email}</a>
                  </motion.div>
                  <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-white" />
                    <a href={`tel:${info.phone}`} className="hover:text-white transition-colors">{info.phone}</a>
                  </motion.div>
                  <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2.5">
                    <Github className="w-4 h-4 text-white" />
                    <a href={info.gitFull} target="_blank" rel="noreferrer" className="hover:text-white flex items-center gap-1 transition-colors">
                      {info.github} <ExternalLink className="w-3 h-3" />
                    </a>
                  </motion.div>
                  <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-white" />
                    <span className="text-zinc-300">Ho Chi Minh City, VN</span>
                  </motion.div>
                </div>
              </motion.div>

              {/* Education section */}
              <motion.div 
                whileHover={{ y: -3, borderColor: "rgba(255,255,255,0.3)" }}
                className="bg-zinc-950/40 backdrop-blur-sm border border-zinc-900 p-5 rounded-xl space-y-4 transition-colors duration-300"
              >
                <div className="flex items-center gap-1.5 text-zinc-400 text-xs">
                  <GraduationCap className="w-4 h-4 text-white" />
                  <h3 className="font-display font-bold uppercase tracking-wider font-mono">
                    {language === 'vi' ? 'HỌC VẤN / TỐT NGHIỆP' : 'ACADEMIC STUDY'}
                  </h3>
                </div>

                <div className="font-display">
                  <h4 className="text-white text-sm font-bold leading-tight">
                    {currentEducation.school}
                  </h4>
                  <p className="text-zinc-400 text-[11px] leading-relaxed mt-1">
                    {currentEducation.major}
                  </p>
                  <p className="text-[10px] text-zinc-300 font-mono mt-1 leading-normal uppercase">
                    GPA: {currentEducation.gpa} • {currentEducation.period}
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Right Summary Grid */}
            <div className="lg:col-span-2 space-y-6">
              {/* Detailed introduction block */}
              <motion.div 
                whileHover={{ borderColor: "rgba(255,255,255,0.15)" }}
                className="bg-zinc-950/25 backdrop-blur-sm border border-zinc-900 p-6 rounded-xl space-y-4 transition-colors duration-300"
              >
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-zinc-500 font-mono">
                  {language === 'vi' ? 'TÓM TẮT CHUYÊN MÔN' : 'PROFESSIONAL SUMMARY'}
                </h3>
                <p className="text-zinc-300 text-[12.5px] leading-relaxed">
                  {language === 'vi' ? info.summary.vi : info.summary.en}
                </p>

                {/* Key performance highlights widgets (Bento visual cards) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-3">
                  <motion.div 
                    whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.04)" }}
                    className="bg-zinc-950 p-4 border border-zinc-900 rounded-lg cursor-default"
                  >
                    <span className="text-[22px] font-display font-extrabold text-white block leading-none">2+</span>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wide font-mono block mt-2">
                      {language === 'vi' ? 'Năm Thực Chiến' : 'Years Experience'}
                    </span>
                  </motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.04)" }}
                    className="bg-zinc-950 p-4 border border-zinc-900 rounded-lg cursor-default"
                  >
                    <span className="text-[22px] font-display font-extrabold text-white block leading-none">4+</span>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wide font-mono block mt-2">
                      {language === 'vi' ? 'Tựa Game Đã Shipped' : 'Shipped Web3 Games'}
                    </span>
                  </motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.04)" }}
                    className="bg-zinc-950 p-4 border border-zinc-900 rounded-lg cursor-default"
                  >
                    <span className="text-[22px] font-display font-extrabold text-white block leading-none">60 FPS</span>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wide font-mono block mt-2">
                      {language === 'vi' ? 'Tối Ưu Hóa WebGL' : 'WebGL Rendering target'}
                    </span>
                  </motion.div>
                </div>
              </motion.div>

              {/* Contest awards */}
              <motion.div 
                whileHover={{ y: -3, borderColor: "rgba(255,255,255,0.3)" }}
                className="bg-zinc-950/40 backdrop-blur-sm border border-zinc-900 p-5 rounded-xl space-y-4 transition-colors duration-300"
              >
                <div className="flex items-center gap-1.5 text-zinc-400 text-xs">
                  <Award className="w-4 h-4 text-white" />
                  <h3 className="font-display font-bold uppercase tracking-wider font-mono">
                    {language === 'vi' ? 'GIẢI THƯỞNG & THÀNH TÍCH' : 'HONORS & COMPETITIONS'}
                  </h3>
                </div>

                <ul className="space-y-3 font-mono text-[11px] text-zinc-400">
                  {currentAwards.map((award, idx) => (
                    <motion.li 
                      whileHover={{ x: 4 }}
                      key={idx} 
                      className="flex items-start gap-2 border-l border-zinc-800 hover:border-white pl-3 py-0.5 transition-colors"
                    >
                      <div className="min-w-[70px] text-white font-bold">{award.year}</div>
                      <div className="text-zinc-300 leading-relaxed font-sans">{award.title}</div>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display font-semibold text-lg text-zinc-100 flex items-center gap-2">
                  <Sparkles className="w-4.5 h-4.5 text-cyber-teal" />
                  {language === 'vi' ? 'Sản Phẩm Game Đã Phát Triển' : 'Developed Game Portfolio'}
                </h2>
                <p className="text-xs text-zinc-500 font-mono mt-0.5">
                  {language === 'vi' 
                    ? 'Danh sách các dự án WebGL và Mobile nổi bật đã phát hành trực tiếp đến người dùng thực.'
                    : 'Notable WebGL and Mobile game titles shipped end-to-end to real active users.'}
                </p>
              </div>
            </div>

            {/* Showcase Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {currentProjects.map((p, idx) => (
                <GameCard
                  key={p.id}
                  project={p}
                  projectVi={PROJECTS_VI[idx]}
                  language={language}
                />
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: WORK HISTORY */}
        {activeTab === 'timeline' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
            <div>
              <h2 className="font-display font-semibold text-lg text-zinc-100 flex items-center gap-2">
                <Milestone className="w-4.5 h-4.5 text-cyber-teal" />
                {language === 'vi' ? 'Tiến Trình Phát Triển Sự Nghiệp' : 'Professional Timeline'}
              </h2>
              <p className="text-xs text-zinc-500 font-mono mt-0.5">
                {language === 'vi' ? 'Hành trình 2 năm tích lũy kinh nghiệm sản xuất thực chiến.' : 'Over 2 years of product delivery with specialized focuses.'}
              </p>
            </div>

            {/* Timeline component mapping */}
            <div className="relative border-l border-zinc-800 md:ml-4 space-y-10 py-2">
              {currentExperience.map((exp, idx) => (
                <div key={idx} className="relative pl-6 md:pl-8 group">
                  {/* Glowing vertical node */}
                  <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-zinc-950 border border-cyber-cyan group-hover:bg-cyber-teal transition-all scale-100 group-hover:scale-125 duration-300 shadow-md shadow-cyber-teal/30" />
                  
                  {/* Card Meta details */}
                  <div className="mb-2">
                    <span className="font-mono text-[9.5px] font-bold text-cyber-teal bg-cyber-teal/5 border border-cyber-teal/10 px-2.5 py-0.5 rounded uppercase tracking-wider">
                      {exp.period}
                    </span>
                    <h3 className="font-display text-sm font-bold text-zinc-100 mt-2.5 flex flex-wrap items-center gap-1.5">
                      <span>{exp.role}</span>
                      <span className="text-zinc-650 font-normal">@</span>
                      <span className="text-cyan-400 font-bold">{exp.company}</span>
                    </h3>
                    <p className="text-[10px] text-zinc-500 font-mono mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-zinc-600" />
                      {exp.location}
                    </p>
                  </div>

                  {/* Bullet achievements */}
                  <ul className="space-y-2 mt-4 text-[11px] text-zinc-400 list-disc list-outside pl-4 leading-relaxed font-sans">
                    {exp.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="hover:text-zinc-200 transition-colors pl-0.5">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SKILLS */}
        {activeTab === 'skills' && (
          <div className="space-y-10">
            <div>
              <h2 className="font-display font-semibold text-lg text-white flex items-center gap-2">
                <Cpu className="w-4.5 h-4.5" />
                {language === 'vi' ? 'Kỹ Năng & Công Nghệ' : 'Skills & Technologies'}
              </h2>
              <p className="text-xs text-zinc-500 font-mono mt-0.5">
                {language === 'vi' ? 'Hệ thống công cụ chuyên ngành và kiến thức nền tảng vững chắc.' : 'Specialized engineering tools and foundational frameworks.'}
              </p>
            </div>

            {/* Grid of skill categorized tags */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <motion.div 
                  whileHover={{ y: -3, borderColor: "rgba(255,255,255,0.25)" }}
                  key={idx} 
                  className="bg-zinc-950/40 backdrop-blur-sm border border-zinc-900/60 p-5 rounded-xl space-y-4 transition-colors duration-300"
                >
                  <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider font-mono border-b border-zinc-900 pb-2 flex justify-between items-center">
                    <span>{cat.title}</span>
                    <span className="text-[9px] text-zinc-600 font-normal">MODULE 0{idx + 1}</span>
                  </h3>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {cat.skills.map((skill) => (
                      <motion.span 
                        key={skill.name} 
                        whileHover={{ scale: 1.05, backgroundColor: "#ffffff", color: "#000000", borderColor: "#ffffff" }}
                        className="text-[11.5px] font-mono bg-zinc-950 text-zinc-400 border border-zinc-900 px-3 py-1.5 rounded-lg transition-colors cursor-default"
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: DOWNLOAD CENTER */}
        {activeTab === 'downloads' && (
          <div className="max-w-xxl mx-auto space-y-8 download-center-interactive">
            <div className="text-center max-w-lg mx-auto space-y-2 mb-8">
              <h2 className="font-display font-semibold text-xl text-white">
                {language === 'vi' ? 'Khu Vực Tải Xuống Tài Nguyên' : 'Dossier Download Hub'}
              </h2>
              <p className="text-xs text-zinc-500 font-mono">
                {language === 'vi' 
                  ? 'Quẹt thẻ để tải xuống các tệp tin lưu hành nội bộ phục vụ phỏng vấn tuyển dụng.'
                  : 'Acquire printable CV packets or complete compiler resources.'}
              </p>
            </div>

            {/* Quick functional download cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* PRINT PDF CARD */}
              <motion.div 
                whileHover={{ y: -4, scale: 1.02, borderColor: "rgba(255,255,255,0.4)" }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="bg-zinc-950/40 backdrop-blur-sm border border-zinc-900 p-5 rounded-xl flex flex-col justify-between h-52 group transition-colors duration-300"
              >
                <div>
                  <div className="w-8 h-8 rounded bg-white/10 text-white flex items-center justify-center mb-4 border border-white/10">
                    <Printer className="w-4 h-4" />
                  </div>
                  <h3 className="text-white text-sm font-display font-semibold group-hover:text-white transition-colors">
                    {language === 'vi' ? 'Tài Liệu CV Thuyết Trình (PDF)' : 'Presentation Dossier (PDF)'}
                  </h3>
                  <p className="text-zinc-500 text-[10.5px] mt-1.5 font-sans leading-relaxed">
                    {language === 'vi' 
                      ? 'Tải biên bản CV được định dạng bản cứng tuyệt đẹp để in ấn hoặc nộp hồ sơ.'
                      : 'Generate highly optimized printer profile documents with standard formatting.'}
                  </p>
                </div>
                <button
                  onClick={handlePrint}
                  className="w-full text-center bg-zinc-950 hover:bg-white hover:text-black hover:border-white text-zinc-300 border border-zinc-900 py-2 rounded-lg font-mono text-[10px] uppercase font-bold tracking-wider mt-4 transition-all duration-300 cursor-pointer"
                >
                  {language === 'vi' ? 'XUẤT BẢN FILE PDF' : 'TRIGGER PDF EXPORT'}
                </button>
              </motion.div>

              {/* OFFLINE MARKDOWN RESUME */}
              <motion.div 
                whileHover={{ y: -4, scale: 1.02, borderColor: "rgba(255,255,255,0.4)" }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="bg-zinc-950/40 backdrop-blur-sm border border-zinc-900 p-5 rounded-xl flex flex-col justify-between h-52 group transition-colors duration-300"
              >
                <div>
                  <div className="w-8 h-8 rounded bg-white/10 text-white flex items-center justify-center mb-4 border border-white/10">
                    <Download className="w-4 h-4" />
                  </div>
                  <h3 className="text-white text-sm font-display font-semibold group-hover:text-white transition-colors">
                    {language === 'vi' ? 'Tệp Markdown (CV.md)' : 'Plain Markdown File (CV.md)'}
                  </h3>
                  <p className="text-zinc-500 text-[10.5px] mt-1.5 font-sans leading-relaxed">
                    {language === 'vi' 
                      ? 'Tải file văn bản thuần chất mã nguồn Markdown để dễ dàng nhập dữ liệu hệ thống.'
                      : 'Download clean Markdown summary parsing perfectly across all ATS profiles.'}
                  </p>
                </div>
                
                <a
                  href={`data:text/markdown;charset=utf-8,${encodeURIComponent(`# Cuong Nguyen\nUnity Developer - Blockchain & WebGL Specialist\n\n- Phone: +84983643439\n- Email: nguyenduccuong.072002@gmail.com\n- Github: github.com/cuongnguyen-2002\n\n## SUMMARY\nUnity Developer with 2+ years experience. Boosted WebGL rendering 30fps to 60fps, minimized load times by 35%.\n\n## SHIPPED TITLES\n- TrumpPrison (WebGL Blockchain)\n- PriceChaser (WebSocket Racing)\n- Exodia (Idle RPG)\n- EtherForge (Crafting game)`)}`}
                  download="CuongNguyen_Gamedev_CV.md"
                  className="w-full text-center bg-zinc-950 hover:bg-white hover:text-black hover:border-white text-zinc-300 border border-zinc-900 py-2 rounded-lg font-mono text-[10px] uppercase font-bold tracking-wider mt-4 transition-all duration-300 cursor-pointer"
                >
                  {language === 'vi' ? 'TẢI FILE MARKDOWN' : 'DOWNLOAD RAW MD'}
                </a>
              </motion.div>

              {/* UNIFIED SOURCE CODE (GITHUB PORTAL) */}
              <motion.div 
                whileHover={{ y: -4, scale: 1.02, borderColor: "rgba(255,255,255,0.4)" }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="bg-zinc-950/40 backdrop-blur-sm border border-zinc-900 p-5 rounded-xl flex flex-col justify-between h-52 group transition-colors duration-300"
              >
                <div>
                  <div className="w-8 h-8 rounded bg-white/10 text-white flex items-center justify-center mb-4 border border-white/10">
                    <Github className="w-4 h-4" />
                  </div>
                  <h3 className="text-white text-sm font-display font-semibold group-hover:text-white transition-colors">
                    {language === 'vi' ? 'Mã Nguồn Cổng Game (Github)' : 'Code Repositories (Github)'}
                  </h3>
                  <p className="text-zinc-500 text-[10.5px] mt-1.5 font-sans leading-relaxed">
                    {language === 'vi' 
                      ? 'Truy cập kho lưu trữ GitHub để kiểm độc mã nguồn các tính năng WebGL/Wallet.'
                      : 'Review clean, modular C# codebases, UI Toolkit models, and real-time sockets.'}
                  </p>
                </div>
                <a
                  href={info.gitFull}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center bg-zinc-950 hover:bg-white hover:text-black hover:border-white text-zinc-300 border border-zinc-900 py-2 rounded-lg font-mono text-[10px] uppercase font-bold tracking-wider mt-4 flex items-center justify-center gap-1 transition-all duration-300 cursor-pointer"
                >
                  {language === 'vi' ? 'GHÉ THĂM GITHUB' : 'VISIT GITHUB INDEX'}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </motion.div>

            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  </main>

      {/* 4. Elegant Offline Print layout sheet (Only visible for raw printing PDF output) */}
      <div className="hidden print:block print-cv-container max-w-4xl mx-auto py-4 bg-white text-zinc-900 select-text leading-tight">
        {/* Header Block */}
        <div className="border-b-2 border-zinc-900 pb-3 mb-4">
          <h1 className="text-2xl font-bold uppercase text-black font-serif leading-none tracking-tight">CUONG NGUYEN</h1>
          <p className="text-xs uppercase tracking-wide text-zinc-700 mt-1 font-sans font-bold">
            Unity Developer — WebGL & Blockchain Games Specialist
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[10px] text-zinc-600 font-mono">
            <span>Phone: +84983643439</span>
            <span>|</span>
            <span>Email: nguyenduccuong.072002@gmail.com</span>
            <span>|</span>
            <span>GitHub: github.com/cuongnguyen-2002</span>
          </div>
        </div>

        {/* Profile Summary Segment */}
        <div className="mb-4">
          <h2 className="text-[11px] font-bold uppercase text-black tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5">
            Professional Summary
          </h2>
          <p className="text-[10px] text-zinc-850 leading-relaxed font-sans">
            {info.summary.en}
          </p>
        </div>

        {/* Technical Competencies Segment */}
        <div className="mb-4">
          <h2 className="text-[11px] font-bold uppercase text-black tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5">
            Technical Competencies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-[9.5px]">
            {SKILL_CATEGORIES.map((cat, idx) => (
              <div key={idx}>
                <strong className="text-zinc-900 font-sans block">{cat.title}: </strong>
                <span className="text-zinc-700 font-mono">
                  {cat.skills.map(s => s.name).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Production Job History Section */}
        <div className="mb-4">
          <h2 className="text-[11px] font-bold uppercase text-black tracking-wider border-b border-zinc-300 pb-0.5 mb-2">
            Professional Experience
          </h2>
          
          <div className="space-y-3">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="block">
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <span>{exp.role} — <span className="font-extrabold text-teal-800">{exp.company}</span></span>
                  <span className="text-zinc-600 font-mono font-medium">{exp.period}</span>
                </div>
                <div className="text-[8.5px] text-zinc-500 font-mono italic leading-none">{exp.location}</div>
                <ul className="list-disc list-outside pl-4 mt-1 space-y-1 text-[9.5px] text-zinc-800">
                  {exp.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="leading-tight">{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Key Games Catalog Section */}
        <div className="mb-4">
          <h2 className="text-[11px] font-bold uppercase text-black tracking-wider border-b border-zinc-300 pb-0.5 mb-1.5">
            Key Game Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-[9.5px] text-zinc-800">
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="border-l-2 border-zinc-300 pl-2">
                <div className="font-bold">{proj.title} <span className="text-[8px] font-mono text-zinc-500">({proj.type})</span></div>
                <div className="text-[8.5px] italic text-zinc-700">{proj.tagline}</div>
                <p className="mt-0.5 text-zinc-750 leading-relaxed font-sans">{proj.description}</p>
                <div className="mt-0.5 text-[8px] font-mono text-zinc-600">Stack: {proj.techStack.join(', ')}</div>
              </div>
            ))}
          </div>
        </div>

        {/* End of layout (Education/Awards footer split) */}
        <div className="grid grid-cols-2 gap-4 border-t border-zinc-300 pt-2.5">
          <div>
            <h2 className="text-[10px] font-bold uppercase text-black tracking-wider mb-1">Education</h2>
            <div className="text-[9.5px]">
              <strong className="text-zinc-900">{EDUCATION.school}</strong>
              <div className="text-zinc-600 font-mono text-[8.5px]">{EDUCATION.major} • GPA {EDUCATION.gpa} • {EDUCATION.period}</div>
            </div>
          </div>
          <div>
            <h2 className="text-[10px] font-bold uppercase text-black tracking-wider mb-1">Awards</h2>
            <ul className="list-disc list-outside pl-3 text-[9.5px] text-zinc-700 leading-tight space-y-0.5 font-mono">
              {AWARDS.map((aw, idx) => (
                <li key={idx}>[{aw.year}] {aw.title}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
