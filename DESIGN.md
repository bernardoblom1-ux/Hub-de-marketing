# Experiência e sistema visual — HLB Brasil

## Fluxo

```mermaid
flowchart LR
    A[Entrada com e-mail corporativo] --> B[Início: busca e categorias]
    B --> C[Biblioteca filtrada]
    C --> D[Detalhes do material]
    C --> E[Abrir original]
    D --> E
    D --> F[Copiar link]
    E --> G[SharePoint: visualizar ou baixar]
    M[Marketing: painel de links] --> N[Testar acesso e exportar]
    N --> O[Template no HubSpot]
```

A entrada da prévia é uma identificação local. A autenticação de produção e as permissões do Microsoft 365 são configurações separadas.

## Telas e responsabilidades

| Tela | Conteúdo | Ação principal |
|---|---|---|
| Entrada | Marca HLB, finalidade, e-mail e mensagens de validação | Entrar |
| Início | Saudação, busca, sugestões e seis categorias da Fundação | Encontrar um material |
| Biblioteca | Navegação por categoria, filtros por formato, grade/lista, ordenação e recentes | Abrir material |
| Detalhes | Título, formato, idioma, descrição e data | Abrir o original ou copiar link |
| Gestão | Links agrupados por categoria, pendências, teste e backup JSON | Exportar para o HubSpot |

O detalhe abre em um painel lateral para preservar o contexto de busca. Escape fecha e devolve o foco. A navegação lateral vira menu no celular. Nenhuma categoria ou material de exemplo deve ser incluído sem origem fornecida pelo responsável.

## Hierarquia

A busca e as categorias vêm antes de indicadores. O início serve para encontrar materiais, e a gestão concentra pendências de publicação. Os nomes dos arquivos são traduzidos para títulos curtos; os nomes originais permanecem nos caminhos. O idioma é visível no card e nos detalhes, e os formatos distinguem versões Word e PowerPoint com o mesmo título.

As ações dos cards ficam sempre visíveis. Links corporativos abrem em outra aba; a aplicação não tenta incorporar a tela autenticada do SharePoint. A interface orienta salvar uma cópia para personalização.

## Regras visuais

- Paleta obtida do kit fornecido: HLB Blue `#005A77`, Dark Blue `#003C4F`, Sky Blue `#DCE8ED` e HLB Gold `#FBBA00` para detalhes.
- Logotipos SVG originais do kit: arquivo azul no fundo claro e arquivo branco no fundo escuro, sem recolorir, girar ou aplicar efeitos.
- Topo da barra lateral: assinatura do produto num bloco próprio, com logo HLB (120 px, mínimo do manual), régua vertical e "Hub de materiais" (14 px, negrito) sobre "Marketing" (12 px); régua horizontal separa da navegação. Rótulo "Coleções" acima das seções, separando-as do Início.
- Celular: botão de menu no topo da página (o da busca só aparece quando ela gruda no topo); com o menu fechado, a navegação fica inativa para teclado e leitor de tela. Na entrada, a animação ocupa 34% da altura para o botão Entrar ficar acima da dobra.
- Início: blocos de categoria com o mesmo fundo dos cards e seta → (navegação interna; ↗ fica reservada para links externos). Saudação em 24–30 px, abaixo da busca na hierarquia; sem breadcrumb na página inicial. Sessões sem nome usam o nome derivado do e-mail.
- Detalhes: rótulo "Abrir" igual ao do card; sem miniatura, a prévia vira uma faixa compacta com ícone e orientação; seletor de versão no mesmo estilo do card. A busca não repete o termo em "Filtros ativos".
- Barra lateral em cinza bem claro (`#F3F5F7`; escuro: `#00303F`) com linha de 1 px na divisa: separa navegação e conteúdo sem fundo azul.
- Área principal contínua, sem moldura, máscara ou cantos arredondados externos. Superfícies delimitam apenas controles, cards e detalhes.
- Montserrat incorporada ao template (alternativa on-line prevista na página 13). Pesos 400, 500 e 700 fornecidos no kit; títulos curtos em caixa alta e textos de leitura de 16 px. Gotham não é distribuída como webfont neste projeto.
- Eyebrows (rótulos acima de títulos, tipo do material, "Vistos recentemente") em caixa baixa com inicial maiúscula, 12 px; siglas como PDF e PPT seguem maiúsculas. Caixa alta fica só para títulos.
- Espaçamentos em múltiplos de 4 px. Cantos retos em toda a interface, por decisão de design do projeto; o manual não apresenta uma proibição explícita de raios. Ícones funcionais geométricos, com traços retos e sem fundos circulares.
- Azul identifica ação e seleção. Dourado aparece como pequeno destaque, sem dominar a leitura.
- Biblioteca setorizada: uma barra de controles (contagem à esquerda; Formato, Ordenar e Exibir como dropdowns à direita) separa a busca do conteúdo. Cada categoria é um setor numerado (01, 02…) com régua de 2 px em HLB Dark Blue, título, descrição e contagem; seções auxiliares (Novidades, Vistos recentemente) usam só um rótulo discreto.
- Um card por material em todas as visões (grade, lista, recentes), com espaço entre os cards; nada de painel compartilhado com divisórias. O card não tem contorno: fundo `#F2F7F9` (escuro: `#0B4A5F`) e capa branca.
- Anatomia do card (padrão de cards de vaga, adaptado à HLB e com cantos retos): ícone do formato num quadrado de 52 px → linha com o formato em negrito (marcador na cor do formato) e "Atualizado em" em cinza (a categoria só aparece fora das seções) → título (20 px) → descrição inteira (14 px) → "Versão" com Português/Inglês como seletor (a escolhida fica escura) ou "Idioma" com a etiqueta única → divisória → rodapé com o uso do material (Modelo editável, Para consulta, Pacote de arquivos) à esquerda e as ações juntas à direita: Copiar link (ícone de 40 px) e Abrir em preto (branco no modo escuro). O nome acessível de Abrir informa o idioma escolhido. O card inteiro abre os detalhes; o ícone só vira com o mouse parado sobre o card (~0,22 s). Na lista (duas colunas acima de 880 px), o ícone fica à esquerda do texto. Vistos recentemente mostra só ícone, título e data.
- Versões PT e EN do mesmo material ficam num único card: selo "PT · EN" e seletor PT/EN que define o arquivo de Abrir, Copiar link e do painel de detalhes. No catálogo, o registro em inglês aponta para o português por `versao_de`; os dois mantêm id e link próprios no painel de links.
- Ícone de formato no padrão de ícones de arquivo: folha sólida na cor do formato, dobra em tom mais escuro e um único símbolo branco. PDF vermelho (imagem), Word azul (linhas de texto), PPT laranja (tela com gráfico), Excel verde (tabela) e ZIP grafite (zíper). As cores identificam formato, não a marca, e aparecem só no ícone e num tingimento de 7% da capa. Sem selo de formato sobre a capa: o ícone basta. No hover, o ícone vira (flip 3D de 760 ms, acelera e desacelera com leve assentamento) e mostra a sigla do formato no verso; com movimento reduzido, não vira.
- Grade de três colunas em telas amplas, duas em telas intermediárias e uma no celular. Modo escuro preserva contraste e a marca.
- Foco visível, rótulos acessíveis, busca por teclado, estado vazio com recuperação e movimento reduzido respeitado.

