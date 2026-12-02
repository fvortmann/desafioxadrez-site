import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowDown, Crown, Instagram, Star } from "lucide-react";
import { useRef, useState } from "react";
import { Layout } from "@/components/Layout";
import { CollectionCard } from "@/components/CollectionCard";
import { collections } from "@/data/products";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import heroPhoto from "@/assets/torneio_xadrez_criancas_2.jpg";

const Index = () => {
  const displayedCollections = collections.slice(0, 6);
  const heroRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const instagramImages = [
    "/imgs/T1_W400.jpg",
    "/imgs/T2_W400.jpg",
    "/imgs/T3_W400.jpg",
    "/imgs/T4_W400.jpg",
    "/imgs/T5_W400.jpg",
    "/imgs/T6_W400.jpg",
  ];

  return (
    <Layout>
      {/* Hero Section — Full Viewport */}
      <section ref={heroRef} className="tournament-opening relative -mt-16 md:-mt-20 overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroImageY }}>
          <img
            src={heroPhoto}
            alt="Crianças participantes do Desafio de Xadrez com troféus e medalhas"
            className="w-full h-[120%] object-cover object-[center_20%] animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/45 to-charcoal/85" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/75 via-charcoal/30 to-transparent" />
        </motion.div>

        <motion.div
          className="tournament-opening-content relative container-full h-full flex flex-col justify-center"
          style={{ opacity: heroOpacity }}
        >
          <div className="tournament-layout relative">
            <div className="tournament-badge lg:order-2">
              <motion.img
                src="/imgs/selo.png"
                alt="Selo Chess Competition do torneio na The British School"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const }}
                className="w-full h-auto"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="tournament-text relative min-w-0 text-center lg:order-1"
            >
              <h1 className="tournament-title font-serif font-bold whitespace-nowrap text-primary-foreground">
                Desafio de Xadrez
              </h1>
              <p className="tournament-details text-primary-foreground/90 max-w-xl mx-auto whitespace-pre-line">
                <strong>{"​Categorias: 6 à 18 anos"}</strong>
                {"\n(Separadas por idades)\n\n"}
                <strong>05 de dezembro (Sábado)</strong>
                {"\n15h às 18h00\n\n"}
                <strong>The British School - Botafogo</strong>
                {"\nRua Real Grandeza, 99 - Botafogo\nRio de Janeiro - RJ."}
              </p>
              <div className="flex flex-col items-center sm:flex-row sm:justify-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="rounded-none px-10 py-6 text-base tracking-[0.15em] uppercase btn-premium"
                >
                  <Link to="/inscricoes">
                    INSCRIÇÕES
                    <ArrowRight className="ml-3 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="tournament-scroll-indicator absolute bottom-3 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/50">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="w-4 h-4 text-white/50" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Programação, Regulamento e Inscrições */}
      <section className="py-10 md:py-14">
        <div className="container-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6">
            <div className="md:col-span-4">
              <CollectionCard collection={displayedCollections[2]} index={2} variant="square" />
            </div>
            <div className="md:col-span-4">
              <CollectionCard collection={displayedCollections[3]} index={3} variant="square" />
            </div>
            <div className="md:col-span-4">
              <CollectionCard collection={displayedCollections[4]} index={4} variant="square" />
            </div>
          </div>
        </div>
      </section>

      {/* Desafios */}
      <section className="py-10 md:py-14 bg-linen">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          >
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary mb-6">
              Desafios
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.3] mb-6">
              Acreditamos que desafios e riscos controlados movem fronteiras e preparam as crianças para o <span className="italic">FUTURO</span>.
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
              Venham participar desta divertida aventura!!!
            </p>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-none px-6 md:px-10 py-6 text-sm tracking-[0.15em] uppercase whitespace-normal h-auto"
            >
              <Link to="/esg">
                Veja mais projetos.
                <ArrowRight className="ml-3 w-4 h-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Torneios Passados */}
      <section className="py-8 md:py-10">
        <div className="container-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-6"
          >
            <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary mb-3">
              Veja nossos torneios passados.
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              @feitoComCarinho
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl md:max-w-3xl mx-auto">
              Inspire-se com as conquistas dos seus filhos, venha torcer por eles e compartilhar momentos especiais em um espaço acolhedor para celebrar cada etapa dessa jornada, que passa tão rápido. ;)
            </p>
          </motion.div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4">
            {instagramImages.map((image, index) => (
              <motion.button
                key={image}
                type="button"
                onClick={() => setSelectedImage(index)}
                aria-label={`Ampliar foto do torneio ${index + 1}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative aspect-square overflow-hidden group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <img
                  src={image}
                  alt={`Registro de torneio anterior ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 group-focus-visible:bg-charcoal/40 transition-colors duration-300 flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-primary-foreground opacity-70 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                </div>
              </motion.button>
            ))}
          </div>

          <Dialog open={selectedImage !== null} onOpenChange={(open) => !open && setSelectedImage(null)}>
            <DialogContent className="w-[calc(100%-2rem)] max-w-4xl border-border bg-background p-3 sm:p-4">
              <DialogTitle className="sr-only">Foto do torneio ampliada</DialogTitle>
              <DialogDescription className="sr-only">
                Visualização ampliada do registro selecionado. Use o botão fechar para voltar à galeria.
              </DialogDescription>
              <img
                src={instagramImages[selectedImage ?? 0]}
                alt={`Registro de torneio anterior ${(selectedImage ?? 0) + 1} ampliado`}
                className="max-h-[80svh] w-full object-contain"
              />
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Apoio */}
      <section className="py-8 md:py-10 overflow-x-hidden bg-linen">
        <div className="container-full">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            >
              <img
                src="/imgs/apoio.png"
                alt="Patrocinadora Ouro do Desafio de Xadrez"
                loading="lazy"
                className="w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="text-center md:text-left"
            >
              <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary mb-4">Apoio</p>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[0.95]">Patrocinadora Ouro do evento.</h2>
              <p className="text-muted-foreground leading-relaxed mb-6 mx-auto md:mx-0">Uma parceria de longa data que contribui para tornar este evento possível.</p>
              <div className="flex justify-center md:justify-start gap-2 text-primary" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="w-6 h-6 md:w-7 md:h-7" fill="currentColor" />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Organização */}
      <section className="py-8 md:py-10 overflow-x-hidden">
        <div className="container-full">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="relative mx-auto md:order-2"
            >
              <img
                src="/imgs/organizacao.png"
                alt="Professor Wagner Vortmann, organizador do evento"
                loading="lazy"
                className="w-full max-w-md md:max-w-none object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="text-center md:text-left md:order-1"
            >
              <p className="text-[11px] font-semibold tracking-[0.3em] uppercase text-primary mb-4">Organização</p>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[0.95]">Professor Wagner Vortmann</h2>
              <p className="text-muted-foreground leading-relaxed mb-6 max-w-md mx-auto md:mx-0">Juntos somos mais fortes.</p>
              <div className="flex justify-center md:justify-start gap-2 text-primary" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Crown key={index} className="w-6 h-6 md:w-7 md:h-7" />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
