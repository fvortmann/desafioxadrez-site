import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const Inscricoes = () => {

  return (
    <Layout>

      {/* Section Topo */}
      {/* section className="relative h-[clamp(16rem,32vh,22rem)] md:h-[clamp(20rem,42vh,28rem)] overflow-hidden" */}
      <section className="relative h-[20vh] md:h-[28vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/imgs/contato.jpg" className="w-full h-full object-cover transition-opacity duration-700"/>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-charcoal/10" />
        </div>
        <div className="relative container-full h-full flex flex-col justify-end pb-6 md:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >            
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-3 leading-[0.95]">Inscrições</h1>            
          </motion.div>
        </div>
      </section>

      {/* Text Section */}
      <section className="py-5 md:py-7 bg-linen">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="font-serif text-3xl md:text-[2.5rem] text-foreground leading-[1.15] mb-8 md:mb-10">
              Inscrições pelo "Google Forms" ao clicar no botão abaixo:
            </h2>

            <Button asChild variant="outline" size="lg" className="rounded-none px-6 md:px-10 py-6 text-sm tracking-[0.15em] uppercase whitespace-normal h-auto">
              <Link to="https://forms.gle/HcQH4sU5BVHoNKpb6" target="_blank">CLIQUE AQUI PARA FAZER A INSCRIÇÃO!<ArrowRight className="ml-3 w-4 h-4" /></Link>
            </Button>

            <Button asChild size="lg" className="font-sans tracking-wider">
              <Link to="/https://forms.gle/HcQH4sU5BVHoNKpb6">CLIQUE AQUI PARA FAZER A INSCRIÇÃO!<ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>

            <div className="mx-auto space-y-5 md:space-y-6 text-lg md:text-xl lg:text-2xl leading-relaxed text-foreground">
              <br/>
              <p>*O botão acima trata de informações de dados do/a atleta, dados do responsável e envio de comprovante de pagamento da taxa de inscrição no torneio.</p>
              <p>Atenção: Você será direcionado para o site do Google Formulários.</p>
            </div>

          </motion.div>
        </div>
      </section>

      {/* NF */}
      <section className="py-5 md:py-7">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="font-serif text-3xl md:text-[2.5rem] text-foreground leading-[1.15] mb-8 md:mb-10">
              Para emissão de Nota Fiscal, favor solicitar via página de contato.
            </h2>
            <div className="mx-auto max-w-3xl space-y-5 md:space-y-6 text-lg md:text-xl lg:text-2xl leading-relaxed text-foreground">
              
              <Button asChild variant="outline" size="lg" className="rounded-none px-6 md:px-10 py-6 text-sm tracking-[0.15em] uppercase whitespace-normal h-auto">
                <Link to="/contato" target="_self">Contato<ArrowRight className="ml-3 w-4 h-4" /></Link>
              </Button>
              
            </div>
          </motion.div>
        </div>
      </section>

    </Layout>
  );
};

export default Inscricoes;