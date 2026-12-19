# Novidades

O que mudou em cada versão do Zyraan PoE2 Assist. A mais nova fica no topo.

## 0.2.0 beta 12 (19 de dezembro de 2026)

Price check que entende bem mais modificadores, em inglês e em português. Conferido contra todos os itens únicos do poe.ninja e todos os afixos, essências, runas e implícitos que os itens podem ter.

- **Modificadores com a palavra oposta:** quando o item diz "reduced", "less", "slower" ou "fewer" e o site do trade só conhece "increased", "more", "faster" ou "additional", o Assist busca pelo modificador do site com o sinal trocado. Ex.: **Mamute Enjaulado** ("Melee Skills have 50% reduced Detonation Time"), "Minions Revive 40% slower", "30% slower start of Energy Shield Recharge".
- **Modificadores com número fixo no texto:** "+21 to Spirit while you have at least 200 Dexterity", "1% increased Attack Speed per 10 Dexterity", "+1 to Armour per Strength" e parecidos agora entram na busca.
- **Modificadores de duas linhas:** os que o jogo quebra em duas linhas (Headhunter, The Fallen Formation e outros) são reconhecidos inteiros.
- **Habilidade concedida:** "Grants Skill: Level 11 Bone Blast" de varinhas, cajados, cetros, escudos e amuletos entra na busca (antes ficava como "o site não entendeu 1 linha"). Com o jogo em português, "Concede Habilidade: … nível 11" também.
- **Jogo em português:** modificadores que o site escreve diferente do jogo, ou deixou em inglês, agora são entendidos: eficiência de reserva de espírito, chance de perfurar, espaços de patuá, usos de recarga de granadas e armadilhas, venenos "mais devagar" e o roubo de vida e de mana das runas.
- **Resultado:** linhas de único que o price check não entendia caíram de 247 para 67 (as que sobram são modificadores que o site não deixa buscar, como "No Physical Damage"); afixos e implícitos de itens comuns não entendidos caíram pela metade em inglês.

## 0.2.0 beta 11 (19 de dezembro de 2026)

Primeira versão pública desde a beta 8: traz tudo da beta 9 e da beta 10 (abaixo), mais um app escrito por dentro do zero, a licença nova e várias correções.

- **Licença nova:** a partir desta versão o Zyraan PoE2 Assist é **gratuito para uso pessoal** (inclusive em vídeos e lives), mas **todos os direitos são reservados**: o código, as telas e os dados não podem ser copiados nem reaproveitados em outro programa. As versões até a beta 8 continuam com a licença MIT com que saíram. Detalhes em [LICENSE](LICENSE); os projetos de terceiros que o app usa estão em [NOTICE.md](NOTICE.md).
- **App reescrito por dentro:** todo o código foi escrito de novo, com o mesmo funcionamento. Testado tela por tela contra a versão anterior: mesmo conteúdo, mesmos preços, sem erros.
- **Visual:** ícones novos desenhados para o app (os ícones do jogo continuam os mesmos) e paisagens novas nos cartões da campanha.
- **Textos:** os textos das telas e do guia da campanha foram reescritos, com o mesmo sentido. Alguns rótulos mudaram de nome (ex.: **Ajustes** no lugar de Configurações, **Lembretes** no lugar de Alarmes). As buscas prontas do regex ganharam nomes novos (**Botas rápidas**, **Mais vida**…); as que você já tem salvas são renomeadas sozinhas, sem perder nada.
- **Nomes do jogo em português:** a tabela de tradução agora sai direto das listas oficiais do trade, com bases antigas (Manto Dourado, Placas Douradas, Punhos de Pedra…) incluídas.
- **Correções:**
  - **Filtro de loot:** uma linha com um espaço especial (comum ao colar texto da internet) travava o app inteiro.
  - **Macros de chat:** o que você tinha copiado volta para a área de transferência depois da mensagem.
  - **Price check:** a cópia do item não fica mais travada depois de um erro; os requisitos na prévia do anúncio aparecem em português (Nível, For, Des, Int); a marca de anúncio vendido aparece em vermelho; com o site de trade fora do ar aparece "Sem conexão", não um erro técnico.
  - **Procurar upgrade:** não falha mais com amuleto ungido quando o anúncio não tem a mesma unção; o link "anúncio exato" não mistura mais dados de outro anúncio.
  - **Regex:** a busca pronta **Níveis de feitiço** em português caiu de 337 para 99 caracteres (o jogo aceita só 250 e cortava); as cópias salvas são atualizadas sozinhas. Armadilhas agora marcam opções no construtor de vendedor, e os ícones do F6 e dos favoritos ficaram iguais.
  - **Bancada de craft:** o nome do item aparece na cor da raridade (antes ficava sempre cinza).
  - **Campanha:** o cronômetro inicia mesmo com o arquivo salvo danificado e não perde tempo se o relógio do PC voltar; pausar uma run terminada não faz mais nada; a busca de recompensas acha a recompensa certa.
  - **Economia, Guias, Coleção, Diário de trocas e Unções:** dados salvos danificados não quebram mais a tela; o botão de atualizar preços não fica travado depois de um erro; a coleção não mostra mais "NaN".
  - **Perfis de mapa** com nome vazio não dão mais erro ao apagar; **OBS**, janelas que reabrem rápido e o redimensionar dos overlays ficaram mais firmes.

