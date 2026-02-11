'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useSpring } from 'framer-motion';

export default function Home() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // --- CUSTOM CURSOR LOGIC ---
  const cursorX = useSpring(0, { stiffness: 500, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 500, damping: 28 });
  const dotX = useSpring(0, { stiffness: 1000, damping: 40 });
  const dotY = useSpring(0, { stiffness: 1000, damping: 40 });

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 20);
      cursorY.set(e.clientY - 20);
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress(totalScroll / windowHeight);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // --- DATA ---
  const techStack = [
    { name: 'Next.js', img: 'https://cdn.simpleicons.org/nextdotjs/000000' },
    { name: 'React', img: 'https://cdn.simpleicons.org/react/61DAFB' },
    { name: 'Javascript', img: 'https://cdn.simpleicons.org/javascript/F7DF1E' },
    { name: 'Godot', img: 'https://cdn.simpleicons.org/godotengine/478CBF' },
    { name: 'PHP', img: 'https://cdn.simpleicons.org/php/777BB4' },
  ];

  const missions = [
    { name: "Spirit Guide", color: "bg-blue-400", type: "E-Commerce", img: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800", link: "https://spiritguide.gt.tc/" },
    { name: "C1 Terminal", color: "bg-green-400", type: "CLI Experimental", img: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=800", link: "https://c1-terminal.vercel.app" },
    { name: "RPG Prototype", color: "bg-purple-400", type: "Game Project", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800", link: "#" },
  ];

  const socials = [
    { name: 'WhatsApp', icon: '📞', color: 'bg-green-500', link: 'https://wa.me/628971566371' },
    { name: 'Instagram', icon: '📸', color: 'bg-pink-500', link: 'https://instagram.com/cep_mukhlish' },
    { name: 'Telegram', icon: '✈️', color: 'bg-blue-500', link: 'https://t.me/anjjsi' },
    { name: 'Email', icon: '✉️', color: 'bg-red-500', link: 'mailto:ailum.mukhlis@gmail.com' },
  ];

  const popVariant = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 200 } }
  };

  return (
    <main className={`min-h-screen cursor-none selection:bg-black selection:text-yellow-400 transition-colors duration-500 ${isTerminalOpen ? 'bg-black text-green-500 font-mono' : 'bg-[#FFDE03] text-[#1A1A1A] font-sans'}`}>
      
      {/* --- CUSTOM CURSOR --- */}
      {/* Lingkaran Besar: Normal (Hitam) */}
      <motion.div 
        style={{ x: cursorX, y: cursorY }} 
        className="fixed top-0 left-0 w-10 h-10 border-4 border-black rounded-full pointer-events-none z-[9999] hidden md:block shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)]" 
      />
      {/* Titik Kecil: Efek Negatif/Invert */}
      <motion.div 
        style={{ x: dotX, y: dotY }} 
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] hidden md:block mix-blend-difference" 
      />

      {/* Progress Line */}
      <div className="fixed top-0 left-0 h-2 bg-black z-[100]" style={{ width: `${scrollProgress * 100}%` }} />

      {/* --- NAVBAR --- */}
      <nav className="fixed top-6 w-full z-50 px-6 flex justify-between items-center">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: -5 }}
          onClick={() => scrollToSection('hero')} 
          className="bg-black text-white px-4 py-2 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-black italic text-xl uppercase cursor-pointer"
        >
          AIL<span className="text-red-500">!</span>
        </motion.div>
        
        <div className="flex gap-2 md:gap-4">
          {['About', 'Works', 'Contact'].map((item) => (
            <motion.button 
              key={item} 
              whileHover={{ y: 2, shadow: "none" }}
              onClick={() => scrollToSection(item.toLowerCase())} 
              className="bg-white px-3 py-1 md:px-5 md:py-2 border-4 border-black font-black uppercase text-[10px] md:text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
            >
              {item}
            </motion.button>
          ))}
          <button onClick={() => setIsTerminalOpen(!isTerminalOpen)} className="bg-black text-white border-4 border-black px-3 py-1 md:px-5 md:py-2 font-black text-[10px] md:text-xs shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] uppercase">T</button>
        </div>
      </nav>

      {/* --- HERO --- */}
      <section id="hero" className="min-h-screen flex flex-col justify-center px-6 md:px-20 pt-20">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popVariant}>
          <h2 className="bg-white border-4 border-black inline-block px-4 py-1 font-black uppercase text-sm mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">The Intro</h2>
          <h1 className="text-6xl md:text-[10vw] font-black uppercase italic leading-[0.85] mb-6 drop-shadow-[5px_5px_0px_#fff]">
            YAWWW !!!<br />HELLO GUYSS....<span className="text-red-600">.</span>
          </h1>
          <p className="text-2xl md:text-4xl font-black bg-white border-4 border-black p-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] max-w-3xl leading-tight">
            gini guys sebenernya gue ingin jadi Cybersecurity Expert, tapi karena gue suka ngulik codingan akhirnya gue mutusin buat jadi Fullstack Developer. Kalo kalian butuh bantuan soal codingan atau pengen ngobrolin project, jangan ragu buat reach out yaa!
          </p>
        </motion.div>
      </section>

      {/* --- MARQUEE --- */}
      <div className="bg-black py-6 overflow-hidden border-y-[6px] border-black flex">
        <motion.div 
          animate={{ x: [0, -1000] }} 
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
          className="flex whitespace-nowrap gap-10 text-white font-black uppercase italic text-4xl"
        >
          {Array(10).fill("REACT • NEXT.JS • JAVASCRIPT • PHP • GODOT • ").map((t, i) => <span key={i}>{t}</span>)}
        </motion.div>
      </div>

      {/* --- SKILLS --- */}
      <section id="skills" className="py-32 px-6 md:px-20">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popVariant} className="text-5xl font-black uppercase italic text-center mb-16 underline decoration-black decoration-8 underline-offset-8">My Secret Recipes</motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {techStack.map((tech, i) => (
            <motion.div 
              key={i} initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popVariant}
              whileHover={{ scale: 1.1, rotate: i % 2 === 0 ? 5 : -5 }}
              className="bg-white border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center gap-4"
            >
              <img src={tech.img} alt={tech.name} className="h-16 w-16 object-contain" />
              <p className="font-black uppercase text-sm">{tech.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- ABOUT --- */}
      <section id="about" className="py-32 px-6 md:px-20 bg-white border-y-[6px] border-black">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popVariant}
            className="bg-yellow-400 border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] self-start md:max-w-2xl"
          >
            <h3 className="text-4xl font-black uppercase mb-4 italic">Who Am I?</h3>
          </motion.div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popVariant} 
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
              <div className="bg-blue-400 border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
                  <h3 className="text-4xl font-black uppercase mb-4 italic leading-none"> Ailum Mukhlish Lahuddien.</h3>
                  <p className="font-bold text-xl leading-tight">
              oke guys perkenalkan nama gue Ailum Mukhlish Lahuddien, biasa dipanggil Ail, Mukhlis, Aellz terserah lu pada dah mau manggil apa. Gue lahir di Bandung pada tanggal 15 Mei 2006. Saat ini gue lagi menempuh pendidikan di Digitech University Informatika jurusan Teknik Informatika. Selain kuliah, gue juga suka banget codingan dan juga Organisasi, terutama di bidang web development dan game development. Kalo lagi gak ngoding, gue suka main game, atau dengerin musik.
            </p>
              </div>
              <div className="text-2xl font-black uppercase space-y-4">
                  <p className="bg-white border-4 border-black p-4 rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">Logic First, Design Later!</p>
                  <p className="bg-red-400 border-4 border-black p-4 -rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-white text-right">Debugging is my Cardio.</p>
              </div>
          </motion.div>
        </div>
      </section>

      {/* --- WORKS --- */}
      <section id="works" className="py-32 px-6 md:px-20">
        <h2 className="text-6xl font-black uppercase italic mb-20 drop-shadow-[4px_4px_0px_#fff]">My Missions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {missions.map((work, i) => (
            <motion.a 
              key={i} href={work.link} target="_blank"
              initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popVariant}
              whileHover={{ y: -10 }}
              className={`block border-[6px] border-black p-2 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] ${work.color}`}
            >
              <div className="bg-white border-4 border-black aspect-video overflow-hidden">
                <img src={work.img} alt={work.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              </div>
              <div className="p-4 bg-white border-t-4 border-black mt-2">
                <h3 className="text-2xl font-black uppercase">{work.name}</h3>
                <p className="font-bold opacity-50 text-[10px]">TAP TO OPEN INTELLIGENCE →</p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* --- CONTACT --- */}
      <section id="contact" className="py-40 px-6 bg-red-600 border-t-[6px] border-black">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: false }} variants={popVariant} className="text-center max-w-5xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-black uppercase italic text-white mb-16 drop-shadow-[6px_6px_0px_#000]">Talk me!</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {socials.map((soc, i) => (
              <motion.a 
                key={i} href={soc.link} target="_blank"
                whileHover={{ scale: 1.1, rotate: i % 2 === 0 ? 5 : -5 }}
                className={`${soc.color} border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-white font-black uppercase text-xl flex flex-col items-center gap-2`}
              >
                <span className="text-4xl">{soc.icon}</span>
                {soc.name}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </section>

      <footer className="py-12 bg-black text-white text-center font-black uppercase tracking-[0.4em] text-xs">
        <p> Created by aellz // Built with Next.js</p>
      </footer>

      {/* Terminal UI */}
      <AnimatePresence>
        {isTerminalOpen && (
          <motion.div 
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            className="fixed inset-0 z-[200] bg-black p-10 font-mono text-green-500 border-t-[10px] border-green-500"
          >
            <div className="flex justify-between items-center mb-10">
              <h2 className="bg-green-500 text-black px-4 font-black italic">ROOT_ACCESS</h2>
              <button onClick={() => setIsTerminalOpen(false)} className="bg-red-600 text-white px-4 py-1 border-2 border-white font-black text-xs uppercase cursor-pointer">Exit</button>
            </div>
            <p className="text-xl">&gt; Accessing informatics_archives...</p>
            <p className="mt-4 text-green-800 italic">&gt; System healthy. Happy coding!</p>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Public+Sans:wght@400;900&display=swap');
        body { font-family: 'Public Sans', sans-serif; overflow-x: hidden; scroll-behavior: smooth; }
        h1, h2, h3, button, nav { font-family: 'Archivo Black', sans-serif; }
        * { cursor: none !important; }
        ::-webkit-scrollbar { width: 14px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #fff; border: 4px solid #000; }
      `}</style>
    </main>
  );
}