# EDGY Nations — World Domination

Alpha 0.4 — Campaigns. Jogo de conquista mundial por turnos inspirado no RISK clássico, com identidade visual própria. Sem dependências externas; abrir index.html num browser moderno.

## Jogar

Menu principal com partida rápida, continuar, nova partida e instruções. Escolher 2–6 jogadores (um humano, restantes IA), uma de seis cores, dificuldade fácil/normal/difícil e domínio mundial ou missão secreta solo. Gravação automática no dispositivo; partidas da versão anterior são migradas para cartas individuais.

- 42 territórios em seis continentes, 83 ligações. Contornos Natural Earth (domínio público), agrupados em regiões de jogo e simplificados; não é cartografia de fronteiras políticas exata.
- Distribuição aleatória inicial de territórios e tropas; modo de dois jogadores simplificado, sem exército neutro.
- Reforços: máximo entre 3 e número de territórios dividido por 3 (arredondado para baixo), acrescido dos bónus continentais (5, 2, 5, 3, 7, 2).
- Fases: reforços, ataque e fortificação. Dados até 3 contra 2, defesa vence empates. Ataque total opcional. Transferência mínima após conquista e escolha de tropas adicionais.
- Uma fortificação por turno, entre territórios próprios ligados por caminho próprio, deixando uma tropa na origem.
- Baralho de 44 cartas: 42 territórios, dois jokers. Infantaria, cavalaria e artilharia. Troca de três símbolos iguais ou diferentes; joker substitui qualquer símbolo. Uma carta por turno com conquista, recompensas progressivas, duas tropas extra num território próprio representado no trio. Troca obrigatória quando existirem cinco ou mais cartas e um trio válido, durante reforços. As trocas recebidas após eliminar adversário podem aguardar o turno seguinte.
- Missões solo: controlar 24 territórios, 18 com pelo menos duas tropas, ou dois continentes específicos. A IA continua a disputar domínio mundial.
- Dificuldade modifica agressividade, decisões de reforço e prioridade continental, não altera os dados.
- Atlas com zoom 100–300%, arrastar com rato, scroll móvel, ecrã inteiro (quando suportado), seletor de territórios, painel de forças, animação dos dados e ligação de ataque.

## Testes

Motor: conectividade e bónus, combate, movimento pós-conquista, combinações de cartas, trocas, migração de gravações, vitória por missão, 100 simulações automáticas nas três dificuldades e conservação das 44 cartas sem duplicações. Inicialização e render verificadas com DOM simulado. Teste visual e interação num browser real ainda pendentes.

## Publicação

Settings → Pages → Deploy from a branch → main / (root). Ativação de GitHub Pages independente dos commits.

## Próximos passos

Peças militares mais elaboradas, áudio opcional, turnos da IA animados, estatísticas, modo local entre humanos e multiplayer online com validação autoritativa.
