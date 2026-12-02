import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CalendarDays, Clock, MapPin, Medal, ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("The British School, Rua Real Grandeza, 99, Botafogo, Rio de Janeiro");

const infoCards = [
  { icon: CalendarDays, label: "Data", value: "05/12", extra: "Sábado" },
  { icon: Clock, label: "Horário", value: "15h às 18h", extra: "Congresso técnico às 14h30" },
  { icon: MapPin, label: "Local", value: "The British School", extra: "Rua Real Grandeza, 99 – Botafogo, RJ", link: true },
];

const premios = [
  { pos: "1º Lugar", desc: "Medalha de ouro", tone: "medal-gold" },
  { pos: "2º Lugar", desc: "Medalha de prata", tone: "medal-silver" },
  { pos: "3º Lugar", desc: "Medalha de bronze", tone: "medal-bronze" },
  { pos: "4º Lugar em diante", desc: "Medalha de participação", tone: "medal-participation" },
];

const rodadas = [
  ["1ª Rodada", "15h00", "15h30"],
  ["2ª Rodada", "15h40", "16h10"],
  ["3ª Rodada", "16h20", "16h50"],
  ["4ª Rodada", "17h00", "17h30"],
  ["5ª Rodada", "17h30", "18h00"],
];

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

      {/* Informações principais */}
      <section className="py-6 md:py-8 bg-linen">
        <div className="container-full">
          <div className="grid sm:grid-cols-3 gap-3 md:gap-6 max-w-5xl mx-auto">
            {infoCards.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
                className="bg-background rounded-[var(--radius)] border border-border p-5 md:p-6 text-center shadow-sm"
              >
                <c.icon className="w-6 h-6 md:w-7 md:h-7 text-primary mx-auto mb-3" strokeWidth={1.5} />
                <p className="font-sans text-xs md:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-1">
                  {c.label}
                </p>
                <p className="font-sans text-lg md:text-xl lg:text-2xl font-medium text-foreground tabular-nums">
                  {c.value}
                </p>
                <p className="font-sans text-sm md:text-base text-foreground/70 tabular-nums mt-1">
                  {c.extra}
                </p>
                {c.link && (
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-3 font-sans text-sm text-primary underline-offset-4 hover:underline"
                  >
                    Ver no mapa <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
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
              className="text-center"
            >
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[0.95]">
                Premiação
              </h2>
              <ul className="font-sans text-base md:text-lg lg:text-xl text-foreground/85 space-y-2 md:space-y-3 inline-block text-left">
                {premios.map((p) => (
                  <li key={p.pos} className="flex items-center gap-3">
                    <span className={`medal-badge ${p.tone}`} aria-hidden="true">
                      <Medal className="w-4 h-4 md:w-5 md:h-5" strokeWidth={1.75} />
                    </span>
                    <span>
                      <span className="font-medium text-foreground">{p.pos}:</span> {p.desc}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="font-sans text-xs md:text-sm leading-[1.7] text-muted-foreground italic mt-5 max-w-md mx-auto">
                * As medalhas não são necessariamente de ouro, prata e bronze, mas tão somente
                representativas desses títulos.
              </p>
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

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-3 gap-2 sm:gap-8 text-center pb-3 border-b border-primary/30">
              {["Partida", "Início", "Fim"].map((t) => (
                <h3 key={t} className="font-serif text-lg md:text-2xl lg:text-3xl text-foreground">
                  {t}
                </h3>
              ))}
            </div>
            <ul className="font-sans text-sm sm:text-base md:text-lg text-foreground/85 tabular-nums">
              {rodadas.map((r) => (
                <li
                  key={r[0]}
                  className="grid grid-cols-3 gap-2 sm:gap-8 text-center py-2.5 md:py-3 border-b border-border last:border-b-0"
                >
                  {r.map((v) => (
                    <span key={v}>{v}</span>
                  ))}
                </li>
              ))}
            </ul>
          </motion.div>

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

      {/* Agrupamento das categorias */}
      <section className="py-8 md:py-10 bg-linen">
        <div className="container-full">
          <div className="grid md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-background rounded-[var(--radius)] border border-border p-6 md:p-8 text-center shadow-sm"
            >
              <p className="font-sans text-xs md:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Categorias individuais
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3">Sub 06, 07 e 08</h2>
              <p className="font-sans text-base md:text-lg leading-[1.8] text-foreground/85">
                Jogam com suas respectivas idades.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-background rounded-[var(--radius)] border border-border p-6 md:p-8 text-center shadow-sm"
            >
              <p className="font-sans text-xs md:text-sm uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Categorias agrupadas
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-3">
                Idades que jogam juntas
              </h2>
              <ul className="font-sans text-base md:text-lg leading-[2] text-foreground/85 tabular-nums">
                <li><span className="font-medium text-foreground">Sub 10:</span> 09 e 10 anos</li>
                <li><span className="font-medium text-foreground">Sub 12:</span> 11 e 12 anos</li>
                <li><span className="font-medium text-foreground">Sub 14:</span> 13 e 14 anos</li>
                <li><span className="font-medium text-foreground">Sub 18:</span> 15, 16, 17 e 18 anos</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Inscrição */}
      <section className="py-10 md:py-14">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-3">
              Pronto para o desafio?
            </h2>
            <p className="font-sans text-base md:text-lg text-muted-foreground mb-6">
              Garanta a vaga do seu filho no torneio.
            </p>
            <Button asChild size="lg" className="font-sans tracking-wider">
              <Link to="/inscricoes">
                GARANTIR INSCRIÇÃO NO TORNEIO <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Programacao;
