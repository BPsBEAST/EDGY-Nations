# EDGY Nations — World Domination

Alpha 0.2 — Classic World. Jogo de conquista mundial por turnos inspirado no RISK clássico, com identidade visual própria. Sem dependências externas; abrir index.html num browser moderno.

## Regras
- 42 territórios em seis continentes; mapa geográfico esquemático original, não cartografia exata.
- 2–6 jogadores (um humano, restantes IA). Distribuição inicial aleatória de territórios e tropas; modo de dois jogadores simplificado, sem exército neutro.
- Reforços: máximo entre 3 e o número de territórios dividido por 3 (arredondado para baixo), acrescido dos bónus continentais.
- Bónus: América do Norte +5, América do Sul +2, Europa +5, África +3, Ásia +7, Oceânia +2.
- Fases: distribuir reforços, atacar e fortificar. Atacar por dados (até 3 contra 2, defesa vence empates). Ataque total opcional. Transferência automática mínima após conquista.
- Uma fortificação por turno, entre territórios próprios ligados por caminho próprio, deixando uma tropa na origem.
- Cartas simplificadas: uma por turno com conquista, trocar três quaisquer por reforços de valor crescente, troca obrigatória a partir de cinco no início do turno. Sem símbolos individuais nem missões secretas nesta versão.
- Vitória: controlar 42 territórios. Derrota: perder todos.
- Progresso local automático; a versão anterior tem chave de gravação separada.

## Testes
Motor validado: 42 territórios ligados, adjacência simétrica, bónus continentais, 2–6 jogadores, fortificação, defesa em empate e 100 simulações automáticas. Validação visual num browser real ainda pendente.

## Publicação
Settings → Pages → Deploy from a branch → main / (root). Ativação de GitHub Pages independente dos commits.

## Próximos passos
Mapa com geografia mais detalhada, escolha de tropas após conquista, cartas com símbolos e missões secretas, níveis de IA, animações, zoom/pan, modo local entre humanos e multiplayer online.
