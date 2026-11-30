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

const Programacao = () => {
  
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
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white mb-3 leading-[0.95]">Programação</h1>            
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
              Data: 05/12 (Sábado) <br/>
              Horário: 15h às 18h <br/>
              Local: The British School - Botafogo <br/>
              Rua Real Grandeza, 99 - Botafogo, Rio de Janeiro - RJ <br/>
            </h2>
          </motion.div>
        </div>
      </section>

      {/* Premiação */}      
      <section className="py-10 md:py-14 overflow-x-hidden">
        <div className="container-full">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="relative group mx-auto"
            >              
              <img src="/imgs/organizacao.png" className="w-full max-w-md md:max-w-none object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-100"/>
              <div className="absolute inset-0" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] as const }}
              className="text-center md:text-left"
            >
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-[0.95]">Premiação</h2>              
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                1° Lugar: Medalha de ouro <br/>
                2° Lugar: Medalha de prata <br/>
                3° Lugar: Medalha de Bronze <br/>
                4° Lugar em diante - Medalha de participação.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
                1° Lugar: Medalha de ouro <br/>
                2° Lugar: Medalha de prata <br/>
                3° Lugar: Medalha de Bronze <br/>
                4° Lugar em diante - Medalha de participação.
              </p>              
            </motion.div>
          </div>
        </div>
      </section>

      {/* class 'bg-linen' na tag section para ficar fundo beje */}
    </Layout>
  );
};

export default Programacao;
