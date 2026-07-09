import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  ExternalLink, 
  ArrowRight,
  Code2,
  Palette,
  Lightbulb,
  MapPin,
  Menu,
  X
} from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import faceImg from '../imports/1783426278310_2.jpg.jpeg';
import memoriSdImg from '../imports/memori_sd.png';
import poopTrackerImg from '../imports/poop_tracker.png';
import mariTanyaImg from '../imports/mari_tanya.png';
import sdnflixImg from '../imports/sdnflix.png';
import sertifikatImg from '../imports/sertifikat.png';
import websiteSekolahImg from '../imports/website_sekolah.png';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['About', 'Projects', 'Experience', 'Skills', 'Contact'];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#" className="font-heading font-bold text-2xl tracking-tighter hover:text-primary transition-colors">FZ.</a>
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                {link}
              </a>
            ))}
            <a href="https://www.linkedin.com/in/fauzanzahtiyar-dev" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-white font-medium text-sm transition-colors">
              Let's Connect
            </a>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-24 px-6"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase()}`} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-heading font-semibold"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6 md:px-12 max-w-7xl mx-auto">
          {/* Background Blobs */}
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-10" />
          <div className="absolute bottom-0 left-1/4 w-[30rem] h-[30rem] bg-secondary/10 rounded-full blur-[100px] -z-10" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-start gap-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                Available for Remote Opportunities
              </div>
              
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold leading-tight font-heading">
                  Hi, I'm <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Fauzan Zahtiyar</span>
                </h1>
                <h2 className="text-xl md:text-2xl text-muted-foreground font-medium">
                  Creative Technologist • Front-End Developer • Graphic Designer
                </h2>
              </div>
              
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                I design beautiful digital experiences and build modern web applications that combine creativity, education, and technology.
              </p>
              
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a href="#projects" className="px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-white font-medium flex items-center gap-2 transition-all">
                  View Projects <ArrowRight size={18} />
                </a>
                <a href="#" className="px-8 py-4 rounded-full bg-card hover:bg-card/80 border border-border font-medium flex items-center gap-2 transition-all">
                  <Download size={18} /> Download Resume
                </a>
              </div>
              
              <div className="flex items-center gap-6 pt-8">
                <a href="https://www.linkedin.com/in/fauzanzahtiyar-dev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 bg-card rounded-full border border-border hover:border-primary/50"><Linkedin size={24} /></a>
                <a href="https://github.com/Ojannnn-prog" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors p-2 bg-card rounded-full border border-border hover:border-primary/50"><Github size={24} /></a>
                <a href="mailto:fauzanzahtiyar46@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors p-2 bg-card rounded-full border border-border hover:border-primary/50"><Mail size={24} /></a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative aspect-square md:aspect-[4/5] max-w-md mx-auto w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-[2rem] -rotate-3 blur-sm" />
              <div className="absolute inset-0 border border-border bg-card rounded-[2rem] rotate-3 transition-transform hover:rotate-0 duration-500 ease-out overflow-hidden p-2">
                <div className="w-full h-full relative rounded-[1.5rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                  <ImageWithFallback 
                    src={faceImg} 
                    alt="Fauzan Zahtiyar Portrait"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
              </div>
              
              {/* Floating UI Elements */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 -left-10 md:-left-16 bg-card/80 backdrop-blur-md border border-border p-3 md:p-4 rounded-2xl shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">⚛️</div>
                <div className="hidden md:block font-medium">React & TS</div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-20 -right-4 md:-right-12 bg-card/80 backdrop-blur-md border border-border p-3 md:p-4 rounded-2xl shadow-xl flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-500">🎨</div>
                <div className="hidden md:block font-medium">Tailwind CSS</div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-card/30">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-16 inline-flex items-center gap-4">
              <span className="w-12 h-1 bg-primary rounded-full" /> About Me
            </h2>
            
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  I am a multidisciplinary creative with experience in graphic design, front-end development, and educational technology.
                </p>
                <p>
                  My journey started in visual communication design before expanding into software development, allowing me to bridge creativity with engineering.
                </p>
                <p>
                  I enjoy building fast, intuitive, and visually engaging web applications using modern technologies such as <strong className="text-foreground font-medium">React, TypeScript, Firebase, Tailwind CSS, and Node.js.</strong>
                </p>
                <p>
                  Alongside software development, I have several years of experience creating branding, educational content, digital campaigns, and social media assets. Currently, I work in the education sector while continuously expanding my expertise in AI, web technologies, and game development.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '4+', label: 'Years Experience' },
                  { value: '20+', label: 'Projects' },
                  { value: '10+', label: 'Technologies' },
                  { value: '100%', label: 'Remote Ready' }
                ].map((stat) => (
                  <div key={stat.label} className="bg-card border border-border p-8 rounded-3xl flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors">
                    <span className="text-4xl md:text-5xl font-bold font-heading text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{stat.value}</span>
                    <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-16 text-center">What I Do</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border p-8 rounded-3xl hover:border-primary/50 transition-all hover:-translate-y-1 group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Palette size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 font-heading">Graphic Design</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-primary"/> Brand Identity</li>
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-primary"/> Packaging</li>
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-primary"/> Social Media</li>
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-primary"/> Print Design</li>
              </ul>
            </div>

            <div className="bg-card border border-border p-8 rounded-3xl hover:border-primary/50 transition-all hover:-translate-y-1 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full" />
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Code2 size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 font-heading">Front-End Development</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-secondary"/> Responsive Websites</li>
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-secondary"/> React & TypeScript</li>
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-secondary"/> Tailwind CSS</li>
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-secondary"/> Landing Pages</li>
              </ul>
            </div>

            <div className="bg-card border border-border p-8 rounded-3xl hover:border-primary/50 transition-all hover:-translate-y-1 group">
              <div className="w-14 h-14 rounded-2xl bg-teal-500/10 text-teal-500 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Lightbulb size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 font-heading">Educational Technology</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-teal-500"/> School Digital Solutions</li>
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-teal-500"/> Interactive Learning</li>
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-teal-500"/> Educational Websites</li>
                <li className="flex items-center gap-2"><ArrowRight size={16} className="text-teal-500"/> Digital Administration</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section id="projects" className="py-24 bg-card/30">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-16 inline-flex items-center gap-4">
              <span className="w-12 h-1 bg-primary rounded-full" /> Featured Projects
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'Memori Esdeh', desc: 'Digital Yearbook', tech: ['HTML', 'CSS', 'JavaScript'], repo: 'https://github.com/Ojannnn-prog/memori-esdeh', link: 'https://ojannnn-prog.github.io/memori-esdeh/', img: memoriSdImg },
                { title: 'Poop Tracker', desc: 'Health Logging App', tech: ['HTML', 'CSS', 'JS', 'Node'], repo: 'https://github.com/Ojannnn-prog/poop-tracker', link: 'https://poop-tracker-app-bice.vercel.app/', img: poopTrackerImg },
                { title: 'AI Chatbot', desc: 'Conversational Assistant', tech: ['React', 'TypeScript', 'Next.js'], repo: 'https://github.com/Ojannnn-prog/ai-chatbot', link: 'https://mari-tanya-v1.vercel.app/', img: mariTanyaImg },
                { title: 'SDNFlix', desc: 'Interactive Movie Website', tech: ['HTML', 'CSS', 'JavaScript'], repo: 'https://github.com/Ojannnn-prog/sdnflix-web', link: 'https://sdnflix-web.vercel.app/', img: sdnflixImg },
                { title: 'Certificate Gen', desc: 'Automated Generation Tool', tech: ['React', 'Firebase'], repo: 'https://github.com/Ojannnn-prog/sertifikat-tik-app', link: 'https://sertifikat-tik-app.vercel.app/', img: sertifikatImg },
                { title: 'School Website', desc: 'Web Profil SDN 231 Sukaasih', tech: ['React', 'Tailwind'], repo: 'https://github.com/Ojannnn-prog/website-sdn231sukaasih', link: 'https://website-sdn231sukaasih.vercel.app/', img: websiteSekolahImg },
              ].map((project, i) => (
                <motion.div 
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group flex flex-col bg-background border border-border rounded-3xl overflow-hidden hover:border-primary/40 transition-colors"
                >
                  <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                    <ImageWithFallback 
                      src={project.img} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold font-heading mb-2">{project.title}</h3>
                    <p className="text-muted-foreground mb-6 flex-1">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map(t => (
                        <span key={t} className="px-3 py-1 bg-card border border-border rounded-full text-xs font-medium">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 mt-auto">
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2.5 bg-card hover:bg-muted border border-border rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <Github size={16} /> Code
                      </a>
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Skills */}
        <section id="experience" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold font-heading mb-10 flex items-center gap-4">
                <span className="w-8 h-1 bg-primary rounded-full" /> Experience
              </h2>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-border before:via-border before:to-transparent">
                
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-card shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:border-primary/30 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-card border border-border group-hover:border-primary/50 transition-colors">
                    <div className="flex flex-col gap-1 mb-4">
                      <span className="text-primary font-medium text-sm">2021 — Present</span>
                      <h3 className="text-xl font-bold font-heading">Administration Staff</h3>
                      <span className="text-muted-foreground text-sm">SDN 231 Sukaasih</span>
                    </div>
                    <ul className="text-muted-foreground text-sm space-y-2">
                      <li>• School Administration</li>
                      <li>• Social Media & Graphic Design</li>
                      <li>• Educational Technology</li>
                      <li>• Extracurricular ICT</li>
                    </ul>
                  </div>
                </div>

                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-card shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 group-hover:border-primary/30 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-card border border-border group-hover:border-primary/50 transition-colors">
                    <div className="flex flex-col gap-1 mb-4">
                      <span className="text-secondary font-medium text-sm">2021 — Present</span>
                      <h3 className="text-xl font-bold font-heading">Freelance Developer</h3>
                      <span className="text-muted-foreground text-sm">Self-Employed</span>
                    </div>
                    <ul className="text-muted-foreground text-sm space-y-2">
                      <li>• Web Development</li>
                      <li>• UI/UX Design</li>
                      <li>• Brand Identity</li>
                      <li>• Landing Pages</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div id="skills">
              <h2 className="text-3xl font-bold font-heading mb-10 flex items-center gap-4">
                <span className="w-8 h-1 bg-primary rounded-full" /> Skills & Tools
              </h2>
              
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h3 className="text-lg font-bold mb-4">Programming</h3>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'TypeScript', 'JavaScript', 'Node.js', 'Firebase', 'HTML', 'CSS', 'Tailwind', 'Git'].map(s => (
                      <span key={s} className="px-3 py-1.5 bg-background border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-default">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h3 className="text-lg font-bold mb-4">Design & 3D</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Figma', 'Canva', 'Photoshop', 'Illustrator', 'CorelDRAW', 'Coohom', 'Blender (Learning)'].map(s => (
                      <span key={s} className="px-3 py-1.5 bg-background border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-default">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h3 className="text-lg font-bold mb-4">Other Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Responsive Design', 'UI/UX', 'REST API', 'SEO', 'Accessibility', 'Game Dev (Roblox)'].map(s => (
                      <span key={s} className="px-3 py-1.5 bg-background border border-border rounded-lg text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-default">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="py-24 px-6 md:px-12 max-w-5xl mx-auto">
          <div className="relative rounded-[2.5rem] bg-gradient-to-br from-card to-background border border-border p-8 md:p-16 text-center overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">Let's Build Something Together</h2>
              <p className="text-lg text-muted-foreground mb-10">
                I'm currently available for freelance work and remote opportunities. If you have a project that needs some creative magic, I'd love to hear about it.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="mailto:fauzanzahtiyar46@gmail.com" className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-white font-medium flex items-center justify-center gap-2 transition-all">
                  <Mail size={18} /> Send an Email
                </a>
                <div className="flex items-center gap-3 w-full sm:w-auto justify-center px-6 py-4 rounded-full bg-card border border-border text-muted-foreground">
                  <MapPin size={18} className="text-primary"/> Bandung, Indonesia
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="font-heading font-bold text-2xl tracking-tighter">FZ.</span>
            <span className="text-muted-foreground text-sm">Fauzan Zahtiyar • Creative Technologist</span>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="https://www.linkedin.com/in/fauzanzahtiyar-dev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Linkedin size={20} /></a>
            <a href="https://github.com/Ojannnn-prog" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors"><Github size={20} /></a>
            <a href="mailto:fauzanzahtiyar46@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors"><Mail size={20} /></a>
          </div>
          
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} • Built with React & Tailwind CSS
          </div>
        </div>
      </footer>
    </div>
  );
}
