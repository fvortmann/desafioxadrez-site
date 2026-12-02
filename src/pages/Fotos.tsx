import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const Fotos = () => {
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
              Fotos do Torneios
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
              As fotos do torneio estarão nesta página após o evento.
            </h2>
            <div className="mx-auto max-w-3xl space-y-5 md:space-y-6 text-lg md:text-xl lg:text-2xl leading-relaxed text-foreground">
              <p>*Somente os alunos que os responsáveis autorizaram tirar fotografia estarão no site.</p>
              <p>Fotos sem autorização serão borradas se o aluno aparecer com os amigos ou na plateia em geral.</p>
              <p>Não serão publicadas as fotos em que o jogador possa parecer desconfortável na imagem (situações embaraçosas, difíceis, Constrangedoras ou desagradáveis).</p>
              <p>O representante legal de cada jogador pode solicitar (a qualquer tempo), em respeito ao Direito de Arena ou de Imagem do estudante, a não divulgação de fotos do competidor. Para tanto, basta comunicar a Organização.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Texto2 */}
      <section className="py-10 md:py-14">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="mx-auto max-w-3xl space-y-5 md:space-y-6 text-lg md:text-xl lg:text-2xl leading-relaxed text-foreground">
              <p>Além de seu caráter informativo, as fotos foram divulgadas no sentido de dar transparência ao evento.</p>
              <p>Conforme regulamento, após a inscrição, os participantes, por meio de seus representantes legais, autorizaram a utilização de imagem para divulgação do Desafio de Xadrez.</p>
              <p>Ressalta-se que o representante legal de cada jogador pode solicitar, em respeito ao Direito de Arena ou de Imagem do estudante, a não divulgação de fotos do competidor. Para tanto, basta comunicar a Organização.</p>
              <p>Por fim, as jogadas ao longo das partidas identificam um grande acervo de verdadeiras obras de arte cognitiva (estáticas por seus diagramas de Xadrez ou dinâmicas por suas combinações de lances), e ao serem divulgadas, os Direitos Autorais dos jogadores cumprem a função social da propriedade intelectual.</p>
            </div>
          </motion.div>
        </div>
      </section>


    </Layout>
  );
};

export default Fotos;
