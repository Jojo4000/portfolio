# Notas técnicas complementares — Developer Lab

Complemento aos [três destaques](DESTAQUES.md), com uma explicação do funcionamento, das principais escolhas técnicas e dos resultados observados.

## 1. Navegação espacial e movimento da câmara

**Onde:** /experience — selecionar diretamente uma estação 3D, mudar de estação durante o movimento e regressar à vista geral.

**Funcionamento.** Quando se clica na bancada, o programa converte a posição do rato em coordenadas normalizadas do canvas, entre −1 e 1. O Raycaster do Three.js traça um raio a partir da câmara e identifica o objeto tridimensional atingido. A seleção determina a estação de destino. Os objetos invisíveis ou puramente decorativos são ignorados.

A posição da câmara e o ponto para onde esta olha são interpolados ao longo de uma transição de 1,2 segundos. A função smoothstep suaviza o arranque e a chegada, enquanto um pequeno arco mantém o movimento à frente da bancada. O campo de visão vertical de 42° permite enquadrar as estações sem uma distorção excessiva. Se houver uma nova seleção durante o percurso, a transição começa na posição atual, evitando saltos de posição. A vista adapta-se às dimensões do ecrã e a opção de movimento reduzido elimina a transição animada.

**Evolução e validação.** A primeira versão utilizava uma câmara estática. Esta abordagem foi substituída pela navegação espacial, que permite explorar diretamente os projetos. Optou-se por orientar a câmara através de um alvo interpolado, em vez de alterar diretamente os ângulos de rotação. A apresentação opcional de 4,2 segundos complementa a navegação. Oito testes iniciais verificaram as posições, seleção e redirecionamento; os testes de browser confirmaram também teclado, histórico e movimento reduzido. A duração é um parâmetro definido, não uma medição num portátil físico.

**Código:** `src/features/experience3d/interactions/picking.js`, `navigation/cameraController.js` e `data/stations.js` (relativos à pasta experience3d).

## 2. Shader GLSL e fluxos de informação

**Onde:** /experience?station=photo-organizer — pré-visualizar e executar organização; nas outras estações, alterar o stock ou selecionar um módulo do portefólio.

**Funcionamento.** A faixa luminosa que assinala a ativação de uma estação é gerada através de um shader GLSL. O vertex shader calcula a posição dos vértices no ecrã através das matrizes de transformação e transmite as coordenadas UV. O fragment shader utiliza essas coordenadas e o progresso da animação para determinar a cor e a transparência da faixa. A função smoothstep cria bordas suaves, em vez de uma transição abrupta. A faixa percorre a superfície em 1,35 segundos; a sua cor identifica cada estação.

As demonstrações também respondem ao estado da aplicação. Os cartões do Photo Organizer são deslocados durante a organização, o GI&AS altera a quantidade de caixas e o grafo do portefólio destaca os módulos relacionados. A animação dos cartões dura 0,9 segundos, com um pequeno desfasamento entre eles para tornar o fluxo legível. São reutilizadas até nove partículas por estação. O movimento é calculado na CPU e desenhado em WebGL. Os dados são fictícios e não existe ligação direta aos programas Python ou C#.

**Evolução e validação.** As primeiras maquetes eram estáticas; foram introduzidos estados interativos e efeitos associados às operações. As etiquetas foram refinadas com placas inclinadas, geometria chanfrada e textura de 1920 × 202 píxeis para melhorar a legibilidade. Cinco testes de efeitos e oito de demonstrações verificaram a lógica, os limites e a pausa; os testes Chromium confirmaram a execução WebGL. O custo individual do shader não foi medido.

**Código:** `effects/stationScan.js`, `effects/dataFlow.js`, `effects/flowModel.js` e `scene/createStationPanel.js`, na pasta experience3d.

## 3. Otimização gráfica e qualidade adaptável

**Onde:** /experience — ativar Mostrar métricas e alternar a qualidade Reduzida, Equilibrada e Elevada.

**Funcionamento.** Elementos semelhantes foram agrupados com InstancedMesh, que permite reutilizar a mesma geometria e material em vários objetos com posições e escalas diferentes. Por exemplo, 30 teclas e 13 marcas do chão passaram a utilizar apenas dois grupos. As sombras são calculadas por uma luz direcional e atualizadas quando existem mudanças relevantes, em vez de serem recalculadas continuamente.

Os três níveis de qualidade controlam a resolução, as sombras, as luzes de apoio, as texturas e o detalhe ambiental. Os limites de resolução são 0,9, 1,6 e 2,6 milhões de píxeis, respetivamente. A qualidade reduzida desativa as sombras e parte dos efeitos, mantendo as operações das demonstrações. O ciclo de desenho é suspenso quando o separador do browser está oculto. O painel apresenta FPS, chamadas de desenho, triângulos e outros contadores reais da cena.

**Evolução e validação.** O agrupamento dos objetos da bancada reduziu as chamadas de desenho de 172 para 153 entre as fases 9.2 e 9.3. As placas da versão 2.1 aumentaram o detalhe visual, mantendo 163 chamadas de desenho na qualidade elevada e ficando abaixo dos limites de 185 chamadas e 6000 triângulos. Na comparação 2.0 → 2.1, o FPS mediano passou de 10,65 para 9,23 em qualidade elevada e de 20,95 para 21,29 em reduzida. A melhoria do acabamento implica um compromisso com o desempenho. Os resultados foram obtidos em browser automatizado com rendering por software, não constituindo uma previsão de FPS num equipamento físico.

**Código:** `performance/quality.js`, `performance/metrics.js`, `performance/frameLoop.js`, `scene/primitives.js` e `environment/`, na pasta experience3d.

Os resultados das validações estão reunidos em [EVIDENCIA.md](EVIDENCIA.md). A evolução do ambiente e das funcionalidades encontra-se no [DEVLOG](../DEVLOG.md).
