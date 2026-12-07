# Hub de materiais HLB Brasil

Interface hospedável no HubSpot, com materiais oficiais em uma biblioteca da equipe no SharePoint. A prévia local usa as cópias da Fundação; nenhum upload ou publicação foi realizado.

## Arquivos

- `hub-materiais-cla.html`: template HubL e catálogo único; nome preservado por compatibilidade.
- `preview-local.html`: prévia gerada. Não editar manualmente.
- `painel-links.html`: gestão dos links HTTPS e exportação do template para HubSpot. Executar por servidor HTTP local (por exemplo, Live Server do editor), para permitir a leitura do template.
- `materiais/fundacao/` e `materiais/comercial/`: arquivos originais usados na prévia.
- Os arquivos de `materiais/` não ficam no repositório (ele é público). Para a prévia local mostrar os materiais, mantenha a pasta `materiais/` na máquina ou rode os scripts de importação.
- `DESIGN.md`: arquitetura das telas, fluxo e regras visuais.

## Desenvolvimento

`npm ci` instala as dependências. `node scripts/render-preview.cjs` atualiza a prévia a partir do template. Abra a prévia no navegador ou no Live Server do editor.

`node scripts/verificar-hub.cjs` testa a navegação e exportação no Edge instalado, sobe um servidor temporário e o encerra ao concluir. Capturas ficam em `artifacts/`.

`node scripts/verificar-marca.cjs` verifica a entrada: acesso revelado junto com o vídeo, pausa, pular introdução, movimento reduzido, parada ao entrar no hub e enquadramento entre 320 e 1440 px. Passe a pasta do pacote `hlb-login-logo-review` como argumento para conferir também que o SVG é idêntico ao original.

Os vídeos de fundo da entrada ficam em `assets/login/`. No HubSpot, suba `video-fundo.webm` e `video-fundo.mp4` ao File Manager e troque os dois `src` no template.

A entrada foi revisada usando `HLB_Guia_de_Uso_da_Marca_v1.0.pdf`. Montserrat (alternativa on-line prevista no guia) está incorporada em três pesos, sem dependência do Google Fonts. Os logotipos azul e branco são os SVGs originais. Veja a rastreabilidade por página em `DESIGN.md`. Para rever a entrada após acessar o hub, use o botão Sair.

## Publicar os links corporativos

1. Organizar os arquivos na biblioteca SharePoint do Marketing. Os responsáveis editam os originais; a equipe recebe leitura com download.
2. Copiar o link compartilhável de cada arquivo, com as permissões definidas pela organização.
3. Abrir `painel-links.html`, cadastrar os links e usar “Testar”. A validação verifica o formato da URL; não verifica permissão nem existência remota.
4. Testar o acesso também com uma conta comum da equipe. Fazer backup dos links com “Exportar JSON”: o salvamento automático é apenas neste navegador.
5. Com os 22 links preenchidos, baixar o template e subir no Design Manager do HubSpot. A exportação remove `arquivo_local`; os documentos não precisam ser enviados ao File Manager. A marca está incorporada no HTML como SVG.

Os links existentes no template são carregados como padrão pelo painel, e os links salvos no navegador têm prioridade. O repositório local continua com as URLs vazias até que os links reais sejam incorporados; a exportação não sobrescreve o arquivo fonte automaticamente.

## Deploy no HubSpot

`node scripts/preparar-hubspot.cjs [ENDEREÇO-BASE]` gera a pasta `HubSpot/`. Ela traz o template para o Design Manager, os arquivos para o File Manager (vídeos da entrada, logo da assinatura e materiais) e um LEIA-ME com o passo a passo. Sem argumento, os links ficam com o marcador `__ARQUIVOS__/`. Links do SharePoint cadastrados no painel têm prioridade sobre o File Manager.

## Catálogo

Duas coleções. **Fundação**: Marca (2), Apresentações (7), Propostas (2), Relatórios (4), Planilhas (4) e Papel timbrado (3). **Comercial**: Institucional (Company Profile PT/EN e Credenciais) e Soluções (BPS, Lei do Bem, Levantamento de créditos, Reforma Tributária e Preços de Transferência). IDs permanecem estáveis. Português e inglês são arquivos separados no catálogo (cada um com id e link próprios), mas aparecem num único card com seletor PT/EN: o registro em inglês indica a versão em português em `versao_de`. São 33 arquivos em 23 cards.

Para importar novamente: `node scripts/importar-fundacao.cjs "CAMINHO_DA_PASTA_FUNDAÇÃO"`. A importação preserva os títulos, IDs e links dos registros existentes e acrescenta arquivos novos. Gere a prévia em seguida.

Para atualizar a partir da pasta MCT/Marca: `node scripts/importar-marca.mjs "CAMINHO_DA_PASTA_MARCA"`. Copia os arquivos da Fundação que mudaram e os materiais da coleção Comercial para `materiais/`, conta as páginas dos PDFs e preserva ids e links já cadastrados.

## Acesso

A entrada local valida o domínio corporativo já configurado, `claglobal.com.br`, e guarda a sessão no navegador. A mudança visual para HLB não altera o domínio de e-mail. Essa entrada não autentica a identidade: a implantação deve configurar o acesso ao site no HubSpot e as permissões dos arquivos no Microsoft 365.
