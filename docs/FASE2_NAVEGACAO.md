# Fase 2 — Navegação em tempo real

## Controlos
- Clica ou toca num objeto, na plataforma ou na etiqueta de uma estação; a câmara aproxima-se e o painel mostra o projeto.
- Os três botões HTML fazem exatamente a mesma seleção; Tab e Enter/Espaço funcionam nativamente.
- Vista geral recua para a bancada inteira. Pausar animações interrompe a pulsação decorativa (não bloqueia os controlos de navegação).
- Ligações: /experience?station=photo-organizer, /experience?station=gias, /experience?station=portfolio. Um ID inválido mostra a vista geral. Histórico do browser e reload restauram a seleção.
- Com prefers-reduced-motion a câmara muda imediatamente e os indicadores deixam de pulsar.

## Nota técnica — navegação
A câmara de perspetiva (FOV 42°) usa posição e alvo em coordenadas de mundo. X representa deslocamento lateral, Y altura, Z positivo a frente. A função smoothstep s(t)=3t²−2t³ suaviza a transição de 1,2 s. A posição e o alvo são interpolados separadamente; lookAt define a orientação sem interpolar ângulos de Euler. Acrescentamos um recuo em Z proporcional à deslocação lateral (máximo 1,7 unidades) e uma pequena elevação de 0,18 unidades, ambos multiplicados por sin(pi*s). As posições finais estão à frente da mesa (Z superior a 5), logo a câmara não atravessa a bancada. O recuo desaparece nas extremidades. Redirecionar começa na pose corrente, sem salto de posição/rotação; não se garante continuidade de velocidade entre viagens. Resize atualiza aspect/projeção e reenquadra a pose; em movimento, reinicia a interpolação a partir da posição atual. Os valores são escolhas iniciais de projeto, não medições de desempenho.

## Nota técnica — raycasting
As coordenadas do ponteiro em píxeis CSS são convertidas para coordenadas normalizadas NDC, de −1 a 1, através das dimensões e posição do canvas; Y é invertido. Raycaster.setFromCamera constrói um raio usando a projeção da câmara. As interseções com os meshes das estações são ordenadas por distância; subimos a hierarquia até à raiz para descobrir o ID. As linhas de contorno não são alvos. O evento pointerup só seleciona se o movimento desde pointerdown for no máximo 9 píxeis CSS; pointercancel/leave cancelam a seleção. O foco visual e a seleção usam um contorno real 3D. A interface HTML usa o URL como fonte única de seleção e lê os slugs do catálogo original.

## Validação
O GitHub Actions da Fase 1 (run 49191534983) concluiu com sucesso npm ci, lint e build. Nesta fase foram acrescentados oito testes Node com Three.js real (câmara, redirecionamento, resize, redução de movimento, coordenadas e raycasting). A execução fica registada no GitHub Actions. A inspeção num browser WebGL, teclado/toque real e testes de montagem continuam necessários; não foram medidos FPS. A Fase 3 acrescentará as demonstrações. Assistência de ChatGPT declarada.
