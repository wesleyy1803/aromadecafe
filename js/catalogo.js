/* CATÁLOGO EDITÁVEL
   Cadastre aqui somente produtos reais, com descrição e composição confirmadas.
   Enquanto a lista estiver vazia, as categorias funcionam como apresentação institucional. */
window.AROMA_CATALOGO = {
  whatsapp: "", // Informe o número com DDI e DDD, somente números. Ex.: 5581999999999
  categories: {
    breakfast: {
      title: "Cestas de Café da Manhã",
      description: "Opções tradicionais e personalizadas para aniversários e datas especiais.",
      includes: "A composição depende do modelo escolhido. Consulte as opções disponíveis pelo WhatsApp."
    },
    christmas: {
      title: "Coleção Especial de Natal",
      description: "Boxes e cestas temáticas de fim de ano para presentear.",
      includes: "A composição depende do modelo escolhido. Consulte as opções disponíveis pelo WhatsApp."
    },
    boxes: {
      title: "Presentes e Boxes Afetivos",
      description: "Montagens menores e personalizadas para diferentes ocasiões.",
      includes: "A composição depende do modelo escolhido. Consulte as opções disponíveis pelo WhatsApp."
    }
  },
  products: [
    // Exemplo de cadastro (substitua pelos produtos reais):
    // { id:"cesta-01", category:"breakfast", name:"Nome confirmado", description:"Descrição", includes:["Item 1","Item 2"], price:"R$ 0,00", image:"assets/images/produtos/cesta-01.jpg" }
  ]
};