## Evolução

Adicionar novas coleções somente quando houver novos materiais fornecidos. Manter IDs estáveis e separar a edição dos originais da consulta pelo usuário. Automatização do catálogo ou integração com Microsoft Graph pode ser avaliada quando a atualização manual de links se tornar um gargalo; a versão atual não exige backend próprio.

## Entrada animada

A entrada é meio a meio (colunas 1,4fr e 1fr, mínimo de 400 px no painel; 1,1fr e 1fr até 1100 px; empilhada até 900 px). A coluna esquerda mostra a animação de logo review do pacote `hlb-login-logo-review`: construção da marca com as guias sobre fundo preto, Twist and Close nas cores da paleta (faixa `#003C4F` e triângulo `#0093A7`) e vídeo de fundo, que entra com um leve zoom (108% para 100%); depois a faixa e o triângulo somem (16,4 a 18,5 s) e o loop final (18,5 a 22,5 s) mostra só a logo sobre o vídeo. O vídeo fica fora do SVG, num `<div id="hlb-login-anim">`, para ser animado pela GPU. O SVG, os paths da logo, a geometria do Twist, as cores e os keyframes são os do pacote; só os `src` dos vídeos mudam (`assets/login/`). A camada é decorativa (`aria-hidden`, `inert`, sem eventos de ponteiro).

O painel direito é branco, com a logo azul original (120 px), título e descrição visíveis desde o início; o formulário fica disponível desde o início, com o campo de e-mail focado no computador, para digitar enquanto a animação roda; o vídeo entra em `videoStart` (14,4 s). Acabamento contido: traço de 1 px, título em caixa normal e peso médio em HLB Dark Blue, texto secundário em cinza-azulado, botão HLB Dark Blue, foco em HLB Blue e cantos retos. A assinatura e a declaração de membro ficam no rodapé do painel.

Quadro da animação para a coluna esquerda: 1120 × 1080 px (proporção 1,037), que é a coluna exata em 1920 × 1080, 1536 × 864 e 1366 × 768. A coluna varia de 0,93 (telas 16:10) a 1,04, chegando a 0,70 em 1024 × 768; com `slice`, o essencial deve ficar na área central de 750 × 720 px (área segura para 1024 × 768 e para o tablet empilhado); em notebooks e monitores aparece ao menos a faixa central de 1008 × 1080. O canto inferior esquerdo (~300 × 80 px) recebe os botões de pular e pausar.

Controles: "Pular introdução" leva direto ao acesso e foca o campo; "Pausar animação" congela a animação e o vídeo. A animação também para com a aba oculta e ao entrar no hub (cancela o `requestAnimationFrame` e pausa o vídeo). Com movimento reduzido, o quadro final e o acesso aparecem de imediato, com o vídeo parado. Para publicar no HubSpot, subir os dois vídeos ao File Manager e trocar os `src` no template.

## Rastreabilidade do manual

Referência: HLB_Guia_de_Uso_da_Marca_v1.0.pdf, outubro de 2026.

| Referência | Aplicação |
|---|---|
| Página 6 | Declaração de membro independente e link para hlb.global na entrada, biblioteca e gestão |
| Páginas 8–10 | SVGs originais, versões azul/branca, proporção preservada, mínimo de 120 px e espaço livre ao redor |
| Páginas 11–12 | Paleta oficial, azuis estruturais, branco/Sky Blue para leitura, dourado em pequenos detalhes |
| Página 13 | Montserrat como alternativa on-line e texto alinhado à esquerda; o cartão de acesso usa título em caixa normal por decisão de produto |
| Página 16 | Animação de logo review fornecida (`hlb-login-logo-review`) aplicada sem alterar logo nem Twist |
| Página 17 | Assinatura TOGETHER WE MAKE IT HAPPEN preservada em inglês |

Esta tabela registra as decisões de implementação; não equivale à aprovação formal do Marketing ou da auditoria de marca.
