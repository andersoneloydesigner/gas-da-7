/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GasService, SafetyTip } from "./types";

import botijaoP13Produto from "./assets/images/botijao_p13_produto_1795630485903.jpg";
import cilindroP45Produto from "./assets/images/cilindro_p45_produto_1795630486489.jpg";
import bombonaAgua20lProduto from "./assets/images/bombona_agua_20l_produto_1797953065499.jpg";

export const APP_DETAILS = {
  name: "Gás da 7",
  legalName: "Gás da 7 · Revenda Ultragaz",
  cnpj: "58.522.321/0001-36",
  phoneWhatsapp: "(49) 99810-7798",
  phoneWhatsappRaw: "5549998107798",
  phoneFixed: "(49) 3018-4038",
  phoneFixedRaw: "554930184038",
  address: "Rua Sete de Setembro, 1749 — Santa Helena, Lages/SC",
  cep: "CEP 88504-453",
  addressShort: "Santa Helena · Lages/SC",
  googleShareUrl: "https://share.google/HFbLcg5Rjf5pTZ2vG",
  hoursWeekdays: "Segunda a Sábado: 08h às 20h",
  hoursSunday: "Domingo: 09h às 13h",
  hoursShort: "Seg a Sáb 08h–20h · Dom 09h–13h",
  holidayNotice:
    "Horário de fim de ano: 24/12 — 08h às 20h · 25/12 — Fechado · 26 e 27/12 — 08h às 20h · 28/12 a 03/01 — Recesso. Antecipe o seu pedido!",
  holidayWhatsappUrl: "https://wa.me/5549998107798",
  slogan: "Revenda Ultragaz em Lages/SC!",
  tagline: "Oh o Gás! Revenda Ultragaz com entrega em todos os bairros de Lages ou retirada no depósito.",
  history:
    "Gás da 7 — Revenda Ultragaz em Lages/SC. Botijão P13 para residências, cilindro P45 para empresas e bombona de água de 20 litros, com entrega em todos os bairros de Lages ou retirada no depósito. Aceitamos Pix, dinheiro e cartões. Peça pelo WhatsApp (49) 99810-7798 ou pelo telefone (49) 3018-4038. Rua Sete de Setembro, 1749 — Santa Helena, Lages/SC.",
  mission:
    "Oferecer gás de cozinha Ultragaz e bombona de água de 20 litros em todos os bairros de Lages/SC com produtos certificados, atendimento de confiança e praticidade pelo WhatsApp e telefone fixo.",
  vision:
    "Ser a revenda Ultragaz de primeira escolha em Lages/SC pela transparência, qualidade no atendimento e confiança em cada entrega ou retirada no depósito.",
  values: [
    "Agilidade",
    "Segurança",
    "Transparência",
    "Qualidade Certificada",
    "Respeito ao Cliente",
    "Pontualidade",
  ],
};

export const IMAGES = {
  logoWhite: "/assets/aistudio/gas_da_7_02_horizontal_branca_7bc9c31c.png",
  logoDark: "/assets/aistudio/gas_da_7_02_horizontal_19118658.png",
  mascotRef: "/assets/aistudio/personagens-04_f49c1e10.png",
  flyerRef: "/assets/aistudio/ima_gasda7_ima2_119a44a0.png",
};

