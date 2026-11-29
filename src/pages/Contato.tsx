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
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-3 leading-[0.95]">Contato</h1>            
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
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.3] mb-6">
              Por gentileza, use um dos 3 métodos de contato abaixo: por formulário, WhatsApp ou diretamente pelo e-mail/telefone.
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
              Assim que recebermos sua mensagem, entraremos em contato com você logo que possível.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container-full py-16 md:py-24 bg-linen">        
        <div className="grid gap-10 lg:grid-cols-3">          
          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">              
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Formulário">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <line x1="10" y1="9" x2="8" y2="9"></line>
              </svg>
              Formulário:
            </p>
            <div className="space-y-2">
              <Label htmlFor="nome">Nome *</Label>
              <Input id="nome" required maxLength={100} value={form.nome} onChange={set("nome")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" maxLength={255} value={form.email} onChange={set("email")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="telefone">Telefone</Label>
              <Input id="telefone" type="tel" maxLength={30} value={form.telefone} onChange={set("telefone")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mensagem">Mensagem *</Label>
              <Textarea id="mensagem" required rows={5} maxLength={2000} value={form.mensagem} onChange={set("mensagem")} />
            </div>
            <Button type="submit" disabled={sending} className="w-full">
              {sending ? "Enviando..." : "Enviar"}
            </Button>
          </form>

          <div className="flex flex-col items-center justify-start gap-6 text-center">            
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8"><span>●</span>WhatsApp:
            </p>
            <img src="/imgs/WP.svg"  width="50%" height="50%" className="object-cover transition-opacity duration-700"/>
            <Textarea id="mensagemWA" rows={4} maxLength={2000} value={waMsg} onChange={(e) => setWaMsg(e.target.value)} placeholder="Escreva a mensagem que será enviada pelo WhatsApp" />
            <Button type="button" size="lg" onClick={openWhatsApp}>Enviar Mensagem via WhatsApp</Button>
          </div>

          <ul className="space-y-6">                        
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8"><span>○</span>Direto:</p>
            <li className="flex items-start gap-4">
              <Mail className="h-6 w-6 text-primary shrink-0" />
              <div><p className="font-semibold">E-mail</p><p className="text-muted-foreground">{EMAIL}</p></div>
            </li>
            <li className="flex items-start gap-4">
              <Phone className="h-6 w-6 text-primary shrink-0" />
              <div><p className="font-semibold">Telefone</p><p className="text-muted-foreground">{PHONE_DISPLAY}</p></div>
            </li>
            <li className="flex items-start gap-4">
              <Clock className="h-6 w-6 text-primary shrink-0" />
              <div><p className="font-semibold">Horário de atendimento</p><p className="text-muted-foreground whitespace-pre-line">{HOURS}</p></div>
            </li>
          </ul>
        </div>
      </section>
    </Layout>
  );
};

export default Contato;
