import { useState } from "react";
import { z } from "zod";
import { Link } from "react-router-dom";
import { Mail, Phone, Clock, MessageCircle, ArrowRight, ArrowDown, Instagram } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const WHATSAPP_NUMBER = "5521999092345";
const PHONE_DISPLAY = "+55 (21) 9.9909-2345";
const EMAIL = "contato.vpe@hotmail.com";
const HOURS = "Segunda – Sexta: 09:00 – 12:00 \nSábado: 09:00 – 17:00 \nDomingo: Fechado";

const schema = z.object({
  nome: z.string().trim().min(1, "Informe seu nome").max(100),
  email: z.union([z.literal(""), z.string().trim().email("E-mail inválido").max(255)]),
  telefone: z.string().trim().max(30),
  mensagem: z.string().trim().min(1, "Escreva sua mensagem").max(2000),
});

/**
 * Comentário ...
 */

const empty = { nome: "", email: "", telefone: "", mensagem: "" };

const Regulamento = () => {
  const [form, setForm] = useState(empty);
  const [sending, setSending] = useState(false);
  const [waMsg, setWaMsg] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }
    setSending(true);
    const d = parsed.data;
    const { error } = await supabase.from("contato").insert({
      nome: d.nome,
      email: d.email || null,
      telefone: d.telefone || null,
      mensagem: d.mensagem,
    });
    setSending(false);
    if (error) {
      toast.error("Não foi possível enviar. Tente novamente.");
      return;
    }
    toast.success("Mensagem enviada com sucesso!");
    setForm(empty);
  };

  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg.trim())}`;

  const openWhatsApp = () => {
    if (!waMsg.trim()) {
      toast.error("Digite uma mensagem antes de enviar pelo WhatsApp.");
      return;
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Layout>

      {/* Section Topo */}
      <section className="relative h-[20vh] md:h-[28vh] overflow-hidden">
        <div className="absolute inset-0">
          <img src="/imgs/contato.jpg" className="w-full h-full object-cover transition-opacity duration-700"/>
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-charcoal/10" />
        </div>
        <div className="relative container-full h-full flex flex-col justify-end pb-6 md:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          >            
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-3 leading-[0.95]">Regulamento</h1>
          </motion.div>
        </div>
      </section>

      {/* Text Section */}
      <section className="py-5 md:py-7 bg-linen">
        <div className="container-narrow text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          >
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground text-muted-foreground leading-[1.5] mb-2">
              REGULAMENTO
              <br/><br/>
              I - DISPOSIÇÕES GERAIS
              Válidas as Leis internacionais do Xadrez (FIDE) e o disposto neste REGULAMENTO
              <br/><br/>
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-2">
                            
REGULAMENTO
<br/><br/>
I - DISPOSIÇÕES GERAIS
Válidas as Leis internacionais do Xadrez (FIDE) e o disposto neste REGULAMENTO
<br/><br/>
II - DOS OBJETIVOS
Divulgar o Jogo de Xadrez e Promover a interação entre os enxadristas das Escolas, bem como instigar o aprendizado de habilidades cognitivas
e competências socioemocionais.
<br/><br/>
III - DATA E LOCAL
<br/><br/>
Dia 05 de dezembro (Sábado), Horário: 14h30 às 18h30.
Local: Local: The British School - Unidade: Botafogo
Rua Real Grandeza, 99 - Botafogo, Rio de Janeiro - RJ
<br/><br/> 
IV - DOS PARTICIPANTES
Aberto todos os alunos que tenham interesse em participar.

V - DA COMPETIÇÃO
Disputa de 3 à 5 rodadas, 15 minutos para cada jogador/a (Tempo máximo de 30 minutos por partida).
Eventualmente, algumas categorias poderão ter 1 rodada a mais para fins de desempate.

VI - DAS RODADAS
 

Categorias: A - Sub 06 / B - Sub 07  / C - Sub 08

De 14h30 às 17h30
14h30 - Congresso técnico
15h00 - Rodada 1
15h40 - Rodada 2
16h20 - Rodada 3
17h30 - Premiação
 

Categorias: D - Sub 10 / E - Sub 12  / F - Sub 14 / G - Sub 18
 
De 14h30 às 18h30
14h30 - Congresso técnico
15h00 - Rodada 1
15h40 - Rodada 2
16h20 - Rodada 3
17h00 - Rodada 4
17h30 - Rodada 5
18h30 - Premiação


VII - DOS DESEMPATES
Confronto Direto
Buchholz (corte do pior resultado)
Buchholz totais
Sonneborn-Berger
Número de Vitórias e
Eventualmente, algumas turmas poderão ter 1 rodada a mais para fins de desempate.

VIII - DOS ATRASOS, TOLERÂNCIA E ABANDONO DA COMPETIÇÃO
A tolerância para atrasos ao participante é de até 05 minutos após o início da respectiva rodada.

Será permitido ao participante cuja inscrição for confirmada, Bye ausente na 1º rodada.
O competidor que se ausentar de uma rodada sem informar à arbitragem e organização não será emparceirado nas rodadas seguintes.
O abandono da competição é permitido, desde que informado à arbitragem e organização.

IX - DA PREMIAÇÃO DE CADA CATEGORIA
1° Lugar: Medalha de ouro

2° Lugar: Medalha de prata

3° Lugar: Medalha de Bronze

4° Lugar em diante - Medalha de participação.

* As medalhas não são necessariamente de ouro, prata e bronze, mas tão somente representativas desses títulos. 


X - DOS RECURSOS E CASOS OMISSOS
Os casos omissos neste regulamento serão decididos pelo árbitro principal.
A interposição de recurso deve ser feita antes do início da rodada subsequente, prescrevendo após o início da próxima rodada.

XI - DA INSCRIÇÂO

*Atenção: VAGAS LIMITADAS!
 

Siga os passos 1 e 2 para realizar a inscrição no Torneio:
 

Passo 1:

​

Preencher formulário de inscrição na página de "Inscrições" 
(Dados do atleta e do Responsável).

Passo 2:

Depositar o valor de inscrição: R$ 150,00 (cento e cinquenta reais)

É necessário fazer o pagamento via PIX ou Depósito na conta abaixo:


PIX CNPJ: 44.991.869/0001-10
Favorecido: WAGNER VORTMANN - NU Bank (Nu Pagamentos S.A.)
 

Depósito ou Transferência:
Conta PJ - Banco: NU PAGAMENTOS S.A (0260)
Agência: 0001 - Conta: 270580930-9 - *Conta de pagamentos.
Favorecido: WAGNER VORTMANN - NU Bank (Nu Pagamentos S.A.)

Caso o responsável prefira boleto bancário para pagamento, solicitar via e-mail de contato.

Para emissão de Nota Fiscal, favor enviar solicitação no e-mail de contato.

contato.vpe@hotmail.com

​
 

​​XII - INFORMAÇÕES OU DÚVIDAS

Prof. Wagner Vortmann. Telefone: (21)9.9909-2345 / E-mail: contato.vpe@hotmail.com

​

A inscrição será efetivada após o envio dos dados que consta na página de inscrição e comprovante de pagamento. 

​

Os participantes, por meio de seus representantes legais, autorizam a utilização de seu nome, imagem e som de voz para divulgação do Desafio.

Ressalta-se que o representante legal de cada jogador/a poderá solicitar, em respeito ao direito de imagem do aluno/a, a não divulgação de fotos, vídeos e áudios do/a competidor/a. Para tanto, basta que o representante do aluno/a comunique a organização do evento.



            </p>
          </motion.div>
        </div>
      </section>
     
    </Layout>
  );
};

export default Regulamento;
