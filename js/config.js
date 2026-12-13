/*
 * CONFIGURAÇÃO DO SITE
 * Edite só este arquivo para trocar contatos, mensagens e o portfólio.
 */
window.SITE_CONFIG = {
  // WhatsApp com DDI + DDD + número, só dígitos (ex.: 5511987654321)
  whatsapp: '5511999999999',

  // Usuário do Instagram, sem o @
  instagram: 'seu.instagram',

  // Endereço: aparece na página e é usado no link do Google Maps
  rua: 'Rua [Nome da rua], [nº]',
  bairroCidade: 'Vila Madalena, São Paulo - SP',

  // Mensagens que já vão escritas no WhatsApp
  mensagens: {
    orcamento:
      'Olá! Vim pelo seu site e gostaria de fazer um orçamento.\n\n' +
      'Ideia da tatuagem: \nLocal do corpo: \nTamanho aproximado (cm): \n\n' +
      'Quais datas e horários você tem disponíveis?',
    horarios:
      'Olá! Vim pelo seu site. Quais horários você tem disponíveis nas próximas semanas? ' +
      'Também gostaria de fazer um orçamento.',
    // {titulo} é trocado pelo nome do trabalho que a pessoa estava vendo
    trabalho:
      'Olá! Vi o trabalho "{titulo}" no seu portfólio e gostaria de fazer um orçamento ' +
      'para algo nesse estilo. Quais horários você tem disponíveis?'
  },

  // Tempo de cada slide do carrossel, em milissegundos
  autoplay: 4200,

  /*
   * PORTFÓLIO
   * Para usar fotos reais: coloque a imagem em assets/portfolio/ e troque
   * `desenho: 'a1'` por `imagem: 'assets/portfolio/nome-da-foto.jpg'`.
   * Os filtros da galeria são criados automaticamente a partir de `estilo`.
   */
  portfolio: [
    { titulo: 'Fases da lua',     detalhe: 'Fine line · Antebraço', estilo: 'Fine line',  desenho: 'a1' },
    { titulo: 'Peônia',           detalhe: 'Floral · Ombro',        estilo: 'Floral',     desenho: 'a2' },
    { titulo: 'Serpente e adaga', detalhe: 'Blackwork · Braço',     estilo: 'Blackwork',  desenho: 'a3' },
    { titulo: 'Borboleta',        detalhe: 'Ornamental · Costas',   estilo: 'Ornamental', desenho: 'a4' },
    { titulo: 'Ramo de oliveira', detalhe: 'Fine line · Clavícula', estilo: 'Fine line',  desenho: 'a5' },
    { titulo: 'Mandala',          detalhe: 'Ornamental · Nuca',     estilo: 'Ornamental', desenho: 'a6' },
    { titulo: 'Andorinha',        detalhe: 'Fine line · Pulso',     estilo: 'Fine line',  desenho: 'a7' },
    { titulo: 'Lettering',        detalhe: 'Script · Costela',      estilo: 'Lettering',  desenho: 'a8' }
  ]
};
