import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Sparkles, 
  Lock, 
  Check, 
  ChevronRight, 
  Instagram, 
  Tv, 
  MessageCircle, 
  Zap, 
  ShieldCheck,
  Crown
} from "lucide-react";

// The subscription URL from the user
const REDIRECT_URL = "https://pay.cakto.com.br/wwx27a3_943334";

export default function App() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Auto-scroll indicator or scroll fade effect
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Benefits list with custom descriptions and icons matching the requested points
  const benefits = [
    {
      id: "benefit-1",
      icon: <Tv className="w-5 h-5 text-gold-premium" />,
      emoji: "📸",
      title: "Bastidores exclusivos",
      desc: "Acompanhe a rotina real e o dia a dia de forma autêntica e sem filtros."
    },
    {
      id: "benefit-2",
      icon: <Sparkles className="w-5 h-5 text-gold-premium" />,
      emoji: "🎥",
      title: "Conteúdos especiais",
      desc: "Fotos e vídeos inéditos que não são postados em nenhuma outra rede social."
    },
    {
      id: "benefit-3",
      icon: <MessageCircle className="w-5 h-5 text-gold-premium" />,
      emoji: "💬",
      title: "Mais proximidade",
      desc: "Interação direta, caixinhas de perguntas exclusivas e respostas personalizadas."
    },
    {
      id: "benefit-4",
      icon: <Zap className="w-5 h-5 text-gold-premium" />,
      emoji: "✨",
      title: "Atualizações frequentes",
      desc: "Novidades quentes e projetos futuros compartilhados primeiro com o grupo."
    }
  ];

  return (
    <div id="landing-page-root" className="min-h-screen premium-gradient flex flex-col items-center justify-start text-neutral-800 antialiased selection:bg-pink-accent selection:text-white">
      
      {/* Decorative top ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-64 bg-gradient-to-b from-pink-100/40 via-transparent to-transparent pointer-events-none rounded-full blur-3xl" />

      {/* Main Container - Optimized for mobile width but scales beautifully on desktop */}
      <main id="main-content" className="w-full max-w-md md:max-w-lg px-4 pt-6 pb-20 flex flex-col gap-6 relative z-10">
        
        {/* Floating Header */}
        <motion.header 
          id="header-bar"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full flex items-center justify-between py-3 px-4 bg-white/70 backdrop-blur-md rounded-2xl border border-pink-100/50 shadow-xs"
        >
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-accent to-gold-premium flex items-center justify-center text-white font-serif font-bold text-xs shadow-xs">
              L
            </div>
            <span className="font-display font-semibold text-sm tracking-wide text-neutral-800">
              Luiza
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-sans text-xs font-medium text-neutral-500 tracking-wider uppercase">
              Grupo Ativo
            </span>
          </div>
        </motion.header>

        {/* Hero Section / Profile Card */}
        <motion.section 
          id="hero-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="w-full bg-white rounded-3xl overflow-hidden border border-pink-100/40 shadow-xl shadow-pink-100/20 flex flex-col"
        >
          {/* Photo Showcase Container */}
          <div className="relative aspect-[3/4] w-full bg-neutral-100 overflow-hidden group">
            
            {/* Absolute Badges on Image */}
            <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
              <span className="px-3 py-1.5 bg-black/50 backdrop-blur-md text-white rounded-full text-2xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                <Crown className="w-3.5 h-3.5 text-gold-bright animate-bounce" />
                Melhores Amigos
              </span>
            </div>

            <div className="absolute top-4 right-4 z-20">
              <span className="px-3 py-1.5 bg-gold-dark text-white rounded-full text-2xs font-bold uppercase tracking-widest flex items-center gap-1 shadow-md shadow-amber-900/10">
                <Lock className="w-3 h-3 text-white" />
                VAGAS LIMITADAS
              </span>
            </div>

            {/* Ambient vignette gradient inside photo */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />

            {/* Main Image Tag */}
            {!imageError ? (
              <img 
                id="hero-avatar"
                src="/assets/luiza.jpg"
                alt="Influenciadora Luiza"
                referrerPolicy="no-referrer"
                onLoad={() => setImageLoaded(true)}
                onError={() => {
                  console.log("luiza.jpg not found, loading fallback styled layout.");
                  setImageError(true);
                }}
                className={`w-full h-full object-cover transition-all duration-1000 ease-out group-hover:scale-105 ${
                  imageLoaded ? 'scale-100 blur-0 opacity-100' : 'scale-105 blur-md opacity-0'
                }`}
              />
            ) : null}

            {/* Styled Gold Fallback Placeholder if image fails or is missing */}
            {(imageError || !imageLoaded) && (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-[#FFF0F5] to-white z-0 text-center select-none">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-accent to-gold-premium p-[3px] shadow-lg shadow-pink-200/40 animate-pulse mb-4">
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                    <Crown className="w-10 h-10 text-gold-premium" />
                  </div>
                </div>
                <h3 className="font-display text-xl font-bold text-neutral-800">
                  ✨ Luiza
                </h3>
                <p className="font-sans text-xs text-neutral-500 max-w-xs mt-2 leading-relaxed">
                  Comunidade oficial de bastidores e conteúdos exclusivos.
                </p>
                <div className="mt-4 px-4 py-2 bg-neutral-50 border border-gold-premium/20 rounded-xl text-3xs font-mono text-neutral-400">
                  Visualização da foto principal ativa
                </div>
              </div>
            )}

            {/* Overlaid Title and Info on the bottom of the photo */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white flex flex-col gap-2">
              <span className="text-pink-accent text-xs font-bold uppercase tracking-widest">
                Bem-vindo ao meu lado mais exclusivo
              </span>
              <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                Luiza
              </h1>
              <p className="text-white/80 text-xs font-sans font-light leading-relaxed max-w-sm">
                Acompanhe meus melhores momentos, pensamentos diários e novidades em tempo real.
              </p>
            </div>
          </div>

          {/* Copy section */}
          <div className="p-6 md:p-8 flex flex-col gap-6 bg-white">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-1.5 text-gold-dark font-medium text-xs tracking-wider uppercase">
                <Sparkles className="w-4 h-4 text-gold-bright" />
                Acesso Privado
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-800 leading-tight">
                ✨ Melhores Amigos da Luiza
              </h2>
              <p className="font-sans text-neutral-600 text-sm md:text-base leading-relaxed font-light">
                Entre para a comunidade exclusiva e acompanhe bastidores, conteúdos especiais e novidades compartilhadas apenas com os membros.
              </p>
            </div>

            {/* Primary CTA Button */}
            <div className="flex flex-col gap-3">
              <a 
                id="cta-button-1"
                href={REDIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4.5 px-6 rounded-2xl btn-premium-gradient font-sans font-bold tracking-wider text-sm md:text-base uppercase flex items-center justify-center gap-2 active:scale-98 transition-all shadow-lg"
              >
                <span>🔒 GARANTIR MEU ACESSO AGORA</span>
                <ChevronRight className="w-4 h-4 text-white" />
              </a>
              <div className="flex items-center justify-center gap-2 text-neutral-400 text-3xs tracking-wide">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-premium" />
                <span>PAGAMENTO 100% SEGURO & SECURE CHECKOUT</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Benefits Section */}
        <section id="benefits-section" className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1 px-1">
            <span className="text-gold-dark font-sans text-2xs font-bold tracking-widest uppercase">
              O que você vai receber
            </span>
            <h3 className="font-display text-xl font-bold text-neutral-800">
              Sua Assinatura Inclui
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {benefits.map((benefit, idx) => (
              <motion.div 
                key={benefit.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-5 bg-white/80 backdrop-blur-xs border border-pink-100/30 rounded-2xl hover:border-gold-premium/40 hover:shadow-lg hover:shadow-pink-100/10 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-10 h-10 shrink-0 rounded-xl bg-pink-soft flex items-center justify-center text-xl font-sans shadow-2xs border border-pink-100/10">
                  {benefit.emoji}
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-sans font-semibold text-neutral-800 text-sm tracking-wide">
                    {benefit.title}
                  </h4>
                  <p className="font-sans text-xs text-neutral-500 font-light leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Closing CTA Callout */}
        <motion.section 
          id="closing-cta"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-4 p-6 md:p-8 bg-white rounded-3xl border border-pink-100/30 shadow-xl shadow-pink-100/10 flex flex-col gap-6 text-center items-center relative overflow-hidden"
        >
          {/* Subtle background glitter element */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-pink-100/30 rounded-full blur-2xl -z-10" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gold-premium/5 rounded-full blur-2xl -z-10" />

          <div className="w-12 h-12 rounded-full bg-pink-soft flex items-center justify-center text-gold-premium shadow-inner mb-1">
            <Crown className="w-6 h-6 text-gold-premium" />
          </div>

          <div className="flex flex-col gap-2 max-w-sm">
            <h3 className="font-display text-2xl font-bold text-neutral-800 tracking-tight">
              Faça Parte da Comunidade
            </h3>
            <p className="font-sans text-neutral-500 text-sm leading-relaxed font-light">
              Faça parte da comunidade e tenha acesso aos conteúdos exclusivos da Luiza.
            </p>
          </div>

          <div className="w-full flex flex-col gap-3">
            <a 
              id="cta-button-2"
              href={REDIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4.5 px-6 rounded-2xl btn-premium-gradient font-sans font-bold tracking-wider text-sm md:text-base uppercase flex items-center justify-center gap-2 active:scale-98 transition-all shadow-md"
            >
              <span>🔒 GARANTIR MEU ACESSO AGORA</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </a>
            <div className="flex items-center justify-center gap-2 text-neutral-400 text-3xs tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-gold-premium" />
              <span>Acesso imediato enviado por e-mail</span>
            </div>
          </div>
        </motion.section>

        {/* Footer */}
        <footer id="footer-section" className="mt-8 flex flex-col items-center gap-4 text-center">
          <div className="flex items-center gap-1.5 text-neutral-400">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-premium"></div>
            <span className="font-sans text-3xs tracking-widest uppercase font-semibold">
              LU COMPANHIA EXCLUSIVA
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-gold-premium"></div>
          </div>
          
          <div className="flex flex-col gap-1 text-neutral-400 font-sans text-3xs leading-relaxed max-w-xs">
            <p>© 2026 Melhores Amigos da Luiza. Todos os direitos reservados.</p>
            <p className="font-light">Este site não tem afiliação direta com o Instagram. Acesso intermediado por canais de pagamento autorizados.</p>
          </div>

          {/* Secure seals */}
          <div className="flex items-center gap-4 mt-2 grayscale opacity-45">
            <span className="text-3xs font-bold text-neutral-500 border border-neutral-400 px-1.5 py-0.5 rounded uppercase">SSL Encrypted</span>
            <span className="text-3xs font-bold text-neutral-500 border border-neutral-400 px-1.5 py-0.5 rounded uppercase">Cakto Safe</span>
          </div>
        </footer>

      </main>
    </div>
  );
}
