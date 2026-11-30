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

const Inscricoes = () => {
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
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          >            
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-3 leading-[0.95]">Inscrições</h1>            
          </motion.div>
        </div>
      </section>

      {/* Text Section */}
      <section className="py-10 md:py-14 bg-linen">
        <div className="container-narrow text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <h2 className="font-serif text-3xl md:text-[2.5rem] text-foreground leading-[1.15] mb-8 md:mb-10">
              As inscrições serão através do "Google Forms" por meio do botão abaixo:
            </h2>
            <div className="mx-auto max-w-3xl space-y-5 md:space-y-6 text-lg md:text-xl lg:text-2xl leading-relaxed text-foreground">
              
              <Button asChild variant="outline" size="lg" className="rounded-none px-6 md:px-10 py-6 text-sm tracking-[0.15em] uppercase whitespace-normal h-auto">
                <Link to="https://forms.gle/HcQH4sU5BVHoNKpb6" target="_blank">Click aqui para fazer a inscrição no Torneio de Xadrez!<ArrowRight className="ml-3 w-4 h-4" /></Link>
              </Button>

              <p>*O botão acima trata de informações de dados do/a atleta, dados do responsável e envio de comprovante de pagamento da taxa de inscrição no torneio.</p>

              <p>Atenção: Você será direcionado para o site do Google Formulários.</p>

            </div>
          </motion.div>
        </div>
      </section>

      {/* NF */}
      <section className="py-10 md:py-14 bg-linen">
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
                <Link to="/contato" target="_blank">Páginca de Contato<ArrowRight className="ml-3 w-4 h-4" /></Link>
              </Button>
              
            </div>
          </motion.div>
        </div>
      </section>

    </Layout>
  );
};

export default Inscricoes;
