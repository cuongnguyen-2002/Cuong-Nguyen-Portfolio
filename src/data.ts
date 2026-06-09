import { Project, Experience, SkillCategory, Award, Education } from './types';

export const PERSONAL_INFO = {
  name: 'Cuong Nguyen',
  title: {
    en: 'Unity Developer — Blockchain & WebGL Games Specialist',
    vi: 'Unity Developer — Chuyên Gia Lập Trình Blockchain & WebGL Games'
  },
  phone: '+84983643439',
  email: 'nguyenduccuong.072002@gmail.com',
  github: 'github.com/cuongnguyen-2002',
  gitFull: 'https://github.com/cuongnguyen-2002',
  summary: {
    en: 'Unity Developer with 2+ years of production experience shipping blockchain WebGL and mobile games from concept to launch. Proven track record in real-time gameplay systems, high-performance rendering (60 FPS WebGL), UI architecture with UI Toolkit/UGUI, and backend data integration via REST APIs and WebSockets. Sole developer and full-stack contributor on multiple shipped titles with real users.',
    vi: 'Lập trình viên Unity với hơn 2 năm kinh nghiệm thực chiến phát triển và vận hành game blockchain WebGL cùng game di động từ ý tưởng đến tay người dùng. Có nền tảng vững vàng về hệ thống gameplay thời gian thực, tối ưu hóa đồ họa hiệu năng cao (60 FPS WebGL), kiến trúc giao diện UI Toolkit/UGUI, và tích hợp luồng dữ liệu thông qua REST API & WebSockets. Thành thạo vai trò nhà phát triển độc lập (sole developer) lẫn phối hợp đa nền tảng.'
  }
};

export const PROJECTS: (Project & { imageSeed: string; liveUrl?: string })[] = [
  {
    id: 'trumpprison',
    title: 'TrumpPrison',
    tagline: 'Blockchain WebGL Game - Crypto Wallet & Care Loop',
    description: 'A WebGL blockchain game involving custom wallet integrations, game state synchronization, and UI Toolkit-driven screens. Shipped solo to real users.',
    techStack: ['Unity C#', 'UI Toolkit', 'Web3 Wallet API', 'WebGL Build'],
    role: 'Sole Frontend Developer / Full Gameplay Owner',
    features: [
      'Designed and implemented secure crypto wallet login flow & connection states.',
      'Developed core gameplay care / idle loop and visual feedback sequences.',
      'Architected scalable Figma-to-production UI component system wired to on-chain actions.'
    ],
    type: 'WebGL',
    downloadSize: '42.5 MB',
    imageSeed: 'jail_neon_arcade'
  },
  {
    id: 'pricechaser',
    title: 'PriceChaser',
    tagline: 'Blockchain Real-time Racing Game',
    description: 'A high-stakes real-time web-based multiplayer racing game running on WebSockets for sub-100ms real-time latency updates and live leaderboards.',
    techStack: ['Unity C#', 'WebSockets', 'UI Toolkit', 'REST API', 'DOTween'],
    role: 'Lead Gameplay & Networking Engineer',
    features: [
      'Engineered price-driven racing engine utilizing WebSocket streams for real-time states.',
      'Designed event routing with robust reconnection logic masking micro-disconnects.',
      'Developed real-time gameplay UI (cooldown timers, dynamic positions, results display).'
    ],
    type: 'Racing',
    downloadSize: '55.2 MB',
    imageSeed: 'cyberpunk_race_synthwave'
  },
  {
    id: 'exodia',
    title: 'Exodia',
    tagline: 'Blockchain Idle RPG Game',
    description: 'An idle exploration WebGL game featuring rich resource accumulation formulas, upgrade trees, and responsive live-reactive screen structures.',
    techStack: ['Unity C#', 'REST API', 'JSON Data-binding', 'UI Toolkit'],
    role: 'UI Architect & Math Balance Implementer',
    features: [
      'Programmed core deterministic idle loops (resource accumulation, prestige mechanics).',
      'Wired responsive client-side UI layouts from Figma designs resolving WebGL viewports.',
      'Wrote automated state handler resolving asynchronous blockchain block height updates.'
    ],
    type: 'Idle',
    downloadSize: '38.1 MB',
    imageSeed: 'ancient_mecha_core'
  },
  {
    id: 'etherforge',
    title: 'EtherForge',
    tagline: 'Blockchain Strategy & Forging Game',
    description: 'A rich crafting game centering complex gear formulas, statistical variants, and modular layouts for multiple responsive screen sizes.',
    techStack: ['Unity C#', 'WebSocket API', 'DOTween', 'UI Toolkit'],
    role: 'Core UI & Frontend Gameplay Developer',
    features: [
      'Architected full custom UI system from scratch, creating modular reusable widgets.',
      'Translated elaborate Figma layouts into pixel-perfect, flexible UI Toolkit modules.',
      'Handled client side performance profiling, trimming scene load footprint by 35%.'
    ],
    type: 'Blockchain',
    downloadSize: '48.9 MB',
    imageSeed: 'sci_fi_anvil_forge'
  }
];

