import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const Programacao = () => {
  return (
    <Layout>
      {/* Section Topo */}
      <section className="relative h-[20vh] md:h-[28vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/imgs/contato.jpg"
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
              Programação
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Text Section */}
      <section className="py-6 md:py-8 bg-linen">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
            className="font-sans text-base md:text-lg lg:text-xl leading-[2] text-foreground/85 tabular-nums"
          >
            <p>
              <span className="font-medium text-foreground">Data:</span> 05/12 (Sábado)
            </p>
            <p>
              <span className="font-medium text-foreground">Horário:</span> 15h às 18h
            </p>
            <p>
              <span className="font-medium text-foreground">Local:</span> The British School
              &ndash; Botafogo
            </p>
            <p className="text-sm md:text-base lg:text-lg text-foreground/70">
              Rua Real Grandeza, 99 &ndash; Botafogo, Rio de Janeiro &ndash; RJ
            </p>
          </motion.div>
        </div>
      </section>

      {/* Premiação */}
      <section className="py-6 md:py-8 overflow-x-hidden">
        <div className="container-full">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="relative group photo-frame"
            >
              <img
                src="/imgs/premiacao.jpg"                
                className="w-full max-w-md md:max-w-none aspect-[500/333] object-cover object-top transition-transform duration-[1.5s] ease-out group-hover:scale-100"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
              className="text-center md:text-left"
            >
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[0.95]">
                Premiação
              </h2>
              <ul className="font-sans text-base md:text-lg lg:text-xl leading-[2] text-foreground/85 tabular-nums">
                <li>
                  <span className="font-medium text-foreground">1º Lugar:</span> Medalha de ouro
                </li>
                <li>
                  <span className="font-medium text-foreground">2º Lugar:</span> Medalha de prata
                </li>
                <li>
                  <span className="font-medium text-foreground">3º Lugar:</span> Medalha de bronze
                </li>
                <li>
                  <span className="font-medium text-foreground">4º Lugar em diante</span> &ndash;
                  Medalha de participação
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="py-6 md:py-8 overflow-x-hidden bg-linen">
        <div className="container-full">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: EASE }}
              className="text-center order-2 md:order-1"
            >
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[0.95]">
                Categorias
              </h2>
              <ul className="font-sans text-base md:text-lg lg:text-xl leading-[2] text-foreground/85 tabular-nums">
                <li>
                  <span className="font-medium text-foreground">A</span> &ndash; Sub 06 masc/fem
                </li>
                <li>
                  <span className="font-medium text-foreground">B</span> &ndash; Sub 07 masc/fem
                </li>
                <li>
                  <span className="font-medium text-foreground">C</span> &ndash; Sub 08 masc/fem
                </li>
                <li>
                  <span className="font-medium text-foreground">D</span> &ndash; Sub 10 masc/fem
                </li>
                <li>
                  <span className="font-medium text-foreground">E</span> &ndash; Sub 12 masc/fem
                </li>
                <li>
                  <span className="font-medium text-foreground">F</span> &ndash; Sub 14 masc/fem
                </li>
                <li>
                  <span className="font-medium text-foreground">G</span> &ndash; Sub 18 masc/fem
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE }}
              className="relative group photo-frame order-1 md:order-2"
            >
              <img
                src="/imgs/categoria.jpg"
                className="w-full max-w-md md:max-w-none object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-100"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Horários das Partidas */}
      <section className="py-8 md:py-10">
        <div className="container-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Horários das Partidas
            </h2>
            <p className="font-sans text-base md:text-lg text-muted-foreground tabular-nums mt-3">
              (14h30 &ndash; Congresso Técnico)
            </p>
          </motion.div>

          <div className="grid grid-cols-3 gap-2 sm:gap-8 md:gap-12 lg:gap-20 max-w-4xl mx-auto">
            {[
              {
                titulo: "Partida",
                itens: ["1ª Rodada", "2ª Rodada", "3ª Rodada", "4ª Rodada", "5ª Rodada"],
                delay: 0.15,
              },
              {
                titulo: "Início",
                itens: ["15h00", "15h40", "16h20", "17h00", "17h30"],
                delay: 0.3,
              },
              {
                titulo: "Fim",
                itens: ["15h30", "16h10", "16h50", "17h30", "18h00"],
                delay: 0.45,
              },
            ].map((coluna) => (
              <motion.div
                key={coluna.titulo}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: coluna.delay }}
                className="text-center"
              >
                <h3 className="font-serif text-lg md:text-2xl lg:text-3xl text-foreground mb-3 md:mb-4">
                  {coluna.titulo}
                </h3>
                <div className="w-6 h-px bg-primary/30 mx-auto mb-3 md:mb-5" />
                <ul className="font-sans text-sm sm:text-base md:text-lg leading-[2] text-foreground/85 tabular-nums">
                  {coluna.itens.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-10"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">
              Premiação:{" "}
              <span className="font-sans font-medium tabular-nums">18h30</span>
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Detalhes */}
      <section className="py-8 md:py-10 bg-linen">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3">
              Sub 06, 07 e 08
            </h2>
            <p className="font-sans text-base md:text-lg leading-[1.8] text-foreground/85 tabular-nums">
              Jogam com suas respectivas idades.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3">
              Categorias de idades que jogam juntas no mesmo grupo
            </h2>
            <ul className="font-sans text-base md:text-lg leading-[2] text-foreground/85 tabular-nums">
              <li>
                <span className="font-medium text-foreground">Sub 10:</span> 09 e 10 anos juntos
              </li>
              <li>
                <span className="font-medium text-foreground">Sub 12:</span> 11 e 12 anos juntos
              </li>
              <li>
                <span className="font-medium text-foreground">Sub 14:</span> 13 e 14 anos juntos
              </li>
              <li>
                <span className="font-medium text-foreground">Sub 18:</span> 15, 16, 17 e 18 anos
                juntos
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Medalhas */}
      <section className="py-6 md:py-8">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <p className="font-sans text-sm md:text-base leading-[1.8] text-muted-foreground italic">
              * As medalhas não são necessariamente de ouro, prata e bronze, mas tão somente
              representativas desses títulos.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Programacao;
