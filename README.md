# EDGY Nations — World Domination

Alpha 0.3 — World Atlas. Jogo de conquista mundial por turnos inspirado no RISK clássico, com identidade visual própria. Sem dependências externas; abrir index.html num browser moderno.

## Regras
- 42 territórios em seis continentes; contornos geográficos derivados do conjunto Natural Earth low-resolution (domínio público), agrupados em regiões de jogo e simplificados; não é cartografia de fronteiras políticas exata.
- 2–6 jogadores (um humano, restantes IA). Distribuição inicial aleatória de territórios e tropas; modo de dois jogadores simplificado, sem exército neutro.
- Reforços: máximo entre 3 e o número de territórios dividido por 3 (arredondado para baixo), acrescido dos bónus continentais.
- Bónus: América do Norte +5, América do Sul +2, Europa +5, África +3, Ásia +7, Oceânia +2.
- Fases: distribuir reforços, atacar e fortificar. Atacar por dados (até 3 contra 2, defesa vence empates). Ataque total opcional. Transferência mínima após conquista e escolha de tropas adicionais.
- Uma fortificação por turno, entre territórios próprios ligados por caminho próprio, deixando uma tropa na origem.
- Cartas simplificadas: uma por turno com conquista, trocar três quaisquer por reforços de valor crescente, troca obrigatória a partir de cinco no início do turno. Sem símbolos individuais nem missões secretas nesta versão.
- Vitória: controlar 42 territórios. Derrota: perder todos.
- Progresso local automático; a versão anterior tem chave de gravação separada.

## Testes
Motor validado: 42 territórios ligados, adjacência simétrica, bónus continentais, 2–6 jogadores, fortificação, defesa em empate e 100 simulações automáticas. Validação visual num browser real ainda pendente.

## Publicação
Settings → Pages → Deploy from a branch → main / (root). Ativação de GitHub Pages independente dos commits.

## Próximos passos
Cartas com símbolos e missões secretas, níveis de IA, animações adicionais, modo local entre humanos e multiplayer online.

## Novidades 0.3

Atlas geográfico, zoom 100–300%, arrastar com rato, scroll móvel, ecrã inteiro (quando suportado), seletor de territórios, painel de forças, animação dos dados e ligação de ataque. Dados cartográficos: Natural Earth (public domain). 83 ligações. Testes adicionais de movimento pós-conquista, 100 simulações e smoke test de inicialização/render com DOM simulado; não substituem teste visual real.