export const SERVICES: GasService[] = [
  {
    id: "p13",
    semCascoId: "p13-sem-casco",
    name: "Botijão P13 (13 kg)",
    badge: "Uso Residencial · Cozinha",
    description:
      "Botijão de gás GLP de 13 kg ideal para fogões e fornos residenciais. Entregue lacrado de fábrica com peso exato.",
    detailedDesc:
      "Botijão de gás GLP de 13 kg para uso doméstico em fogões e fornos residenciais. Entregue lacrado de fábrica com peso completo e opção com ou sem casco para troca.",
    image: botijaoP13Produto,
    hasShellOptions: true,
  },
  {
    id: "p45",
    semCascoId: "p45-sem-casco",
    name: "Cilindro P45 (45 kg)",
    badge: "Uso Comercial & Condomínios",
    description:
      "Cilindro de gás GLP de 45 kg desenvolvido para restaurantes, padarias, lanchonetes, comércios e centrais de condomínios.",
    detailedDesc:
      "Cilindro de gás GLP de 45 kg de alta capacidade para cozinhas industriais, comércios e centrais de condomínios. Disponível na modalidade recarga (com casco) ou completo (sem casco).",
    image: cilindroP45Produto,
    hasShellOptions: true,
  },
  {
    id: "agua-20l",
    name: "Bombona de Água (20 litros)",
    badge: "Uso Residencial · 20 Litros",
    description:
      "Bombona de água de 20 litros para a sua casa, com entrega em todos os bairros de Lages ou retirada no depósito.",
    detailedDesc:
      "Bombona de água de 20 litros para a sua casa, com entrega em todos os bairros de Lages ou retirada no depósito.",
    image: bombonaAgua20lProduto,
    hasShellOptions: false,
  },
];

export const DIFFERENTIALS = [
  {
    id: "d1",
    title: "Atendimento em Todos os Bairros de Lages",
    desc: "Entrega em todos os bairros de Lages ou retirada no depósito na Rua Sete de Setembro, 1749 — Santa Helena, para casas e empresas.",
  },
  {
    id: "d2",
    title: "Revenda Ultragaz Certificada",
    desc: "Trabalhamos com botijões revisados, lacrados de fábrica e dentro das normas da ANP, garantindo peso completo e alto rendimento.",
  },
  {
    id: "d3",
    title: "Instalação Cuidadosa e Segura",
    desc: "Nossa equipe realiza a troca do botijão no local com cuidado e faz o teste contra vazamentos para a sua tranquilidade.",
  },
  {
    id: "d4",
    title: "Atendimento de Segunda a Domingo",
    desc: "Funcionamos de segunda a sábado, das 08h às 20h, e aos domingos, das 09h às 13h, para não deixar você na mão no fim de semana.",
  },
  {
    id: "d5",
    title: "WhatsApp e Telefone Fixo Direto",
    desc: "Atendimento humano e direto: peça pelo WhatsApp (49) 99810-7798 ou ligue no telefone (49) 3018-4038.",
  },
  {
    id: "d6",
    title: "Pagamento Facilitado",
    desc: "Aceitamos Pix, dinheiro e cartões de débito e crédito para sua comodidade na entrega ou na retirada no depósito.",
  },
];

export const NEIGHBORHOODS_LAGES = [
  "Santa Helena",
  "Centro",
  "Coral",
  "Universitário",
  "São Cristóvão",
  "Conta Dinheiro",
  "Triângulo",
  "Guarujá",
  "Habitação",
  "Copacabana",
  "São Miguel",
  "Frei Rogério",
  "Petrópolis",
  "Vila Nova",
  "Penha",
  "Bela Vista",
];

export const SAFETY_TIPS: SafetyTip[] = [
  {
    id: "s1",
    step: "01",
    title: "Confira o Lacre de Fábrica",
    desc: "Todo botijão P13 ou cilindro P45 entregue pela Gás da 7 chega com lacre de segurança intacto e rótulo informativo com instruções claras.",
  },
  {
    id: "s2",
    step: "02",
    title: "Teste com Espuma, Nunca com Fogo",
    desc: "Após a instalação do botijão, aplique espuma de sabão ao redor da válvula. Se formar bolhas, desconecte imediatamente e chame nossa equipe.",
  },
  {
    id: "s3",
    step: "03",
    title: "Em Caso de Vazamento, Ventile o Local",
    desc: "Se sentir cheiro de gás, não acione interruptores nem acenda fósforos. Abra portas e janelas e leve o botijão para um local aberto e ventilado.",
  },
  {
    id: "s4",
    step: "04",
    title: "Local Ventilado e Botijão em Pé",
    desc: "Mantenha o botijão sempre na posição vertical, em local arejado e longe de ralos, tomadas elétricas ou fontes diretas de calor.",
  },
];
