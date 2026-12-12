<p align="center">
  <img src="imagens/capa.jpg" alt="Zyraan PoE2 Assist: campanha, filtro, preços e craft de Path of Exile 2" width="100%">
</p>

<p align="center">
  <a href="https://github.com/zyraan-dev/zyraan-poe2-assist/releases/latest"><img src="https://img.shields.io/github/v/release/zyraan-dev/zyraan-poe2-assist?label=vers%C3%A3o&color=c9a86a&labelColor=17130c&style=for-the-badge" alt="Versão mais nova"></a>
  <a href="https://github.com/zyraan-dev/zyraan-poe2-assist/releases"><img src="https://img.shields.io/github/downloads/zyraan-dev/zyraan-poe2-assist/total?label=downloads&color=c9a86a&labelColor=17130c&style=for-the-badge" alt="Total de downloads"></a>
  <a href="https://discord.gg/mdw54cwRfk"><img src="https://img.shields.io/badge/Discord-entrar-5865f2?labelColor=17130c&style=for-the-badge" alt="Discord"></a>
</p>

O **Zyraan PoE2 Assist** é o programa do canal [Zyraan](https://www.youtube.com/@Zyraan) para quem joga Path of Exile 2 no Windows. Ele acompanha a sua campanha, instala e personaliza o filtro de loot, mostra o preço dos itens, testa itens na sua build do Path of Building e deixa você testar crafts sem gastar nada.

É **gratuito**, em **português e inglês**, sem anúncios e sem cadastro.

## Índice

- [Baixar e instalar](#baixar-e-instalar)
- [Primeiros passos](#primeiros-passos)
- [Atalhos no jogo](#atalhos-no-jogo)
- [Por cima do jogo](#por-cima-do-jogo): preço do item, janela do item, campanha
- [As telas do programa](#as-telas-do-programa)
  - [Jogar](#jogar): início, campanha, filtro de loot, buscas (regex)
  - [Minha build](#minha-build): Path of Building, upgrades no trade, unções
  - [Craft e mercado](#craft-e-mercado): bancada de craft, preços
  - [Aprender](#aprender): guias e builds
  - [Atalhos no jogo (macros e alarmes)](#macros-e-alarmes)
  - [Configurações](#configurações)
- [Problemas comuns](#problemas-comuns)
- [É seguro?](#é-seguro)
- [Novidades e ajuda](#novidades-e-ajuda)

## Baixar e instalar

### [⬇ Baixar a versão mais nova](https://github.com/zyraan-dev/zyraan-poe2-assist/releases/latest)

1. Na página que abrir, em *Assets*, baixe o arquivo que termina em **`instalador.exe`**.
2. Abra o arquivo e siga a instalação.
3. Abra o programa, diga se você joga em português ou inglês e jogue. Ele encontra o Path of Exile 2 sozinho.

Se preferir não instalar, baixe o **`portatil.exe`**: é só abrir.

> **O Windows mostrou um aviso azul?** Ele aparece porque o programa ainda não tem assinatura digital, que é paga. Clique em **Mais informações** e depois em **Executar assim mesmo**.

> **Versão beta:** a 0.2.0 é uma versão de teste, com muita coisa nova. Ela pode ter bugs; se achar algum, use **Relatar problema**, no menu do programa.

**Para atualizar:** quando sair uma versão nova, aparece um botão dourado no topo do programa. Você clica e ele se atualiza sozinho. Os dados do jogo (campanha, craft, guias) também se atualizam sozinhos, sem precisar baixar o programa de novo.

### O que você precisa

| | |
| --- | --- |
| **Windows** | Windows 10 ou 11, 64 bits. |
| **Path of Exile 2** | Em **janela sem bordas** (*Windowed Fullscreen*), para as janelas do programa aparecerem por cima do jogo. Tela cheia exclusiva esconde tudo. |
| **Path of Building 2** | Só para a tela **Minha build**. É gratuito: [baixe aqui](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/releases). |

## Primeiros passos

1. **Idioma do jogo.** Na primeira vez, o programa pergunta se você joga em português ou inglês. Isso vale para o item copiado, os nomes e as buscas. Trocou? Use o botão **Jogo: PT/EN** na barra de cima.
2. **Abra o jogo.** O programa lê o registro de texto do jogo (`Client.txt`) e sabe em que área você está. Se aparecer *"Registro do jogo não encontrado"* na barra de cima, escolha o arquivo em **Configurações › Integração**.
3. **Instale o filtro de loot** em **Filtro de loot › Instalar** e escolha o filtro no jogo (**Opções › Jogo › Filtro de itens**).
4. **Escolha a sua build** em **Minha build**, se você usa o Path of Building 2.
5. **Aprenda os atalhos** da tabela abaixo. O principal é <kbd>Ctrl</kbd> + <kbd>D</kbd> em cima de um item para ver o preço.

Perdido? Aperte <kbd>Ctrl</kbd> + <kbd>K</kbd> no programa para achar qualquer tela ou função, ou abra **Ajuda** no menu: lá tem o passo a passo de cada tela, com imagens.

<img src="imagens/tela-inicio.webp" alt="Tela inicial do programa com o menu à esquerda" width="100%">

## Atalhos no jogo

| Tecla | O que faz |
| --- | --- |
| <kbd>Ctrl</kbd> + <kbd>D</kbd> | Mostra o preço do item embaixo do mouse |
| <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>D</kbd> | Preço do item, numa janela que não fecha ao tirar o mouse |
| <kbd>Caps Lock</kbd> | Abre a janela do item (tiers, valores e se o item é melhor para a sua build) |
| <kbd>F6</kbd> | Abre as buscas salvas (regex), para colar no baú ou no vendedor |
| <kbd>F3</kbd> | Abre o menu de macros de chat |
| <kbd>F5</kbd> | Vai para o esconderijo |
| <kbd>Esc</kbd> (segurar) | Abre o programa por cima do jogo |

Todos podem ser trocados em **Configurações › Atalhos**. Os atalhos só funcionam com o Path of Exile 2 aberto e em foco; fora do jogo, as teclas continuam normais.

## Por cima do jogo

### Preço do item

Passe o mouse em um item no jogo e aperte <kbd>Ctrl</kbd> + <kbd>D</kbd>. O programa procura itens parecidos no site oficial de trocas e mostra quanto ele vale.

<table>
  <tr>
    <td width="50%" valign="top"><img src="imagens/preco-resumo.webp" alt="Preço de um arco no modo Resumo"></td>
    <td width="50%" valign="top"><img src="imagens/preco.webp" alt="Preço do mesmo arco no modo Detalhes"></td>
  </tr>
  <tr>
    <td><b>Resumo:</b> o valor e os mais baratos à venda.</td>
    <td><b>Detalhes:</b> todos os filtros, para quem quer pesquisar a fundo.</td>
  </tr>
</table>

- Marque ou desmarque os modificadores para deixar a busca mais ou menos parecida com o seu item.
- Em itens de compra imediata, um botão leva você direto ao esconderijo do vendedor. Para isso, entre no site de trade pelo programa, no botão **Entrar** de **Minha build › Upgrades no trade**. O login é feito na página oficial da GGG, e o programa nunca vê a sua senha.

### Janela do item

Passe o mouse em um item e aperte <kbd>Caps Lock</kbd> (ou <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd>). A janela mostra:

<img src="imagens/tela-itemwin.webp" alt="Janela do item com os tiers de cada modificador" width="420" align="right">

- o **tier** de cada modificador (T1 é o melhor) e quão alto o valor saiu;
- os prefixos e sufixos que ainda cabem e **o que ainda pode vir** no item;
- com uma build escolhida em **Minha build**: se o item é **melhor, pior ou uma troca** para você, com o dano e a vida efetiva. Trocou de item? Clique em **Equipei este item** ali mesmo;
- num item com modificador profanado escondido, o que ele pode virar; numa essência, o que ela coloca em cada tipo de item;
- botões para a Wiki, o PoE2DB e o Craft of Exile.

> Use <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd> (cópia avançada) se for copiar na mão: com <kbd>Ctrl</kbd> + <kbd>C</kbd> simples o jogo não manda os tiers.

<br clear="right">

### Campanha (HUD)

Uma janela pequena mostra o objetivo, as recompensas, o próximo destino, o nível e o tempo do ato. Ela avança sozinha enquanto você joga, e os nomes aparecem em português ou inglês, como no seu jogo.

<img src="imagens/no-jogo.webp" alt="Janela da campanha aberta durante uma luta no Ato 1" width="100%">

- Arraste pelo pontinho para mudar de lugar; as setas passam os passos.
- Três visuais: **Completo**, **Compacto** e **Faixa**. Escolha em **Campanha › Configurações › Visual do HUD**.

<img src="imagens/tela-hud.webp" alt="Os três visuais do HUD: completo, compacto e faixa" width="100%">

### Termos sublinhados

Palavras do jogo como *vida efetiva*, *escudo de energia* ou *resistência* aparecem sublinhadas no programa. Passe o mouse para ver o que significam. Dá para desligar em **Configurações › Aparência**.

<img src="imagens/tela-terms.webp" alt="Explicação de um termo ao passar o mouse" width="480">

## As telas do programa

O menu da esquerda segue o momento do jogo. Estas são todas as telas, na ordem do menu.

### Jogar

#### Campanha

O caminho completo de cada ato, com o objetivo, os **bônus permanentes** e as recompensas de cada área, para não deixar nenhuma para trás.

- O passo avança sozinho: o programa lê o registro do jogo e sabe onde você está.
- O **cronômetro** conta o tempo de cada ato e pausa sozinho no esconderijo ou com o jogo minimizado.

<img src="imagens/campanha.webp" alt="Guia da campanha no Ato 1" width="100%">

#### Filtro de loot

Instala o filtro do [NeverSink](https://github.com/NeverSinkDev/NeverSink-Filter-for-PoE2) na pasta certa do jogo e mantém ele atualizado.

1. Clique em **Instalar** e escolha o nível: **Soft** é o mais aberto; quanto mais estrito, menos itens no chão.
2. No jogo: **Opções › Jogo › Filtro de itens**, escolha o filtro e clique em recarregar.
3. Na aba **Aparência**, escolha um grupo de itens e mude a **cor**, o **tamanho**, o **feixe de luz** e o **som**. Dá para ouvir o som antes e usar um som seu. Clique em **▾ N itens** para ver quais itens fazem parte do grupo e depois em **Aplicar no jogo**.

<img src="imagens/filtro.webp" alt="Aparência do filtro de loot" width="100%">

#### Buscas (regex)

Buscas prontas para o baú e para o vendedor: o jogo acende só os itens que servem.

1. Escolha o tipo (vendedor, mapas, tábuas, relíquias, bases…) e marque o que quer achar.
2. O programa monta o texto da busca. Clique para copiar.
3. No jogo, abra o baú ou o vendedor, aperte <kbd>Ctrl</kbd> + <kbd>F</kbd> e cole.
4. Salve as favoritas: elas aparecem no menu rápido (<kbd>F6</kbd>) dentro do jogo, sempre no idioma do seu jogo.

<img src="imagens/tela-regex.webp" alt="Tela de buscas com regex" width="100%">

### Minha build

#### Path of Building

O programa usa o **Path of Building 2** que você tem instalado, sem abrir a janela dele, para dizer se um item é melhor para a sua build e o que procurar no trade.

**Para começar:**

1. Instale o Path of Building 2. O programa acha a pasta sozinho (ou clique em **Escolher a pasta do PoB2**).
2. No PoB2, importe o seu personagem e **salve** a build.
3. Escolha a build na barra de cima da tela. A lista mostra a ascendência e o nível de cada build, para você escolher a certa.
4. Em **Contra**, escolha se as contas usam o inimigo da build, de mapa ou um chefe.

**Upgrades no trade:** escolha o espaço (anel, botas…) na lista da esquerda e, na aba **Busca**, quanto quer gastar. Clique em **Procurar upgrades**: o programa testa cada item à venda na sua build e mostra os melhores primeiro, com o nível requerido de cada um.

- Clique num item para ver a carta dele como no jogo e o que muda na sua build. **Comprar** abre o anúncio no site oficial.
- Na aba **Prioridades**, escolha os modificadores que você quer naquele espaço (ex.: velocidade de movimento nas botas) e deslize de **Evitar** até **Obrigatório**. Baixa, Média e Alta pesam na busca e dão pontos (★) na lista; Obrigatório só traz itens com ele. Os pesos de dano, vida efetiva e outros números também ficam ali.
- Em elmo, peitoral, luvas e botas, **Defesa da base** traz só bases com as defesas que a sua build usa.
- **Só itens que meu personagem já usa** (ligado) busca só itens do nível da sua build.
- Entre no site de trade (botão **Entrar**) para a busca completa e para ir direto ao esconderijo do vendedor.

**Testar item:** cole qualquer item, em português ou inglês, e veja o que ele muda no dano, na vida, nas resistências e no resto.

**Equipei este item:** trocou de item no jogo? Clique nesse botão (em Testar item ou na janela do item). A mudança vai para uma cópia **"(Assist)"** da build, e a sua build original não é alterada. Quando quiser, um botão leva as mudanças para o Path of Building.

**Reimportar no PoB:** subiu de nível ou mudou a árvore? Clique em **Reimportar no PoB**, reimporte o personagem no PoB2 e salve. O programa se atualiza sozinho.

**Atualizar o PoB:** a barra da build mostra a versão do seu Path of Building e avisa quando sai uma nova. Feche o PoB e clique em **Atualizar o PoB**: ele se atualiza sozinho e o programa já passa a usar o PoB novo. Com **Usar as betas do PoB** (ligado), você recebe antes as classes, a árvore e os itens novos da liga.

**Importar build:** cole um código do PoB ou um link do pobb.in. Antes de importar, o programa mostra a classe, a ascendência, o nível e a habilidade principal da build.

<img src="imagens/pob.webp" alt="Upgrades no trade testados na build" width="100%">

> **Dica:** deixe a habilidade principal de dano selecionada no PoB2 antes de salvar, para o dano ser calculado certo.

#### Unções

1. Diga quantas emoções destiladas de cada tipo você tem.
2. A lista mostra os notáveis que dá para colocar no amuleto. Escolha a ordem: mais barata, mais cara, nome ou falta menos.
3. Procure um notável pelo nome para ver a receita e o que falta.
4. No jogo, use as 3 emoções no amuleto na ordem mostrada.

<img src="imagens/tela-uncoes.webp" alt="Tela de unções com as emoções e os notáveis" width="100%">

### Craft e mercado

#### Bancada de craft

Treine e planeje o craft antes de gastar no jogo.

1. Escolha o tipo de item, a base e o nível do item.
2. Clique numa moeda, essência ou runa e depois no item, como no jogo.
3. O painel ao lado mostra o que pode aparecer e a chance de cada modificador.

Nada aqui gasta moedas de verdade.

<img src="imagens/craft.webp" alt="Arco sendo feito na bancada de craft" width="100%">

#### Preços

- Preços do poe.ninja da liga atual, com as categorias num menu à esquerda.
- Marque a estrela para guardar favoritos numa lista só.
- O **conversor** diz quanto vale uma moeda em outra.

<img src="imagens/economia.webp" alt="Preço das moedas da liga" width="100%">

### Aprender

#### Guias e builds

Guias e builds do canal, escritos para ler junto com o jogo. Os termos sublinhados explicam o que é cada coisa. Nas builds, você filtra por classe, ascendência e objetivo e vai direto para o vídeo ou a página de quem fez.

<img src="imagens/guias.webp" alt="Guias do canal" width="100%">

### Macros e alarmes

#### Macros de chat

1. Crie comandos (como `/hideout` ou uma mensagem pronta) e escolha um ícone.
2. No jogo, aperte <kbd>F3</kbd>: o menu abre perto do mouse. Aperte o número da macro.
3. Escreva **@last** numa macro para responder a quem te sussurrou por último.
4. <kbd>F5</kbd> vai direto para o esconderijo.

<img src="imagens/tela-macros.webp" alt="Tela de macros de chat" width="100%">

#### Alarmes

Crie alarmes com contagem regressiva ou use o cronômetro. Com **Mostrar o alarme por cima do jogo**, ele fica num cantinho da tela enquanto você joga, e os alarmes ativos também aparecem no rodapé do HUD da campanha.

<img src="imagens/tela-alarmes.webp" alt="Tela de alarmes" width="100%">

### Configurações

- **Atalhos:** troque a tecla de cada função (clique e aperte a tecla nova).
- **Aparência:** idioma do programa, tamanho do texto, modo Simples ou Detalhado e as dicas dos termos.
- **Integração:** pasta do registro do jogo e título da janela (para GeForce NOW e parecidos).
- **Preço:** a liga, o tipo de anúncio e o que aparece na janela de preço.
- **Transmissão (OBS):** links para colocar o HUD da campanha e os alarmes na sua live, como fonte *Navegador* do OBS.

<img src="imagens/tela-config.webp" alt="Tela de configurações" width="100%">

## Problemas comuns

<details>
<summary><b>As janelas do programa não aparecem por cima do jogo</b></summary>

Coloque o Path of Exile 2 em **janela sem bordas** (*Windowed Fullscreen*), em **Opções › Gráficos**. Em tela cheia exclusiva, o Windows não deixa nada aparecer por cima. Se você joga pelo GeForce NOW ou outro streaming, escreva um trecho do título da janela em **Configurações › Integração › Título da janela do jogo**.
</details>

<details>
<summary><b>A campanha não avança sozinha</b></summary>

Confira em **Configurações › Integração** se o registro do jogo (`Client.txt`) foi encontrado. Ele fica na pasta `logs` do jogo (Steam: `steamapps\common\Path of Exile 2\logs`).
</details>

<details>
<summary><b>A janela do item não mostra os tiers</b></summary>

Use <kbd>Caps Lock</kbd> ou <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd>. Com <kbd>Ctrl</kbd> + <kbd>C</kbd> simples, o jogo copia o item sem os tiers.
</details>

<details>
<summary><b>O filtro não aparece no jogo</b></summary>

No jogo, vá em **Opções › Jogo › Filtro de itens**, escolha o filtro instalado e clique no botão de recarregar. Depois de mudar a aparência, clique em **Aplicar no jogo** e recarregue o filtro de novo.
</details>

<details>
<summary><b>Minha build mostra dano zero ou errado</b></summary>

Abra a build no Path of Building 2, selecione a habilidade principal de dano e salve. O programa usa a habilidade que estiver selecionada.
</details>

<details>
<summary><b>O programa não acha o Path of Building</b></summary>

Em **Minha build › Build e PoB**, clique em **Escolher a pasta do PoB2** e aponte a pasta onde está o `Path of Building-PoE2.exe`.
</details>

<details>
<summary><b>O botão de ir ao esconderijo do vendedor não aparece</b></summary>

Ele só aparece em itens de compra imediata e quando você entrou no site de trade pelo programa: botão **Entrar**, em **Minha build › Upgrades no trade**.
</details>

<details>
<summary><b>O Windows mostrou um aviso azul ao abrir</b></summary>

O programa ainda não tem assinatura digital, que é paga. Clique em **Mais informações** e depois em **Executar assim mesmo**. Os arquivos de cada versão têm o código SHA256 na página da versão, para quem quiser conferir.
</details>

## É seguro?

O programa **não** lê nem altera a memória do jogo, não injeta nada nele e não captura a sua tela. Ele usa só o registro de texto que o próprio jogo grava no computador e os itens que você copia. Cada ação no jogo depende de uma tecla ou de um clique seu.

Ele também não tem login próprio, não mostra anúncios e não coleta os seus dados. O login no site de trade é opcional e é feito na página oficial da GGG.

## Novidades e ajuda

- O que mudou em cada versão: [CHANGELOG.md](CHANGELOG.md)
- Achou um erro ou tem uma ideia? Use **Relatar problema** no programa, [abra um aviso aqui](https://github.com/zyraan-dev/zyraan-poe2-assist/issues/new) ou fale no [Discord](https://discord.gg/mdw54cwRfk).
- Vídeos e lives: [YouTube](https://www.youtube.com/@Zyraan) e [Twitch](https://www.twitch.tv/zyraan)

## Licença

MIT. Veja [LICENSE](LICENSE) e [NOTICE.md](NOTICE.md).

Path of Exile é marca registrada da Grinding Gear Games. Este projeto não é afiliado, endossado nem patrocinado pela Grinding Gear Games.
