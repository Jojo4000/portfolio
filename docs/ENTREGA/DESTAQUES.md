# E-fólio B — três destaques técnicos

**Peça avaliada:** Developer Lab, em http://127.0.0.1:5173/experience. Executar `npm start` na raiz do ZIP. Os atalhos abaixo são relativos a esse endereço; os tempos de cada gravação estão em video-timeline.json. A metáfora Organizar → Controlar → Apresentar liga os três projetos. A aplicação clássica é anterior à avaliação. A implementação e estas notas tiveram assistência substancial do ChatGPT; o autor deve compreendê-las e confirmá-las antes de submeter.

## 1. Navegação espacial por raycasting e câmara cinematográfica

**Onde:** /experience — clicar numa estação 3D, mudar de estação durante a deslocação, voltar à vista geral. Ficheiros em src/features/experience3d/: interactions/picking.js, navigation/cameraController.js, data/stations.js e scene/createLabScene.js.

**O que distingue:** os próprios objetos tridimensionais são pontos de entrada para os projetos. A seleção desloca e orienta a câmara em tempo real; a cena não funciona como fundo decorativo.

**Iteração e medidas.** A primeira versão tinha câmara estática, insuficiente para explorar as peças. Evoluiu para seleção e movimento interpolado; optou-se por interpolar o alvo em vez de ângulos Euler diretamente. Os testes de navegação, raycasting, composição e regressão Chromium passaram. A duração 1,2 s é um parâmetro, não uma medição num portátil físico; não se mediu continuidade de velocidade nem usabilidade tátil real.

## 2. Shader GLSL e visualização interativa dos fluxos

**Onde:** /experience?station=photo-organizer — observar a faixa de ativação e executar organização; /experience?station=gias — retirar/adicionar stock; /experience?station=portfolio — selecionar Interface React. Código: effects/stationScan.js, effects/flowModel.js, effects/dataFlow.js, demos/, stations/ e scene/createStationPanel.js.

**O que distingue:** a sinalização gráfica e o movimento dos objetos acompanham ações com significado nos projetos, em vez de uma animação repetitiva independente do visitante. A faixa de ativação usa um shader específico da aplicação.

**Iteração e medidas.** As primeiras maquetes eram estáticas; depois foram ligadas ao estado React e aos efeitos. A baixa nitidez das etiquetas anteriores motivou a face única de alta resolução. Cinco testes de efeitos e oito de demonstrações passaram, bem como testes das placas e Chromium. Não se mediu isoladamente o custo GPU do shader. Dados sintéticos: nenhuma organização real de ficheiros nem ligação ao inventário C#.

## 3. Otimização gráfica e perfis de qualidade com métricas reais

**Onde:** /experience — ativar Mostrar métricas e alternar Qualidade gráfica Reduzida/Equilibrada/Elevada; usar Vista compacta para comparar a mesma resolução. Código: performance/quality.js, performance/metrics.js, performance/frameLoop.js, scene/primitives.js e environment/.

**O que distingue:** o visitante pode controlar o custo gráfico e observar os resultados reais da sua execução. A otimização mantém as três demonstrações funcionais e permite avaliar compromissos entre acabamento e desempenho.

**Iteração e medidas.** Para reduzir o trabalho gráfico, foram agrupados objetos semelhantes e as sombras passaram a ser atualizadas apenas quando necessário. A comparação entre as fases 9.2 e 9.3 mostrou uma redução de 172 para 153 chamadas de desenho. Na versão 2.1, a melhoria visual das placas aumentou o detalhe dos objetos, mantendo as 163 chamadas de desenho e respeitando os limites definidos para o projeto. Nos testes comparativos, a qualidade elevada passou de 10,65 para 9,23 FPS e a reduzida de 20,95 para 21,29 FPS. Estes resultados mostram o compromisso entre acabamento e desempenho: foram obtidos num browser automatizado com rendering por software e não representam o desempenho de um computador com placa gráfica dedicada.

---

Evidência complementar: [EVIDENCIA.md](EVIDENCIA.md), [DEVLOG](../DEVLOG.md) e [notas da fase 9](../FASE9_AMBIENTE_IMERSIVO.md). [Notas técnicas completas dos mesmos três destaques — funcionamento, parâmetros e medições](DESTAQUES_NOTAS_PROCESSO.md). As notas devem ser revistas e compreendidas pelo autor; não são garantia de classificação.
