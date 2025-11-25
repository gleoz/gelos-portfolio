import React, { useState, useEffect } from 'react';
import './App.css'
import logo from './assets/logonig.jpg' 
import profilePic from './assets/portfolio.jpg' 

// Components
import Reveal from './components/Reveal';
import LogoLoop from './components/LogoLoop';
import GooeyNav from './components/GooeyNav'
import Threads from './components/Threads'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

import { 
  SiTypescript, SiTailwindcss, SiVercel, SiGithub, 
  SiDocker, SiPrisma, SiVite, SiStripe, SiReact, SiNextdotjs 
} from 'react-icons/si';

// --- 1. BIBLE VERSE FETCHER ---
const BibleVerse = () => {
  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://bible-api.com/?random=verse')
      .then(res => res.json())
      .then(data => {
        setVerse(data);
        setLoading(false);
      })
      .catch(err => console.error("Failed to fetch verse", err));
  }, []);

  if (loading) return <span style={{ fontSize: '0.8rem', color: '#888' }}>Loading verse...</span>;

  return (
  
    <div>
      <p style={{ 
        margin: 0, 
        fontSize: '0.9rem', 
        color: '#e0e0e0',   
        fontStyle: 'italic',
        fontFamily: 'Georgia, serif', 
        lineHeight: '1.4',
        textShadow: '0 1px 2px rgba(0,0,0,0.8)'
      }}>
        "{verse.text.trim()}"
      </p>
      <span style={{ 
        display: 'block', 
        fontSize: '0.75rem', 
        color: '#aaa', 
        marginTop: '8px', 
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '1px'
      }}>
        — {verse.reference}
      </span>
    </div>
  );
};

// --- TYPEWRITER COMPONENT ---
const Typewriter = ({ text, speed = 20 }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length-1) {
        setDisplayedText((prev) => prev + text[index]);
        index++;
      } else {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <p style={{ 
      margin: 0, 
      color: '#aaa', 
      fontSize: '0.85rem', 
      lineHeight: '1.5',
      fontFamily: 'monospace', 
      textAlign: 'left'
    }}>
      {displayedText}
      <span className="cursor">|</span> 
    </p>
  );
};

const techLogos = [
  { node: <SiTypescript color="#ffffff" />, title: "TypeScript", href: "#" },
  { node: <SiTailwindcss color="#ffffff" />, title: "Tailwind", href: "#" },
  { node: <SiVercel color="#ffffff" />, title: "Vercel", href: "#" },
  { node: <SiGithub color="#ffffff" />, title: "GitHub", href: "#" },
  { node: <SiDocker color="#ffffff" />, title: "Docker", href: "#" },
  { node: <SiPrisma color="#ffffff" />, title: "Prisma", href: "#" },
  { node: <SiVite color="#ffffff" />, title: "Vite", href: "#" },
  { node: <SiStripe color="#ffffff" />, title: "Stripe", href: "#" },
  { node: <SiReact color="#ffffff" />, title: "React", href: "#" },
  { node: <SiNextdotjs color="#ffffff" />, title: "Next.js", href: "#" },
];

function App() {
  
  const navItems = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ];

  const bioText = "I transform challenging ideas into simple, effective solutions. Let’s bring your next project to life!";

  return (
    <div className="App">
      
      <style>{`
        .logoloop__list { list-style: none !important; padding: 0; margin: 0; }
        @keyframes blink { 50% { opacity: 0; } }
        .cursor { animation: blink 1s step-end infinite; color: #fff; }
      `}</style>

      {/* 1. TOP LEFT CONTAINER (Logo + Bio) */}
      <div style={{ 
        position: 'fixed', 
        top: '20px', 
        left: '20px', 
        display: 'flex', 
        alignItems: 'flex-start', 
        gap: '15px', 
        zIndex: 1000,
        maxWidth: '400px' 
      }}>
        
        {/* Logo */}
        <img 
          src={logo} 
          alt="Logo" 
          style={{ 
            width: '50px', 
            height: 'auto', 
            cursor: 'pointer',
            marginTop: '5px'
          }} 
        />

        {/* Text Column (Only Typewriter here now) */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <Typewriter text={bioText} speed={30} />
        </div>

      </div>

      {/* 2. TOP RIGHT CONTAINER (Bible Verse) */}
      <div style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        width: '300px',
        textAlign: 'right', 
        zIndex: 1000,
        
        background: 'rgba(0, 0, 0, 0.4)', 
        backdropFilter: 'blur(5px)',       
        padding: '15px',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.1)', 
        boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
      }}>
        <BibleVerse />
      </div>

      {/* 3. Navigation */}
      <div style={{ position: 'fixed', top: '30px', left: '0', width: '100%', display: 'flex', justifyContent: 'center', zIndex: 999 }}>
        <GooeyNav items={navItems} />
      </div>

      {/* 4. Background */}
      <Threads amplitude={2.5} distance={0.4} enableMouseInteraction={true} />

      {/* 5. Hero Header */}
      <header id="home" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', paddingTop: '15vh', alignItems: 'center', textAlign: 'center' }}>
        <span style={{ border: '1px solid #333', padding: '5px 15px', borderRadius: '20px', fontSize: '0.9rem', marginBottom: '20px', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          Welcome
        </span>
        <h1 style={{ fontSize: '4rem', margin: '0 0 30px 0' }}>Gelo's Portfolio</h1>
        <img src={profilePic} alt="Profile" style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #222', marginBottom: '30px', boxShadow: '0 4px 20px rgba(0,0,0,0.5)' }} />
      </header>

      {/* 6. Main Content */}
      <main style={{ paddingBottom: '100px' }}>
        
        <section id="about">
          <Reveal>
            <About />
          </Reveal>
        </section>

        <section id="skills">
          <Reveal>
            <Skills />
          </Reveal>
        </section>

        <section id="projects">
          <Reveal>
            <Projects />
          </Reveal>
        </section>

        <section id="contact">
          <Reveal>
            <Contact />
          </Reveal>
        </section>

      </main>

      {/* 7. Logo Loop */}
      <div style={{ position: 'fixed', bottom: '0', left: '0', width: '100%', zIndex: 998, padding: '20px 0', maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)' }}>
        <LogoLoop logos={techLogos} speed={100} direction="left" logoHeight={35} gap={60} hoverSpeed={0} scaleOnHover={true} fadeOut={false} />
      </div>
      
    </div>
  )
}

export default App