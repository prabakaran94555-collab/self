import React, { useState, useEffect } from 'react';
import { 
  Sprout, 
  Code2, 
  Cpu, 
  Award, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Phone, 
  MapPin, 
  FileText, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Moon, 
  Sun, 
  CheckCircle2, 
  Upload, 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  BookOpen, 
  Layers, 
  Check, 
  X,
  Menu,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Star,
  Activity,
  CpuIcon,
  Rocket,
  Images,
  ZoomIn
} from 'lucide-react';

interface ProjectGalleryImage {
  src: string;
  caption: string;
}

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  featured: boolean;
  gallery?: ProjectGalleryImage[];
}

interface InternshipItem {
  role: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
  image?: string;
  gallery?: ProjectGalleryImage[];
}

interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  image?: string;
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('profile');
  const [splashEmoji, setSplashEmoji] = useState<{ emoji: string; title: string } | null>(null);
  const [isAnimatingNav, setIsAnimatingNav] = useState<boolean>(false);

  // User details
  const personalInfo = {
    name: "Prabakaran",
    location: "Tiruvannamalai Dt., Tamil Nadu",
    email: "prabakaran94555@gmail.com",
    phone: "+91-9360478864",
    degree: "B.Tech. in Agriculture Engineering",
    university: "Dhanalakshmi Srinivasan University, Tiruchirappalli (2023 – 2027)",
    objective: "Seeking an entry-level Agriculture Engineering position where I can apply my knowledge of smart farming technologies, embedded systems, and full stack development to build practical, technology-driven solutions for the agriculture sector, while continuing to learn and grow professionally."
  };

  // Editable states for user photo uploads
  const [profileImage, setProfileImage] = useState<string>("/assets/aistudio/praba_resue_picture__3c70b266.png");
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState<number>(0);
  const [enlargedImage, setEnlargedImage] = useState<{
    src: string;
    title: string;
    subtitle?: string;
    gallery?: ProjectGalleryImage[];
    activeIdx?: number;
  } | null>(null);

  // Projects state with photo upload support
  const [projects, setProjects] = useState<ProjectItem[]>([
    {
      id: 'agri-sync',
      title: 'AGRI-SYNC – Smart Agricultural Management Platform',
      category: 'AgriTech & Cloud Deployment',
      description: 'Developed a smart agricultural management platform to support farmers with monitoring and management tools, integrating crop health analytics, weather advisory, and automated irrigation workflows using Google AI Studio, GitHub, and Vercel Connection.',
      tech: ['Google AI Studio', 'GitHub', 'Vercel Connection'],
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80',
      link: 'https://my-gemini-api-nine.vercel.app/',
      featured: true
    },
    {
      id: 'footstep-power',
      title: 'Footstep Generator Dual System',
      category: 'Power Generator System',
      description: 'Developed a dual-system footstep power generator (Piezo + Dynamo) designed at Dhanalakshmi Srinivasan University for Science Tech Fest 2025. Captures mechanical footstep energy through both piezoelectric sensors and a rack-and-pinion dynamo mechanism, monitored via Arduino UNO and a 16x2 LCD voltage display.',
      tech: ['Dual System Integration', 'Arduino UNO', 'Piezoelectric'],
      image: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.41.16__1__6fa9ebb1.jpeg',
      link: '#',
      featured: true,
      gallery: [
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.41.16_a8b61430.jpeg',
          caption: 'Science Tech Fest 2025 (TechSynergy) – Official Project Poster'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_21.18.44_0cf4db36.jpeg',
          caption: 'Science Tech Fest 2025 (TechSynergy) – 2nd Prize Trophy & Certificate (Project Expo)'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.41.16__1__6fa9ebb1.jpeg',
          caption: 'Dual Piezo + Dynamo Prototype Display Setup'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.41.17_0cf12dda.jpeg',
          caption: 'Spring Suspension & Rack-and-Pinion Dynamo Mechanism'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.41.19_6e7152b5.jpeg',
          caption: 'Hardware Structure: Springs, Rack Gear & Top Piezo Array'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.41.19__1__5da35da3.jpeg',
          caption: 'Piezoelectric Disc Array Wired on Footstep Board'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.41.18__2__404a13c9.jpeg',
          caption: 'Arduino UNO, Rectifier Breadboard Circuit & 16x2 LCD Module'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.41.18__1__b213f556.jpeg',
          caption: 'JHD 162A 16x2 LCD Module Displaying Footstep Voltage'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_12.41.18_c88f5d20.jpeg',
          caption: 'Backlit LCD Live Readout (Footsteps: 0.00V)'
        }
      ]
    }
  ]);

  // Internships state
  const [internships, setInternships] = useState<InternshipItem[]>([
    {
      role: 'Industrial Intern',
      company: 'Aavin Industries',
      period: 'Recent',
      description: 'Learned dairy processing operations and automated quality control systems.',
      skills: ['Dairy Processing', 'Quality Operations'],
      image: '/assets/aistudio/image_e78664a5.png'
    },
    {
      role: 'Entrepreneurship in Agriculture',
      company: 'AgriTech Innovation Cell',
      period: '01 – 05 Sep 2025',
      description: 'Training on Agricultural Engineering Technologies for Entrepreneurial Opportunities at State Agricultural Machinery Information Data Centre (SAMIDC), focusing on agri-business innovation and market development.',
      skills: [],
      image: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_14.44.33_f5a82cf2.jpeg',
      gallery: [
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_14.44.33_f5a82cf2.jpeg',
          caption: 'Official Training Certificate – State Agricultural Machinery Information Data Centre (SAMIDC)'
        },
        {
          src: '/assets/aistudio/image_9df8b8ab.png',
          caption: 'State Agricultural Machinery Information Data Centre (SAMIDC), Nandanam, Chennai'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.28__1__63b7623c.jpeg',
          caption: 'Group Photo at State Agricultural Machinery Information Data Centre (SAMIDC), Chennai'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.19_fbb8f4a2.jpeg',
          caption: 'Valasumani Farm Machines – Harvester & Thresher Technical Briefing'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.13_907a10dd.jpeg',
          caption: 'Agricultural Drone Technology Seminar Session'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.14__1__5bdb5f7e.jpeg',
          caption: 'AGMARK Grading & Quality Standards Lecture'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.28_6c37322a.jpeg',
          caption: 'Smart Farming & Drone Applications Interactive Discussion'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.27__1__315ed7b2.jpeg',
          caption: 'Hands-on Demonstration of Sectionised Engine & Pump Cut Models'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.14_1f2c51a9.jpeg',
          caption: 'Agri-Entrepreneurship & Drone Operations Classroom Briefing'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.12__1__d84d34b5.jpeg',
          caption: 'Grain Processing & Threshing Machinery Inspection'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.18_4dcd1b96.jpeg',
          caption: 'Power Tiller, Plough & Rotary Tillage Implements Session'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.12_21a6f6a4.jpeg',
          caption: 'Field Implements & Soil Preparation Machinery Overview'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.34_dbcb2fc6.jpeg',
          caption: 'Cutaway View of Tractor Starter & Drive Gear Assembly'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.31_67b3937c.jpeg',
          caption: 'Sectionised Instruction Model of Four-Stroke Diesel Engine'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.30__2__4d6c6b2f.jpeg',
          caption: 'Sectionised Instruction Model of Two-Stroke Petrol Engine'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.35_adc98ed5.jpeg',
          caption: 'Internal Camshaft & Valve Train Cutaway Study'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.33_c9fa199c.jpeg',
          caption: 'Crankshaft, Connecting Rods & Piston Rings Cutaway Model'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.15_95de63ba.jpeg',
          caption: 'Digital Agriculture Portal & Entrepreneurship Session'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.16__1__39a65507.jpeg',
          caption: 'Tractor Mechanism & Operator Controls Walkthrough'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.27_98070f8e.jpeg',
          caption: 'Entrepreneurial Opportunities Seminar at SAMIDC'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.16_faeba824.jpeg',
          caption: 'Micro-Irrigation & Mist Tunnel Demonstration Garden'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.29_2d397c17.jpeg',
          caption: 'John Deere 5045 D Tractor Practical Cabin Inspection'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.32_41863a31.jpeg',
          caption: 'Tractor Flywheel & Clutch Housing Cutaway'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.31__1__54331343.jpeg',
          caption: 'Diesel Fuel Injection Lines & Turbocharger Cutaway'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.29__1__1d94da15.jpeg',
          caption: 'Full-Scale Tractor Chassis, Drivetrain & Axle Cutaway'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.30_fe3fe700.jpeg',
          caption: 'Multi-Speed Tractor Gearbox & Transmission Cutaway'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.17.30__1__72cfbad7.jpeg',
          caption: 'Engine Cooling, Radiator & Steering Linkage Cutaway'
        }
      ]
    },
    {
      role: 'Embedded Systems Intern',
      company: 'IPCS Global',
      period: '20 Jun – 10 Jul 2026',
      description: 'Learned embedded systems concepts and hands-on implementation using microcontroller platforms (Arduino, ESP32, STM32) and sensor interfacing at IPCS Global, Tambaram.',
      skills: ['Microcontrollers', 'Embedded C', 'Circuit Design', 'IoT Protocols'],
      image: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.04.52_930d3f50.jpeg',
      gallery: [
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.04.52_930d3f50.jpeg',
          caption: 'IPCS Global Certificate of Internship – Embedded Systems, Tambaram'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.39_88aea0cc.jpeg',
          caption: 'STM32 Nucleo Board Connected via USB with Breadboard LED Circuit'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.34_d5daeb41.jpeg',
          caption: 'Breadboard Resistors & Glowing LEDs Interfaced with STM32 Nucleo'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.36_2e5727e1.jpeg',
          caption: 'STM32F401RE Nucleo Hardware Alongside STM32F401RE Block Diagram'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.34__2__7783334e.jpeg',
          caption: 'STM32CubeIDE Register-Level GPIOB Output Code (led4)'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.33_191da5ca.jpeg',
          caption: 'STM32 Nucleo & Breadboard LED Wiring with Circuit Schematic'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.33__1__81f4c20d.jpeg',
          caption: 'Breadboard LED & Resistor Array Interfaced with STM32 Nucleo'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.32_88aea0cc.jpeg',
          caption: 'Overhead View of STM32 Nucleo Multi-LED GPIO Test Setup'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.31_0a1e40b0.jpeg',
          caption: 'STM32CubeIDE 4-Bit LCD Interface Code (HELLO STM32)'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.31__3__d6dcfd1a.jpeg',
          caption: 'STM32CubeIDE Push-Button Input (PC13) & LED Output (PA5) Register Code'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.32__1__526a76df.jpeg',
          caption: 'Dual-LED Illumination Test on Breadboard with STM32 Nucleo'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.31__2__562f97c9.jpeg',
          caption: 'STM32CubeIDE 4-Bit LCD Initialization & String Display Functions'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.30_a8ca8aa7.jpeg',
          caption: 'STM32CubeIDE Common-Cathode 7-Segment Display Program'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.31__1__6ee1a1f2.jpeg',
          caption: 'STM32CubeIDE lcd_cmd() & lcd_data() 4-Bit Nibble Routines'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.34__1__e8a79c62.jpeg',
          caption: 'Close-Up of Breadboard LED Test Circuit with STM32 Nucleo'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.29__1__42f4fda3.jpeg',
          caption: 'STM32CubeIDE Common-Anode 7-Segment Display Program'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.39__1__e8a79c62.jpeg',
          caption: 'Powered STM32 Nucleo Board Driving Breadboard LED Array'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.30__1__0f7756f6.jpeg',
          caption: 'STM32CubeIDE GPIOA & RCC Register Macro Definitions for 7-Segment'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.29_1498d7a0.jpeg',
          caption: 'STM32CubeIDE Register Offset Definitions (GPIOA_MODER, ODR, RCC_AHB1ENR)'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.30__2__ebcd3c91.jpeg',
          caption: 'STM32CubeIDE Workspace with STM32F401RE Peripheral Projects'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.29__2__1498d7a0.jpeg',
          caption: 'STM32CubeIDE Peripheral Register Pointer Setup for 7-Segment'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.28_8dc984b3.jpeg',
          caption: 'STM32CubeIDE lcd_send4bit() Bit-Shifting Data Routine'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.28__1__0e1beb16.jpeg',
          caption: 'STM32CubeIDE lcd_enable() Pulse & LCD Pin Register Macros'
        },
        {
          src: '/assets/aistudio/WhatsApp_Image_2026-11-25_at_15.35.40_1afa42e8.jpeg',
          caption: 'STM32F401RE Nucleo MB1136 Interfaced with Wireless RF/GSM Antenna Module'
        }
      ]
    }
  ]);

  // Certifications state with photo upload support
  const [certifications, setCertifications] = useState<CertificationItem[]>([
    {
      title: 'Java Full Stack Development Certification',
      issuer: 'IPCS Global',
      date: '2024',
      credentialId: 'IPCS-JFS-4512',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Science Tech Fest 2025 (TechSynergy) – II Prize',
      issuer: 'Dhanalakshmi Srinivasan University (Project Expo)',
      date: '2025',
      credentialId: 'TECHSYNERGY-2025-II',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_21.18.44_0cf4db36.jpeg'
    },
    {
      title: 'NCC ‘B’ Certificate (Grade ‘A’) & District Gold Medal',
      issuer: 'National Cadet Corps — 2 (TN) Armd Sqn NCC',
      date: '02 Sep 2025',
      credentialId: 'DGNCC/TNP&AN/B/2025/23573',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_21.17.52_76342799.jpeg'
    },
    {
      title: 'NCC Combined Annual Training Camp (CATC)',
      issuer: 'National Cadet Corps — 3 (TN) Composite Tech Coy',
      date: '24 Dec 2024 – 02 Jan 2025',
      credentialId: 'TN2023SDA012661',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_21.17.54__1__bb94a176.jpeg'
    },
    {
      title: 'Food Processing & Value Addition (Certificate Course)',
      issuer: 'Dept. of Agriculture Engineering, DSU',
      date: '10 – 11 Sep 2026',
      credentialId: 'REG-11523010036',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_21.17.52__1__2cc083d0.jpeg'
    },
    {
      title: "DSU HACK-O-VERSE '24 – Hackathon Participation",
      issuer: 'Dhanalakshmi Srinivasan University',
      date: '30 – 31 Jan 2024',
      credentialId: 'DSU-HACKOVERSE-24',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_21.17.53_51a76d3f.jpeg'
    },
    {
      title: 'Tea Processing & Tasting Industrial Visit Certificate',
      issuer: 'Benchmark Tea & Chocolate Factory, Ooty',
      date: 'Industrial Visit',
      credentialId: 'BENCHMARK-OOTY',
      image: '/assets/aistudio/WhatsApp_Image_2026-11-26_at_21.17.54_9c566d42.jpeg'
    }
  ]);

  // AI Chatbot state
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'assistant', text: string}>>([
    { role: 'assistant', text: "Hello! I'm Prabakaran's virtual AI assistant. Feel free to ask me anything about his B.Tech. Agriculture Engineering background, Java Full Stack skills, embedded systems projects, or certifications!" }
  ]);
  const [chatInput, setChatInput] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  // Handle tab change with splash screen animation
  const handleNavClick = (tabId: string, title: string, emoji: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setSplashEmoji({ emoji, title });
    setIsAnimatingNav(true);
    setTimeout(() => {
      setIsAnimatingNav(false);
      setSplashEmoji(null);
    }, 1100);
  };

  // Image upload handler helper
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          callback(uploadEvent.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Send message to backend Gemini AI proxy
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isAiLoading) return;

    const userText = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsAiLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText })
      });
      const data = await res.json();
      if (data.reply) {
        setChatMessages(prev => [...prev, { role: 'assistant', text: data.reply }]);
      } else {
        setChatMessages(prev => [...prev, { role: 'assistant', text: "I'm currently unable to process that request, but Prabakaran's portfolio highlights strong expertise in Agriculture Engineering, Java Full Stack, and Embedded Systems!" }]);
      }
    } catch {
      setChatMessages(prev => [...prev, { role: 'assistant', text: "Error connecting to assistant. Please reach out via email at prabakaran94555@gmail.com or phone at +91-9360478864!" }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 relative overflow-x-hidden ${darkMode ? 'bg-[#0a0f1d] text-zinc-100' : 'bg-[#f0f4ff] text-zinc-900'}`}>
      
      {/* Colorful Background Glow Ambient Orbs & Gradient Mesh */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-70">
        <div className={`absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] rounded-full blur-[140px] transition-colors duration-700 ${darkMode ? 'bg-gradient-to-tr from-indigo-900/50 via-purple-900/50 to-pink-900/40' : 'bg-gradient-to-tr from-indigo-300/70 via-purple-300/60 to-pink-300/50'}`}></div>
        <div className={`absolute top-[25%] right-[-15%] w-[60vw] h-[60vw] rounded-full blur-[160px] transition-colors duration-700 ${darkMode ? 'bg-gradient-to-br from-emerald-900/40 via-teal-900/50 to-cyan-900/50' : 'bg-gradient-to-br from-emerald-200/70 via-teal-200/60 to-cyan-300/60'}`}></div>
        <div className={`absolute bottom-[-10%] left-[15%] w-[65vw] h-[65vw] rounded-full blur-[180px] transition-colors duration-700 ${darkMode ? 'bg-gradient-to-r from-blue-900/40 via-violet-900/45 to-fuchsia-900/40' : 'bg-gradient-to-r from-blue-200/70 via-violet-200/60 to-rose-200/50'}`}></div>
      </div>

      {/* Splash Screen Animation Overlay */}
      {isAnimatingNav && splashEmoji && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-700 text-white animate-fadeIn">
          <div className="text-8xl mb-6 animate-bounce animate-pulse drop-shadow-2xl">
            {splashEmoji.emoji}
          </div>
          <h2 className="text-4xl font-extrabold tracking-wider bg-gradient-to-r from-amber-200 via-white to-emerald-200 bg-clip-text text-transparent uppercase animate-pulse">
            {splashEmoji.title}
          </h2>
          <div className="mt-4 w-48 h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 animate-[shimmer_1s_infinite]"></div>
          </div>
        </div>
      )}

      {/* Navigation Bar */}
      <nav className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors duration-300 ${darkMode ? 'bg-[#0a0f1d]/85 border-indigo-900/40 shadow-lg shadow-indigo-950/20' : 'bg-white/85 border-indigo-100 shadow-lg shadow-indigo-100/30'}`}>
        <div className="container-xxl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Brand Logo */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('profile', 'Profile & Overview', '🌱')}>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-emerald-500/30 text-white font-bold text-2xl transform hover:rotate-6 transition-transform">
                P
              </div>
              <div>
                <span className="text-xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  Prabakaran
                </span>
                <span className={`block text-xs font-semibold tracking-wider uppercase ${darkMode ? 'text-indigo-300' : 'text-indigo-600'}`}>
                  Agriculture Engineer & Tech
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1">
              {[
                { id: 'profile', label: 'Profile', emoji: '🌱' },
                { id: 'skills', label: 'Skills', emoji: '💻' },
                { id: 'projects', label: 'Projects', emoji: '🚀' },
                { id: 'experience', label: 'Experience', emoji: '💼' },
                { id: 'education', label: 'Education', emoji: '🎓' },
                { id: 'certifications', label: 'Certifications', emoji: '🏆' },
                { id: 'contact', label: 'Contact', emoji: '✉️' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleNavClick(tab.id, tab.label, tab.emoji)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? darkMode 
                        ? 'bg-gradient-to-r from-indigo-600/80 to-purple-600/80 text-white shadow-lg shadow-indigo-600/30 scale-105' 
                        : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-105'
                      : darkMode
                        ? 'text-zinc-300 hover:text-white hover:bg-white/5'
                        : 'text-zinc-700 hover:text-zinc-900 hover:bg-black/5'
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Right Actions: Dark Mode & Resume Modal & Mobile Toggle */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-xl transition-all duration-300 border ${
                  darkMode 
                    ? 'bg-zinc-900 border-indigo-800/60 text-amber-400 hover:bg-zinc-800 shadow-inner' 
                    : 'bg-white border-indigo-200 text-indigo-600 hover:bg-indigo-50 shadow-sm'
                }`}
                title="Toggle Dark/Light Mode"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setResumeModalOpen(true)}
                className="hidden sm:flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-indigo-600 text-white font-semibold text-sm shadow-lg shadow-teal-500/30 hover:opacity-95 transition-all transform hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4" />
                <span>Resume</span>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-3 rounded-xl border ${darkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-zinc-200 text-zinc-900'}`}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className={`lg:hidden border-b px-4 py-4 space-y-2 backdrop-blur-2xl ${darkMode ? 'bg-zinc-950/95 border-zinc-800 text-white' : 'bg-white/95 border-zinc-200 text-zinc-900'}`}>
            {[
              { id: 'profile', label: 'Profile', emoji: '🌱' },
              { id: 'skills', label: 'Skills', emoji: '💻' },
              { id: 'projects', label: 'Projects', emoji: '🚀' },
              { id: 'experience', label: 'Experience', emoji: '💼' },
              { id: 'education', label: 'Education', emoji: '🎓' },
              { id: 'certifications', label: 'Certifications', emoji: '🏆' },
              { id: 'contact', label: 'Contact', emoji: '✉️' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleNavClick(tab.id, tab.label, tab.emoji)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium flex items-center justify-between ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold'
                    : darkMode ? 'hover:bg-zinc-900' : 'hover:bg-zinc-100'
                }`}
              >
                <span>{tab.label}</span>
                <ChevronRight className="w-4 h-4 opacity-75" />
              </button>
            ))}
            <button
              onClick={() => { setResumeModalOpen(true); setMobileMenuOpen(false); }}
              className="w-full mt-3 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-white font-semibold"
            >
              <FileText className="w-5 h-5" />
              <span>View Full Resume</span>
            </button>
          </div>
        )}
      </nav>

      {/* Main Content Container (Single Frame View Switching) */}
      <main className="container-xxl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">

        {/* ================= 1. PROFILE SECTION ================= */}
        {activeTab === 'profile' && (
          <div className="space-y-12 animate-fadeIn">
            {/* Hero Banner Card */}
            <div className={`relative overflow-hidden rounded-3xl p-8 sm:p-12 border backdrop-blur-xl transition-all duration-300 shadow-2xl ${
              darkMode 
                ? 'bg-zinc-900/80 border-indigo-900/60 shadow-indigo-950/50' 
                : 'bg-white/90 border-indigo-200 shadow-xl shadow-indigo-100/50'
            }`}>
              {/* Colorful gradient abstract accent inside card */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-500/20 via-teal-500/20 to-indigo-500/30 rounded-full blur-3xl pointer-events-none"></div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-6">
                  <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/15 via-teal-500/15 to-indigo-500/15 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-bold uppercase tracking-wider">
                    <Sprout className="w-4 h-4 text-emerald-400" />
                    <span>Agriculture Engineering & Full Stack Developer</span>
                  </div>

                  <h1 className="text-4xl sm:text-6xl font-black tracking-tight">
                    Hi, I'm{' '}
                    <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent drop-shadow-sm">
                      {personalInfo.name}
                    </span>
                  </h1>

                  <p className={`text-lg sm:text-xl font-medium leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                    {personalInfo.objective}
                  </p>

                  <div className="flex flex-wrap gap-4 pt-2">
                    <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium border ${darkMode ? 'bg-zinc-800/80 border-zinc-700 text-zinc-300' : 'bg-indigo-50/80 border-indigo-200 text-indigo-900'}`}>
                      <MapPin className="w-4 h-4 text-emerald-400" />
                      <span>{personalInfo.location}</span>
                    </div>
                    <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium border ${darkMode ? 'bg-zinc-800/80 border-zinc-700 text-zinc-300' : 'bg-indigo-50/80 border-indigo-200 text-indigo-900'}`}>
                      <Mail className="w-4 h-4 text-teal-400" />
                      <span>{personalInfo.email}</span>
                    </div>
                    <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium border ${darkMode ? 'bg-zinc-800/80 border-zinc-700 text-zinc-300' : 'bg-indigo-50/80 border-indigo-200 text-indigo-900'}`}>
                      <Phone className="w-4 h-4 text-indigo-400" />
                      <span>{personalInfo.phone}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <button
                      onClick={() => handleNavClick('projects', 'Explore Projects', '🚀')}
                      className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-indigo-600 text-white font-bold text-base shadow-xl shadow-teal-500/30 hover:opacity-95 transition-all transform hover:-translate-y-0.5 flex items-center space-x-2"
                    >
                      <span>View Projects</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleNavClick('contact', 'Get In Touch', '✉️')}
                      className={`px-6 py-3.5 rounded-xl font-bold text-base border transition-all ${
                        darkMode 
                          ? 'bg-zinc-800/80 border-zinc-700 text-white hover:bg-zinc-700' 
                          : 'bg-white border-indigo-200 text-indigo-900 hover:bg-indigo-50 shadow-sm'
                      }`}
                    >
                      Contact Me
                    </button>
                  </div>
                </div>

                {/* Profile Photo Card with Upload Feature */}
                <div className="lg:col-span-4 flex flex-col items-center justify-center">
                  <div className={`relative group w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden p-2 border-2 shadow-2xl ${
                    darkMode ? 'bg-zinc-950 border-indigo-500/40 shadow-indigo-900/50' : 'bg-white border-indigo-300 shadow-indigo-200'
                  }`}>
                    <img 
                      src={profileImage} 
                      alt="Prabakaran" 
                      className="w-full h-full object-cover object-[50%_58%] rounded-2xl bg-white transform group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 rounded-3xl">
                      <label className="cursor-pointer bg-gradient-to-r from-emerald-500 to-indigo-600 text-white py-2.5 px-4 rounded-xl font-semibold text-sm text-center shadow-lg hover:opacity-95 flex items-center justify-center space-x-2">
                        <Upload className="w-4 h-4" />
                        <span>Upload Photo</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => handleImageUpload(e, setProfileImage)} 
                        />
                      </label>
                    </div>
                  </div>
                  <span className="mt-3 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                    Hover to update profile photo
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Highlights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Smart Agriculture', desc: 'Expertise in smart farming technologies, IoT sensors, and precision agriculture solutions.', icon: <Sprout className="w-8 h-8 text-emerald-400" />, gradient: 'from-emerald-500/20 to-teal-500/10' },
                { title: 'Full Stack Dev', desc: 'Proficient in Java, Spring Boot, MySQL, and responsive front-end web development.', icon: <Code2 className="w-8 h-8 text-teal-400" />, gradient: 'from-teal-500/20 to-cyan-500/10' },
                { title: 'Embedded Systems', desc: 'Hands-on experience with ESP32, STM32, Arduino, and IoT power generation systems.', icon: <Cpu className="w-8 h-8 text-indigo-400" />, gradient: 'from-indigo-500/20 to-purple-500/10' },
              ].map((item, idx) => (
                <div key={idx} className={`p-8 rounded-3xl border backdrop-blur-xl transition-all hover:-translate-y-1 shadow-xl relative overflow-hidden ${
                  darkMode ? 'bg-zinc-900/70 border-zinc-800' : 'bg-white/90 border-indigo-100 shadow-indigo-100/50'
                }`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} pointer-events-none`}></div>
                  <div className="relative z-10 space-y-4">
                    <div className="p-4 rounded-2xl w-fit bg-zinc-900/50 border border-white/10 shadow-inner">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 2. SKILLS SECTION (Interactive Grid Display) ================= */}
        {activeTab === 'skills' && (
          <div className="space-y-10 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-xs sm:text-sm font-bold uppercase">
                <Code2 className="w-4 h-4" />
                <span>Core Competencies & Stack</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Interactive Skills Grid
              </h2>
              <p className={`text-base sm:text-lg ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                Explore Prabakaran's technical proficiency spanning Agriculture Tech, Java Full Stack, and Embedded Systems.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  category: 'Programming Languages',
                  icon: <Code2 className="w-7 h-7 text-emerald-400" />,
                  skills: ['Java', 'JavaScript', 'SQL', 'Embedded C'],
                  color: 'from-emerald-500/20 to-teal-500/10'
                },
                {
                  category: 'Frameworks & Web',
                  icon: <Layers className="w-7 h-7 text-teal-400" />,
                  skills: ['Spring Boot', 'HTML5', 'CSS3', 'Bootstrap'],
                  color: 'from-teal-500/25 to-cyan-500/10'
                },
                {
                  category: 'Embedded & IoT',
                  icon: <Cpu className="w-7 h-7 text-indigo-400" />,
                  skills: ['STM32', 'ESP32', 'Arduino UNO', 'IoT Simulations'],
                  color: 'from-indigo-500/20 to-purple-500/10'
                },
                {
                  category: 'Databases & Tools',
                  icon: <Activity className="w-7 h-7 text-cyan-400" />,
                  skills: ['MySQL', 'Git & GitHub'],
                  color: 'from-cyan-500/20 to-blue-500/10'
                },
                {
                  category: 'Soft Skills',
                  icon: <Award className="w-7 h-7 text-amber-400" />,
                  skills: ['Active Listening', 'Public Speaking', 'Team Leadership'],
                  color: 'from-amber-500/20 to-orange-500/10'
                },
                {
                  category: 'Certifications & Honors',
                  icon: <ShieldCheck className="w-7 h-7 text-purple-400" />,
                  skills: ['IPCS Embedded Systems', 'Java Full Stack Cert', 'NCC ‘B’ Certificate', 'District Gold Medal (Dance/Parade)'],
                  color: 'from-purple-500/20 to-pink-500/10'
                },
              ].map((group, idx) => (
                <div key={idx} className={`group relative p-8 rounded-3xl border backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  darkMode ? 'bg-zinc-900/80 border-zinc-800 hover:border-indigo-500/50' : 'bg-white/95 border-indigo-100 shadow-xl hover:border-indigo-300'
                }`}>
                  <div className={`absolute inset-0 bg-gradient-to-br ${group.color} rounded-3xl pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity`}></div>
                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3.5 rounded-2xl bg-zinc-950/60 border border-white/10 shadow-inner">
                        {group.icon}
                      </div>
                      <h3 className="text-xl font-bold">{group.category}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {group.skills.map((skill, sIdx) => (
                        <span 
                          key={sIdx}
                          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all transform hover:scale-105 ${
                            darkMode 
                              ? 'bg-zinc-950/75 border-zinc-700/80 text-zinc-200 hover:border-emerald-400/60' 
                              : 'bg-indigo-50/90 border-indigo-200 text-indigo-900 hover:border-indigo-400'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 3. PROJECTS SECTION (Masonry Card Layout with Photo Upload) ================= */}
        {activeTab === 'projects' && (
          <div className="space-y-10 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-bold uppercase">
                <Rocket className="w-4 h-4" />
                <span>Featured Works</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Masonry Project Portfolio
              </h2>
              <p className={`text-base sm:text-lg ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                Practical, technology-driven solutions developed for agriculture and embedded energy generation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((proj, idx) => (
                <div key={proj.id} className={`group rounded-3xl overflow-hidden border backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between ${
                  darkMode ? 'bg-zinc-900/85 border-zinc-800' : 'bg-white/95 border-indigo-100 shadow-xl'
                }`}>
                  <div>
                    {/* Project Image Header with Upload Support */}
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={proj.image} 
                        alt={proj.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                      
                      <div className="absolute top-4 left-4">
                        <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/90 text-white text-xs font-bold shadow-lg">
                          {proj.category}
                        </span>
                      </div>

                      {/* Upload Photo Button for Project Card */}
                      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <label className="cursor-pointer bg-black/70 hover:bg-black text-white px-3 py-1.5 rounded-xl text-xs font-medium flex items-center space-x-1.5 border border-white/20 backdrop-blur-md">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Change Photo</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => handleImageUpload(e, (url) => {
                              const updated = [...projects];
                              updated[idx].image = url;
                              setProjects(updated);
                            })} 
                          />
                        </label>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl sm:text-2xl font-bold text-white drop-shadow-md">
                          {proj.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description & Tech Stack */}
                    <div className="p-6 sm:p-8 space-y-6">
                      <p className={`text-base leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                        {proj.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {proj.tech.map((t, tIdx) => (
                          <span 
                            key={tIdx} 
                            className={`px-3 py-1 rounded-xl text-xs font-semibold border ${
                              darkMode ? 'bg-zinc-800/90 border-zinc-700 text-teal-300' : 'bg-indigo-50 border-indigo-200 text-indigo-800'
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 pt-0 flex items-center justify-between border-t border-zinc-800/40">
                    <span className="text-xs text-zinc-400 font-medium truncate max-w-[55%]">
                      {proj.gallery
                        ? `${proj.gallery.length} project photos available`
                        : proj.link && proj.link !== '#'
                          ? proj.link.replace(/^https?:\/\//, '').replace(/\/$/, '')
                          : 'Hover card to upload custom project image'}
                    </span>
                    <button 
                      type="button"
                      onClick={() => {
                        setSelectedProject(proj);
                        setActiveGalleryIdx(0);
                      }}
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-white font-semibold text-sm shadow-md hover:opacity-95 transition-all"
                    >
                      <span>View Details</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 4. EXPERIENCE SECTION (Internships) ================= */}
        {activeTab === 'experience' && (
          <div className="space-y-10 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-teal-500/15 border border-teal-500/30 text-teal-400 text-xs sm:text-sm font-bold uppercase">
                <Briefcase className="w-4 h-4" />
                <span>Professional Exposure</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Internships & Training
              </h2>
              <p className={`text-base sm:text-lg ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                Hands-on industrial experience in dairy processing, agriculture entrepreneurship, and embedded systems.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {internships.map((intern, idx) => (
                <div key={idx} className={`group rounded-3xl p-6 sm:p-8 border backdrop-blur-xl transition-all hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between ${
                  darkMode ? 'bg-zinc-900/80 border-zinc-800' : 'bg-white/95 border-indigo-100 shadow-xl'
                }`}>
                  <div className="space-y-6">
                    <button
                      type="button"
                      onClick={() =>
                        intern.image &&
                        setEnlargedImage({
                          src: intern.image,
                          title: intern.role,
                          subtitle: `${intern.company} • ${intern.period}`,
                          gallery: intern.gallery,
                          activeIdx: 0
                        })
                      }
                      className="relative block w-full h-44 rounded-2xl overflow-hidden border border-white/10 shadow-inner cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-emerald-400"
                    >
                      <img src={intern.image} alt={intern.company} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <span className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold shadow">
                        {intern.period}
                      </span>
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/70 text-white text-xs font-semibold flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-white/20">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>{intern.gallery ? `View ${intern.gallery.length} Photos` : 'Click to enlarge'}</span>
                      </span>
                    </button>

                    <div className="space-y-2">
                      <h3 className="text-xl font-bold">{intern.role}</h3>
                      <h4 className="text-sm font-semibold text-emerald-400">{intern.company}</h4>
                    </div>

                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                      {intern.description}
                    </p>

                    {intern.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {intern.skills.map((s, sIdx) => (
                          <span key={sIdx} className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                            darkMode ? 'bg-zinc-950 border-zinc-800 text-teal-300' : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                          }`}>
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-6 mt-6 border-t border-zinc-800/45 flex items-center justify-between text-xs text-zinc-400">
                    {intern.gallery && intern.gallery.length > 0 ? (
                      <button
                        type="button"
                        onClick={() =>
                          setEnlargedImage({
                            src: intern.image || intern.gallery![0].src,
                            title: intern.role,
                            subtitle: `${intern.company} • ${intern.period}`,
                            gallery: intern.gallery,
                            activeIdx: 0
                          })
                        }
                        className="inline-flex items-center space-x-1.5 text-emerald-400 font-semibold hover:underline"
                      >
                        <Images className="w-4 h-4" />
                        <span>View Training Gallery ({intern.gallery.length} photos)</span>
                      </button>
                    ) : (
                      <span>Verified Internship</span>
                    )}
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 5. EDUCATION SECTION ================= */}
        {activeTab === 'education' && (
          <div className="space-y-10 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-400 text-xs sm:text-sm font-bold uppercase">
                <GraduationCap className="w-4 h-4" />
                <span>Academic Background</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Education & Qualifications
              </h2>
              <p className={`text-base sm:text-lg ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                Strong academic foundation in Agriculture Engineering and higher secondary sciences.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {[
                {
                  degree: personalInfo.degree,
                  institution: 'Dhanalakshmi Srinivasan University, Tiruchirappalli',
                  period: '2023 – 2027 (Pursuing)',
                  details: 'Focusing on smart farming technologies, agricultural machinery, and sustainable crop management.',
                  badge: 'Undergraduate Degree',
                  icon: <GraduationCap className="w-6 h-6 text-emerald-400" />
                },
                {
                  degree: 'Higher Secondary Course (HSC)',
                  institution: 'Bharathidasan Matriculation Higher Secondary School',
                  period: '2023',
                  details: 'Percentage: 74% — Specialized in science and mathematics.',
                  badge: 'HSC Education',
                  icon: <BookOpen className="w-6 h-6 text-teal-400" />
                },
                {
                  degree: 'Secondary School Leaving Certificate (SSLC)',
                  institution: 'Bharathidasan Matriculation Higher Secondary School',
                  period: '2020',
                  details: 'Built strong core fundamentals in science, mathematics, and communication.',
                  badge: 'SSLC Education',
                  icon: <Award className="w-6 h-6 text-indigo-400" />
                },
              ].map((edu, idx) => (
                <div key={idx} className={`p-8 rounded-3xl border backdrop-blur-xl transition-all hover:scale-[1.01] shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6 ${
                  darkMode ? 'bg-zinc-900/85 border-zinc-800' : 'bg-white/95 border-indigo-100 shadow-indigo-100/50'
                }`}>
                  <div className="flex items-start space-x-5">
                    <div className="p-4 rounded-2xl bg-zinc-950/70 border border-white/10 shrink-0">
                      {edu.icon}
                    </div>
                    <div className="space-y-2">
                      <span className="px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-400 text-xs font-bold">
                        {edu.badge}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold">{edu.degree}</h3>
                      <h4 className="text-base font-semibold text-emerald-400">{edu.institution}</h4>
                      <p className={`text-sm ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        {edu.details}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <span className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500/20 to-indigo-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-sm">
                      {edu.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 6. CERTIFICATIONS SECTION (With Photo Upload) ================= */}
        {activeTab === 'certifications' && (
          <div className="space-y-10 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs sm:text-sm font-bold uppercase">
                <Award className="w-4 h-4" />
                <span>Credentials & Badges</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Certifications & Achievements
              </h2>
              <p className={`text-base sm:text-lg ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                Verified certifications in Java Full Stack, Agriculture Engineering, Hackathon participation, Industrial Visits, and NCC achievements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {certifications.map((cert, idx) => (
                <div key={idx} className={`group rounded-3xl overflow-hidden border backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between ${
                  darkMode ? 'bg-zinc-900/85 border-zinc-800' : 'bg-white/95 border-indigo-100 shadow-xl'
                }`}>
                  <div>
                    {/* Certification Image Banner with Click-to-Enlarge & Upload Photo Feature */}
                    <div
                      onClick={() =>
                        cert.image &&
                        setEnlargedImage({
                          src: cert.image,
                          title: cert.title,
                          subtitle: `${cert.issuer} • ${cert.date}`
                        })
                      }
                      className="relative h-56 overflow-hidden cursor-zoom-in"
                    >
                      <img src={cert.image} alt={cert.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
                      
                      <div className="absolute top-4 left-4">
                        <span className="px-3.5 py-1.5 rounded-full bg-amber-500 text-zinc-950 font-bold text-xs shadow-lg">
                          {cert.date}
                        </span>
                      </div>

                      {/* Enlarge & Upload Photo Buttons for Certification Card */}
                      <div className="absolute top-4 right-4 flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="bg-black/70 text-white px-2.5 py-1.5 rounded-xl text-xs font-medium flex items-center space-x-1 border border-white/20 backdrop-blur-md">
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>Enlarge</span>
                        </span>
                        <label
                          onClick={(e) => e.stopPropagation()}
                          className="cursor-pointer bg-black/70 hover:bg-black text-white px-3 py-1.5 rounded-xl text-xs font-medium flex items-center space-x-1.5 border border-white/20 backdrop-blur-md"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload Photo</span>
                          <input 
                            type="file" 
                            accept="image/*" 
                            className="hidden" 
                            onChange={(e) => handleImageUpload(e, (url) => {
                              const updated = [...certifications];
                              updated[idx].image = url;
                              setCertifications(updated);
                            })} 
                          />
                        </label>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white drop-shadow-md">
                          {cert.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-emerald-400">{cert.issuer}</span>
                        <span className={`text-xs font-mono px-3 py-1 rounded-lg border shrink-0 ${darkMode ? 'bg-zinc-800 border-zinc-700 text-zinc-300' : 'bg-indigo-50 border-indigo-200 text-indigo-900'}`}>
                          ID: {cert.credentialId}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 pt-0 flex items-center justify-between border-t border-zinc-800/40 text-xs text-zinc-400">
                    <span>Click certificate image to view full size</span>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= 7. CONTACT SECTION & GEMINI AI ASSISTANT ================= */}
        {activeTab === 'contact' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs sm:text-sm font-bold uppercase">
                <Mail className="w-4 h-4" />
                <span>Get In Touch</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Contact & AI AgTech Assistant
              </h2>
              <p className={`text-base sm:text-lg ${darkMode ? 'text-zinc-300' : 'text-zinc-600'}`}>
                Reach out for professional opportunities or chat instantly with Prabakaran's virtual AI assistant powered by Gemini.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Contact Info & Form */}
              <div className={`lg:col-span-6 p-8 sm:p-10 rounded-3xl border backdrop-blur-xl shadow-2xl space-y-8 ${
                darkMode ? 'bg-zinc-900/85 border-zinc-800' : 'bg-white/95 border-indigo-100 shadow-indigo-100/50'
              }`}>
                <h3 className="text-2xl font-bold">Contact Information</h3>

                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Email Address</span>
                      <p className="text-base font-bold">{personalInfo.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="p-3.5 rounded-2xl bg-teal-500/15 border border-teal-500/30 text-teal-400">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Phone Number</span>
                      <p className="text-base font-bold">{personalInfo.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="p-3.5 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Location</span>
                      <p className="text-base font-bold">{personalInfo.location}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-zinc-800/50">
                  <form onSubmit={(e) => { e.preventDefault(); alert("Thank you! Your message has been sent successfully. Prabakaran will respond shortly."); }} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-zinc-400">Your Name</label>
                      <input type="text" required placeholder="Recruiter / Collaborator Name" className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 ${darkMode ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-indigo-50/50 border-indigo-200 text-zinc-900'}`} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-zinc-400">Your Email</label>
                      <input type="email" required placeholder="your.email@company.com" className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 ${darkMode ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-indigo-50/50 border-indigo-200 text-zinc-900'}`} />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider mb-2 text-zinc-400">Message</label>
                      <textarea rows={3} required placeholder="Discuss an Agriculture Engineering or Java Full Stack opportunity..." className={`w-full px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 ${darkMode ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-indigo-50/50 border-indigo-200 text-zinc-900'}`}></textarea>
                    </div>
                    <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-indigo-600 text-white font-bold text-base shadow-lg shadow-teal-500/30 hover:opacity-95 transition-all flex items-center justify-center space-x-2">
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </button>
                  </form>
                </div>
              </div>

              {/* Gemini AI AgTech Chatbot */}
              <div className={`lg:col-span-6 p-6 sm:p-8 rounded-3xl border backdrop-blur-xl shadow-2xl flex flex-col h-[640px] ${
                darkMode ? 'bg-zinc-900/85 border-zinc-800' : 'bg-white/95 border-indigo-100 shadow-indigo-100/50'
              }`}>
                <div className="flex items-center space-x-3 pb-6 border-b border-zinc-800/50">
                  <div className="p-3 rounded-2xl bg-gradient-to-tr from-emerald-500 to-indigo-600 text-white shadow-md">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold flex items-center space-x-2">
                      <span>Ask Prabakaran's AI Assistant</span>
                      <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                    </h3>
                    <p className="text-xs text-emerald-400 font-medium">Powered by Gemini AI (Live Q&A)</p>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-2">
                  {chatMessages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-md ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-br-none'
                          : darkMode ? 'bg-zinc-950 border border-zinc-800 text-zinc-200 rounded-bl-none' : 'bg-indigo-50 border border-indigo-200 text-indigo-950 rounded-bl-none'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isAiLoading && (
                    <div className="flex justify-start">
                      <div className={`p-4 rounded-2xl text-sm ${darkMode ? 'bg-zinc-950 text-zinc-400' : 'bg-indigo-50 text-indigo-800'}`}>
                        <span className="animate-pulse">Thinking & compiling response...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Chat Input */}
                <form onSubmit={handleSendMessage} className="pt-4 border-t border-zinc-800/50 flex space-x-2">
                  <input 
                    type="text" 
                    value={chatInput} 
                    onChange={(e) => setChatInput(e.target.value)} 
                    placeholder="Ask about skills, projects, or agriculture tech..." 
                    className={`flex-1 px-4 py-3 rounded-xl border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 ${darkMode ? 'bg-zinc-950 border-zinc-800 text-white' : 'bg-indigo-50/50 border-indigo-200 text-zinc-900'}`} 
                  />
                  <button type="submit" disabled={isAiLoading} className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-white font-bold shadow-md hover:opacity-95 transition-all disabled:opacity-50">
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className={`mt-20 border-t py-12 transition-colors duration-300 relative z-10 ${darkMode ? 'bg-zinc-950 border-zinc-900 text-zinc-400' : 'bg-white border-indigo-100 text-zinc-600'}`}>
        <div className="container-xxl max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-indigo-600 flex items-center justify-center text-white font-bold">
              P
            </div>
            <div>
              <span className="font-bold text-base bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent">
                Prabakaran
              </span>
              <p className="text-xs">B.Tech. Agriculture Engineering & Full Stack Portfolio</p>
            </div>
          </div>

          <div className="text-xs">
            © {new Date().getFullYear()} Prabakaran. All rights reserved. Built with passion for Agriculture & Tech.
          </div>
        </div>
      </footer>

      {/* Full Resume Modal */}
      {resumeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className={`relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border p-8 sm:p-12 shadow-2xl ${
            darkMode ? 'bg-zinc-950 border-indigo-900/60 text-zinc-100' : 'bg-white border-indigo-200 text-zinc-900'
          }`}>
            <button 
              onClick={() => setResumeModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-zinc-800/80 text-white hover:bg-zinc-700 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="space-y-8">
              <div className="text-center border-b pb-6 border-zinc-800/50 space-y-2">
                <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                  Prabakaran
                </h2>
                <p className="text-sm font-medium text-emerald-400">{personalInfo.location}  |  {personalInfo.email}  |  {personalInfo.phone}</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold border-l-4 border-emerald-400 pl-3">Career Objective</h3>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {personalInfo.objective}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold border-l-4 border-teal-400 pl-3">Education</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-bold text-base">{personalInfo.degree}</h4>
                    <p className="text-sm text-emerald-400">{personalInfo.university}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-base">Higher Secondary Course (HSC) & SSLC</h4>
                    <p className="text-sm text-zinc-400">Bharathidasan Matriculation Higher Secondary School (HSC: 74%, SSLC: 2020)</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold border-l-4 border-indigo-400 pl-3">Internships & Experience</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li><strong className="text-emerald-400">Industrial Intern, Aavin Industries:</strong> Dairy processing operations & automated quality control systems.</li>
                  <li><strong className="text-emerald-400">Entrepreneurship in Agriculture, AgriTech Innovation Cell:</strong> Entrepreneurship and innovation in the agriculture sector.</li>
                  <li><strong className="text-emerald-400">Embedded Systems Intern, IPCS Global:</strong> Microcontroller platforms & IoT hands-on implementation.</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold border-l-4 border-purple-400 pl-3">Projects</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li><strong className="text-emerald-400">AGRI-SYNC:</strong> Smart agricultural management platform built and deployed using Google AI Studio, GitHub, and Vercel Connection.</li>
                  <li><strong className="text-emerald-400">Footstep Generator Dual System:</strong> Power generator converting footstep mechanical energy to electrical power using Dual System Integration, Arduino UNO, and Piezoelectric sensors.</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold border-l-4 border-amber-400 pl-3">Certifications & Honors</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm">
                  <li>Science Tech Fest 2025 (TechSynergy) – 2nd Prize in Project Expo (DSU)</li>
                  <li>Java Full Stack Development Certification – IPCS Global</li>
                  <li>Food Processing & Value Addition Certificate Course – Dept. of Agriculture Engineering, DSU</li>
                  <li>DSU HACK-O-VERSE '24 – Hackathon Participation Certificate</li>
                  <li>NCC ‘B’ Certificate (Grade ‘A’), CATC Camp Certificate & District Level Gold Medal</li>
                  <li>Industrial Visit Certificate – Benchmark Tea & Chocolate Factory, Ooty</li>
                </ul>
              </div>

              <div className="pt-6 border-t border-zinc-800/50 flex justify-end space-x-4">
                <button 
                  onClick={() => { alert("Resume download started!"); setResumeModalOpen(false); }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-white font-bold text-sm shadow-lg hover:opacity-95"
                >
                  Download PDF Resume
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Project Details & Gallery Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl border p-6 sm:p-10 shadow-2xl ${
              darkMode ? 'bg-zinc-950 border-indigo-900/60 text-zinc-100' : 'bg-white border-indigo-200 text-zinc-900'
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 z-20 p-2.5 rounded-xl bg-zinc-800/90 text-white hover:bg-zinc-700 transition-colors"
              aria-label="Close project details"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              {/* Header */}
              <div className="pr-12 space-y-3">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <Images className="w-3.5 h-3.5" />
                  <span>{selectedProject.category}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                  {selectedProject.title}
                </h2>
                <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 rounded-xl text-xs font-semibold border ${
                          darkMode ? 'bg-zinc-900 border-zinc-700 text-teal-300' : 'bg-indigo-50 border-indigo-200 text-indigo-800'
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {selectedProject.link && selectedProject.link !== '#' && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-white font-semibold text-xs sm:text-sm shadow-md hover:opacity-95 transition-all"
                    >
                      <span>Open Live App</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Main Photo Showcase + Thumbnails */}
              {selectedProject.gallery && selectedProject.gallery.length > 0 ? (
                <div className="space-y-4">
                  <div className={`relative rounded-2xl overflow-hidden border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-100 border-indigo-100'}`}>
                    <div className="relative h-72 sm:h-[420px] flex items-center justify-center bg-black/90">
                      <img
                        src={selectedProject.gallery[activeGalleryIdx].src}
                        alt={selectedProject.gallery[activeGalleryIdx].caption}
                        className="max-h-full max-w-full object-contain"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setActiveGalleryIdx((prev) =>
                            prev === 0 ? selectedProject.gallery!.length - 1 : prev - 1
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 transition-all"
                        aria-label="Previous photo"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setActiveGalleryIdx((prev) =>
                            prev === selectedProject.gallery!.length - 1 ? 0 : prev + 1
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black text-white border border-white/20 transition-all"
                        aria-label="Next photo"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-bold border border-white/15">
                        {activeGalleryIdx + 1} / {selectedProject.gallery.length}
                      </div>
                    </div>

                    <div className={`px-4 py-3 text-sm font-medium ${darkMode ? 'bg-zinc-900 text-zinc-200' : 'bg-indigo-50 text-indigo-950'}`}>
                      {selectedProject.gallery[activeGalleryIdx].caption}
                    </div>
                  </div>

                  {/* Thumbnail Grid of All Uploaded Project Images */}
                  <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                    {selectedProject.gallery.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveGalleryIdx(idx)}
                        className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                          activeGalleryIdx === idx
                            ? 'border-emerald-400 scale-105 shadow-lg shadow-emerald-500/30'
                            : darkMode
                              ? 'border-zinc-800 opacity-70 hover:opacity-100'
                              : 'border-indigo-100 opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={item.src}
                          alt={item.caption}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ) : selectedProject.link && selectedProject.link !== '#' ? (
                <div className={`rounded-2xl overflow-hidden border ${darkMode ? 'border-zinc-800 bg-zinc-900' : 'border-indigo-200 bg-indigo-50/50'}`}>
                  <div className={`flex items-center justify-between px-4 py-2.5 border-b text-xs ${darkMode ? 'border-zinc-800 bg-zinc-900 text-zinc-300' : 'border-indigo-100 bg-white text-zinc-700'}`}>
                    <span className="font-mono truncate">{selectedProject.link}</span>
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 font-semibold text-emerald-400 hover:underline shrink-0 ml-3"
                    >
                      <span>Open in New Tab</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <iframe
                    src={selectedProject.link}
                    title={selectedProject.title}
                    className="w-full h-[460px] bg-white"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="rounded-2xl overflow-hidden border border-zinc-800/40">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full max-h-96 object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Enlarged Image & Training Gallery Lightbox Modal */}
      {enlargedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setEnlargedImage(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-w-5xl w-full max-h-[92vh] flex flex-col rounded-3xl overflow-hidden border shadow-2xl ${
              darkMode ? 'bg-zinc-950 border-indigo-900/60 text-zinc-100' : 'bg-white border-indigo-200 text-zinc-900'
            }`}
          >
            <div className={`flex items-center justify-between px-6 py-4 border-b ${darkMode ? 'border-zinc-800 bg-zinc-900/80' : 'border-indigo-100 bg-indigo-50/70'}`}>
              <div>
                <h3 className="text-lg sm:text-xl font-bold">{enlargedImage.title}</h3>
                {enlargedImage.subtitle && (
                  <p className="text-xs sm:text-sm text-emerald-400 font-medium">{enlargedImage.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setEnlargedImage(null)}
                className="p-2 rounded-xl bg-zinc-800/90 text-white hover:bg-zinc-700 transition-colors"
                aria-label="Close enlarged image"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {enlargedImage.gallery && enlargedImage.gallery.length > 0 ? (
              <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
                {(() => {
                  const currentIdx = enlargedImage.activeIdx ?? 0;
                  const currentItem = enlargedImage.gallery[currentIdx];
                  return (
                    <>
                      <div className={`relative rounded-2xl overflow-hidden border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-100 border-indigo-100'}`}>
                        <div className="relative h-72 sm:h-[440px] flex items-center justify-center bg-black/95">
                          <img
                            src={currentItem.src}
                            alt={currentItem.caption}
                            className="max-h-full max-w-full object-contain"
                          />

                          <button
                            type="button"
                            onClick={() =>
                              setEnlargedImage((prev) =>
                                prev && prev.gallery
                                  ? {
                                      ...prev,
                                      activeIdx:
                                        (prev.activeIdx ?? 0) === 0
                                          ? prev.gallery.length - 1
                                          : (prev.activeIdx ?? 0) - 1
                                    }
                                  : prev
                              )
                            }
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 hover:bg-black text-white border border-white/20 transition-all"
                            aria-label="Previous training photo"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setEnlargedImage((prev) =>
                                prev && prev.gallery
                                  ? {
                                      ...prev,
                                      activeIdx:
                                        (prev.activeIdx ?? 0) === prev.gallery.length - 1
                                          ? 0
                                          : (prev.activeIdx ?? 0) + 1
                                    }
                                  : prev
                              )
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 hover:bg-black text-white border border-white/20 transition-all"
                            aria-label="Next training photo"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>

                          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 text-white text-xs font-bold border border-white/15">
                            {currentIdx + 1} / {enlargedImage.gallery.length}
                          </div>
                        </div>

                        <div className={`px-4 py-3 text-sm font-medium ${darkMode ? 'bg-zinc-900 text-zinc-200' : 'bg-indigo-50 text-indigo-950'}`}>
                          {currentItem.caption}
                        </div>
                      </div>

                      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-2">
                        {enlargedImage.gallery.map((item, gIdx) => (
                          <button
                            key={gIdx}
                            type="button"
                            onClick={() =>
                              setEnlargedImage((prev) => (prev ? { ...prev, activeIdx: gIdx } : prev))
                            }
                            className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                              currentIdx === gIdx
                                ? 'border-emerald-400 scale-105 shadow-lg shadow-emerald-500/30'
                                : darkMode
                                  ? 'border-zinc-800 opacity-70 hover:opacity-100'
                                  : 'border-indigo-100 opacity-75 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={item.src}
                              alt={item.caption}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        ))}
                      </div>
                    </>
                  );
                })()}
              </div>
            ) : (
              <div className="p-4 sm:p-6 overflow-auto flex items-center justify-center bg-black/95">
                <img
                  src={enlargedImage.src}
                  alt={enlargedImage.title}
                  className="max-h-[76vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                />
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
