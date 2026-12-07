# Deploy do Hub de Materiais no HubSpot

Esta pasta é gerada por `node scripts/preparar-hubspot.cjs`. Não edite à mão: mude o `hub-materiais-cla.html` da raiz e rode o script de novo.

## O que tem aqui

- `hub-materiais-cla.html`: o template para o **Design Manager**, já sem caminhos locais.
- `file-manager/hub-materiais/`: tudo que vai para o **File Manager**, na mesma estrutura de pastas:
  - `login/`: os dois vídeos de fundo da tela de entrada.
  - `assinatura/`: o logo usado no gerador de assinatura de e-mail.
  - `materiais/fundacao/` e `materiais/comercial/`: os 33 arquivos da biblioteca. Os nomes estão sem acento e sem espaço para os links não quebrarem.
- `lista-de-arquivos.csv`: de onde veio cada arquivo e onde ele é usado.

No template, todos os links começam com o marcador `__ARQUIVOS__/`.

## Passo a passo

1. **File Manager.** Crie a pasta `hub-materiais` e, dentro dela, as subpastas `login`, `assinatura`, `materiais/fundacao` e `materiais/comercial`. Suba em cada uma os arquivos da pasta equivalente daqui. Mantenha os nomes como estão.
2. **Descubra o endereço-base.** No File Manager, abra qualquer arquivo (por exemplo, `login/video-fundo.mp4`) e copie a URL. Ela tem este formato:
   `https://123456.fs1.hubspotusercontent-na1.net/hubfs/123456/hub-materiais/login/video-fundo.mp4`
   O endereço-base é tudo até `hub-materiais/` (inclusive a barra).
3. **Ligue o template aos arquivos.** Escolha uma opção:
   - Na raiz do projeto, rode `node scripts/preparar-hubspot.cjs "ENDEREÇO-BASE"`. O script regera esta pasta com os links finais.
   - Ou abra o `hub-materiais-cla.html` daqui e use *Localizar e substituir*: troque `__ARQUIVOS__/` pelo endereço-base (são 35 ocorrências).
4. **Design Manager.** Crie um template de página (HTML + HubL) e cole o conteúdo do `hub-materiais-cla.html`. Publique e crie a página a partir dele.
5. **Confira na página publicada**:
   - o vídeo da entrada;
   - um material de cada tipo (PDF, PPT, Word, Excel e ZIP);
   - a aba **Ferramentas › Assinatura de e-mail**: o logo aparece na prévia e o download funciona.

## Bom saber

- **Links do SharePoint têm prioridade.** Se um material receber link do SharePoint pelo `painel-links.html`, o hub usa esse link e o arquivo correspondente no File Manager deixa de ser necessário.
- **Os arquivos do File Manager são públicos para quem tiver o link.** O acesso à página é controlado pelo HubSpot (associação/senha), mas o link direto de um arquivo abre para qualquer pessoa. Para materiais sensíveis, prefira o SharePoint.
- **Para atualizar um material**, use *Substituir* no File Manager com o mesmo nome. Assim o link continua valendo.
