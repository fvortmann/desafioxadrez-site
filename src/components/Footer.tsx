import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import logoAsset from "@/assets/logo-desafio-de-xadrez.png";

const WHATSAPP_NUMBER = "5521999092345";
const newsletterEmailSchema = z.string().trim().min(1, "Informe seu e-mail.").max(255, "O e-mail deve ter no máximo 255 caracteres.").email("Informe um e-mail válido.");

export const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleNewsletterSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsedEmail = newsletterEmailSchema.safeParse(newsletterEmail);

    if (!parsedEmail.success) {
      toast.error(parsedEmail.error.errors[0].message);
      return;
    }

    const message = `Olá! Gostaria de assinar a newsletter do Desafio de Xadrez. Meu e-mail: ${parsedEmail.data}`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="bg-foreground text-background">

      {/* Text */}
      {/* container-full py-3 flex flex-col md:flex-row justify-center items-center */}
      <div className="border-t border-background/10">
        <div className="container-full py-4 justify-center items-center text-sm text-background/50">
          <center>
              Realização: Associação Esportiva Vencer Pela Estratégia / CNPJ: 16.924.853/0001-50 <br/>
              Organização: Professor Wagner Vortmann / CNPJ: 44.991.869/0001-10
          </center>
        </div>
      </div>

      {/* Main footer content */}
      <div className="border-t border-background/10">
        <div className="container-full py-4 md:py-8 border-t border-background/10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            
            {/* Explore */}
            <div>
              <Link
                to="/"
                className="inline-block"
                aria-label="Desafio de Xadrez - página inicial"
              >
                <img
                  src={logoAsset}
                  alt="Desafio de Xadrez"
                  className="h-14 md:h-16 w-auto"
                />
              </Link>
              <p className="mt-3 text-sm text-background/50 leading-relaxed max-w-xs">
                Lema 2026: Sozinhos vamos longe, mas juntos também somos mais rápidos e mais fortes.
              </p>
            </div>
            
            <div>
              {/* Menu */}
              <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-background/40 mb-5">Menu</h4>
              <ul className="space-y-3">
                <li>
                  <Link to="/" className="text-sm text-background/60 hover:text-background transition-colors duration-300">INÍCIO</Link>
                </li>
                <li>
                  <Link to="/programacao" className="text-sm text-background/60 hover:text-background transition-colors duration-300">INFORMAÇÕES</Link>
                </li>
                <li>
                  <Link to="/#" className="text-sm text-background/60 hover:text-background transition-colors duration-300">FOTOS DE TORNEIOS</Link>
                </li>
                <li>
                  <Link to="/esg" className="text-sm text-background/60 hover:text-background transition-colors duration-300">ESG</Link>
                </li>
                <li>
                  <Link to="/contato" className="text-sm text-background/60 hover:text-background transition-colors duration-300">CONTATO</Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-background/40 mb-5">
                Contato
              </h4>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:contato.vpe@hotmail.com" className="text-sm text-background/60 hover:text-background transition-colors duration-300">                  
                    contato.vpe@hotmail.com
                  </a>
                </li>
                <li>
                  <p className="text-sm text-background/40 leading-relaxed">
                    +55 (21) 9.9909-2345
                  </p>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="max-w-sm w-full">
                <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-background/40 mb-3">
                  Newsletter
                </p>
                <form className="flex gap-0 w-full" onSubmit={handleNewsletterSubmit} noValidate>
                  <input
                    type="email"
                    placeholder="Informe seu email"
                    aria-label="Seu e-mail"
                    autoComplete="email"
                    maxLength={255}
                    value={newsletterEmail}
                    onChange={(event) => setNewsletterEmail(event.target.value)}
                    className="min-w-0 flex-1 h-11 px-3 text-sm bg-background/5 border border-background/15 text-background placeholder:text-background/30 focus:outline-none focus:border-background/40 transition-colors"
                  />
                  <button
                    type="submit"
                    aria-label="Assinar newsletter pelo WhatsApp"
                    className="shrink-0 h-11 px-4 text-sm font-medium bg-background text-foreground hover:bg-background/90 transition-colors"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>

          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/10">
        <div className="container-full py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/30">© {new Date().getFullYear()} - All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-background/30 hover:text-background/60 transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="text-xs text-background/30 hover:text-background/60 transition-colors duration-300">Terms of Service</a>
            <a href="#" className="text-xs text-background/30 hover:text-background/60 transition-colors duration-300">Cookie Policy</a>
          </div>
        </div>
      </div>

    </footer>
  );
};
