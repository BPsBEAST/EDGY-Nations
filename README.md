# EDGY Nations — World Domination

Alpha 0.6 — Local Multiplayer. Jogo de conquista mundial por turnos inspirado no RISK clássico, com identidade visual própria. Sem dependências externas; abrir index.html num browser moderno.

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

Multiplayer online com validação autoritativa, estatísticas acumuladas e rankings.

## Battlefield 0.5

- Marcadores militares ilustrados: infantaria (1–4 tropas), cavalaria (5–9) e artilharia (10+). Apenas representação visual, sem diferenças nas regras de combate.
- Turnos da IA animados: reforços, ataques, conquistas e fortificação; painel de adversário ativo, velocidade 1×/2×/4× e opção de saltar animações.
- Som sintetizado localmente, desligado por defeito, ativável no cabeçalho; sem ficheiros externos. Compatibilidade depende do Web Audio do navegador.
- Relatório final com ataques, conquistas, perdas, tropas inimigas abatidas e máximo de territórios. Estatísticas de partidas antigas começam a contar a partir da migração.
- Durante a resolução da IA as ações do jogador ficam bloqueadas. A gravação guarda um checkpoint imediatamente anterior ao turno da IA; recarregar a página nesse período reinicia a resolução a partir desse ponto (os dados podem sair diferentes). A gravação final ocorre após a sequência.
- Validação: 100 simulações do motor com eventos, conservação do baralho, render inicial em DOM simulado e teste assíncrono de checkpoint, bloqueio, avanço do turno e salto de animações. Teste visual e áudio em browser real ainda pendentes.

## Multiplayer local 0.6

- 2–6 humanos no mesmo dispositivo, até 6 participantes totais; lugares restantes preenchidos por bots. Nomes personalizados e cores distintas (seleção da primeira cor; restantes atribuídas automaticamente).
- Passagem de dispositivo com ecrã de confirmação; cartas ocultas durante a passagem e turno de bots, e ao reabrir uma partida local. Privacidade de interface, não segurança contra inspeção do armazenamento local.
- Reforços, ataques, cartas, fortificações e estatísticas separados por jogador. Ordem circular, jogadores eliminados são ignorados. Bots executam os turnos animados entre humanos. Vitória por domínio mundial, ou fim quando todos os humanos forem eliminados.
- Missões secretas continuam exclusivas de single-player. Um único espaço de gravação local (nova partida substitui a anterior); modo, jogador ativo, mão e estado de passagem são guardados.
- Testes: rotação entre três humanos e bot, privacidade das mãos, gravação e recuperação, salto de lugares eliminados, conquista e transferência do segundo jogador, estatísticas individuais, vitória humana/bot e regressão solo. DOM simulado; teste visual real ainda pendente.
