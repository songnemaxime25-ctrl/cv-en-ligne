import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, ExternalLink, ArrowRight, User, Code2, MessageSquare, X, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactModal = ({ isOpen, onClose }) => {
  const modalRef = useRef(null);
  const overlayRef = useRef(null);
  
  const [missionType, setMissionType] = useState('web');
  const [budgetType, setBudgetType] = useState('small');
  const [customBudget, setCustomBudget] = useState('');
  const [budgetError, setBudgetError] = useState('');

  const handleBudgetChange = (e) => {
    const val = e.target.value;
    setCustomBudget(val);
    if (val.trim() && !/^[\d\s.,]+(?:\$|€|FCFA)$/i.test(val.trim())) {
      setBudgetError("Format invalide. Ex: 500 $, 300 €, 250 000 FCFA");
    } else {
      setBudgetError("");
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, display: 'flex' });
      gsap.fromTo(modalRef.current, 
        { y: 50, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out', delay: 0.1 }
      );
    } else {
      document.body.style.overflow = 'auto';
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.3, display: 'none' });
    }
  }, [isOpen]);

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[100] hidden items-center justify-center p-4 md:p-6 bg-background/80 backdrop-blur-sm">
      <div 
        className="absolute inset-0" 
        onClick={onClose}
      ></div>
      
      <div 
        ref={modalRef} 
        className="relative w-full max-w-2xl bg-secondaryBg/90 backdrop-blur-2xl border border-bordercolor rounded-3xl md:rounded-[2.5rem] shadow-[0_0_40px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] -mr-20 -mt-20 rounded-full pointer-events-none"></div>
        
        <div className="flex justify-between items-center p-6 md:p-8 border-b border-bordercolor/50 z-10">
          <div>
            <h3 className="font-instrument italic text-3xl md:text-4xl text-textmain">Démarrer un projet</h3>
            <p className="font-sora text-sm text-graytext mt-1">Parlez-moi de votre vision.</p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-background/50 border border-bordercolor flex items-center justify-center text-graytext hover:text-textmain hover:bg-bordercolor transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 md:p-8 overflow-y-auto z-10 custom-scrollbar">
          <form className="flex flex-col gap-5 md:gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="font-sora text-sm text-graytext">Nom ou Entreprise</label>
              <input 
                type="text" 
                placeholder="Votre nom complet" 
                className="w-full bg-background/50 border border-bordercolor rounded-xl px-4 py-3 font-sora text-textmain focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-sora text-sm text-graytext">Email</label>
              <input 
                type="email" 
                placeholder="contact@exemple.com" 
                className="w-full bg-background/50 border border-bordercolor rounded-xl px-4 py-3 font-sora text-textmain focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>

            <div className="flex flex-col md:flex-row gap-5 md:gap-6">
              <div className="flex flex-col gap-2 flex-1">
                <label className="font-sora text-sm text-graytext">Type de mission</label>
                <select 
                  value={missionType}
                  onChange={(e) => setMissionType(e.target.value)}
                  className="w-full bg-background/50 border border-bordercolor rounded-xl px-4 py-3 font-sora text-textmain focus:outline-none focus:border-primary/50 transition-colors appearance-none"
                >
                  <option value="web">Développement Web/App</option>
                  <option value="saas">Création SaaS / IA</option>
                  <option value="design">Design / Branding</option>
                  <option value="consulting">Consulting Technique</option>
                  <option value="autre">Autre</option>
                </select>
                {missionType === 'autre' && (
                  <div className="mt-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <input 
                      type="text" 
                      placeholder="Précisez votre mission" 
                      className="w-full bg-background/50 border border-bordercolor rounded-xl px-4 py-3 font-sora text-textmain focus:outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <label className="font-sora text-sm text-graytext">Budget estimé</label>
                <select 
                  value={budgetType}
                  onChange={(e) => setBudgetType(e.target.value)}
                  className="w-full bg-background/50 border border-bordercolor rounded-xl px-4 py-3 font-sora text-textmain focus:outline-none focus:border-primary/50 transition-colors appearance-none"
                >
                  <option value="small">&lt; 1 000 €</option>
                  <option value="medium">1 000 € - 5 000 €</option>
                  <option value="large">5 000 € - 10 000 €</option>
                  <option value="enterprise">&gt; 10 000 €</option>
                  <option value="tbd">À définir</option>
                </select>
                {budgetType === 'tbd' && (
                  <div className="mt-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <input 
                      type="text" 
                      value={customBudget}
                      onChange={handleBudgetChange}
                      placeholder="Ex: 500 $, 300 €, 250 000 FCFA" 
                      className={`w-full bg-background/50 border ${budgetError ? 'border-red-500/50 focus:border-red-500' : 'border-bordercolor focus:border-primary/50'} rounded-xl px-4 py-3 font-sora text-textmain focus:outline-none transition-colors`}
                    />
                    {budgetError && (
                      <p className="text-red-400 text-xs font-sora mt-1.5 ml-1">{budgetError}</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-sora text-sm text-graytext">Message</label>
              <textarea 
                rows="4" 
                placeholder="Décrivez votre projet en quelques mots..." 
                className="w-full bg-background/50 border border-bordercolor rounded-xl px-4 py-3 font-sora text-textmain focus:outline-none focus:border-primary/50 transition-colors resize-none"
              ></textarea>
            </div>

            <button className="magnetic-btn w-full bg-primary text-textmain py-4 rounded-xl font-sora font-semibold flex items-center justify-center gap-2 shadow-[0_10px_20px_rgba(108,99,255,0.2)] hover:bg-primary/90 mt-2">
              <Send size={18} />
              Envoyer la demande
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'bg-secondaryBg/80 backdrop-blur-xl border-bordercolor shadow-lg', targets: navRef.current },
        onEnter: () => gsap.to(navRef.current, { backgroundColor: 'rgba(17, 24, 39, 0.8)', backdropFilter: 'blur(24px)', border: '1px solid #1E293B', duration: 0.3 }),
        onLeaveBack: () => gsap.to(navRef.current, { backgroundColor: 'transparent', backdropFilter: 'blur(0px)', border: '1px solid transparent', duration: 0.3 })
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <nav ref={navRef} className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 md:px-8 md:py-4 rounded-full flex items-center justify-center md:justify-between gap-6 md:gap-12 transition-colors text-textmain border border-transparent w-[90%] sm:w-auto max-w-full">
      <a href="#" className="font-sora font-bold tracking-tight text-xl hover-lift shrink-0">SM.</a>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href="#about" className="hover:text-primary transition-colors hover-lift">À propos</a>
        <a href="#experience" className="hover:text-primary transition-colors hover-lift">Expérience</a>
        <a href="#skills" className="hover:text-primary transition-colors hover-lift">Compétences</a>
        <a href="#contact" className="hover:text-primary transition-colors hover-lift">Contact</a>
      </div>
    </nav>
  );
};

const Hero = ({ onOpenContact }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-element', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.1
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-background pt-24 pb-16 md:pt-0 md:pb-0">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
          alt="Digital texture" 
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-5xl mx-auto">
        <div className="hero-element w-24 h-24 md:w-32 md:h-32 rounded-full bg-secondaryBg/50 border-2 border-primary/30 flex items-center justify-center mb-6 md:mb-8 backdrop-blur-md overflow-hidden shrink-0">
          <span className="font-sora text-3xl md:text-4xl text-graytext font-light">SM</span>
        </div>

        <h1 className="hero-element font-sora font-bold text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-textmain tracking-tight mb-4 text-glow leading-tight">
          SONGNE G.D Maxime
        </h1>
        
        <h2 className="hero-element font-instrument italic text-2xl sm:text-3xl md:text-5xl text-primary mb-8 px-4">
          Créateur de contenu et développeur
        </h2>

        <div className="hero-element flex flex-wrap justify-center items-center gap-2 sm:gap-4 text-graytext font-fira text-xs sm:text-sm md:text-base mb-10 w-full">
          <span>6+ ans d'expérience</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 hidden sm:block"></span>
          <span className="hidden sm:block">15+ projets</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 hidden sm:block"></span>
          <span className="hidden sm:block">Togo</span>
        </div>

        <div className="hero-element flex flex-col sm:flex-row items-center justify-center gap-4 w-full px-4 sm:px-0">
          <button onClick={onOpenContact} className="magnetic-btn w-full sm:w-auto bg-primary text-textmain px-8 py-4 rounded-full font-sora font-semibold flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(108,99,255,0.2)] hover:bg-primary/90">
            <Mail size={20} />
            Démarrer un projet
          </button>
          <a href="#experience" className="magnetic-btn w-full sm:w-auto bg-secondaryBg backdrop-blur-sm border border-bordercolor text-textmain px-8 py-4 rounded-full font-sora font-semibold flex items-center justify-center gap-2 hover:bg-secondaryBg/80">
            Explorer mon profil
          </a>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-content', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-32 px-6 bg-secondaryBg relative">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
        <div className="lg:w-1/3 flex-shrink-0">
          <h2 className="about-content font-instrument italic text-4xl md:text-5xl lg:text-7xl text-textmain sticky top-24 md:top-32">
            À propos
          </h2>
        </div>
        
        <div className="hidden lg:block absolute left-1/3 top-0 bottom-0 w-[2px] bg-bordercolor">
          <div className="w-full h-32 bg-primary rounded-full animate-pulse opacity-80 shadow-[0_0_15px_rgba(108,99,255,0.5)]"></div>
        </div>

        <div className="lg:w-2/3 flex flex-col gap-6 md:gap-8 text-base md:text-lg lg:text-xl text-graytext leading-relaxed font-sora">
          <p className="about-content">
            Ingénieur logiciel et stratège digital avec une expertise pointue dans le développement d'architectures web modernes et de solutions SaaS innovantes. Mon parcours, qui allie une solide formation technique fondamentale à une maîtrise avancée de l'écosystème digital contemporain, me permet d'aborder les défis technologiques avec une rigueur analytique exceptionnelle.
          </p>
          <p className="about-content">
            Aujourd'hui, je fusionne l'ingénierie logicielle, l'intelligence artificielle et l'expérience utilisateur pour concevoir des produits à forte valeur ajoutée. Fondateur et Lead Développeur de <strong className="text-primary font-semibold">VyronBook IA</strong>, je dirige la conception technique d'une plateforme d'automatisation intelligente révolutionnant la création d'assets marketing, démontrant ma capacité à transformer une vision complexe en un instrument digital parfaitement exécuté.
          </p>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  const experiences = [
    {
      period: "2022 - Présent",
      title: "Développeur Web & Architecte SaaS",
      company: "Indépendant",
      desc: "Conception et déploiement d'applications web haute-performance et d'écosystèmes digitaux sur mesure. Implémentation d'architectures front-end robustes avec React/Vite, optimisation de l'expérience utilisateur via des micro-interactions avancées, et intégration fluide d'APIs complexes pour répondre aux exigences stratégiques des clients B2B."
    },
    {
      period: "2021 - Présent",
      title: "Stratège en Contenu Digital & Marketing",
      company: "Freelance",
      desc: "Élaboration et direction de campagnes marketing data-driven. Création d'identités visuelles percutantes et de supports publicitaires optimisés pour la conversion. Analyse des métriques d'engagement et ajustement continu des stratégies d'acquisition pour maximiser le ROI et asseoir la présence en ligne des marques partenaires."
    },
    {
      period: "2023 - Présent",
      title: "CEO & Lead Ingénieur",
      company: "VyronBook IA & Chariow",
      desc: "Fondateur et architecte principal de VyronBook IA, une solution SaaS de génération automatisée assistée par l'intelligence artificielle. Conception du pipeline de génération d'ebooks, des modèles de rendu 3D, et de l'architecture serveur. Auteur d'un guide technique et stratégique de référence sur la monétisation via la plateforme Chariow."
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.exp-card');
      
      cards.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            onEnter: () => {
              gsap.to(`.dot-${i}`, { scale: 1.5, opacity: 1, duration: 0.3, yoyo: true, repeat: 1 });
              gsap.to(`.dot-${i}`, { backgroundColor: '#6C63FF', borderColor: '#8B5CF6', duration: 0.3, delay: 0.3 });
            }
          },
          x: i % 2 === 0 ? -30 : 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-20 md:py-32 px-6 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-instrument italic text-4xl md:text-5xl lg:text-7xl text-textmain mb-16 md:mb-24 text-center">
          Expérience
        </h2>

        <div className="relative" ref={timelineRef}>
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-bordercolor -translate-x-1/2"></div>
          {/* Mobile Timeline Line */}
          <div className="md:hidden absolute left-4 top-0 bottom-0 w-px bg-bordercolor"></div>

          <div className="flex flex-col gap-12 md:gap-24">
            {experiences.map((exp, i) => (
              <div key={i} className={`relative flex md:justify-between items-center w-full ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} flex-col`}>
                
                {/* Timeline Dot */}
                <div className={`absolute md:left-1/2 left-4 -translate-x-1/2 w-4 h-4 rounded-full bg-secondaryBg border-2 border-bordercolor z-10 dot-${i} transition-colors shadow-[0_0_10px_rgba(0,0,0,0.5)] mt-6 md:mt-0`}></div>

                <div className={`md:w-[45%] w-full pl-12 md:pl-0 exp-card group`}>
                  <div className="bg-secondaryBg rounded-2xl md:rounded-[2rem] p-6 md:p-10 shadow-lg hover:shadow-2xl transition-all duration-300 ease-magnetic md:hover:scale-[1.01] border border-bordercolor hover:border-primary/50 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] -mr-10 -mt-10 rounded-full"></div>
                    <div className="font-fira text-secondary text-xs md:text-sm mb-3 md:mb-4">{exp.period}</div>
                    <h3 className="font-sora font-bold text-xl md:text-2xl mb-1 md:mb-2 text-textmain">{exp.title}</h3>
                    <div className="font-sora text-primary font-medium text-sm md:text-base mb-4 md:mb-6">{exp.company}</div>
                    <p className="font-sora text-graytext leading-relaxed text-sm md:text-base">
                      {exp.desc}
                    </p>
                  </div>
                </div>
                
                <div className="hidden md:block md:w-[45%]"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const sectionRef = useRef(null);

  const skills = [
    { name: "Développement React & Vite", level: "high" },
    { name: "Architecture SaaS & API", level: "high" },
    { name: "Intelligence Artificielle & Automatisation", level: "high" },
    { name: "Stratégie Marketing & Acquisition", level: "mid" },
    { name: "UI/UX & Branding Digital", level: "mid" }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-tag', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        scale: 0,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'bounce-elastic'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 md:py-32 px-6 bg-secondaryBg text-textmain overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <h2 className="font-instrument italic text-4xl md:text-5xl lg:text-7xl mb-12 md:mb-20">
          Compétences clés
        </h2>

        <div className="flex flex-wrap justify-center gap-3 md:gap-6">
          {skills.map((skill, i) => (
            <div 
              key={i} 
              className={`skill-tag rounded-full font-sora inline-flex items-center justify-center transition-all duration-300 ease-magnetic md:hover:scale-105 cursor-default
                ${skill.level === 'high' 
                  ? 'bg-primary text-textmain px-6 py-3 md:px-8 md:py-4 text-sm md:text-xl font-semibold shadow-[0_0_25px_rgba(108,99,255,0.25)] border border-primary/50' 
                  : 'bg-background border border-bordercolor px-5 py-2 md:px-6 md:py-3 text-sm md:text-lg hover:border-primary/50 text-graytext hover:text-textmain'
                }`}
            >
              {skill.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.edu-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-6 bg-background text-textmain">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-instrument italic text-3xl md:text-4xl lg:text-5xl mb-12 md:mb-16 text-center text-graytext">
          Formation
        </h2>

        <div className="flex flex-col gap-4 md:gap-6">
          <div className="edu-card bg-secondaryBg border border-bordercolor rounded-2xl md:rounded-[2rem] p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 hover:border-primary/30 transition-colors">
            <div>
              <h3 className="font-sora font-bold text-lg md:text-2xl mb-1 md:mb-2">Brevet de Technicien Supérieur (BTS)</h3>
              <div className="font-sora text-sm md:text-base text-graytext">Systèmes Électriques — Campus Privé HTIB, Togo</div>
            </div>
            <div className="font-fira text-secondary text-xs md:text-sm px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 w-fit shrink-0">
              Diplôme technique
            </div>
          </div>
          
          <div className="edu-card bg-secondaryBg border border-bordercolor rounded-2xl md:rounded-[2rem] p-6 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 hover:border-primary/30 transition-colors">
            <div>
              <h3 className="font-sora font-bold text-lg md:text-2xl mb-1 md:mb-2">Ingénierie Logicielle & Intelligence Artificielle</h3>
              <div className="font-sora text-sm md:text-base text-graytext">Formation autodidacte continue de haut niveau</div>
            </div>
            <div className="font-fira text-primary text-xs md:text-sm px-4 py-2 rounded-full bg-primary/10 border border-primary/20 w-fit shrink-0">
              Expertise
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = ({ onOpenContact }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.social-link', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-32 px-6 bg-primary text-textmain relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(108,99,255,1)_0%,rgba(139,92,246,1)_100%)] z-0"></div>
      
      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <h2 className="font-instrument italic text-5xl md:text-6xl lg:text-8xl mb-8 md:mb-12 text-white leading-tight">
          Architecturons l'avenir
        </h2>
        
        <p className="font-sora text-base md:text-xl text-white/90 max-w-2xl mx-auto mb-12 md:mb-16 px-4">
          Prêt à transformer une vision ambitieuse en réalité technologique ? Discutons de vos besoins en développement web, automatisation IA ou stratégie digitale.
        </p>

        <button onClick={onOpenContact} className="magnetic-btn w-full sm:w-auto inline-flex justify-center bg-background text-textmain px-8 py-4 md:px-10 md:py-5 rounded-full font-sora font-semibold text-base md:text-xl items-center gap-3 mb-16 md:mb-24 shadow-[0_20px_40px_rgba(5,8,22,0.4)] border border-bordercolor">
          Démarrer une collaboration
          <ArrowRight size={24} className="text-primary hidden sm:block" />
        </button>

        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          <a href="#" className="social-link flex flex-col items-center gap-2 md:gap-3 hover-lift group">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-background group-hover:border-primary transition-all duration-300">
              <Mail size={20} className="md:w-6 md:h-6 text-white group-hover:text-primary transition-colors" />
            </div>
            <span className="font-fira text-xs md:text-sm text-white/90">Email</span>
          </a>
          <a href="#" className="social-link flex flex-col items-center gap-2 md:gap-3 hover-lift group">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-background group-hover:border-primary transition-all duration-300">
              <User size={20} className="md:w-6 md:h-6 text-white group-hover:text-primary transition-colors" />
            </div>
            <span className="font-fira text-xs md:text-sm text-white/90">LinkedIn</span>
          </a>
          <a href="#" className="social-link flex flex-col items-center gap-2 md:gap-3 hover-lift group">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-background group-hover:border-primary transition-all duration-300">
              <Code2 size={20} className="md:w-6 md:h-6 text-white group-hover:text-primary transition-colors" />
            </div>
            <span className="font-fira text-xs md:text-sm text-white/90">GitHub</span>
          </a>
          <a href="#" className="social-link flex flex-col items-center gap-2 md:gap-3 hover-lift group">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-background group-hover:border-primary transition-all duration-300">
              <MessageSquare size={20} className="md:w-6 md:h-6 text-white group-hover:text-primary transition-colors" />
            </div>
            <span className="font-fira text-xs md:text-sm text-white/90">Twitter/X</span>
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#03050d] text-textmain pt-16 md:pt-24 pb-8 md:pb-12 px-6 rounded-t-[2rem] md:rounded-t-[4rem] -mt-4 md:-mt-8 relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start gap-1 md:gap-2">
          <span className="font-sora font-bold text-xl md:text-2xl tracking-tight">SONGNE G.D Maxime</span>
          <span className="font-instrument italic text-graytext text-lg md:text-xl">Fait avec une précision chirurgicale © {new Date().getFullYear()}</span>
        </div>
        
        <div className="flex items-center gap-3 bg-secondaryBg px-4 py-2 md:px-5 md:py-2.5 rounded-full border border-bordercolor shadow-sm w-fit mx-auto md:mx-0">
          <div className="relative flex h-2 w-2 md:h-3 md:w-3 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-full w-full bg-primary"></span>
          </div>
          <span className="font-fira text-xs md:text-sm text-graytext">En ligne & Disponible pour de nouveaux projets</span>
        </div>
      </div>
    </footer>
  );
};

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="w-full bg-background selection:bg-primary selection:text-white">
      <Navbar />
      <Hero onOpenContact={() => setIsContactModalOpen(true)} />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact onOpenContact={() => setIsContactModalOpen(true)} />
      <Footer />
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}

export default App;