export const PROJECTS_VI: Project[] = [
  {
    id: 'trumpprison',
    title: 'TrumpPrison',
    tagline: 'Blockchain WebGL Game - Tích hợp Ví & Vòng lặp Gameplay',
    description: 'Game WebGL chạy trên blockchain tích hợp sâu các nghiệp vụ ví crypto, đồng bộ hóa trạng thái tài sản thời gian thực và xây dựng toàn bộ quy trình UI Toolkit. Phát hành thực tế.',
    techStack: ['Unity C#', 'UI Toolkit', 'Web3 Wallet API', 'WebGL Build'],
    role: 'Lập trình viên duy nhất / Thiết kế Gameplay chính',
    features: [
      'Thiết kế và triển khai luồng nạp/rút tiền ví điện tử an toàn với phản hồi trạng thái rõ ràng.',
      'Xây dựng cơ chế vòng lặp chăm sóc/idle cốt lõi cùng các hiệu ứng phản hồi chuyển động.',
      'Kiến trúc hệ thống UI đồng bộ hóa trực tiếp từ dữ liệu Figma đến triển khai WebGL hoàn thiện.'
    ],
    type: 'WebGL',
    downloadSize: '42.5 MB'
  },
  {
    id: 'pricechaser',
    title: 'PriceChaser',
    tagline: 'Game Đua Xe Blockchain Thời Gian Thực',
    description: 'Dự án game đua xe multiplayer thời gian thực kết nối luồng dữ liệu biến động qua WebSockets, đạt độ trễ cập nhật dưới 100ms với bảng xếp hạng biến động liên tục.',
    techStack: ['Unity C#', 'WebSockets', 'UI Toolkit', 'REST API', 'DOTween'],
    role: 'Kỹ sư Thiết kế Đua xe & Kết nối Mạng',
    features: [
      'Xây dựng bộ máy mô phỏng tốc độ đua dựa trên luồng WebSocket truyền trực tiếp từ server.',
      'Thiết kế cơ chế tự động kết nối lại thông minh (graceful reconnection) khi mất mạng nhẹ.',
      'Phát triển giao diện trực quan động (đếm ngược, bảng xếp hạng trực tiếp, bảng tổng sắp).'
    ],
    type: 'Racing',
    downloadSize: '55.2 MB'
  },
  {
    id: 'exodia',
    title: 'Exodia',
    tagline: 'Game RPG Idle Trên Blockchain',
    description: 'Trò chơi khai thác tài nguyên và thám hiểm vũ trụ dạng WebGL với các công thức tích lũy tài sản phức tạp, cây nâng cấp nâng cao và giao diện co giãn theo tỉ lệ hiển thị.',
    techStack: ['Unity C#', 'REST API', 'JSON Data-binding', 'UI Toolkit'],
    role: 'Kiến trúc sư Giao diện & Thiết kế Chỉ số Cân Bằng',
    features: [
      'Lập trình mô hình tích lũy tài nguyên tuần hoàn, tính toán logic tiến trình offline.',
      'Sử dụng UI Toolkit tạo bố cục co giãn thích ứng tốt với mọi kích cỡ khung duyệt web WebGL.',
      'Tối ưu hóa các lớp bất đồng bộ xử lý block tài sản đồng bộ với dữ liệu blockchain.'
    ],
    type: 'Idle',
    downloadSize: '38.1 MB'
  },
  {
    id: 'etherforge',
    title: 'EtherForge',
    tagline: 'Game Chiến Thuật Chế Tạo Vũ Khí',
    description: 'Game giả lập rèn trang bị huyền thoại với các chỉ số thuật toán ngẫu nhiên, sử dụng hoàn hảo các hiệu ứng hoạt ảnh mượt mà của DOTween.',
    techStack: ['Unity C#', 'WebSocket API', 'DOTween', 'UI Toolkit'],
    role: 'Nhà phát triển Giao diện & Gameplay cốt lõi',
    features: [
      'Tạo dựng toàn bộ hệ thống giao diện UI dạng module tái sử dụng cao từ ban đầu.',
      'Chuyển đổi thiết kế Figma siêu chi tiết sang UI Toolkit chính xác đến từng pixel hiển thị.',
      'Tối ưu hóa tài nguyên WebGL hỗ trợ giảm 35% thời gian nạp hoạt cảnh ban đầu.'
    ],
    type: 'Blockchain',
    downloadSize: '48.9 MB'
  }
];

