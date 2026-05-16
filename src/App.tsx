import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Menu, X, Phone, MapPin, Mail, Clock, Star, 
  Music, Mic2, Users, Heart, Sparkles, Award,
  Play, Pause, Volume2, Instagram, Facebook, Youtube,
  ChevronRight, Check, Calendar, Headphones,
  PartyPopper, Crown, Zap, Gift, Building2
} from 'lucide-react';

// Main App
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setMobileMenuOpen(false);
  }, [currentPage]);

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.history.pushState({}, '', `#${page}`);
  };

  const pages: Record<string, React.ReactNode> = {
    home: <HomePage navigate={navigate} />,
    about: <AboutPage />,
    orchestra: <OrchestraPage />,
    wedding: <WeddingPage />,
    corporate: <CorporatePage />,
    live: <LivePage />,
    musical: <MusicalPage />,
    gallery: <GalleryPage />,
    video: <VideoPage />,
    testimonials: <TestimonialsPage />,
    packages: <PackagesPage navigate={navigate} />,
    blog: <BlogPage />,
    faq: <FAQPage />,
    contact: <ContactPage />,
    privacy: <PrivacyPage />,
    terms: <TermsPage />,
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Playfair+Display:wght@500;600;700;800&display=swap');
        * { font-family: 'Outfit', sans-serif; }
        h1, h2, h3, .display { font-family: 'Playfair Display', serif; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(#a855f7, #ec4899); border-radius: 3px; }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* Floating Music Notes Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-fuchsia-900/15 via-transparent to-transparent" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-2xl border-b border-white/10' : 'bg-transparent'}`}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px] sm:h-[80px]">
            <motion.button 
              onClick={() => navigate('home')}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-600 blur-xl opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-pink-600 flex items-center justify-center">
                  <Music className="w-6 h-6 text-black" strokeWidth={2.5} />
                </div>
              </div>
              <div>
                <div className="text-[22px] font-bold tracking-tight leading-none">
                  <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">SARGAM</span>
                </div>
                <div className="text-[11px] tracking-[0.2em] text-white/60 -mt-1 font-medium">MELODIES</div>
              </div>
            </motion.button>

            <div className="hidden lg:flex items-center gap-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'orchestra', label: 'Orchestra' },
                { id: 'wedding', label: 'Weddings' },
                { id: 'gallery', label: 'Gallery' },
                { id: 'packages', label: 'Packages' },
                { id: 'contact', label: 'Contact' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`relative px-4 py-2 text-[14px] font-medium transition-colors ${
                    currentPage === item.id ? 'text-white' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 to-pink-500" />
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <a href="tel:+919834864010" className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl transition-all group">
                <Phone className="w-3.5 h-3.5 text-amber-400 group-hover:scale-110 transition-transform" />
                <span className="text-[13px] font-medium">9834864010</span>
              </a>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10">
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden border-t border-white/10 bg-black/95 backdrop-blur-2xl">
              <div className="px-4 py-4 space-y-1">
                {['home', 'about', 'orchestra', 'wedding', 'corporate', 'live', 'musical', 'gallery', 'video', 'testimonials', 'packages', 'blog', 'faq', 'contact'].map(page => (
                  <button key={page} onClick={() => navigate(page)} className="w-full text-left px-4 py-3 rounded-xl hover:bg-white/5 capitalize text-[15px]">
                    {page === 'faq' ? 'FAQ' : page}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="relative pt-[72px] sm:pt-[80px]">
        <AnimatePresence mode="wait">
          <motion.div key={currentPage} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
            {pages[currentPage] || pages.home}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-white/10 mt-24">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50" />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-pink-600 flex items-center justify-center">
                  <Music className="w-5 h-5 text-black" />
                </div>
                <div>
                  <div className="font-bold text-lg leading-none">SARGAM MELODIES</div>
                  <div className="text-[10px] tracking-widest text-white/50">EST. 1999</div>
                </div>
              </div>
              <p className="text-[14px] text-white/60 leading-relaxed mb-6">
                Maharashtra's most trusted live orchestra. 25 years of creating unforgettable musical moments for weddings, corporates, and celebrations.
              </p>
              <div className="flex gap-3">
                {[Instagram, Facebook, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors group">
                    <Icon className="w-4 h-4 text-white/60 group-hover:text-amber-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[15px]">Quick Links</h4>
              <div className="space-y-2.5">
                {['About Us', 'Our Orchestra', 'Wedding Events', 'Gallery', 'Packages'].map(link => (
                  <button key={link} onClick={() => navigate(link.toLowerCase().replace(' ', ''))} className="block text-[14px] text-white/60 hover:text-amber-400 transition-colors">
                    {link}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[15px]">Services</h4>
              <div className="space-y-2.5">
                {['Wedding Orchestra', 'Sangeet Night', 'Corporate Events', 'Live Singing', 'Cultural Programs'].map(service => (
                  <div key={service} className="text-[14px] text-white/60">{service}</div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-[15px]">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span className="text-[14px] text-white/60">Ahilyanagar, Maharashtra<br/>India</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <a href="tel:+919834864010" className="text-[14px] text-white/60 hover:text-white">+91 98348 64010</a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span className="text-[14px] text-white/60">info@sargammelodies.in</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-[13px] text-white/40">
              © 2024 Sargam Melodies. All rights reserved. | Led by Nilesh Sojwal
            </div>
            <div className="flex items-center gap-6 text-[13px]">
              <button onClick={() => navigate('privacy')} className="text-white/40 hover:text-white/60">Privacy</button>
              <button onClick={() => navigate('terms')} className="text-white/40 hover:text-white/60">Terms</button>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a href="https://wa.me/919834864010?text=Hi%20Sargam%20Melodies,%20I%20want%20to%20book%20your%20orchestra%20for%20my%20event" target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-40 group">
        <div className="absolute inset-0 bg-green-500 blur-2xl opacity-60 group-hover:opacity-80 transition-opacity rounded-full" />
        <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/></svg>
        </div>
      </a>
    </div>
  );
}

// HOME PAGE
function HomePage({ navigate }: { navigate: (p: string) => void }) {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <img src="/images/hero-orchestra.jpg" alt="Sargam Melodies Orchestra" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#050508]" />
          <div className="absolute inset-0 bg-gradient-to-r from-violet-950/40 via-transparent to-amber-950/30" />
        </motion.div>

        {/* Animated lights */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-72 h-72 bg-purple-600/30 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-amber-500/30 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 backdrop-blur-xl mb-6">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[12px] font-medium tracking-wide text-amber-200">25 YEARS OF MUSICAL EXCELLENCE</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="display text-[clamp(42px,8vw,88px)] font-bold leading-[0.9] tracking-tight mb-6">
              Where Every
              <span className="block mt-2 bg-gradient-to-r from-amber-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">Note Becomes</span>
              <span className="block mt-2">Magic</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-[18px] sm:text-[20px] leading-relaxed text-white/70 max-w-2xl mb-10">
              Maharashtra's premier live orchestra led by Nilesh Sojwal. We transform weddings, sangeets, and celebrations into unforgettable musical journeys with 25 years of soul-stirring performances.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => navigate('contact')} className="group relative px-8 py-4 bg-white text-black rounded-full font-semibold overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center justify-center gap-2">
                  Book Your Date <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
              <button onClick={() => navigate('video')} className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 backdrop-blur-xl font-medium flex items-center justify-center gap-2 transition-colors">
                <Play className="w-4 h-4" /> Watch Showreel
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex items-center gap-8 mt-16">
              {[
                { num: '2500+', label: 'Events' },
                { num: '25', label: 'Years' },
                { num: '50+', label: 'Artists' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-[28px] sm:text-[32px] font-bold bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">{stat.num}</div>
                  <div className="text-[12px] text-white/50 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Equalizer */}
        <div className="absolute bottom-0 left-0 right-0 h-24 flex items-end justify-center gap-[3px] opacity-20">
          {Array.from({ length: 60 }).map((_, i) => (
            <motion.div key={i} className="w-[3px] bg-gradient-to-t from-amber-500 to-pink-500 rounded-full" animate={{ height: [20, Math.random() * 60 + 20, 20] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.05 }} />
          ))}
        </div>
      </section>

      {/* Trusted By */}
      <section className="relative py-12 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-[13px] text-white/40">
            <span className="uppercase tracking-widest">Trusted for</span>
            <span className="flex items-center gap-2"><Heart className="w-3.5 h-3.5 text-pink-500" /> Weddings</span>
            <span className="flex items-center gap-2"><Building2 className="w-3.5 h-3.5 text-violet-400" /> Corporates</span>
            <span className="flex items-center gap-2"><PartyPopper className="w-3.5 h-3.5 text-amber-400" /> Sangeets</span>
            <span className="flex items-center gap-2"><Crown className="w-3.5 h-3.5 text-orange-400" /> Celebrity Shows</span>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="relative py-24 sm:py-32">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-violet-600/20 to-amber-600/20 blur-3xl" />
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
                <img src="/images/nilesh-sojwal.jpg" alt="Nilesh Sojwal" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-xl border border-white/10 mb-3">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-[11px] font-medium">FOUNDER & LEAD VOCALIST</span>
                  </div>
                  <h3 className="text-[28px] font-bold">Nilesh Sojwal</h3>
                  <p className="text-white/70">25 Years of Musical Mastery</p>
                </div>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-amber-400" />
                <span className="text-[12px] tracking-[0.2em] text-amber-400 uppercase font-medium">About Sargam Melodies</span>
              </div>
              <h2 className="display text-[clamp(32px,5vw,52px)] font-bold leading-[1.1] mb-6">
                Not Just Music,<br/>It's an <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">Emotion</span>
              </h2>
              <p className="text-[17px] leading-relaxed text-white/70 mb-6">
                Since 1999, Sargam Melodies has been Ahilyanagar's heartbeat for live music. What started as a passion project by Nilesh Sojwal has grown into Maharashtra's most sought-after orchestra.
              </p>
              <p className="text-[17px] leading-relaxed text-white/60 mb-8">
                We don't just play songs—we read the room, feel the energy, and create moments that give you goosebumps. From soulful ghazals to high-energy Bollywood, from traditional lavani to modern mashups.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { icon: Mic2, title: 'Live Vocals', desc: '5 professional singers' },
                  { icon: Music, title: 'Full Band', desc: '15+ instruments' },
                  { icon: Zap, title: 'Sound & Lights', desc: 'Premium setup' },
                  { icon: Users, title: 'Custom Playlist', desc: 'Your songs, our soul' },
                ].map(item => (
                  <div key={item.title} className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4.5 h-4.5 text-amber-400" />
                    </div>
                    <div>
                      <div className="font-medium text-[14px]">{item.title}</div>
                      <div className="text-[13px] text-white/50">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('about')} className="inline-flex items-center gap-2 text-[15px] font-medium group">
                <span className="border-b border-white/30 group-hover:border-amber-400 transition-colors">Our full story</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="relative py-24 sm:py-32 bg-white/[0.01]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16">
            <h2 className="display text-[clamp(32px,5vw,52px)] font-bold leading-[1.1] mb-4">
              Crafted for Every<br/>Celebration
            </h2>
            <p className="text-[17px] text-white/60">From intimate mehendis to grand weddings, we bring the perfect sound.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Wedding Orchestra', desc: 'Complete baraat to vidaai musical journey', img: '/images/wedding-sangeet.jpg', price: '₹75,000', tag: 'Most Popular' },
              { title: 'Sangeet Night', desc: 'High-energy dance numbers & performances', img: '/images/orchestra-performance.jpg', price: '₹55,000', tag: '' },
              { title: 'Corporate Events', desc: 'Professional, elegant, memorable', img: '/images/stage-lights.jpg', price: '₹65,000', tag: '' },
              { title: 'Live Singing', desc: 'Soulful vocals for intimate gatherings', img: '/images/indian-musicians.jpg', price: '₹35,000', tag: '' },
              { title: 'Cultural Programs', desc: 'Traditional Marathi & devotional', img: '/images/traditional-music.jpg', price: '₹45,000', tag: '' },
              { title: 'Musical Nights', desc: 'Private parties & celebrations', img: '/images/hero-orchestra.jpg', price: '₹50,000', tag: '' },
            ].map((service) => (
              <motion.div key={service.title} whileHover={{ y: -4 }} className="group relative overflow-hidden rounded-[1.5rem] bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                </div>
                {service.tag && (
                  <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-amber-500 text-black text-[11px] font-bold uppercase tracking-wide">
                    {service.tag}
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-[20px] font-semibold mb-1.5">{service.title}</h3>
                  <p className="text-[14px] text-white/60 mb-3">{service.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[15px] font-medium text-amber-400">From {service.price}</span>
                    <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="relative py-24 sm:py-32">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <h2 className="display text-[clamp(32px,5vw,48px)] font-bold">Moments That<br/>Made Memories</h2>
            <button onClick={() => navigate('gallery')} className="hidden sm:flex items-center gap-2 text-[14px] font-medium hover:gap-3 transition-all">
              View Gallery <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {[
              '/images/orchestra-performance.jpg',
              '/images/wedding-sangeet.jpg',
              '/images/traditional-music.jpg',
              '/images/stage-lights.jpg',
              '/images/hero-orchestra.jpg',
              '/images/indian-musicians.jpg',
              '/images/nilesh-sojwal.jpg',
              '/images/orchestra-performance.jpg',
            ].map((img, i) => (
              <motion.div key={i} whileHover={{ scale: 1.02 }} className={`relative overflow-hidden rounded-2xl ${i === 0 || i === 5 ? 'row-span-2' : 'aspect-square'}`}>
                <img src={img} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24 sm:py-32 bg-white/[0.01] border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="display text-[clamp(32px,5vw,48px)] font-bold mb-4">Loved by 2,500+ Families</h2>
            <p className="text-white/60">Real stories from real celebrations across Maharashtra</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Priya & Rahul Deshmukh', event: 'Wedding, Pune', text: 'Nilesh dada and team made our sangeet unforgettable. The energy, the song selection, the way they engaged everyone—pure magic. Even our grandparents were dancing!', rating: 5 },
              { name: 'Patil Family', event: 'Silver Jubilee, Ahilyanagar', text: '25 years of marriage, and Sargam Melodies gave us a night we\'ll cherish for the next 25. Professional, punctual, and phenomenally talented.', rating: 5 },
              { name: 'Mehta Industries', event: 'Annual Day, Mumbai', text: 'Hired them for our corporate event. They perfectly balanced elegance with entertainment. The CEO still talks about their performance.', rating: 5 },
            ].map((t) => (
              <div key={t.name} className="p-[1px] rounded-[1.5rem] bg-gradient-to-b from-white/20 to-transparent">
                <div className="h-full p-6 sm:p-8 rounded-[1.5rem] bg-[#0a0a0f]">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="text-[15px] leading-relaxed text-white/80 mb-6">"{t.text}"</p>
                  <div>
                    <div className="font-medium text-[14px]">{t.name}</div>
                    <div className="text-[13px] text-white/50">{t.event}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 sm:py-32">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[3rem]">
            <div className="absolute inset-0">
              <img src="/images/stage-lights.jpg" alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-violet-950/90 via-black/80 to-amber-950/90" />
            </div>
            <div className="relative p-12 sm:p-16 lg:p-20 text-center">
              <h2 className="display text-[clamp(32px,5vw,56px)] font-bold leading-[1.1] mb-6">
                Your Date is Waiting.<br/>Let's Make it Musical.
              </h2>
              <p className="text-[17px] text-white/70 max-w-xl mx-auto mb-10">
                Dates fill up 3-4 months in advance for wedding season. Check availability now—no commitment.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="https://wa.me/919834864010" className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-white/90 transition-colors">
                  WhatsApp Now
                </a>
                <a href="tel:+919834864010" className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-xl font-medium transition-colors">
                  Call: 98348 64010
                </a>
              </div>
              <div className="flex items-center justify-center gap-6 mt-10 text-[13px] text-white/50">
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-green-400" /> Instant reply</span>
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-green-400" /> Free consultation</span>
                <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-green-400" /> No advance</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ABOUT PAGE
function AboutPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 mb-6">
          <div className="w-8 h-[1px] bg-amber-400" />
          <span className="text-[12px] tracking-[0.2em] text-amber-400 uppercase">Our Story</span>
        </div>
        <h1 className="display text-[clamp(36px,6vw,64px)] font-bold leading-[1.1] mb-8">
          25 Years of Making<br/>Maharashtra Dance
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-12 mt-16">
        <div className="lg:col-span-2 space-y-6 text-[17px] leading-relaxed text-white/70">
          <p className="text-[20px] leading-relaxed text-white">
            It started in 1999 with a harmonium, a dholki, and a dream in a small room in Ahilyanagar. Nilesh Sojwal, then 22, didn't want to just sing—he wanted to make people <em>feel</em>.
          </p>
          <p>
            The first gig was a neighbor's haldi. ₹1,500 for 3 hours. They played till their fingers hurt. The next week, that neighbor's cousin called. Then his friend. Word spread not because of marketing, but because when Sargam Melodies played, people didn't just listen—they lived the music.
          </p>
          <p>
            Today, we're 50+ artists strong. We've played 2,500+ events across Maharashtra—from intimate 50-person mehndis in villages to 2,000-guest weddings in Pune's 5-star hotels, from corporate galas in Mumbai to cultural festivals in Nashik.
          </p>
          <p>
            But the core hasn't changed. Every event, Nilesh still does the sound check himself. Still meets the family beforehand to understand their story. Still believes that the right song at the right moment can make a father cry, a grandmother dance, and a couple remember their wedding 25 years later.
          </p>
          
          <div className="pt-8">
            <h3 className="text-[24px] font-bold mb-4">Why We're Different</h3>
            <div className="space-y-4">
              {[
                'We don\'t use tracks. Every note is live. Every beat is real.',
                'We learn your family\'s favorite songs—not just play a set list.',
                'Our sound engineer has been with us 18 years. He knows our sound.',
                'We arrive 3 hours early. Every time. No exceptions.',
                'If it rains, we have backup. If power fails, we have generators. We\'ve thought of everything so you don\'t have to.',
              ].map((point, i) => (
                <div key={i} className="flex gap-3">
                  <Check className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-[13px] text-white/50 uppercase tracking-wide mb-2">Founded</div>
            <div className="text-[28px] font-bold">1999</div>
            <div className="text-[14px] text-white/60 mt-1">Ahilyanagar, Maharashtra</div>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-[13px] text-white/50 uppercase tracking-wide mb-2">Lead Artist</div>
            <div className="text-[20px] font-bold">Nilesh Sojwal</div>
            <div className="text-[14px] text-white/60 mt-1">Vocals, Harmonium, Direction</div>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="text-[13px] text-white/50 uppercase tracking-wide mb-2">Team Size</div>
            <div className="text-[28px] font-bold">50+</div>
            <div className="text-[14px] text-white/60 mt-1">Singers, musicians, crew</div>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span className="text-[13px] font-medium">We Travel</span>
            </div>
            <div className="text-[14px] text-white/70">Pune, Mumbai, Nashik, Aurangabad, and across Maharashtra. Travel charges apply beyond 100km.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ORCHESTRA PAGE
function OrchestraPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="display text-[clamp(36px,6vw,56px)] font-bold mb-6">The Full Orchestra Experience</h1>
      <p className="text-[18px] text-white/70 max-w-2xl mb-16">15+ instruments, 5 vocalists, 1 unforgettable night. This is what a live orchestra should sound like.</p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'Nilesh Sojwal', role: 'Lead Vocals, Harmonium', exp: '25 years' },
          { name: 'Amit Kulkarni', role: 'Keyboard, Arranger', exp: '18 years' },
          { name: 'Suresh Patil', role: 'Dholki, Tabla', exp: '22 years' },
          { name: 'Priya Joshi', role: 'Female Vocals', exp: '12 years' },
          { name: 'Rahul Desai', role: 'Guitar, Octapad', exp: '15 years' },
          { name: 'Vikram Singh', role: 'Drums, Percussion', exp: '14 years' },
        ].map(m => (
          <div key={m.name} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600/20 to-amber-600/20 flex items-center justify-center mb-4">
              <Mic2 className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="font-semibold text-[18px] mb-1">{m.name}</h3>
            <p className="text-[14px] text-white/60 mb-2">{m.role}</p>
            <p className="text-[12px] text-amber-400">{m.exp} experience</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// WEDDING PAGE
function WeddingPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <div>
          <h1 className="display text-[clamp(36px,6vw,56px)] font-bold leading-[1.1] mb-6">Wedding Orchestra That Gets Everyone Dancing</h1>
          <p className="text-[18px] text-white/70 mb-8">From the baraat's first dhol beat to the vidaai's last emotional note—we score your entire wedding.</p>
          
          <div className="space-y-6">
            {[
              { event: 'Baraat', songs: 'Punjabi dhol, Leja Leja, London Thumakda', time: '45-60 min' },
              { event: 'Varmala / Jaimala', songs: 'Romantic instrumentals, Pehla Nasha', time: '20 min' },
              { event: 'Sangeet Night', songs: 'Full Bollywood dance set, 3 hours non-stop', time: '3 hours' },
              { event: 'Reception', songs: 'Mix of old & new, requests welcome', time: '2-3 hours' },
              { event: 'Vidaai', songs: 'Emotional, traditional farewell songs', time: '15 min' },
            ].map(item => (
              <div key={item.event} className="flex gap-4 pb-6 border-b border-white/10 last:border-0">
                <div className="w-24 flex-shrink-0">
                  <div className="text-[15px] font-semibold">{item.event}</div>
                  <div className="text-[12px] text-white/50">{item.time}</div>
                </div>
                <div className="text-[14px] text-white/70">{item.songs}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="lg:sticky lg:top-28">
          <div className="rounded-[2rem] overflow-hidden">
            <img src="/images/wedding-sangeet.jpg" alt="Wedding" className="w-full aspect-[4/5] object-cover" />
          </div>
          <div className="mt-6 p-6 rounded-2xl bg-amber-500/10 border border-amber-500/20">
            <div className="text-[13px] uppercase tracking-wide text-amber-400 font-medium mb-2">Wedding Package</div>
            <div className="text-[32px] font-bold mb-1">₹75,000</div>
            <div className="text-[14px] text-white/70 mb-4">Full day coverage • 12 musicians • Sound & lights • All events</div>
            <a href="https://wa.me/919834864010" className="block w-full py-3 text-center rounded-xl bg-white text-black font-medium">Check Date Availability</a>
          </div>
        </div>
      </div>
    </div>
  );
}

// Other pages - simplified for space
function CorporatePage() { return <PageShell title="Corporate Events" desc="Professional entertainment for conferences, annual days, and product launches. Elegant, on-time, impressive." img="/images/stage-lights.jpg" />; }
function LivePage() { return <PageShell title="Live Performances" desc="Public concerts, festivals, and ticketed shows. We bring the crowd." img="/images/orchestra-performance.jpg" />; }
function MusicalPage() { return <PageShell title="Musical Nights" desc="Private parties, birthdays, anniversaries. Intimate setup, maximum impact." img="/images/indian-musicians.jpg" />; }

function PageShell({ title, desc, img }: { title: string; desc: string; img: string }) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="display text-[clamp(36px,6vw,56px)] font-bold mb-6">{title}</h1>
          <p className="text-[18px] text-white/70 mb-8">{desc}</p>
          <div className="space-y-3">
            {['Custom playlist', 'Professional sound', 'Experienced team', 'On-time setup'].map(f => (
              <div key={f} className="flex items-center gap-2"><Check className="w-4 h-4 text-amber-400" /><span className="text-[15px]">{f}</span></div>
            ))}
          </div>
        </div>
        <div className="rounded-[2rem] overflow-hidden">
          <img src={img} alt={title} className="w-full aspect-[4/3] object-cover" />
        </div>
      </div>
    </div>
  );
}

function GalleryPage() {
  const images = ['/images/hero-orchestra.jpg', '/images/orchestra-performance.jpg', '/images/wedding-sangeet.jpg', '/images/traditional-music.jpg', '/images/stage-lights.jpg', '/images/indian-musicians.jpg', '/images/nilesh-sojwal.jpg'];
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="display text-[clamp(36px,6vw,56px)] font-bold mb-4">Gallery</h1>
      <p className="text-white/60 mb-12">Moments from 2,500+ events across Maharashtra</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/5">
            <img src={images[i % images.length]} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
        ))}
      </div>
    </div>
  );
}

function VideoPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="display text-[clamp(36px,6vw,56px)] font-bold mb-4">Watch Us Live</h1>
      <p className="text-white/60 mb-12">Full performances, highlights, and behind-the-scenes</p>
      <div className="grid md:grid-cols-2 gap-6">
        {[1,2,3,4].map(i => (
          <div key={i} className="aspect-video rounded-2xl overflow-hidden bg-white/5 border border-white/10 relative group cursor-pointer">
            <img src="/images/orchestra-performance.jpg" alt="" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-black ml-1" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <div className="font-medium">Live at Wedding Sangeet - Pune {2023 + i}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialsPage() {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="display text-[clamp(36px,6vw,56px)] font-bold text-center mb-16">What Families Say</h1>
      <div className="space-y-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex gap-1 mb-4">{Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}</div>
            <p className="text-[17px] leading-relaxed mb-4">"Sargam Melodies made our event truly special. The energy was incredible, song selection perfect, and Nilesh ji's voice is magic. Highly recommend for any celebration!"</p>
            <div className="text-[14px]"><span className="font-medium">Sharma Family</span> <span className="text-white/50">• Wedding, {2020 + i}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PackagesPage({ navigate }: { navigate: (p: string) => void }) {
  const pkgs = [
    { name: 'Silver', price: '₹35,000', for: 'Intimate gatherings', features: ['4 musicians', '2 vocalists', '2 hours', 'Basic sound', 'Local travel'] },
    { name: 'Gold', price: '₹55,000', for: 'Sangeet & parties', features: ['8 musicians', '3 vocalists', '3 hours', 'Premium sound & lights', '100km travel', 'Custom playlist'], popular: true },
    { name: 'Platinum', price: '₹75,000', for: 'Full wedding day', features: ['12+ musicians', '5 vocalists', 'Full day', 'Complete setup', 'All Maharashtra', 'DJ integration', 'Dedicated manager'] },
    { name: 'Diamond', price: '₹1,25,000', for: 'Luxury weddings', features: ['Full orchestra 15+', 'Celebrity-style show', 'Unlimited hours', 'Premium everything', 'Multi-city', 'Video recording', '2-day event'] },
  ];
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="display text-[clamp(36px,6vw,56px)] font-bold mb-4">Transparent Pricing</h1>
        <p className="text-[17px] text-white/70">No hidden charges. All packages include sound, lights, and travel within 100km.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {pkgs.map(pkg => (
          <div key={pkg.name} className={`relative p-[1px] rounded-[1.5rem] ${pkg.popular ? 'bg-gradient-to-b from-amber-400 to-orange-600' : 'bg-white/10'}`}>
            <div className="h-full p-6 rounded-[1.5rem] bg-[#0a0a0f]">
              {pkg.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-amber-400 text-black text-[11px] font-bold uppercase">Most Booked</div>}
              <h3 className="text-[22px] font-bold mb-1">{pkg.name}</h3>
              <p className="text-[13px] text-white/50 mb-4">{pkg.for}</p>
              <div className="text-[32px] font-bold mb-6">{pkg.price}</div>
              <ul className="space-y-2.5 mb-8">
                {pkg.features.map(f => <li key={f} className="flex items-start gap-2 text-[14px]"><Check className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" /><span className="text-white/80">{f}</span></li>)}
              </ul>
              <button onClick={() => navigate('contact')} className={`w-full py-3 rounded-xl font-medium transition-colors ${pkg.popular ? 'bg-white text-black hover:bg-white/90' : 'bg-white/10 hover:bg-white/15 border border-white/10'}`}>Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlogPage() {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="display text-[clamp(36px,6vw,56px)] font-bold mb-12">From Our Diary</h1>
      <div className="space-y-8">
        {['How to Choose Wedding Orchestra', 'Top 20 Sangeet Songs 2024', 'Live vs DJ: What Works'].map(title => (
          <article key={title} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors cursor-pointer">
            <h2 className="text-[22px] font-semibold mb-2">{title}</h2>
            <p className="text-white/60">Tips from 25 years of performing at Maharashtra weddings...</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function FAQPage() {
  const faqs = [
    { q: 'How far in advance should we book?', a: 'For wedding season (Nov-Feb), 3-4 months. Off-season, 4-6 weeks is usually fine.' },
    { q: 'Do you travel outside Ahilyanagar?', a: 'Yes, across Maharashtra. Pune, Mumbai, Nashik are common. Travel charges apply beyond 100km.' },
    { q: 'Can we request specific songs?', a: 'Absolutely. We learn 5-7 of your favorites for free. Send us the list 2 weeks before.' },
    { q: 'What if it rains?', a: 'We have waterproof covers and backup equipment. In 25 years, we\'ve never cancelled due to weather.' },
    { q: 'Do you provide sound and lights?', a: 'Yes, included in all packages. Professional JBL sound and LED stage lighting.' },
    { q: 'What\'s the payment terms?', a: '25% to block date, 50% one week before, 25% on event day. UPI, bank transfer accepted.' },
  ];
  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="display text-[clamp(36px,6vw,56px)] font-bold mb-12">Frequently Asked</h1>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <details key={i} className="group p-6 rounded-2xl bg-white/5 border border-white/10 open:bg-white/[0.07]">
            <summary className="flex items-center justify-between cursor-pointer list-none font-medium text-[17px]">{faq.q}<ChevronRight className="w-5 h-5 transition-transform group-open:rotate-90" /></summary>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">{faq.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', event: '', date: '', message: '' });
  const [sent, setSent] = useState(false);
  
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h1 className="display text-[clamp(36px,6vw,56px)] font-bold leading-[1.1] mb-6">Let's Talk About Your Event</h1>
          <p className="text-[17px] text-white/70 mb-10">Call, WhatsApp, or fill the form. We reply within 2 hours.</p>
          
          <div className="space-y-6">
            <a href="tel:+919834864010" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform"><Phone className="w-5 h-5 text-amber-400" /></div>
              <div><div className="text-[13px] text-white/50">Call Direct</div><div className="text-[18px] font-semibold">+91 98348 64010</div></div>
            </a>
            <a href="https://wa.me/919834864010" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform"><svg width="20" height="20" viewBox="0 0 24 24" fill="#22c55e"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/></svg></div>
              <div><div className="text-[13px] text-white/50">WhatsApp</div><div className="text-[18px] font-semibold">Instant Reply</div></div>
            </a>
            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center"><MapPin className="w-5 h-5 text-violet-400" /></div>
              <div><div className="text-[13px] text-white/50">Location</div><div className="text-[16px] font-medium">Ahilyanagar, Maharashtra</div><div className="text-[13px] text-white/50 mt-1">Serving all Maharashtra</div></div>
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-28">
          <form onSubmit={submit} className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl">
            <h3 className="text-[22px] font-bold mb-6">Quick Inquiry</h3>
            <div className="space-y-4">
              <input required placeholder="Your Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/10 focus:border-amber-400/50 outline-none transition-colors" />
              <input required placeholder="Phone / WhatsApp" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/10 focus:border-amber-400/50 outline-none transition-colors" />
              <select required value={form.event} onChange={e => setForm({...form, event: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/10 focus:border-amber-400/50 outline-none transition-colors">
                <option value="">Event Type</option>
                <option>Wedding</option>
                <option>Sangeet</option>
                <option>Corporate</option>
                <option>Birthday</option>
                <option>Other</option>
              </select>
              <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/10 focus:border-amber-400/50 outline-none transition-colors" />
              <textarea placeholder="Tell us about your event..." rows={3} value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/10 focus:border-amber-400/50 outline-none transition-colors resize-none" />
              <button type="submit" className="w-full py-3.5 rounded-xl bg-white text-black font-semibold hover:bg-white/90 transition-colors">{sent ? 'Sent! We\'ll call soon' : 'Send Inquiry'}</button>
              <p className="text-[12px] text-center text-white/40">Form ready for Formspree integration</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function PrivacyPage() {
  return (
    <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 py-16 prose prose-invert">
      <h1 className="display text-[40px] font-bold mb-8">Privacy Policy</h1>
      <p className="text-white/70">Last updated: 2024</p>
      <p>Sargam Melodies respects your privacy. We collect only contact information necessary for booking inquiries. We never share your data with third parties. All communication is confidential.</p>
    </div>
  );
}

function TermsPage() {
  return (
    <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 py-16 prose prose-invert">
      <h1 className="display text-[40px] font-bold mb-8">Terms & Conditions</h1>
      <p className="text-white/70">Booking requires 25% advance. Cancellations 30+ days before event receive full refund minus advance. Equipment damage by guests is billable.</p>
    </div>
  );
}