## 0.2.0 beta 10 (18 de dezembro de 2026)

Versão de qualidade: a Minha build passa a apontar o que está errado na sua build e onde corrigir, o Onde gastar monta um plano de compras para um orçamento total, e várias contas de preço, lote e farm ficaram mais honestas. Também mais proteção no app.

- **Minha build › Prioridades de ajuste (novo):** o Path of Building lê a build carregada e lista os problemas do mais grave ao menos grave, cada um com o número atual, o alvo e se é medida do PoB ou referência do Assist:
  - resistências abaixo do máximo, caos negativo, atributo faltando para um item ou gema, Espírito/mana/vida reservados além do total, custo que a build não consegue pagar, mana ou vida que acabam em uso contínuo e chance de acerto baixa (só para ataques);
  - uma linha diz o que foi analisado e o que não foi (e por quê): "sem problema" nunca quer dizer "não olhado".
- **Buscar solução (novo):** em cada falta de resistência ou atributo, o PoB calcula quanto um item novo precisa trazer em cada peça (já contando o que a peça atual dá) e mostra as mais fáceis. **Buscar** abre a busca de upgrades nessa peça pedindo exatamente esse mínimo; cada anúncio diz se **Resolve** ou é **Parcial**.
  - **Dividir entre duas peças:** quando a falta é grande, a sugestão de fechar metade em cada uma (ex.: Anel 1 trazendo 26% e Anel 2 trazendo 26%), com um botão para cada parte.
  - **Ou com passivas:** as passivas que trazem aquela resistência ou atributo, quantos pontos custam e se fecham a falta, sem comprar nada.
- **Sem comprar nada (novo):** dois botões no fim das Prioridades, calculados no PoB por cima da build (nada muda nela):
  - **Passivas que mais rendem:** os caminhos da árvore (até 8 pontos) que mais melhoram a build por ponto, com DPS e EHP;
  - **Quanto cada suporte soma:** cada gema de suporte da habilidade principal desligada e religada, com quanto do DPS ela soma.
- **Onde gastar com orçamento total (novo):** escolha **Total** e diga quanto quer gastar ao todo. O Assist monta um **plano de compras** que cabe no valor, testado no PoB com as peças juntas (não soma ganhos de cada uma), com a ordem de compra, o gasto, a sobra e o resultado de tudo junto. Compras que só valem em par (um anel forte que tira resistência + botas que repõem) aparecem marcadas **junto**. Usa só os anúncios que você já pesquisou: nenhuma busca nova no trade.
- **Busca de upgrades mais confiável:**
  - o item é avaliado **como vendido**; o cenário "com as suas runas" aparece à parte, avisando que elas não estão no preço;
  - o que o PoB não calculou aparece como "?", nunca como 0; item sem preço não entra no "ganho por Divine";
  - nada que deixe atributo faltando ou Espírito/mana/vida negativos é recomendado;
  - a lista mostra o que a busca mudou sozinha (sem login, menos modificadores…) e "Ver os anúncios desta busca" abre exatamente a busca que rodou;
  - com o limite do site, não dispara mais uma segunda busca.
- **Preço em massa:** item sem preço (nenhum parecido à venda, nada no poe.ninja) vai para **Revisar à mão**, não mais para "Não vale". Único que o poe.ninja não tem na mesma base aparece com confiança baixa e o aviso.
- **Price check de único:** a busca por rolls **Altos** não pega mais o pior roll em faixas curtas (ex.: 2–3 pede 3), e a nota do seu item usa as mesmas faixas da busca. "Outra base" quando o preço do poe.ninja é de outra base.
- **Farm:** o lucro "sem o item mais caro" só desconta o item se ele foi vendido (a sessão pergunta); o resumo avisa quando junta ligas, patches ou montagens diferentes; trocar a moeda sem cotação não transforma mais 10 ex em 10 div.
- **Conselheiro de craft pausado:** sai do menu e do Caps Lock enquanto é revisado. A bancada de craft continua normal; nada salvo foi apagado.
- **Relatar problema:** o relato não vai mais direto para o Discord. Ele é copiado, o Discord abre para você colar e uma cópia fica salva na pasta do app. O registro técnico vem desmarcado e passa por uma limpeza maior (contas, e-mails, endereços, pastas).
- **Segurança:**
  - só as telas do próprio app conversam com o programa;
  - links para sites fora da lista conhecida (jogo, trade, poe.ninja, poe2db, YouTube, Twitch, GitHub…) perguntam antes de abrir;
  - o atualizador só roda o instalador das releases do Assist no GitHub, com tamanho e SHA-256 conferidos;
  - os dados do jogo baixados são conferidos no formato, e a versão anterior fica guardada como reserva;
  - a área de transferência só é lida logo depois de um atalho do app.