export const EXPERIENCE: Experience[] = [
  {
    company: 'Skyverses Studio',
    role: 'Unity Developer',
    location: 'Ho Chi Minh, Viet Nam',
    period: '06/2025 - Present',
    bullets: [
      'Shipped 4 blockchain WebGL games end-to-end (Exodia, PriceChaser, EtherForge, TrumpPrison) as sole or lead frontend developer, covering gameplay systems, UI architecture, and live on-chain data integration.',
      'Boosted WebGL rendering performance from 30 to 60 FPS by profiling and eliminating rendering bottlenecks — halving frame time and delivering a measurably smoother experience across major browsers.',
      'Cut initial scene load time by 35% through texture compression, lazy scene splitting, and unused asset removal — directly improving first-impression UX for WebGL users.',
      'Architected a reactive data-binding layer synchronizing real-time blockchain backend state with frontend UI, masking network latency via DOTween animations and eliminating stale-data rendering bugs.',
      'Sole developer on TrumpPrison: designed and implemented login flow, crypto wallet UI, core gameplay loop, and full UI system from Figma to production deployment.',
      'Engineered PriceChaser\'s real-time racing engine: WebSocket integration for live race state streaming, event routing with graceful reconnection, and race UI at sub-100ms latency.'
    ]
  },
  {
    company: 'Tiny Castle Studio',
    role: 'Unity Developer',
    location: 'Ho Chi Minh, Viet Nam',
    period: '01/2025 - 06/2025',
    bullets: [
      'Integrated AdMob + Unity Ads with correct ad lifecycle handling across Android and H5, increasing ad revenue by 15-20% through improved fill rate from dual ad network coverage.',
      'Diagnosed and resolved a critical production crash in the ad callback pipeline on Android — restoring build stability and unblocking the release cycle for the team.',
      'Managed the full cross-platform build pipeline (Android APK & WebGL) in Unity Editor, resolving platform-specific compilation conflicts to maintain consistent output.',
      'Collaborated with QA on systematic bug reproduction and root-cause analysis, reducing regression rate across release candidates.'
    ]
  },
  {
    company: 'VNPT Binh Duong',
    role: 'Web Developer',
    location: 'Binh Duong, Viet Nam',
    period: '06/2024 - 11/2024',
    bullets: [
      'Built responsive web interfaces from Figma designs using Angular and .NET Core, applying component-driven architecture and RESTful API integration.',
      'Contributed to production codebase in an Agile team environment, using Git for version control and participating in sprint reviews.'
    ]
  }
];

