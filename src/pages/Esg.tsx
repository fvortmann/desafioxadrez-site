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

const Contato = () => {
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
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-3 leading-[0.95]">ESG</h1>            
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
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.3] mb-6">
              Apresentação de projeto social via lei de incentivo.
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
              Trata-se de um projeto esportivo que ensina o jogo Xadrez em Escolas públicas de forma gratuita.
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">              
              A ideia é que os alunos possam aprimorar suas habilidades cognitivas brincando.
            </p>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
              O genial é que pessoas físicas e jurídicas poderão patrocinar o projeto social e abater o valor investido via Imposto de Renda. Isto é, você poderá direcionar e decidir onde investir o seu IR.
            </p>
          </motion.div>
        </div>
      </section>

      {/* class 'bg-linen' na tag section para ficar fundo beje */}
      <section className="container-full py-8 md:py-12">        
        <div className="grid gap-10 lg:grid-cols-2">          
          
          <div><p className="font-semibold">Para acessar o projeto social, basta clicar na imagem de PDF ao lado:</p></div>

          <div><img alt="apresentacao.pdf" src="/imgs/pdf.png" style={{ width: 80, height: 135, objectFit: "contain", objectPosition: "center center" }}/></div>
        </div>
      </section>
    </Layout>
  );
};

export default Contato;
