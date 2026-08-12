'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { ArrowRight, Check, Code2, LayoutTemplate, MonitorSmartphone, PenTool, Send, Smartphone, Wrench } from 'lucide-react';
import Link from 'next/link';

export default function PortfolioPage() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-[#09090b] selection:bg-[#ff5a00] selection:text-white pb-24">
      {/* =======================
          HERO SECTION
          ======================= */}
      <section className="p-2 md:p-4 min-h-[90vh] flex flex-col">
        <div className="relative flex-1 rounded-[2.5rem] md:rounded-[3rem] bg-gradient-to-br from-[#ff531a] via-[#e63e00] to-[#991a00] overflow-hidden flex flex-col justify-between p-6 md:p-12 lg:p-16">
          
          {/* Subtle noise/texture overlay (optional, creates premium feel) */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')] z-0"></div>

          {/* USER'S ATTACHED HERO IMAGE */}
          <div 
            className="absolute inset-0 md:left-1/4 pointer-events-none opacity-100 z-0 transition-opacity duration-1000"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, black 40%, black 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 40%, black 100%)'
            }}
          >
            <Image 
              src="/hero.jpg"
              alt="Hero Background"
              fill
              className="object-cover object-center"
              priority
            />
          </div>

          {/* NAVBAR */}
          <header className="relative z-10 flex items-center justify-between">
            <div className="font-bricolage text-2xl font-bold tracking-tight text-white">
              HASSAN.
            </div>
            
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
              <a href="#home" onClick={(e) => handleScroll(e, 'home')} className="hover:text-white transition-colors">Home</a>
              <a href="#about" onClick={(e) => handleScroll(e, 'about')} className="hover:text-white transition-colors">About</a>
              <a href="#portfolio" onClick={(e) => handleScroll(e, 'portfolio')} className="hover:text-white transition-colors">Projects</a>
              <a href="#services" onClick={(e) => handleScroll(e, 'services')} className="hover:text-white transition-colors">Services</a>
              <a href="#pricing" onClick={(e) => handleScroll(e, 'pricing')} className="hover:text-white transition-colors">Pricing</a>
            </nav>

            <a 
              href="#contact"
              onClick={(e) => handleScroll(e, 'contact')}
              className="flex items-center gap-2 bg-white text-[#cc2900] px-5 py-2.5 rounded-full text-sm font-bold hover:bg-zinc-100 transition-transform hover:scale-105 active:scale-95"
            >
              Get in touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </header>

          {/* HERO CONTENT */}
          <div className="relative z-10 mt-24 mb-16 md:my-auto flex flex-col lg:flex-row lg:items-end justify-between gap-12" id="home">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl"
            >
              <p className="text-white/80 font-medium tracking-wide mb-4 text-lg md:text-xl">
                Hey, I'm
              </p>
              <h1 className="font-bricolage text-[16vw] leading-[0.85] md:text-8xl lg:text-[9rem] font-bold text-white tracking-tighter">
                HASSAN
              </h1>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="max-w-xs lg:max-w-sm lg:pb-6"
            >
              <h2 className="text-xl md:text-2xl font-bricolage font-bold text-white mb-2 leading-tight">
                Simple aur Affordable Websites banata hoon aapke liye.
              </h2>
              <p className="text-white/70 text-sm md:text-base leading-relaxed">
                From concept to launch, I build digital experiences that help your business grow without breaking the bank.
              </p>
            </motion.div>
          </div>

          {/* HERO FOOTER / SERVICES LIST */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 pt-12 border-t border-white/20 mt-auto"
          >
            {[
              { num: '01', title: 'Website Design' },
              { num: '02', title: 'Portfolio Website' },
              { num: '03', title: 'Landing Page' },
              { num: '04', title: 'Maintenance' },
            ].map((service) => (
              <div key={service.num} className="flex flex-col gap-1">
                <span className="text-white/50 text-xs md:text-sm font-bold tracking-widest">#{service.num}</span>
                <span className="text-white text-sm md:text-base font-medium">{service.title}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* =======================
          ABOUT SECTION
          ======================= */}
      <section id="about" className="px-6 md:px-12 py-24 lg:py-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <div>
            <h3 className="text-[#ff5a00] text-sm font-bold tracking-widest uppercase mb-4">
              Behind the Work
            </h3>
            <h2 className="font-bricolage text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              Shaping Experiences That Make Life Simpler
            </h2>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-8">
              Mera focus clean, intuitive, aur fast-loading websites banane par hai. Main un businesses aur individuals ki madad karta hoon jinhe ek solid online presence chahiye, bina kisi complexity ke.
            </p>
            <div className="flex items-center gap-6 border-t border-zinc-800 pt-8">
              <div>
                <p className="text-zinc-500 text-sm mb-1">Let's Build Something</p>
                <p className="text-zinc-300 font-medium">Meaningful Together</p>
              </div>
              <a 
                href="#contact"
                onClick={(e) => handleScroll(e, 'contact')}
                className="ml-auto bg-[#ff5a00] hover:bg-[#e65000] text-white px-6 py-3 rounded-full text-sm font-bold transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                Get in touch
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =======================
          PORTFOLIO SECTION
          ======================= */}
      <section id="portfolio" className="px-6 md:px-12 py-12 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h3 className="text-[#ff5a00] text-sm font-bold tracking-widest uppercase mb-3">Selected Work</h3>
            <h2 className="font-bricolage text-3xl md:text-5xl font-bold">Recent Projects</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Project 1 */}
          <motion.div whileHover={{ y: -10 }} className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-zinc-900">
            <Image 
              src="https://picsum.photos/seed/port1/800/1000" 
              alt="Project 1"
              fill
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h4 className="font-bricolage text-2xl font-bold text-white mb-2">E-Commerce Store</h4>
              <p className="text-zinc-300 text-sm">Clean & minimal shopify alternative.</p>
            </div>
          </motion.div>

          {/* Project 2 */}
          <motion.div whileHover={{ y: -10 }} className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-zinc-900 md:mt-12">
            <Image 
              src="https://picsum.photos/seed/port2/800/1000" 
              alt="Project 2"
              fill
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h4 className="font-bricolage text-2xl font-bold text-white mb-2">Agency Landing</h4>
              <p className="text-zinc-300 text-sm">High-converting one page site.</p>
            </div>
          </motion.div>

          {/* Project 3 */}
          <motion.div whileHover={{ y: -10 }} className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-zinc-900">
            <Image 
              src="https://picsum.photos/seed/port3/800/1000" 
              alt="Project 3"
              fill
              className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
              referrerPolicy="no-referrer"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h4 className="font-bricolage text-2xl font-bold text-white mb-2">Personal Portfolio</h4>
              <p className="text-zinc-300 text-sm">Showcase platform for creators.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =======================
          SERVICES SECTION
          ======================= */}
      <section id="services" className="px-6 md:px-12 py-24 lg:py-32 max-w-7xl mx-auto border-t border-zinc-900 mt-12">
        <div className="text-center mb-16">
          <h3 className="text-[#ff5a00] text-sm font-bold tracking-widest uppercase mb-3">Expertise</h3>
          <h2 className="font-bricolage text-3xl md:text-5xl font-bold">What I Do Best</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: <LayoutTemplate className="w-8 h-8 text-[#ff5a00]" />,
              title: 'Website Design',
              desc: 'Modern, responsive designs that look beautiful on any device.'
            },
            {
              icon: <Code2 className="w-8 h-8 text-[#ff5a00]" />,
              title: 'Portfolio Website',
              desc: 'Custom portfolios to showcase your work and get you hired.'
            },
            {
              icon: <MonitorSmartphone className="w-8 h-8 text-[#ff5a00]" />,
              title: 'Landing Pages',
              desc: 'High-converting pages optimized for marketing campaigns.'
            },
            {
              icon: <Wrench className="w-8 h-8 text-[#ff5a00]" />,
              title: 'Maintenance',
              desc: 'Keeping your website updated, secure, and running smoothly.'
            }
          ].map((service, i) => (
            <div key={i} className="bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-700 p-8 rounded-3xl transition-colors duration-300">
              <div className="bg-zinc-950 p-4 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h4 className="font-bricolage text-xl font-bold mb-3">{service.title}</h4>
              <p className="text-zinc-400 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =======================
          PRICING SECTION
          ======================= */}
      <section id="pricing" className="px-6 md:px-12 py-24 max-w-7xl mx-auto border-t border-zinc-900 mt-12">
        <div className="text-center mb-16">
          <h3 className="text-[#ff5a00] text-sm font-bold tracking-widest uppercase mb-3">Investment</h3>
          <h2 className="font-bricolage text-3xl md:text-5xl font-bold">Simple & Transparent Pricing</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Basic Plan */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 flex flex-col">
            <h4 className="font-bricolage text-2xl font-bold mb-2">Landing Page</h4>
            <p className="text-zinc-400 text-sm mb-6">Perfect for simple product launches or events.</p>
            <div className="text-3xl font-bold text-white mb-8">Custom Quote</div>
            <ul className="flex flex-col gap-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> Single Page Layout</li>
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> Mobile Responsive Design</li>
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> Contact Form Integration</li>
            </ul>
            <a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="w-full text-center bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-full font-bold transition-colors">Get a Quote</a>
          </div>

          {/* Standard Plan (Highlighted) */}
          <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 border border-[#ff5a00]/30 rounded-3xl p-8 flex flex-col relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(255,90,0,0.1)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ff5a00] text-white text-xs font-bold uppercase tracking-widest py-1 px-4 rounded-full">Most Popular</div>
            <h4 className="font-bricolage text-2xl font-bold mb-2">Portfolio / Business</h4>
            <p className="text-zinc-400 text-sm mb-6">Ideal for freelancers, agencies, and small businesses.</p>
            <div className="text-3xl font-bold text-white mb-8">Custom Quote</div>
            <ul className="flex flex-col gap-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> Up to 5 Pages</li>
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> Custom Design & Animations</li>
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> SEO Optimized Structure</li>
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> Easy Content Management</li>
            </ul>
            <a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="w-full text-center bg-[#ff5a00] hover:bg-[#e65000] text-white py-3 rounded-full font-bold transition-colors">Get a Quote</a>
          </div>

          {/* Premium Plan */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 flex flex-col">
            <h4 className="font-bricolage text-2xl font-bold mb-2">E-Commerce</h4>
            <p className="text-zinc-400 text-sm mb-6">Full online store setup for selling your products.</p>
            <div className="text-3xl font-bold text-white mb-8">Custom Quote</div>
            <ul className="flex flex-col gap-4 mb-8 flex-1">
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> Full Shop Integration</li>
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> Secure Payment Gateway</li>
              <li className="flex items-start gap-3 text-zinc-300 text-sm"><Check className="w-5 h-5 text-[#ff5a00] shrink-0"/> Easy Product Management</li>
            </ul>
            <a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="w-full text-center bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-full font-bold transition-colors">Get a Quote</a>
          </div>
        </div>
      </section>

      {/* =======================
          CONTACT SECTION
          ======================= */}
      <section id="contact" className="px-6 md:px-12 py-24 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-[2.5rem] p-8 md:p-16 lg:p-24 flex flex-col lg:flex-row gap-16">
          
          {/* Contact Info */}
          <div className="lg:w-1/2 flex flex-col justify-between">
            <div>
              <h3 className="text-[#ff5a00] text-sm font-bold tracking-widest uppercase mb-4">Let's Talk</h3>
              <h2 className="font-bricolage text-4xl md:text-5xl font-bold leading-tight mb-6">
                Ready to start your next project?
              </h2>
              <p className="text-zinc-400 text-lg mb-12 max-w-md">
                Get a simple, affordable, and high-quality website tailored for your needs.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <a href="mailto:aishanrayin@gmail.com" className="flex items-center gap-4 text-zinc-300 hover:text-white group transition-colors">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-[#ff5a00] transition-colors">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 mb-0.5">Email Me</p>
                  <p className="font-medium">aishanrayin@gmail.com</p>
                </div>
              </a>
              <a href="tel:+918840040119" className="flex items-center gap-4 text-zinc-300 hover:text-white group transition-colors">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-[#ff5a00] transition-colors">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 mb-0.5">Call / WhatsApp</p>
                  <p className="font-medium">+91 8840040119</p>
                </div>
              </a>
              
              <div className="pt-6 mt-2">
                <a 
                  href="https://wa.me/918840040119" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-bold transition-transform hover:scale-105 active:scale-95"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-1/2">
            <form className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800" onSubmit={(e) => e.preventDefault()}>
              <h3 className="font-bricolage text-2xl font-bold mb-6">Send a Message</h3>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff5a00] focus:ring-1 focus:ring-[#ff5a00] transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff5a00] focus:ring-1 focus:ring-[#ff5a00] transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">Project Details</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff5a00] focus:ring-1 focus:ring-[#ff5a00] transition-colors resize-none"
                    placeholder="Tell me about what you want to build..."
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-white hover:bg-zinc-200 text-black px-6 py-4 rounded-xl font-bold transition-colors mt-4 flex items-center justify-center gap-2"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 mt-12 py-12 px-6 text-center text-zinc-500 text-sm">
        <p>&copy; {new Date().getFullYear()} HASSAN. All rights reserved.</p>
        <p className="mt-2">Building simple & affordable websites.</p>
      </footer>
    </main>
  );
}
