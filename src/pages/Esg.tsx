import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const Esg = () => {
  return (
    <Layout>
      {/* Section Topo */}
      <section className="relative h-[20vh] md:h-[28vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/imgs/contato.jpg"
            alt=""
            className="w-full h-full object-cover transition-opacity duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-charcoal/10" />
        </div>
        <div className="relative container-full h-full flex flex-col justify-end pb-6 md:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-3 leading-[0.95]">
              ESG
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Apresentação */}
      <section className="py-10 md:py-14 bg-linen">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="font-serif text-3xl md:text-[2.5rem] text-foreground leading-[1.15] mb-8 md:mb-10">
              Apresentação de projeto social via lei de incentivo.
            </h2>
            <div className="mx-auto max-w-3xl space-y-5 md:space-y-6 text-lg md:text-xl lg:text-2xl leading-relaxed text-foreground/85">
              <p>
                Trata-se de um projeto esportivo que ensina o jogo Xadrez em Escolas
                públicas de forma gratuita.
              </p>
              <p>
                A ideia é que os alunos possam aprimorar suas habilidades cognitivas
                brincando.
              </p>
              <p>
                O genial é que pessoas físicas e jurídicas poderão patrocinar o projeto
                social e abater o valor investido via Imposto de Renda. Isto é, você
                poderá direcionar e decidir onde investir o seu IR.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Acesso ao PDF */}
      <section className="border-t border-border bg-background py-10 md:py-14">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="mx-auto grid max-w-3xl items-center gap-6 text-center sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-10 sm:text-left"
          >
            <img
              alt="Documento PDF"
              src="/imgs/pdf.png"
              className="mx-auto h-32 w-32 object-contain sm:h-40 sm:w-40"
            />
            <div className="min-w-0">
              <h2 className="font-serif text-3xl md:text-[2.5rem] leading-tight text-foreground">
                Apresentação em PDF
              </h2>
              <p className="mt-3 text-lg md:text-xl leading-relaxed text-foreground/85">
                Projeto social via lei de incentivo
              </p>
              <p className="mt-5 text-base text-muted-foreground break-words">
                apresentacao.pdf
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Documento em breve.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

       {/* Acesso ao PDF 2 */}
      <section className="py-10 md:py-14 overflow-x-hidden">
        <div className="container-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
          >
            <p className="text-xl md:text-2xl lg:text-3xl font-semibold text-foreground leading-snug text-center lg:text-left">
              Para acessar o projeto social, basta clicar na imagem de PDF.
            </p>

            <div className="flex justify-center lg:justify-end">
              <div className="flex items-center gap-5 rounded-2xl border border-border bg-card px-6 py-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:gap-7 md:px-9 md:py-7">
                <a href="/apresentacao.pdf"><img alt="apresentacao.pdf" src="/imgs/pdf.png" className="h-28 w-auto shrink-0 md:h-36"/></a>
                <div className="text-right">
                  <p className="font-serif text-2xl md:text-4xl text-foreground leading-none">Apresentação em PDF</p>
                  <p className="mt-2 text-sm md:text-base text-muted-foreground">Projeto social via lei de incentivo</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


    </Layout>
  );
};

export default Esg;
