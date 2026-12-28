// Dados centrais da empresa. Altere aqui e o site inteiro é atualizado.

// Formato: 55 + DDD + número, só dígitos
const PHONE_DIGITS = '5519989108292';
// Segundo WhatsApp (substituiu o botão de ligar)
const PHONE2_DIGITS = '5511966231826';

const formatar = (d: string) => `(${d.slice(2, 4)}) ${d.slice(4, 9)}-${d.slice(9)}`;

export const site = {
  name: 'Desentupidora Universo 24hrs',
  shortName: 'Universo 24hrs',
  // TODO: trocar pelo domínio definitivo quando estiver comprado
  url: 'https://www.desentupidorauniverso24hrs.com.br',
  city: 'Campinas',
  state: 'SP',
  regiao: 'Campinas e região',
  phoneDigits: PHONE_DIGITS,
  // Exibição: (19) 98910-8292
  phoneDisplay: formatar(PHONE_DIGITS),
  tel: `tel:+${PHONE_DIGITS}`,
  description:
    'Desentupidora 24 horas em Campinas e região: desentupimento de vaso sanitário, ralo, pia, cano e esgoto, e limpa fossa. Atendemos 27 cidades, todos os dias. Chame no WhatsApp.',
};

export const DEFAULT_WHATSAPP_MESSAGE =
  'Olá! Vim pelo site da Desentupidora Universo 24hrs e preciso de um desentupimento.';

// Os dois WhatsApp do site: [0] = principal, [1] = segundo número
export const whatsapps = [
  { digits: PHONE_DIGITS, display: formatar(PHONE_DIGITS) },
  { digits: PHONE2_DIGITS, display: formatar(PHONE2_DIGITS) },
];

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE, numero: 0 | 1 = 0) {
  return `https://api.whatsapp.com/send?phone=${whatsapps[numero].digits}&text=${encodeURIComponent(message)}`;
}

// Contêiner do Google Tag Manager (ex.: 'GTM-XXXXXXX'). Vazio = sem rastreamento.
export const gtmId = 'GTM-WG62J7CC';