- **Telas que aproveitam a janela:**
  - em tela cheia, as telas usam toda a largura (antes sobrava uma faixa vazia à direita);
  - a **Minha build** não tem mais caixinhas rolando dentro de cada cartão: a página rola inteira, o inventário fica à vista enquanto você desce e, em tela larga, a Visão geral vira três colunas (itens | prioridades, builds e evolução | habilidades); em janela estreita, uma coluna só;
  - a **Campanha** ocupa a altura da janela (a lista do ato mostra mais etapas) e a **Bancada de craft** não espreme as listas numa janela baixa;
  - **divisórias arrastáveis** entre as colunas da Visão geral, Procurar upgrade, Onde gastar, Testar item, Bancada de craft e Campanha: arraste para deixar cada bloco do tamanho que quiser; fica salvo, e dois cliques na divisória voltam ao padrão.
- **Correções:** preços do Craft na liga escolhida (não sempre a sugerida); idioma inválido nas configurações não mostra mais textos crus no menu.

## 0.2.0 beta 9 (17 de dezembro de 2026)

Farm, price check em massa, conselheiro de craft, preço de itens únicos pelos rolls, itens únicos na Economia e a busca de upgrades sem perder resistência nem atributo.

- **Farm (novo):** 24 estratégias de farm da 1.0, do básico ao especializado (Abismo, Expedição, Fenda, Ritual, Delírio, Templo, chefes, provas e mais), cada uma com a arte do jogo do que ela rende:
  - filtros por nível, mecânica, capital inicial, tipo de loot e força da build, busca em português ou inglês, e "Somente verificadas";
  - em cada estratégia: pré-requisitos, setup do mapa, tábuas por variante, Atlas (nós, escolhas e o mestre Doryani, Hilda ou Jado), passo a passo para marcar, loot e venda, erros comuns e as fontes com data;
  - **Copiar regex** de Waystones e de tábuas no idioma do jogo, montado pelo próprio app (e pode já excluir os seus mods perigosos);
  - cada estratégia mostra o patch, a data da última revisão e se está funcionando; as estratégias são atualizadas pela pasta de dados, sem precisar de versão nova.
  - **Custo e lucro:** a calculadora de custo por mapa (Waystone, tábuas divididas pelos usos, entrada e outros) em exalted, chaos ou divine, com a cotação do poe.ninja, e o registro das suas sessões, com lucro por mapa, por hora e sem o item mais caro. Fica guardado só no seu computador.
- **Price check em massa (novo):** ligue a coleta com **Ctrl+Shift+C**, dê Ctrl+C nos itens do baú (nenhuma janela abre enquanto coleta; um selo no topo do jogo conta os itens) e rode o price check de todos de uma vez, na tela **Preço em massa**:
  - cada item é lido como no price check normal; únicos e moedas usam o poe.ninja, e raros, mágicos, tábuas e waystones fazem uma busca no site cada, numa fila que respeita o limite do site;
  - **Pausar**, **Cancelar** e **Continuar os que faltam**, com o tempo restante, e os resultados aparecendo conforme chegam;
  - três grupos: **Vale vender** (preço, anúncios e confiança), **Não vale** (com o motivo) e **Possível craft** (tiers altos e espaço livre), com **Ver estratégias** que abre o conselheiro;
  - as listas ficam salvas, com nome, e o mínimo para valer vender fica em **Configurações › Preço** (padrão 5 ex).
- **Conselheiro de craft (novo):** cole um item, ou use a aba **Craft** da janela do Caps Lock, e veja como craftar:
  - diagnóstico com o tier de cada modificador, prefixos e sufixos livres e o que está fraturado ou profanado;
  - três objetivos: **Eu escolho** (marque os modificadores que quer), **Para a build** (pelo ganho na sua build do Path of Building) e **Para venda**;
  - estratégias em **Barato**, **Médio** e **Avançado**, cada uma com os passos, os materiais com o preço de hoje, a chance de dar certo (simulada com os pesos do PoE2DB) e o custo médio e em 9 de 10 casos;
  - **Vender como está** quando craftar não compensa, e **Testar na bancada**, que abre o item na bancada com o primeiro material na mão.
- **Price check de item único (novo):**
  - **nota dos rolls:** um selo como "Rolls: 53% · médios" mostra onde cada modificador do seu item caiu dentro da faixa dele;
  - **média do mercado:** o preço do poe.ninja para aquele único (e aquela base) e quantos anúncios ele tem. Sempre aparece um número, mesmo quando a busca não acha nada;
  - **Buscar com rolls:** botões **Como o meu**, **Mínimos**, **Médios** e **Máximos** refazem a busca pedindo os modificadores a partir do começo, do meio ou do alto da faixa;
  - **Estimar por rolls:** três buscas no trade mostram o preço de rolls baixos, médios e altos e marcam em qual faixa o seu item está. Corrupção, runas e o que vem delas não entram nessa conta, para um item corrompido não procurar só ele mesmo;
  - quando ninguém vende um igual ao seu, uma dica sugere **Mínimos** ou a estimativa.
