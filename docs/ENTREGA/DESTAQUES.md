# E-fólio B — três destaques técnicos

**Peça avaliada:** Developer Lab, em http://127.0.0.1:5173/experience. Executar `npm start` na raiz do ZIP. Os atalhos abaixo são relativos a esse endereço; os tempos de cada gravação estão em video-timeline.json. A metáfora Organizar → Controlar → Apresentar liga os três projetos. A aplicação clássica é anterior à avaliação. A implementação e estas notas tiveram assistência substancial do ChatGPT; o autor deve compreendê-las e confirmá-las antes de submeter.

## 1. Navegação espacial por raycasting e câmara cinematográfica

**Onde:** /experience — clicar numa estação 3D, mudar de estação durante a deslocação, voltar à vista geral. Ficheiros em src/features/experience3d/: interactions/picking.js, navigation/cameraController.js, data/stations.js e scene/createLabScene.js.

**O que distingue:** os próprios objetos tridimensionais são pontos de entrada para os projetos. A seleção desloca e orienta a câmara em tempo real; a cena não funciona como fundo decorativo.

**Nota técnica — funcionamento e parâmetros.** O clique é convertido do retângulo CSS do canvas para coordenadas NDC: (2(x−left)/w−1, 1−2(y−top)/h). O Raycaster constrói um raio a partir da câmara, ordena interseções e percorre a hierarquia para identificar a estação, ignorando objetos invisíveis e decorativos. X corresponde à posição lateral, Y à altura e Z positivo à frente da bancada. A câmara perspetiva usa FOV vertical de 42°, para enquadrar as peças sem grande distorção. Para t = tempo/1,2 s limitado a [0,1], a interpolação smoothstep u=t²(3−2t) suaviza a aceleração. P=(1−u)P0+uP1 e T=(1−u)T0+uT1 interpolam posição e alvo; lookAt(T) orienta a câmara. Soma-se um recuo em Z de min(1,7;0,19|ΔX|)sin(πu), e 0,18sin(πu) em Y, para manter o percurso frontal. Uma nova seleção parte da pose atual. Resize ajusta o enquadramento; movimento reduzido aplica a pose final.

**Iteração e medidas.** A primeira versão tinha câmara estática, insuficiente para explorar as peças. Evoluiu para seleção e movimento interpolado; optou-se por interpolar o alvo em vez de ângulos Euler diretamente. Os testes de navegação, raycasting, composição e regressão Chromium passaram. A duração 1,2 s é um parâmetro, não uma medição num portátil físico; não se mediu continuidade de velocidade nem usabilidade tátil real.

## 2. Shader GLSL e visualização interativa dos fluxos

**Onde:** /experience?station=photo-organizer — observar a faixa de ativação e executar organização; /experience?station=gias — retirar/adicionar stock; /experience?station=portfolio — selecionar Interface React. Código: effects/stationScan.js, effects/flowModel.js, effects/dataFlow.js, demos/, stations/ e scene/createStationPanel.js.

**O que distingue:** a sinalização gráfica e o movimento dos objetos acompanham ações com significado nos projetos, em vez de uma animação repetitiva independente do visitante. A faixa de ativação usa um shader específico da aplicação.

**Nota técnica — funcionamento e parâmetros.** O vertex shader transforma posição local em clip space (projectionMatrix · modelViewMatrix · vec4(position,1)) e transmite UV interpoladas. No fragment shader, h=mix(−0,15;1,15;uProgress), d=abs(U−h) e beam=1−smoothstep(0,015;0,16;d) geram uma banda móvel; duas smoothstep em V suavizam as bordas. uColor distingue as estações e uStrength controla alpha. A faixa dura 1,35 s, usa depthWrite=false e está alinhada com a placa inclinada. As placas 2.1 têm geometria extrudida chanfrada e textura CanvasTexture 1920×202, proporção próxima do plano e filtragem anisotrópica até 8. Os seis cartões fotográficos fictícios incluem um duplicado: a posição é interpolada com smoothstep, arco 0,48sin(πu), duração 0,9 s e desfasamento 0,09 s. Stock é limitado a 0–6; o grafo mostra duas relações conceptuais. Eventos do estado determinam cor, direção e contagem de partículas, reutilizadas num pool de nove por estação. O movimento é calculado na CPU e desenhado em WebGL, não compute shader.

**Iteração e medidas.** As primeiras maquetes eram estáticas; depois foram ligadas ao estado React e aos efeitos. A baixa nitidez das etiquetas anteriores motivou a face única de alta resolução. Cinco testes de efeitos e oito de demonstrações passaram, bem como testes das placas e Chromium. Não se mediu isoladamente o custo GPU do shader. Dados sintéticos: nenhuma organização real de ficheiros nem ligação ao inventário C#.

## 3. Otimização gráfica e perfis de qualidade com métricas reais

**Onde:** /experience — ativar Mostrar métricas e alternar Qualidade gráfica Reduzida/Equilibrada/Elevada; usar Vista compacta para comparar a mesma resolução. Código: performance/quality.js, performance/metrics.js, performance/frameLoop.js, scene/primitives.js e environment/.

**O que distingue:** o visitante pode controlar o custo gráfico e observar os resultados reais da sua execução. A otimização mantém as três demonstrações funcionais e permite avaliar compromissos entre acabamento e desempenho.

**Nota técnica — funcionamento e parâmetros.** InstancedMesh reutiliza geometria e material, com matrizes de transformação por instância; 30 teclas e 13 marcas foram agrupadas em dois meshes. A bancada também usa instancing. Uma única DirectionalLight projeta sombras PCFSoftShadowMap (2048²/1024² ou desligadas), atualizadas quando mudam objetos físicos relevantes, tema ou qualidade; mover apenas a câmara não exige recalcular a sombra. O DPR efetivo é o mínimo entre DPR do dispositivo, teto do perfil (1/1,25/1,5), sqrt(orçamentoPíxeis/(w·h)) e limites do buffer. Orçamentos: 0,9/1,6/2,6 milhões de píxeis. Perfis também controlam luzes locais, texturas procedurais e detalhe de fundo. A Visibility API suspende RAF quando o separador está oculto. FPS=N·1000/Δt_ms; ms/frame=Δt_ms/N. renderer.info mede contadores, não bytes; o tempo CPU não representa tempo GPU.

**Iteração e medidas.** Objetos repetidos e atualização contínua das sombras motivaram agrupamento e invalidação sob pedido. Comparação 9.2→9.3: 172→153 chamadas após instancing. Comparação 2.0→2.1 (run 49400749574, 1211×440, DPR 1): 163 chamadas mantidas, 4082→4508 triângulos, 36→33 texturas em elevada; FPS mediano 10,65→9,23 em elevada e 20,95→21,29 em reduzida. A versão final ficou abaixo do orçamento 185 chamadas/6000 triângulos. O acabamento das placas tem custo: não se alega melhoria global de FPS. Amostras curtas em Chromium headless com software solicitado, não desempenho de GPU física.

---

Evidência complementar: [EVIDENCIA.md](EVIDENCIA.md), [DEVLOG](../DEVLOG.md) e [notas da fase 9](../FASE9_AMBIENTE_IMERSIVO.md). [Registo técnico detalhado das iterações](DESTAQUES_NOTAS_PROCESSO.md). As notas devem ser revistas e compreendidas pelo autor; não são garantia de classificação.
