/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  X, 
  TrendingUp, 
  MessageSquare, 
  MousePointer2, 
  Search, 
  Zap, 
  BarChart3, 
  Target,
  Star
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

// --- Components ---

const Marquee = () => {
  const logos = ["SaaSFlow", "ECOMMATE", "FintechX", "Health+", "EduTech", "SaaSFlow", "ECOMMATE", "FintechX", "Health+", "EduTech"];
  return (
    <div className="w-full overflow-hidden py-12 opacity-30 select-none pointer-events-none">
      <div className="animate-marquee">
        {logos.map((logo, i) => (
          <span key={i} className="mx-12 text-2xl font-display font-bold tracking-widest uppercase">
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
};

const FloatingElement = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => {
  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.8}
      initial={{ y: 0 }}
      animate={{ 
        y: [0, -15, 0],
        rotate: [0, 2, -2, 0]
      }}
      transition={{ 
        duration: 5 + Math.random() * 2, 
        repeat: Infinity, 
        ease: "easeInOut",
        delay 
      }}
      className={`cursor-grab active:cursor-grabbing ${className}`}
    >
      {children}
    </motion.div>
  );
};

const CarbonCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 100;
    let mouse = { x: -1000, y: -1000 };

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
        // Some particles are neon green, most are zinc/white
        const rand = Math.random();
        if (rand > 0.9) this.color = `rgba(57, 255, 20, ${this.opacity})`;
        else if (rand > 0.7) this.color = `rgba(255, 255, 255, ${this.opacity})`;
        else this.color = `rgba(161, 161, 170, ${this.opacity})`;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Wrap around screen
        if (this.x > canvas!.width) this.x = 0;
        else if (this.x < 0) this.x = canvas!.width;
        if (this.y > canvas!.height) this.y = 0;
        else if (this.y < 0) this.y = canvas!.height;

        // Mouse interaction
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 150) {
          const force = (150 - distance) / 150;
          this.x -= dx * force * 0.02;
          this.y -= dy * force * 0.02;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    resize();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

const AnimatedNumber = ({ value, suffix = "" }: { value: string, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const numericValue = parseFloat(value.replace(/[^0-9.-]/g, ''));
  const isFloat = value.includes('.');

  useEffect(() => {
    let start = 0;
    const end = numericValue;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [numericValue]);

  return (
    <span className="font-display font-bold text-4xl text-neon-green">
      {isFloat ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </span>
  );
};

const QuizModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    auditType: '',
    assetUrl: '',
    budget: '',
    email: '',
    whatsapp: ''
  });
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const nextStep = () => setStep(s => s + 1);
  
  const handleBudgetSelect = (val: string) => {
    setFormData({ ...formData, budget: val });
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      nextStep();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-deep-black/95 p-4 backdrop-blur-sm"
      >
        <div className="relative w-full max-w-2xl glass-card overflow-hidden">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>

          <div className="py-8">
            {step === 1 && (
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-display font-bold">Empecemos con algo simple</h2>
                <p className="text-white/60">¿Cómo te llamas?</p>
                <input 
                  type="text" 
                  placeholder="Tu nombre aquí"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-xl focus:border-neon-green outline-none transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                <button 
                  disabled={!formData.name}
                  onClick={nextStep}
                  className="w-full bg-neon-green text-black font-bold py-4 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  Siguiente
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-display font-bold">¿Qué quieres que revisemos?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => setFormData({...formData, auditType: 'web'})}
                    className={`p-6 rounded-xl border transition-all ${formData.auditType === 'web' ? 'border-neon-green bg-neon-green/10' : 'border-white/10 bg-white/5'}`}
                  >
                    <MousePointer2 className="mb-2" />
                    <span className="block font-bold">Mi página web</span>
                  </button>
                  <button 
                    onClick={() => setFormData({...formData, auditType: 'whatsapp'})}
                    className={`p-6 rounded-xl border transition-all ${formData.auditType === 'whatsapp' ? 'border-neon-green bg-neon-green/10' : 'border-white/10 bg-white/5'}`}
                  >
                    <MessageSquare className="mb-2" />
                    <span className="block font-bold">Mis mensajes de WhatsApp</span>
                  </button>
                </div>

                {formData.auditType === 'web' && (
                  <input 
                    type="url" 
                    placeholder="Pega la URL de tu web"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-neon-green outline-none transition-all"
                    value={formData.assetUrl}
                    onChange={(e) => setFormData({...formData, assetUrl: e.target.value})}
                  />
                )}

                {formData.auditType === 'whatsapp' && (
                  <input 
                    type="url" 
                    placeholder="Enlace a Drive con capturas"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-neon-green outline-none transition-all"
                    value={formData.assetUrl}
                    onChange={(e) => setFormData({...formData, assetUrl: e.target.value})}
                  />
                )}

                <button 
                  disabled={!formData.auditType || !formData.assetUrl}
                  onClick={nextStep}
                  className="w-full bg-neon-green text-black font-bold py-4 rounded-xl hover:scale-[1.02] transition-all disabled:opacity-50"
                >
                  Siguiente
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="space-y-6"
              >
                {isAnalyzing ? (
                  <div className="flex flex-col items-center justify-center py-12 space-y-6">
                    <div className="w-16 h-16 border-4 border-neon-green border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-xl font-display animate-pulse text-neon-green">Analizando datos...</p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl font-display font-bold">¿Cuánto dinero gastas en anuncios al mes?</h2>
                    <div className="space-y-3">
                      {["Menos de $300", "Entre $300 y $1,000", "Más de $1,000"].map((opt) => (
                        <button 
                          key={opt}
                          onClick={() => handleBudgetSelect(opt)}
                          className="w-full p-4 rounded-xl border border-white/10 bg-white/5 hover:border-neon-green hover:bg-neon-green/5 transition-all text-left font-medium"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="space-y-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neon-green/20 text-neon-green mb-4">
                  <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-display font-bold">¡Genial! Ya casi terminamos.</h2>
                <p className="text-white/70">
                  Nilton verá tu caso y te mandará un video de 5 minutos explicándote qué está fallando. 
                  Danos tu correo y WhatsApp para enviártelo.
                </p>
                <div className="space-y-4">
                  <input 
                    type="email" 
                    placeholder="Tu mejor email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-neon-green outline-none transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                  <input 
                    type="tel" 
                    placeholder="WhatsApp (con código de país)"
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:border-neon-green outline-none transition-all"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                  />
                </div>
                <button 
                  onClick={() => {
                    const message = `Nilton, hola! Mi nombre es ${formData.name}. Acabo de completar el quiz para una video-auditoría de mi ${formData.auditType === 'web' ? 'sitio web' : 'proceso de WhatsApp'}: ${formData.assetUrl}. Mi presupuesto mensual es ${formData.budget}. Mi correo de contacto es ${formData.email} y mi WhatsApp es ${formData.whatsapp}.`;
                    const whatsappUrl = `https://wa.me/51960873225?text=${encodeURIComponent(message)}`;
                    window.open(whatsappUrl, '_blank');
                    onClose();
                  }}
                  className="w-full bg-neon-green text-black font-bold py-4 rounded-xl hover:scale-[1.02] transition-all"
                >
                  Enviar y Recibir Auditoría
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const openModal = () => setIsModalOpen(true);

  return (
    <div className="min-h-screen selection:bg-neon-green selection:text-black">
      <CarbonCanvas />
      
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neon-green/5 blur-[180px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-green/5 blur-[180px] rounded-full" />
      </div>
      
      {/* Mouse Glow */}
      <motion.div 
        className="fixed w-[600px] h-[600px] bg-neon-green/5 blur-[120px] rounded-full pointer-events-none -z-10"
        animate={{ 
          x: mousePos.x * 50 + (window.innerWidth / 2) - 300,
          y: mousePos.y * 50 + (window.innerHeight / 2) - 300
        }}
        transition={{ type: "spring", damping: 30, stiffness: 50 }}
      />

      {/* --- Header / Nav --- */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-deep-black/80 backdrop-blur-md border-bottom border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-display font-bold tracking-tighter">
            Optima<span className="text-neon-green">CRO</span>
          </div>
          <button 
            onClick={openModal}
            className="hidden md:flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2 rounded-full transition-all text-sm font-medium"
          >
            Auditoría Gratis <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ 
              y: mousePos.y * -0.5,
              x: mousePos.x * -0.5,
              opacity: 1 
            }}
            className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight"
          >
            Hacemos que tus anuncios funcionen para que <span className="text-neon-green">vendas mucho más.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ 
              y: mousePos.y * -0.3,
              x: mousePos.x * -0.3,
              opacity: 1 
            }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            Mucha gente ve tus anuncios pero nadie te compra. Estás perdiendo dinero. Nosotros arreglamos tu página para que las visitas se conviertan en clientes de verdad, sin que tengas que gastar más en publicidad.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ 
              y: mousePos.y * -0.2,
              x: mousePos.x * -0.2,
              opacity: 1 
            }}
            transition={{ delay: 0.2 }}
          >
            <button 
              onClick={openModal}
              className="animate-heartbeat bg-neon-green text-black px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-[0_0_40px_rgba(57,255,20,0.4)] transition-all relative z-20"
            >
              Quiero mi video-auditoría gratis
            </button>
          </motion.div>
        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <FloatingElement className="absolute top-1/4 left-[10%] text-neon-green/20" delay={0}>
            <Zap size={64} />
          </FloatingElement>
          <FloatingElement className="absolute bottom-1/3 right-[15%] text-neon-green/20" delay={1}>
            <TrendingUp size={80} />
          </FloatingElement>
          <FloatingElement className="absolute top-1/3 right-[10%] text-neon-green/20" delay={2}>
            <Target size={50} />
          </FloatingElement>
        </div>

        <Marquee />
      </section>

      {/* --- Pain Section --- */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold">¿Te pasa que tienes visitas pero <br/><span className="text-neon-green">nadie te compra?</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Mucha gente entra, nadie compra.",
                desc: "Gastas dinero en anuncios. La gente entra a tu web, pero se van sin comprar nada.",
                icon: <TrendingUp className="text-neon-green mb-4" size={32} />
              },
              {
                title: "Te preguntan y luego desaparecen.",
                desc: "Te escriben por WhatsApp para preguntar el precio, pero luego no vuelven a contestar.",
                icon: <MessageSquare className="text-neon-green mb-4" size={32} />
              },
              {
                title: "No sabes qué está fallando.",
                desc: "Intentas cambiar cosas en tu página pero no sabes si eso ayuda o empeora todo.",
                icon: <Search className="text-neon-green mb-4" size={32} />
              }
            ].map((card, i) => (
              <motion.div 
                key={i}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                animate={{ 
                  y: mousePos.y * (i + 1) * -0.2,
                  x: mousePos.x * (i + 1) * -0.2,
                }}
                className="glass-card group"
              >
                <div className="transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                <p className="text-white/50 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Method & Results --- */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <h2 className="text-4xl font-display font-bold">Cómo hacemos que tu <span className="text-neon-green">negocio crezca</span></h2>
              <div className="space-y-8">
                {[
                  { step: "01", title: "Buscamos los errores", desc: "Revisamos tu página para ver por qué la gente se va sin comprar.", icon: <Search /> },
                  { step: "02", title: "Creamos la solución", desc: "Hacemos un plan para que tu página sea más fácil de usar y den ganas de comprar.", icon: <Zap /> },
                  { step: "03", title: "Probamos qué funciona mejor", desc: "Hacemos pruebas para estar seguros de qué es lo que más le gusta a tus clientes.", icon: <Target /> },
                  { step: "04", title: "Usamos lo que más vende", desc: "Dejamos solo lo que te hace ganar dinero de verdad.", icon: <BarChart3 /> }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-neon-green/10 flex items-center justify-center text-neon-green">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                      <p className="text-white/50">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Nuevos Clientes", value: "45", suffix: "%" },
                { label: "Gente que se va", value: "32", suffix: "%", prefix: "-" },
                { label: "Más ventas", value: "2.5", suffix: "x" },
                { label: "Ganados", value: "100", suffix: "k+" }
              ].map((stat, i) => (
                <div key={i} className="glass-card flex flex-col items-center justify-center text-center py-12">
                  <div className="flex items-baseline">
                    {stat.prefix && <span className="text-neon-green text-2xl font-bold">{stat.prefix}</span>}
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-white/40 text-sm mt-2 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-center mb-16">Lo que dicen nuestros <span className="text-neon-green">socios</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Carlos R.", role: "CEO E-commerce", text: "Pasamos de un ROAS de 1.5 a 4.2 en solo dos meses. La auditoría inicial fue la clave de todo." },
              { name: "Elena M.", role: "Directora de Marketing", text: "El proceso de WhatsApp era un caos. Ahora cerramos el 30% más de ventas sin contratar más gente." },
              { name: "Javier L.", role: "Founder SaaS", text: "OptimaCRO no solo hace webs bonitas, hace máquinas de dinero. 100% recomendados." }
            ].map((t, i) => (
              <div key={i} className="glass-card">
                <div className="flex gap-1 text-neon-green mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-white/70 italic mb-6">"{t.text}"</p>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-white/40 text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Final CTA --- */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto glass-card border-neon-green/20 py-20">
          <h2 className="text-4xl font-display font-bold mb-8">¿Quieres dejar de perder dinero?</h2>
          <button 
            onClick={openModal}
            className="bg-neon-green text-black px-10 py-5 rounded-2xl font-bold text-xl hover:shadow-[0_0_40px_rgba(57,255,20,0.4)] transition-all"
          >
            Quiero mi video-auditoría gratis
          </button>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xl font-display font-bold tracking-tighter">
            Optima<span className="text-neon-green">CRO</span>
          </div>
          <p className="text-white/30 text-sm">
            © 2026 OptimaCRO. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-white/30 text-sm">
            <a href="#" className="hover:text-neon-green transition-colors">Privacidad</a>
            <a href="#" className="hover:text-neon-green transition-colors">Términos</a>
          </div>
        </div>
      </footer>

      {/* --- Modal --- */}
      <QuizModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <Analytics />
    </div>
  );
}
