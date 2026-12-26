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
  - [Jogar](#jogar): campanha, farm, filtro de loot, buscas (regex), macros e alarmes
  - [Build](#build): o seu personagem, upgrades no trade, onde gastar
  - [Craft](#craft): bancada de craft, unções
  - [Mercado](#mercado): preços, preço em massa
  - [Guias](#guias)
  - [Ajustes](#ajustes)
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

> **Versão beta:** o programa ainda está em teste, a caminho da 1.0. Ela pode ter bugs; se achar algum, use **Relatar problema**, no menu do programa.

**Para atualizar:** quando sair uma versão nova, aparece um botão dourado no topo do programa. Você clica e ele se atualiza sozinho. Os dados do jogo (campanha, craft, guias) também se atualizam sozinhos, sem precisar baixar o programa de novo.

### O que você precisa

| | |
| --- | --- |
| **Windows** | Windows 10 ou 11, 64 bits. |
| **Path of Exile 2** | Em **janela sem bordas** (*Windowed Fullscreen*), para as janelas do programa aparecerem por cima do jogo. Tela cheia exclusiva esconde tudo. |
| **Path of Building 2** | Só para a tela **Minha build**. É gratuito: [baixe aqui](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/releases). |

## Primeiros passos

Na primeira vez, o programa abre os **Primeiros passos**: 7 telas curtas que deixam tudo pronto. Dá para pular e voltar depois, em **Ajustes › Diagnóstico**. O que elas fazem:

<img src="imagens/primeiros-passos.webp" alt="Primeiros passos: escolher como o HUD aparece no jogo" width="100%">

1. **Idioma do jogo.** Precisa ser o mesmo do seu Path of Exile 2. Vale para o item copiado, os nomes e as buscas. Trocou? Use o botão **Jogo: PT/EN** na barra de cima.
2. **Abra o jogo.** O programa lê o registro de texto do jogo (`Client.txt`) e sabe em que área você está. Se aparecer *"Registro do jogo não encontrado"* na barra de cima, escolha o arquivo em **Ajustes › Integração com o jogo**.
3. **Instale o filtro de loot** em **Filtro de loot › Instalar** e escolha o filtro no jogo (**Opções › Jogo › Filtro de itens**).
4. **Escolha a sua build** em **Minha build**, se você usa o Path of Building 2.
5. **Aprenda os atalhos** da tabela abaixo. O principal é <kbd>Ctrl</kbd> + <kbd>D</kbd> em cima de um item para ver o preço.

Perdido? Aperte <kbd>Ctrl</kbd> + <kbd>K</kbd> no programa para achar qualquer tela ou função, ou clique em **Como usar**, no alto: lá tem o passo a passo de cada tela, com imagens.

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
| <kbd>F7</kbd> | Abre o programa por cima do jogo; <kbd>F7</kbd> de novo volta ao jogo (segurar <kbd>Esc</kbd> também abre) |

Todos podem ser trocados em **Ajustes › Teclas**. Os atalhos só funcionam com o Path of Exile 2 aberto e em foco; fora do jogo, as teclas continuam normais.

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
- Em itens de compra imediata, um botão leva você direto ao esconderijo do vendedor. Para isso, entre no site de trade pelo programa, no botão **Entrar** de **Minha build** (à direita das abas). O login é feito na página oficial da GGG, e o programa nunca vê a sua senha.

### Janela do item

Passe o mouse em um item e aperte <kbd>Caps Lock</kbd> (ou <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd>). A janela mostra:

<img src="imagens/tela-itemwin.webp" alt="Janela do item com os tiers de cada modificador" width="420" align="right">

- o **tier** de cada modificador (T1 é o melhor) e quão alto o valor saiu;
- os prefixos e sufixos que ainda cabem e **o que ainda pode vir** no item;
- com uma build escolhida em **Minha build**: se o item é **melhor, pior ou uma troca** para você, com o dano e a vida efetiva. Trocou de item? Clique em **Equipei este item** ali mesmo;
- num item com modificador profanado escondido, o que ele pode virar; numa essência, o que ela coloca em cada tipo de item;
- num item raro, **Reforja: Forgemark e Bloodvial**: os materiais da bancada de reforja da 1.0 que servem nele (Forgemark, melhoria de tier e Bloodvial) e, com a sua build, **quanto cada modificador vale** (o que a build perde sem ele) e quais vale **trocar** ou **subir de tier**;
- botões para a Wiki, o PoE2DB e o Craft of Exile.

Arraste a janela pela barra de cima para mudar de lugar. O **alfinete** fixa a janela: ela não fecha ao tirar o mouse (só pelo × ou Esc) e o próximo item copiado aparece no mesmo lugar.

> Use <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd> (cópia avançada) se for copiar na mão: com <kbd>Ctrl</kbd> + <kbd>C</kbd> simples o jogo não manda os tiers.

<br clear="right">

### Campanha (HUD)

Uma janela pequena mostra o objetivo, as recompensas, o próximo destino, o nível e o tempo do ato. Ela avança sozinha enquanto você joga, e os nomes aparecem em português ou inglês, como no seu jogo.

<img src="imagens/no-jogo.webp" alt="Janela da campanha aberta durante uma luta no Ato 1" width="100%">

- Arraste pelo pontinho para mudar de lugar; as setas passam os passos.
- Quatro visuais: **Faixa** (uma linha só), **Compacto**, **Completo** e **Painel lateral**, que junta campanha, build, preços e buscas. Escolha em **Campanha › Ajustes** ou nos botões da própria janela.

<img src="imagens/tela-hud.webp" alt="Os três visuais do HUD: completo, compacto e faixa" width="100%">

### Termos sublinhados

Palavras do jogo como *vida efetiva*, *escudo de energia* ou *resistência* aparecem sublinhadas no programa. Passe o mouse para ver o que significam. Dá para desligar em **Ajustes › Aparência e idioma**.

<img src="imagens/tela-terms.webp" alt="Explicação de um termo ao passar o mouse" width="480">

## As telas do programa

O menu da esquerda tem poucas portas: **Início**, **Jogar**, **Build**, **Craft**, **Mercado** e **Guias**. As ferramentas de cada uma ficam em abas no alto da tela. Não sabe onde está? Aperte <kbd>Ctrl</kbd> + <kbd>K</kbd> e escreva o que quer fazer.

### Jogar

#### Campanha

O caminho completo de cada ato, com o objetivo, os **bônus permanentes** e as recompensas de cada área, para não deixar nenhuma para trás.

- O passo avança sozinho: o programa lê o registro do jogo e sabe onde você está.
- O **cronômetro** conta o tempo de cada ato e pausa sozinho no esconderijo ou com o jogo minimizado.

<img src="imagens/campanha.webp" alt="Guia da campanha no Ato 1" width="100%">

#### Farm

Estratégias de farm por nível de investimento: o que montar no mapa, nas tábuas e no Atlas, com a busca (regex) pronta para colar no jogo. Dá para anotar as suas sessões e ver o lucro de cada uma. A própria tela diz o que já foi testado no jogo e o que ainda é só pesquisa.

#### Filtro de loot

Instala o filtro do [NeverSink](https://github.com/NeverSinkDev/NeverSink-Filter-for-PoE2) na pasta certa do jogo e mantém ele atualizado.

1. Clique em **Instalar** e escolha o nível: **Soft** é o mais aberto; quanto mais estrito, menos itens no chão.
2. No jogo: **Opções › Jogo › Filtro de itens**, escolha o filtro e clique em recarregar.
3. Na aba **Aparência dos itens**, escolha um grupo de itens e mude a **cor**, o **tamanho**, o **feixe de luz** e o **som**. Dá para ouvir o som antes e usar um som seu. Clique em **▾ N itens** para ver quais itens fazem parte do grupo e depois em **Aplicar no jogo**.

<img src="imagens/filtro.webp" alt="Aparência do filtro de loot" width="100%">

#### Buscas (regex)

Buscas prontas para o baú e para o vendedor: o jogo acende só os itens que servem.

1. Escolha o tipo (vendedor, mapas, tábuas, relíquias, bases…) e marque o que quer achar.
2. O programa monta o texto da busca. Clique para copiar.
3. No jogo, abra o baú ou o vendedor, aperte <kbd>Ctrl</kbd> + <kbd>F</kbd> e cole.
4. Salve as favoritas: elas aparecem no menu rápido (<kbd>F6</kbd>) dentro do jogo, sempre no idioma do seu jogo.

<img src="imagens/tela-regex.webp" alt="Tela de buscas com regex" width="100%">

#### Macros de chat

1. Crie comandos (como `/hideout` ou uma mensagem pronta) e escolha um ícone.
2. No jogo, aperte <kbd>F3</kbd>: o menu abre perto do mouse. Aperte o número da macro.
3. Escreva **@last** numa macro para responder a quem te sussurrou por último.
4. <kbd>F5</kbd> vai direto para o esconderijo.

<img src="imagens/tela-macros.webp" alt="Tela de macros de chat" width="100%">

#### Alarmes

Crie alarmes com contagem regressiva ou use o cronômetro. Com **Mostrar o alarme por cima do jogo**, ele fica num cantinho da tela enquanto você joga, e os alarmes ativos também aparecem no rodapé do HUD da campanha.

<img src="imagens/tela-alarmes.webp" alt="Tela de alarmes" width="100%">

### Build

O programa usa o **Path of Building 2** que você tem instalado, sem abrir a janela dele, para mostrar o seu personagem, dizer se um item é melhor para a sua build e o que procurar no trade. No topo de todas as abas fica a **barra da build**: retrato, nome, DPS, vida efetiva, vida, escudo de energia, **Contra**, **Trocar build** e **Ajustes do PoB**. Embaixo, quatro abas: **Visão geral**, **Procurar upgrade**, **Onde gastar** e **Testar item**.

**Para começar:**

1. Instale o Path of Building 2. O programa acha a pasta sozinho (ou, em **Ajustes do PoB**, clique em **Escolher a pasta do PoB2**).
2. No PoB2, importe o seu personagem e **salve** a build.
3. Na **Visão geral**, clique em **Usar** na build certa, na lista **Minhas builds**. A lista mostra a classe, o nível e a habilidade principal de cada uma.
4. Em **Contra**, escolha se as contas usam o inimigo da build, de mapa ou um chefe.

**Visão geral:** tudo numa tela, sem rolar.

- **O personagem:** retrato da ascendência, classe, nível, habilidade principal, DPS, vida efetiva, vida, escudo de energia e resistências.
- **Itens equipados** no formato do inventário do jogo, com a imagem e a cor da raridade de cada item. Os nomes ficam numa lista ao lado. Passe o mouse num item para ver o cartão dele, como no jogo, com os modificadores; clique para procurar um upgrade para aquele espaço.
- **Habilidades da build:** cada habilidade mostra o nível e a qualidade da gema e as gemas de suporte ligadas nela. Escolha a habilidade principal e marque quais contam no **DPS total** (o "Include in Full DPS" do PoB). O programa recalcula na hora e a busca de upgrades passa a valer para essas habilidades.
- **Evolução da build:** a cada mudança da build (reimportar no PoB, equipar um item, trocar a habilidade), o programa guarda o DPS, a vida efetiva, a vida e o nível e mostra um gráfico ao longo da liga.
- **Minhas builds:** **Usar**, **Esconder** (some da lista, sem apagar nada do PoB) e **Apagar** (só as importadas; vão para a lixeira). Em **Importar build**, cole um código do PoB ou um link do pobb.in: antes de importar, o programa mostra a classe, a ascendência, o nível e a habilidade principal.
- **Path of Building:** os botões **Reimportar no PoB** e **Atualizar do PoB**. Subiu de nível ou mudou a árvore? Clique em **Reimportar no PoB**, reimporte o personagem no PoB2 e salve: o programa se atualiza sozinho.
- **Ajustes do PoB** (o botão na barra da build): a pasta, a versão do seu PoB (avisa quando sai uma nova: feche o PoB e clique em **Atualizar o PoB**), **Usar as betas do PoB** e **Comparar no jogo**.

<img src="imagens/tela-build.webp" alt="Visão geral com o personagem, as habilidades e o inventário" width="100%">

**Procurar upgrade:** escolha o espaço (anel, botas…) na lista à esquerda e, nos filtros de cima, quanto quer gastar. Clique em **Procurar upgrades**: o programa testa cada item à venda na sua build e mostra os melhores primeiro, com o nível requerido de cada um. A busca fica guardada por espaço, mesmo ao trocar de aba.

- Clique num item para ver a carta dele como no jogo, ao lado do item que você usa, e o que muda na sua build. **Comprar** abre o anúncio no site oficial.
- **Runas, como no PoB:** as contas colocam as runas (e a unção, no amuleto) do seu item no item do trade, como o Path of Building faz. O detalhe mostra também o resultado **como vendido**, e um ◆ na lista marca os itens que receberam as runas.
- Em **Prioridades** (no pé da lista de espaços), busque os modificadores que você quer naquele espaço digitando o nome (ex.: "movimento" nas botas). A lista vem separada em **Prefixos**, **Sufixos** e **Outros**, com quanto cada um rola. Escolha e deslize de **Evitar** até **Obrigatório**: Baixa, Média e Alta pesam na busca e dão pontos (★) na lista; Obrigatório só traz itens com ele. Cada escolhido aceita uma faixa **de [mín] até [máx]** ("a partir de 2" ou "de 2 até 4"). Os pesos de dano, vida efetiva e outros números também ficam ali.
- Em elmo, peitoral, luvas e botas, **Defesa da base** traz só bases com as defesas que a sua build usa.
- **Só do meu nível** (ligado) busca só itens do nível da sua build.
- Entre no site de trade (botão **Entrar**) para a busca completa e para ir direto ao esconderijo do vendedor.

**Onde gastar:** diga quanto quer gastar por item e clique em **Procurar**. O programa procura o melhor upgrade de cada espaço marcado (armas, armaduras e joias; frascos e patuás se você marcar), testa na sua build e mostra uma tabela de **qual peça trocar primeiro**: por ganho por divine ou pelo maior ganho. Usa as prioridades e a defesa da base que você escolheu em Procurar upgrade. Leva cerca de meio minuto. Clique numa linha para ver, ao lado, até 3 opções daquele espaço com o cartão, o ganho de DPS e vida efetiva e os botões **Comprar**, **Ir até o hideout** e **Equipei este item**. A pesquisa fica guardada ao trocar de aba ou de tela, até você fazer outra ou clicar em **Limpar pesquisa**.

<img src="imagens/tela-onde-gastar.webp" alt="Onde gastar: ranking do melhor upgrade de cada espaço" width="100%">

**Testar item:** cole qualquer item, em português ou inglês, e veja ao lado o item testado junto do equipado e o que ele muda no dano, na vida, nas resistências e no resto.

**Equipei este item:** trocou de item no jogo? Clique nesse botão (em Testar item ou na janela do item). A mudança fica guardada à parte, na faixa **mudanças do Assist**, e a sua build do PoB não é alterada: dá para **ver**, **desfazer** ou, com **Levar para o PoB**, gravar no Path of Building (com cópia de segurança).

<img src="imagens/pob.webp" alt="Upgrades no trade: espaços da build, busca e o item equipado agora" width="100%">

> **Dica:** confira em **Habilidades da build** se a habilidade principal e as marcadas em DPS total são as de dano da sua build, para as contas saírem certas.

### Craft

#### Bancada de craft

Treine e planeje o craft antes de gastar no jogo.

1. Escolha o tipo de item, a base e o nível do item.
2. Clique numa moeda, essência ou runa e depois no item, como no jogo.
3. O painel ao lado mostra o que pode aparecer e a chance de cada modificador.

Nada aqui gasta moedas de verdade.

<img src="imagens/craft.webp" alt="Arco sendo feito na bancada de craft" width="100%">

#### Unções

1. Diga quantas emoções destiladas de cada tipo você tem.
2. A lista mostra os notáveis que dá para colocar no amuleto. Escolha a ordem: mais barata, mais cara, nome ou falta menos.
3. Procure um notável pelo nome para ver a receita e o que falta.
4. No jogo, use as 3 emoções no amuleto na ordem mostrada.

<img src="imagens/tela-uncoes.webp" alt="Tela de unções com as emoções e os notáveis" width="100%">

### Mercado

#### Preços

- Preços do poe.ninja da liga atual, com as categorias num menu à esquerda.
- Marque a estrela para guardar favoritos numa lista só.
- O **conversor** diz quanto vale uma moeda em outra.

<img src="imagens/economia.webp" alt="Preço das moedas da liga" width="100%">

#### Preço em massa

Para saber o que vale vender de um baú inteiro.

1. Aperte <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd> no jogo (ou **Ligar coleta** na tela).
2. Dê <kbd>Ctrl</kbd> + <kbd>C</kbd> em cada item: ele entra na lista e nenhuma janela abre.
3. Volte ao programa e rode o preço de todos de uma vez. Ele respeita os limites do site de trade e separa o que vale vender do que não vale e do que precisa ser visto à mão.

### Guias

Guias e builds do canal, escritos para ler junto com o jogo. Os termos sublinhados explicam o que é cada coisa. Nas builds, você filtra por classe, ascendência e objetivo e vai direto para o vídeo ou a página de quem fez.

<img src="imagens/guias.webp" alt="Guias do canal" width="100%">

### Ajustes

- **Teclas:** troque a tecla de cada função (clique e aperte a tecla nova).
- **Aparência e idioma:** idioma do programa, escala da interface (de 80% a 140%), modo Simples ou Detalhado e as dicas dos termos.
- **Integração com o jogo:** pasta do registro do jogo e título da janela (para GeForce NOW e parecidos).
- **Preços:** a liga, o tipo de anúncio e o que aparece na janela de preço.
- **Diagnóstico:** confere se está tudo funcionando e refaz os primeiros passos.
- **Comportamento:** entre outras opções, a **cópia das suas configurações**, para trocar de computador.
- **Live (OBS):** links para colocar o HUD da campanha e os alarmes na sua live, como fonte *Navegador* do OBS.

<img src="imagens/tela-config.webp" alt="Tela de configurações" width="100%">

## Problemas comuns

O caminho mais rápido é **Ajustes › Diagnóstico**: ele confere o jogo, as teclas, o Path of Building e a internet, e diz o que fazer.

<details>
<summary><b>As janelas do programa não aparecem por cima do jogo</b></summary>

Coloque o Path of Exile 2 em **janela sem bordas** (*Windowed Fullscreen*), em **Opções › Gráficos**. Em tela cheia exclusiva, o Windows não deixa nada aparecer por cima. Se você joga pelo GeForce NOW ou outro streaming, escreva um trecho do título da janela em **Ajustes › Integração com o jogo › Título da janela do jogo**.
</details>

<details>
<summary><b>A campanha não avança sozinha</b></summary>

Confira em **Ajustes › Integração com o jogo** se o registro do jogo (`Client.txt`) foi encontrado. Ele fica na pasta `logs` do jogo (Steam: `steamapps\common\Path of Exile 2\logs`).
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

Em **Minha build › Visão geral**, no quadro **Habilidades da build**, escolha a habilidade principal de dano e marque em **DPS total** as que causam dano. O programa recalcula na hora. Se preferir, faça o mesmo no Path of Building 2 e salve.
</details>

<details>
<summary><b>O programa não acha o Path of Building</b></summary>

Em **Minha build**, clique em **Ajustes do PoB**, na barra da build, depois em **Escolher a pasta do PoB2** e aponte a pasta onde está o `Path of Building-PoE2.exe`.
</details>

<details>
<summary><b>O botão de ir ao esconderijo do vendedor não aparece</b></summary>

Ele só aparece em itens de compra imediata e quando você entrou no site de trade pelo programa: botão **Entrar**, em **Minha build** (à direita das abas).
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

Todos os direitos reservados: o app é gratuito para uso pessoal (inclusive em vídeos e lives), mas o código não pode ser copiado nem reaproveitado em outro programa. As versões publicadas antes disso continuam MIT. Veja [LICENSE](LICENSE) e, para as partes de terceiros, [NOTICE.md](NOTICE.md).

Path of Exile é marca registrada da Grinding Gear Games. Este projeto não é afiliado, endossado nem patrocinado pela Grinding Gear Games.