- **Economia › Itens únicos (novo):** armas, armaduras, acessórios, frascos, patuás, joias e tábuas únicas, com preço em divine e exalted, gráfico e variação da semana, número de anúncios e a base (o mesmo único em duas bases aparece com os dois preços). Com poucos anúncios o preço vem marcado como referência. No detalhe: nível, base e os modificadores em português com a faixa de cada um. A busca da Economia também procura nos únicos.
- **Minha build › Manter resistências e atributos (novo, ligado por padrão):**
  - a busca de upgrades pede ao site o mínimo de resistência e de atributo que o item novo precisa ter para nada baixar, **contando o que você tem acima do limite** (com 100% de fogo e limite de 75%, o espaço pode perder até 25 sem mudar nada no jogo);
  - em armaduras e armas, só vêm bases cujo **requisito de Força, Destreza e Inteligência** a sua build alcança;
  - cada item mostra as resistências antes → depois e os atributos que faltariam; os que baixam algo ganham um ⚠ e vão para o fim da lista;
  - o mesmo quadro ⚠ aparece na janela do Caps Lock e em **Testar item** quando o item baixa uma resistência ou deixa faltar atributo;
  - a caixa **Manter resistências** fica no Procurar upgrade e no Onde gastar, e em **Configurações › Preço** (com a opção de contar a resistência a caos, desligada por padrão). Quando o mínimo deixa poucos anúncios, um aviso sugere desmarcar.
- **Minha build › Dano da build (novo):** de onde vem o dano (acerto, sangramento, veneno, incêndio, dano contínuo, Impale) e os tipos do acerto. Em builds de sangramento ou veneno dá para a busca de upgrades valorizar só esse dano.
- **Onde gastar:** um aviso mostra quando o "Geral" usa pesos diferentes do padrão, com o botão **Voltar ao padrão**; e o atributo que já faltava antes da troca aparece como "Já faltavam".
- **Botas sempre com velocidade de movimento:** a busca de upgrade de botas pede velocidade de movimento. Dá para desligar em **Configurações › Preço**.
- **Conjuntos de armas com nome do jogo:** a janela do Caps Lock e a Minha build mostram **Conjunto de armas 1 · Arma 1**, **Conjunto de armas 2 · Arma 1** e assim por diante, no lugar de "Arma 1 (troca)". O conjunto de armas 3 da 1.0 (Path of Building 0.26) também é reconhecido.
- **Preços abaixo de 1 divine:** os anúncios mostram também o valor aproximado em exalted (ou chaos).
- **Correções:**
  - **Ctrl+D não perde mais a cópia do item** quando o Ctrl é solto rápido (antes o jogo recebia só Alt+C e não copiava);
  - **escudos no price check:** Tower Shield, Targe e Crest Shield buscam cada um na sua categoria do site;
  - **item azul no price check:** compara com itens mágicos da mesma base, com os modificadores dele marcados;
  - **Waystone:** o tier volta a entrar na busca, e Waystone com 7 ou 8 modificadores compara com outras com pelo menos o mesmo número;
  - **item não identificado da 1.0** ("Tier 2"): reconhecido, também em português, e comparado só com não identificados da mesma base e tier;
  - **crítico em arma e "more Spell Damage"** buscam o modificador certo de cada tipo de arma;
  - **Craft:** escudos da 1.0 (Tower Shields, Targes e Crest Shields) de volta ao simulador, e armas de armadilha com todos os modificadores novos;
  - **monitor em pé ou tela pequena:** a janela não escapa mais para o outro monitor e cabe em telas a partir de 960×600;
  - **Minha build:** a busca de patuá dá uma mensagem em português, o Onde gastar não volta mais vazio quando há anúncios, o veredito de arma do conjunto 2 usa o mesmo dano do cartão, e os espaços novos do Path of Building 0.26 (Anel 3, Braço, Perna, Moeda de Prospero) aparecem com nome em português;
  - **1.0c:** os 10 mapas novos no Atlas e os nomes novos (Sanguar Resin, Thread e Oil) no jogo em inglês;
  - imagens da Economia e do Craft voltaram a carregar depois da mudança do poe.ninja.

## 0.2.0 beta 8 (17 de dezembro de 2026)

A tela **Minha build** ganhou um layout novo, mais compacto, e a busca de upgrades passou a dar os mesmos números do Path of Building.

- **Minha build, layout novo:**
  - **barra da build** no topo de todas as abas: retrato, nome, DPS, vida efetiva, vida, escudo de energia, **Contra**, **Trocar build** e **Ajustes do PoB**;
  - **quatro abas numa linha só:** **Visão geral**, **Procurar upgrade**, **Onde gastar** e **Testar item**, com o botão **Entrar** do site de trade à direita;
  - **Visão geral:** itens equipados à esquerda; habilidades, Minhas builds e Evolução da build à direita, tudo numa tela sem rolar;
  - **Procurar upgrade:** filtros numa linha e três colunas (os espaços, a lista de resultados e o item escolhido ao lado do equipado). A busca fica guardada por espaço (o número ao lado do espaço mostra quantos upgrades achou) e continua lá ao trocar de aba;
  - **Onde gastar:** tabela com o melhor upgrade de cada espaço e, ao lado, o item da linha clicada com até 3 opções e os botões;
  - **Testar item:** cole o item à esquerda e veja à direita o item testado ao lado do equipado, com DPS e vida efetiva antes → depois;
  - **Importar build** e **Ajustes do PoB** abrem numa janela por cima da tela; Esc fecha.
