// ════════════════════════════════════════════════════════════════════
// PAINEL DE MOVIMENTO DA LP — as 3 animações de assinatura
// ────────────────────────────────────────────────────────────────────
//   • Blecaute       → abertura (HeroSection)
//   • A virada       → Fantasia/Realidade (PersonificationSection)
//   • O chá esfria   → "antes que o chá esfrie" (MentalHealthSection)
//
// ── QUEM DESLIGOU AS ANIMAÇÕES NO SISTEMA ────────────────────────────
// Windows: Configurações → Acessibilidade → Efeitos visuais → Efeitos de
// animação. Celular: "Reduzir movimento". Com a chave abaixo em true, essas
// pessoas recebem a versão calma:
//   • FICAM as mudanças de luz e cor (o palco escurecendo, o chá esfriando)
//   • SAEM as que deslocam coisas na tela (sílabas virando, FRAGMENTADA se
//     montando, xícaras pousando, luz seguindo o mouse, vapor)
// Pra todo mundo ver tudo, independente da configuração: troque pra false.
// ════════════════════════════════════════════════════════════════════

import { useReducedMotion } from "framer-motion";

export const RESPEITAR_MENOS_MOVIMENTO = true;

// true = mostrar a versão calma pra este visitante
export const useMenosMovimento = () => {
  const pediu = useReducedMotion();
  return RESPEITAR_MENOS_MOVIMENTO && !!pediu;
};
