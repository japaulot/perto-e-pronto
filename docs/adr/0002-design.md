# ADR 0002 — Design

Status: aceita

## Contexto

O briefing do Seu Antônio pede um site de uma página só, com apresentação da casa, cardápio por categoria e reserva de mesa simulada. O público são moradores do bairro, famílias e quem trabalha na região, acessando tanto no computador do trabalho quanto no celular. Como é um site estático (ADR 0001), sem banco de dados e sem frameworks, o design precisa ser simples, rápido de implementar e agradável em qualquer tela.

## Decisão

- Cores:
  - Cor principal: #b5452b (terracota)
  - Fundo: creme claro
  - Textos: marrom escuro
  - Rodapé: escuro
- Clima acolhedor: cantos arredondados, sombras suaves e bastante espaço entre as seções.
- Fontes do sistema: títulos com serifa, textos do corpo sem serifa.
- Abordagem desktop first: pensado para o computador e adaptado depois para tablet e celular.
- Estrutura da página (única, nesta ordem):
  1. Cabeçalho fixo com menu
  2. Início
  3. Sobre
  4. Cardápio
  5. Reservas
  6. Contato e horários
  7. Rodapé
- Componentes:
  - Botão
  - Filtro em pílulas
  - Cartão de prato com foto 4:3
  - Formulário com rótulo acima do campo e erro abaixo

## Alternativas consideradas

- Design system pronto (ex: Bootstrap, Tailwind): exige instalação de pacotes e vai contra o ADR 0001, que permite apenas HTML, CSS e JavaScript puros.
- Cores e fontes externas (Google Fonts, CDN): proibidas pelo ADR 0001 (nada vindo da internet).
- Páginas separadas para cada seção: o briefing pede uma página única e o ADR 0001 prevê apenas um index.html.

## Consequências

- Positivas: visual consistente e alinhado com a identidade do restaurante; funciona bem em desktop e mobile sem dependências externas; fácil de ler e manter por iniciantes.
- Negativas: todo o CSS precisa ser escrito à mão; não há componentes prontos para reutilizar; a responsividade deve ser construída com media queries manualmente.