- **Runas no cálculo, como no Path of Building:** a busca de upgrades coloca as runas (e a unção, no amuleto) do item que você usa no item do trade antes de calcular, como o PoB faz. Antes o mesmo item podia dar números bem diferentes no Assist e no PoB. No detalhe aparece **"Com as suas runas de …"** e, embaixo, o resultado **como vendido**; na lista, um ◆ marca os itens que receberam as runas. Só recebe as runas o item que tem encaixes. **Equipei este item** e **Copiar item** continuam usando o item como vendido.
- **Prioridades com prefixos, sufixos e faixa de valor:**
  - caixa de busca que filtra os modificadores a cada letra (várias palavras, sem acento, em português ou inglês);
  - a lista vem separada em **Prefixos**, **Sufixos** e **Outros** (implícitos, corrompidos e somas), com quanto cada modificador rola naquele tipo de item;
  - cada modificador escolhido tem **de [mín] até [máx]**: dá para pedir "a partir de 2" ou "de 2 até 4". Em **Obrigatório** e **Evitar** a faixa vai direto para a busca do site; em Baixa, Média e Alta o item só ganha os pontos quando o valor está na faixa.
- **"?" com a explicação:** títulos como **Escolhidos**, **O que conta como melhor** e **Testar item** têm um "?" pequeno; passe o mouse para ler a explicação, sem texto ocupando a tela.
- **Escala da interface que funciona de verdade:** em **Configurações › Aparência › Escala da interface**, o valor agora muda tudo (textos, botões e painéis). O padrão ficou cerca de 15% menor, cabendo mais coisa sem rolar, e a faixa vai de 80% a 140%. Quem estava no padrão antigo passa para o novo sozinho; quem tinha escolhido outro valor fica como estava.
- **F7 abre o Assist por cima do jogo** e **F7 de novo** volta ao jogo. Funciona só com o jogo em foco e pode ser trocado em **Configurações › Atalhos**. Segurar Esc continua funcionando.

## 0.2.0 beta 7 (13 de dezembro de 2026)

A tela **Minha build** foi refeita: uma aba para a sua build e outra só para upgrades.

- **Aba Build (nova):**
  - **o personagem:** retrato da ascendência (ou da classe), nome da build, classe, nível e habilidade principal;
  - **os números:** DPS, vida efetiva, vida e escudo de energia, com o **Contra** (inimigo da build, de mapa ou chefe) ao lado. **Resistências** (fogo, frio, raio e caos) são novidade;
  - **itens equipados no formato do inventário do jogo:** cada item no tamanho que ocupa no jogo, com a imagem e a cor da raridade, mais frascos e patuás embaixo. Os nomes ficam numa lista ao lado. Passe o mouse num item para ver o **cartão dele, como no jogo**, com os modificadores em português; clique para procurar um upgrade para aquele espaço;
  - **habilidades da build:** escolha a **habilidade principal** e marque quais contam no **DPS total** (o "Include in Full DPS" do Path of Building). Cada habilidade mostra o nível e a qualidade da gema e as **gemas de suporte** ligadas nela. O programa recalcula na hora, e a busca de upgrades passa a valer para essas habilidades. A mudança vai para a cópia "(Assist)" da build; **Levar para o PoB** grava no Path of Building;
  - **Minhas builds:** todas as builds numa lista, com classe, nível, habilidade e origem (PoB, importada ou cópia do Assist). **Usar**, **Esconder** (some da lista sem apagar nada do PoB) e **Apagar** (só as importadas e as cópias do Assist; vão para a lixeira do Windows). **Importar build** fica aqui;
  - **Evolução da build (novo):** o programa guarda o DPS, a vida efetiva, a vida e o nível sempre que a build muda (reimportar no PoB, equipar um item, trocar a habilidade) e mostra um gráfico ao longo da liga, com quanto subiu desde o começo. Passe o mouse para ver cada registro; dá para ver tudo em tabela;
  - **Path of Building:** pasta, versão, betas, comparar no jogo, reimportar e atualizar num quadro só.
- **Aba Upgrades:** tudo de upgrade num lugar só, com uma faixa da build no topo e três partes:
  - **Procurar no trade:** os espaços da build numa faixa em cima, a busca com **Busca** e **Prioridades**, e o quadro **Equipado agora**, com o item que você usa naquele espaço e os modificadores dele;
  - **Onde gastar (novo):** o programa procura o melhor upgrade de **todos os espaços de uma vez** (armas, armaduras e joias; frascos e patuás se você marcar) dentro do orçamento, testa cada um na sua build e monta um ranking de **qual peça trocar primeiro**, por ganho por divine ou por maior ganho. Usa as prioridades e a defesa da base de cada espaço. Em **Detalhes** cada espaço mostra até 3 opções com o cartão do item, o ganho de DPS e vida efetiva, e os botões **Comprar**, **Ir até o hideout** e **Equipei este item**; passar o mouse no nome mostra o item. A pesquisa fica guardada ao trocar de aba ou de tela, até você fazer outra ou clicar em **Limpar pesquisa**. Leva cerca de meio minuto, porque o site de trade aceita poucas buscas por minuto;
  - **Testar um item:** cole um item e veja o que ele muda.
