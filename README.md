# EDGY Nations

**Conquer. Strategize. Rule.**

Jogo de estratégia territorial por turnos inspirado em jogos de tabuleiro de conquista. Alpha 0.1: campanha single-player local, sem dependências externas.

## Jogar

Abrir `index.html` num browser moderno (ou servir a raiz por HTTP). A campanha é guardada automaticamente no localStorage do browser. Nova campanha permite escolher uma de quatro nações e substituir o progresso local.

- Mapa fictício: 24 regiões hexagonais, quatro nações equilibradas.
- Selecionar território próprio, depois um vizinho; atacar ou transferir uma unidade. Para mudar de origem, desmarcar a região atual primeiro.
- Recrutamento: 12 créditos por unidade.
- Ataque: até 3 dados contra 2; defesa vence empates; a origem conserva pelo menos uma unidade.
- Economia: receita por região e nível fiscal; estabilidade afeta a guarnição.
- Tréguas bilaterais: 30 créditos, válidas no turno atual e nos dois seguintes.
- Comércio: uma operação por parceiro por turno, requer 10 créditos disponíveis e gera 8 de lucro.
- Terminar turno: adversários de IA recrutam e atacam, depois começa o novo turno com receita.
- Vitória: controlar todas as regiões; derrota: perder todas as regiões próprias.

## Roadmap

1. Atlas de maior escala, regiões com terreno, capitais e recursos distintos.
2. Exércitos especializados, logística, investigação e infraestruturas.
3. Diplomacia avançada: alianças negociadas, comércio de recursos e reputação.
4. Multiplayer online com estado autoritativo, salas privadas, autenticação e validação de ações no servidor.
5. Cenários, dificuldade, tutorial, estatísticas e integração opcional com EDGY Game Hub.

## Publicação

Para GitHub Pages: Settings → Pages → Deploy from a branch → main / (root). A ativação da publicação é independente dos commits. Não é necessário backend para a campanha local.

## Estado de validação

Motor verificado em testes de equilíbrio inicial, adjacência simétrica, bloqueio por trégua, empate favorável à defesa e 100 campanhas simuladas de até 30 turnos. Teste visual e interação num browser real ainda pendentes.