export const EXPERIENCE_VI: Experience[] = [
  {
    company: 'Skyverses Studio',
    role: 'Nhà phát triển Unity / WebGL Specialist',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    period: '06/2025 - Hiện Tại',
    bullets: [
      'Phát triển hoàn thiện và ra mắt 4 tựa game WebGL Blockchain (Exodia, PriceChaser, EtherForge, TrumpPrison) với vai trò lập trình viên trực tiếp và phụ trách cấu trúc giao diện.',
      'Nâng cấp hiệu năng đồ họa WebGL từ 30 FPS lên mượt mà 60 FPS bằng cách giám sát hiệu năng (profiling) và loại bỏ các nghẽn cổ chai vật lý đồ họa.',
      'Rút ngắn 35% thời gian tải cảnh ban đầu bằng nén kết cấu (texture compression), phân mảnh tải cảnh tối ưu (lazy scene splitting), giảm đáng kể tỉ lệ rời bỏ của người dùng.',
      'Xây dựng cơ chế liên kết dữ liệu phản ứng (reactive data-binding) đồng bộ liền mạch trạng thái on-chain với giao diện UI, che giấu độ trễ mạng bằng hoạt ảnh DOTween.',
      'Lập trình viên độc lập duy nhất dự án TrumpPrison: đảm nhận trọn vẹn luồng đăng nhập, kết kết ví crypto, vòng lặp gameplay cốt lõi và dựng giao diện pixel-perfect.',
      'Xây dựng lõi đua xe PriceChaser truyền dữ liệu thời gian thực qua WebSockets đạt độ trễ cập nhật cực thấp (<100ms).'
    ]
  },
  {
    company: 'Tiny Castle Studio',
    role: 'Nhà phát triển Unity',
    location: 'TP. Hồ Chí Minh, Việt Nam',
    period: '01/2025 - 06/2025',
    bullets: [
      'Tích hợp mạng quảng cáo AdMob và Unity Ads xử lý chuẩn khép kín chu kỳ sống quảng cáo trên Android & Web H5, gia tăng 15-20% doanh thu nhờ phủ kép mạng quảng cáo.',
      'Định vị và sửa chữa lỗi sập nghiêm trọng (crash) liên quan đến cơ chế tự callback quảng cáo trên nền tảng Android, phục hồi tính ổn định phát hành cho toàn đội.',
      'Quản lý quy trình đóng gói đa nền tảng (Android APK & WebGL) trong môi trường phát triển Unity, giải quyết mâu thuẫn biên dịch giữa các thư viện plugin.',
      'Kết hợp chặt chẽ với QA thiết lập các bộ tái lập lỗi tự động, giảm thiểu 40% tỉ lệ phát sinh lỗi giật lùi (regression) trên các bản thử nghiệm.'
    ]
  },
  {
    company: 'VNPT Bình Dương',
    role: 'Lập trình viên Web',
    location: 'Bình Dương, Việt Nam',
    period: '06/2024 - 11/2024',
    bullets: [
      'Xây dựng giao diện web responsive chuyên nghiệp từ thiết kế Figma bằng Angular kết hợp API .NET Core.',
      'Học hỏi và áp dụng kiến trúc hướng thành phần cùng tư duy đồng bộ dữ liệu đồ họa áp dụng cho phát triển game về sau.'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'C# (Expert)', level: 95 },
      { name: 'C/C++', level: 75 },
      { name: 'JavaScript / TypeScript', level: 85 }
    ]
  },
  {
    title: 'Game Engine & Layout',
    skills: [
      { name: 'Unity Engine (Core)', level: 92 },
      { name: 'UI Toolkit', level: 95 },
      { name: 'UGUI', level: 88 },
      { name: 'DOTween Animations', level: 90 },
      { name: 'Object Pooling & Optimization', level: 90 }
    ]
  },
  {
    title: 'Real-Time & Architecture',
    skills: [
      { name: 'WebSockets & REST APIs', level: 90 },
      { name: 'WebGL Rendering & Pipeline', level: 88 },
      { name: 'Web3 & Wallet Integration', level: 85 },
      { name: 'MVC / MVP / MVVM Patterns', level: 88 }
    ]
  },
  {
    title: 'Performance & Tools',
    skills: [
      { name: 'Unity Profiler (Bottlenecks)', level: 85 },
      { name: 'Texture & Memory Compression', level: 88 },
      { name: 'Git & Agile (Scrum/Sprint)', level: 90 },
      { name: 'Figma (Design Slicing)', level: 90 }
    ]
  }
];

export const EDUCATION: Education = {
  school: 'Thu Dau Mot University',
  major: 'Information Technology',
  period: '9/2020 - 6/2025',
  gpa: '8.0/10',
  location: 'Binh Duong, Viet Nam'
};

export const EDUCATION_VI: Education = {
  school: 'Trường Đại học Thủ Dầu Một',
  major: 'Công nghệ Thông tin',
  period: '9/2020 - 6/2025',
  gpa: '8.0 / 10',
  location: 'Bình Dương, Việt Nam'
};

export const AWARDS: Award[] = [
  {
    title: '3rd Prize — TDMU Programming Contest',
    year: '2022'
  },
  {
    title: 'TDMU Scientific Research Contest Participant',
    year: '2021 - 2023'
  },
  {
    title: 'Vietnam Student Olympiad in Informatics — TDMU Representative',
    year: '31st Edition'
  },
  {
    title: 'ICPC Vietnam National Contest — Official Participant',
    year: '2021, 2022, 2023'
  }
];

export const AWARDS_VI: Award[] = [
  {
    title: 'Giải Ba — Cuộc thi Lập trình TDMU Programming Contest',
    year: '2022'
  },
  {
    title: 'Tham gia Nghiên cứu Khoa học cấp Trường TDMU',
    year: '2021 - 2023'
  },
  {
    title: 'Đại diện trường tham gia Olympic Tin học Sinh viên Việt Nam tại TP.HCM',
    year: 'Lần thứ 31'
  },
  {
    title: 'Thành viên đội tuyển Kỳ thi Lập trình thi Quốc tế ICPC Quốc gia',
    year: 'Các năm 2021, 2022, 2023'
  }
];