- **Modificadores da 1.0 na busca de upgrades:** 27 modificadores que existem na 1.0, mas o Path of Building ainda não procurava, entram na busca. Por exemplo:
  - nas armas de armadilha: **limite de armadilhas**, **recarga ao arremessar armadilhas**, nível de habilidades de armadilha, Destreza e Inteligência;
  - nos cintos: **frascos ganham cargas por segundo**;
  - em varinhas e cajados: magnitude de maldições, efeito de exposição, definhamento e decomposição;
  - em maças, espadas e talismãs: **fúria máxima** e Glória.

  O que o Path of Building não sabe calcular não pesa na busca.
- **Janela do item › Reforja: Forgemark e Bloodvial (novo):** num item raro, mostra os materiais da bancada de reforja que servem nele (Forgemark comum, maior e perfeito; melhoria de tier; Bloodvial) e, com a sua build escolhida, **quanto cada modificador vale** — o que a build perde se ele sair. Os que não fazem diferença aparecem como **trocar** (e "ou Bloodvial" quando são sufixo); os que carregam a build e ainda podem melhorar, como **subir tier**. Avisa que tudo precisa ser marcado de uma vez, porque o item reforjado não volta à bancada.
- **Janela do item: arrastar e fixar:** arraste a janela pela barra de cima para pôr onde quiser. O **alfinete** fixa a janela: ela não fecha ao tirar o mouse, só pelo × ou Esc, e o próximo item copiado aparece no mesmo lugar, bom para comparar com calma. Se você sair do jogo, ela some e volta junto com ele.
- **Janela do item com os dados da 1.0:** os tiers de cada modificador e o que ainda pode vir no item foram atualizados para a 1.0, e as **armas de armadilha** ganharam essa lista.
- **Correções:**
  - a lista de espaços da busca segue a ordem do jogo (armas, armaduras, joias, frascos e patuás);
  - **modificadores em português:** os que faltavam na tradução (como **+ nível de todas as habilidades de armadilha**, **limite de armadilhas** e **Concede Habilidade**) agora aparecem em português nos itens da busca de upgrades e no quadro Equipado agora;
  - alguns modificadores de dano adicionado apareciam com o número errado em português ("Adiciona de 1 a 2" num item com 2 a 20).

## 0.2.0 beta 6 (12 de dezembro de 2026)

- **Minha build › Upgrades no trade › Defesa da base:** no elmo, no peitoral, nas luvas e nas botas, marque as defesas que a sua build usa (**Armadura**, **Evasão**, **Escudo de Energia**). A busca traz só bases com essas defesas e nenhuma outra: com Evasão + Escudo de Energia, por exemplo, vêm só peças Evasão/Escudo de Energia, sem armaduras e sem robes só de Escudo de Energia. Nada marcado = qualquer base, como antes. O programa mostra a defesa do item que você usa e guarda a escolha de cada build. As contas do Path of Building passam a usar uma base com as defesas marcadas, então os modificadores dessas defesas valem o certo na busca.
- **Minha build › Upgrades no trade, nova organização:** os espaços da build ficam numa lista à esquerda (com o item que você usa) e a busca tem duas abas: **Busca** (quanto gastar, anúncios, quantidade, defesa e nível) e **Prioridades**.
- **Prioridade dos modificadores:** na aba Prioridades, escolha os modificadores que você quer naquele espaço e deslize de **Evitar** até **Obrigatório**. Baixa, Média e Alta pesam na busca e dão pontos (★) na lista, mesmo para o que não muda o dano nem a vida no Path of Building (como velocidade de movimento nas botas); Obrigatório só traz itens com ele e Evitar tira os que têm. Cada espaço guarda as suas prioridades. Os pesos de dano, vida efetiva e outros números viraram controles deslizantes.
- **Correções:**
  - os botões **Comprar** e **Abrir a busca completa no navegador** davam "Failed to load search state" no site de trade, que mudou o formato dos links na 1.0. A busca completa também abria na liga Standard;
  - amuletos com **+ nível de todas as habilidades de armadilha** (e armas de armadilha com esse modificador) agora entram na busca de upgrades: o Path of Building ainda não lista esse modificador para eles.

## 0.2.0 beta 5 (12 de dezembro de 2026)

Correções da 1.0.

