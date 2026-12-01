import type { Oportunidade } from '../tipos'

export type TipoContato = 'email' | 'whatsapp' | 'site'

export interface Contato {
  tipo: TipoContato
  rotulo: string
  acao: string
  endereco: string
  valor: string
}

// Monta os links de contato que a oportunidade tiver
export function contatosDa(oportunidade: Oportunidade): Contato[] {
  const contatos: Contato[] = []

  if (oportunidade.contatoWhatsapp) {
    contatos.push({
      tipo: 'whatsapp',
      rotulo: 'WhatsApp',
      acao: 'Chamar no WhatsApp',
      endereco: `https://wa.me/55${oportunidade.contatoWhatsapp}`,
      valor: formatarTelefone(oportunidade.contatoWhatsapp),
    })
  }

  if (oportunidade.contatoEmail) {
    contatos.push({
      tipo: 'email',
      rotulo: 'E-mail',
      acao: 'Enviar e-mail',
      endereco: `mailto:${oportunidade.contatoEmail}?subject=${encodeURIComponent(oportunidade.titulo)}`,
      valor: oportunidade.contatoEmail,
    })
  }

  if (oportunidade.contatoLink) {
    contatos.push({
      tipo: 'site',
      rotulo: 'Site',
      acao: 'Acessar site',
      endereco: oportunidade.contatoLink,
      valor: oportunidade.contatoLink.replace(/^https:\/\//, ''),
    })
  }

  return contatos
}

// "86900000000" -> "(86) 90000-0000"
export function formatarTelefone(digitos: string): string {
  const ddd = digitos.slice(0, 2)
  const numero = digitos.slice(2)
  const meio = numero.length === 9 ? 5 : 4
  return `(${ddd}) ${numero.slice(0, meio)}-${numero.slice(meio)}`
}