- **Itens com nome novo da 1.0:** a GGG renomeou e criou bases de itens na 1.0 (por exemplo, Plated Raiment virou **Scholar's Raiment**). O Path of Building 0.25 ainda tem os nomes antigos, e a janela do item mostrava "O PoB não reconheceu esse item". Agora o programa conhece as bases da 1.0 e compara esses itens com a sua build. O seu Path of Building não é alterado.
- **Minha build › Upgrades no trade:**
  - o botão de comprar abria só a página da liga no site de trade, sem a busca. Agora abre a busca com o item certo, e o link da busca completa também voltou a funcionar;
  - **ir ao hideout de novo:** depois de ir ao hideout de um vendedor, o botão ficava apagado. Agora dá para ir de novo quantas vezes precisar (o programa pede um código novo ao site, como o próprio site faz). Se o item já foi vendido, aparece o aviso.
- **Preços:** o mesmo vale para o botão de ir ao hideout na checagem de preço.

## 0.2.0 beta 4 (11 de dezembro de 2026)

Atualização para a versão 1.0 do Path of Exile 2.

- **Campanha:** os **Atos 5 e 6** entram no guia, no HUD e no cronômetro. São 18 etapas no Ato 5 (Oriath, do Oriath Harbour ao Lumerius) e 8 no Ato 6 (os sonhos e The Beast), até The Ziggurat Refuge, onde começa o endgame.
- **Campanha › Bônus permanentes:** os novos dos Atos 5 e 6 entram na lista:
  - +5% de vida (Mysterious Vial, nas Cisterns);
  - +40 de Spirit (Gemcrust Skull, na Blighted Crypt);
  - 2 livros de +2 pontos no Ato 5 (Thrax e Armando);
  - 2 livros de +2 pontos no Ato 6 (Oriana e The Beast).
- **Escudos da 1.0:** Tower Shields, Crest Shields e Targes aparecem na comparação com a sua build e têm os nomes em português (Escudos Torreões, Escudos-brasão, Tarjas), também nas buscas do vendedor. No preço, Crest Shields e Targes são buscados pelo nome da base, porque o site de trade ainda não tem categoria para eles.
- **Preços:** armas de armadilha (Traps) passam a ter checagem de preço.

## 0.2.0 beta 3 (11 de dezembro de 2026)

Armas de armadilha na sua build: comparar e buscar upgrades.

- **Minha build › comparar itens:** a janela do item no jogo agora compara **armas de armadilha (Traps)** com a sua build, como já fazia com adagas, arcos e as outras armas. Para isso o seu Path of Building precisa reconhecer armas de armadilha: o PoB 0.25 ainda não reconhece, e nesse caso a comparação não aparece. Quando o PoB passar a reconhecer, ela aparece sozinha, sem precisar atualizar o programa de novo.
- **Minha build › Upgrades no trade:** dá para buscar upgrade da **arma de armadilha (Trap)**. A busca procura só armadilhas no site de trade e usa os modificadores de arma de duas mãos à distância, porque o Path of Building ainda não tem a lista completa dos modificadores de armadilha.
- **Minha build:** as armas do **outro jogo de armas** (o da troca, tecla X no jogo) também aparecem na lista, como **Arma 1 (troca)** e **Arma 2 (troca)**. Os números delas são calculados com esse jogo de armas em uso. Se nada no seu PoB usa aquelas armas, a busca avisa que não há o que procurar.
- **Preços:** o aviso para ir até o hideout do vendedor agora indica o lugar certo para entrar no site de trade (botão **Entrar** em Minha build › Upgrades no trade).

## 0.2.0 beta 2 (10 de dezembro de 2026)

Visual novo, idioma do jogo em tudo e a sua build atualizada sem sair do programa.

- **Visual novo:** o programa inteiro foi redesenhado e o menu agora segue o momento do jogo: **Jogar** (Campanha, Filtro de loot, Buscas), **Minha build** (Minha build, Unções), **Craft e mercado** (Bancada de craft, Preços), **Aprender** (Guias) e **Atalhos no jogo** (Macros e alarmes). Aperte **Ctrl+K** para achar qualquer tela ou função.
- **Idioma do jogo:** na primeira vez, o programa pergunta se você joga em português ou inglês, e o botão **Jogo: PT/EN** no topo troca quando quiser. Vale para o item copiado, os nomes e as buscas (regex): as buscas prontas funcionam nos dois idiomas.
- **Filtro de loot › Aparência (novo):** mude a cor, o tamanho e o som de cada grupo de itens do filtro. Dá para ouvir o som antes, usar um som seu e ver quais itens fazem parte de cada grupo, com o ícone.
- **Ir até o hideout do vendedor:** nos preços e nos upgrades, itens de compra imediata têm um botão que leva você direto ao esconderijo de quem está vendendo. Para isso, entre no site de trade no botão Entrar de Minha build › Upgrades no trade (o login é na página oficial da GGG).
- **Minha build** (antes "Path of Building"):
  - **Equipei este item:** na janela do item no jogo e em Testar item, avise que trocou de item e a build é atualizada. As mudanças vão para uma cópia "(Assist)" da build; a sua build original não é alterada, e um botão leva as mudanças para o Path of Building quando você quiser;
  - **Reimportar no PoB:** abre o Path of Building; reimporte o personagem lá, salve, e o programa se atualiza sozinho;
  - **Upgrades no trade:** a opção **Só itens que meu personagem já usa** (ligada) busca só itens do nível da sua build ou menor;
  - **Atualizar o PoB:** a tela mostra a versão do seu Path of Building e avisa quando sai uma nova. Um clique e o PoB se atualiza sozinho; o programa passa a usar o PoB novo na hora, sem reabrir. Com **Usar as betas do PoB** (ligado), você recebe antes as classes, a árvore e os itens novos da liga;
  - **Testar item** aceita item copiado do jogo em português;
  - a lista de builds mostra a ascendência e o nível de cada uma, e ao colar um código do PoB ou link do pobb.in você vê a classe, o nível e a habilidade principal antes de importar;
  - os itens dos upgrades mostram o nível requerido;
  - a tela cabe numa rolagem só.
- **Janela do item (Ctrl+D):** mesmo visual da janela de preço e um canto para aumentar ou diminuir. Cada janela por cima do jogo guarda o próprio tamanho.
- **HUD da campanha:** cresce para baixo sem sair da tela, o visual Faixa pode ser arrastado e some mais rápido ao trocar de janela. Em Configurações, cada visual tem uma prévia.
- **Preços:** as categorias ficam num menu à esquerda. **Unções:** escolha a ordem da lista. **Guias:** as capas voltaram.
- **Notas e Registro de trocas** saíram do menu.
- **Correções:** funciona com o Path of Building 0.24 (comparar itens e Equipei davam erro depois de atualizar o PoB); item mágico em português com apóstrofo no nome (como "Traje do Macumbeiro") agora é reconhecido pelo Path of Building.

## 0.2.0 beta 1 (7 de dezembro de 2026)

**Versão de teste (beta).** Esta versão traz muita coisa nova e ainda pode ter bugs. Se algo der errado, use **Relatar problema**, no menu.

- **Path of Building (novo):** o programa usa o Path of Building 2 que você tem instalado. Escolha a sua build e:
  - no jogo, ao copiar um item, a janela mostra se ele é **Melhor, Pior ou Troca** para a sua build, com o dano e a vida efetiva;
  - **Upgrades no trade:** procura itens à venda dentro do quanto você quer gastar e testa cada um na sua build, do melhor para o pior. O item aparece como no jogo, com o botão **Comprar**;
  - **Mais filtros:** o que conta como melhor, modificadores exigidos ou bloqueados, nível máximo;
  - **Entrar no site de trade** pelo programa, para uma busca mais completa;
  - **Contra:** contas com o inimigo da build, de um mapa ou de um chefe;
  - **Testar item:** cole qualquer item para ver o que ele muda.
- **Janela do item:** tier de cada modificador, quão bom saiu o valor, o que ainda pode vir no item, o que o modificador profanado pode virar e o que cada essência coloca em cada tipo de item.
- **Unções (novo):** diga quais emoções você tem e veja o que dá para colocar no amuleto, com o preço.
- **HUD da campanha:** três visuais para escolher (Completo, Compacto e Faixa).
- **Termos do jogo explicados:** palavras como vida efetiva e escudo de energia ficam sublinhadas; passe o mouse para ver o que são.
- **Como usar:** botão novo na barra de cima, com o passo a passo e imagens de cada tela.
- **Simples ou Detalhado:** em Configurações › Aparência, escolha quanta informação aparece.
- **Macros de chat:** escreva **@last** para responder a quem te sussurrou por último.
- **Comparar itens** saiu do menu: agora isso é feito na tela Path of Building.
- **Visual:** efeitos de luz em painéis, botões e menu, e correção do quadro "Apoie o projeto".

## 0.1.3 (6 de dezembro de 2026)

Agora dá para relatar problemas direto do programa.

- **Relatar problema:** um botão novo no menu, embaixo de Configurações. Você conta o que aconteceu, pode colar um print com Ctrl+V e o relato chega direto no Discord do Zyraan. Também serve para mandar sugestões.
- **Filtro de loot:** o aviso de versão nova do filtro fica mais confiável e o programa não reinstala o filtro sem necessidade.
- **Discord:** o convite do servidor foi trocado por um link novo que funciona.

## 0.1.2 (4 de dezembro de 2026)

Correções para as primeiras horas da liga nova.

- **Preços da liga nova:** os valores em Divine ficam certos mesmo quando o poe.ninja usa outra moeda como base.
- **Primeiras horas da liga:** sem cotação ainda, o preço aparece na moeda em que os itens estão à venda.
- **Itens novos:** o programa passa a reconhecer itens e atributos novos em cerca de 1 hora, sem reabrir.
- **Jogo em português:** a tradução dos itens não se perde mais quando uma liga começa.
- **Economia:** continua funcionando mesmo com o site de trocas fora do ar.
- **Craft e buscas:** recebem correções com o programa aberto.
- **Campanha:** um personagem novo já começa no nível 1 na janela do jogo.

## 0.1.1 (4 de dezembro de 2026)

Preparação para o lançamento da 1.0 do jogo.

- **Atos 5 e 6:** o cronômetro continua contando e a janela da campanha avisa quando o guia do ato ainda não saiu. Antes, o programa achava que a campanha acabava no Ato 4.
- **Novidades sem reinstalar:** guia da campanha, nomes, craft e buscas agora se atualizam sozinhos, com o programa aberto.
- **Liga nova:** o preço escolhe a liga certa já nas primeiras horas, e a lista de ligas se atualiza sem reabrir o programa.

## 0.1.0 (4 de dezembro de 2026)

Primeira versão pública.

- **Campanha:** guia dos Atos 1 a 4 que avança sozinho, lista de recompensas permanentes e cronômetro. Nomes oficiais em português ou inglês.
- **Preço dos itens:** consulta no site oficial de trocas com uma tecla.
- **Comparador:** mostra o que você ganha e perde ao trocar de item.
- **Bancada de craft:** teste orbes, essências e runas sem gastar nada.
- **Filtro de loot:** instala e atualiza o filtro do NeverSink.
- **Economia:** cotação das moedas da liga e conversor.
- **Regex, macros de chat, alarmes, notas e registro de trocas.**
- **Guias do canal** e os vídeos mais recentes na tela inicial.
- **Atualização com um clique:** um botão avisa quando sai uma versão nova.

Os Atos 5 e 6 entram no guia depois do lançamento da 1.0 do jogo.
