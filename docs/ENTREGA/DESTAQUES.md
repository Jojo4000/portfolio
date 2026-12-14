# Três destaques técnicos — Developer Lab

A proposta parte da metáfora de uma bancada de fluxos: organizar informação, controlar quantidades, apresentar resultados. Os destaques são propostas de leitura técnica, a confirmar e explicar pelo autor, não alegações de originalidade absoluta.

## 1. Navegação por raycasting e câmara cinematográfica
**Onde:** /experience; clicar no objeto Photo Organizer, selecionar outra estação durante o movimento, voltar à vista geral. Código: interactions/picking.js, navigation/cameraController.js, data/stations.js.

**Distinção:** a seleção controla efetivamente a pose da câmara e a descoberta das peças; não se trata de um fundo decorativo. O URL mantém a estação e permite partilhar/retomar a navegação.

**Nota técnica.** O canvas tem posição e dimensões CSS próprias. Para um ponteiro (x,y) relativo ao retângulo (left,top,w,h), NDC = (2(x-left)/w−1, 1−2(y-top)/h). O Raycaster constrói um raio a partir da câmara e ordena interseções; subir a hierarquia identifica a raiz da estação ou o módulo do grafo. Ignoram-se meshes invisíveis e decorativos. Em coordenadas do mundo, X é esquerda/direita, Y altura, Z positivo frente da bancada. A câmara perspetiva tem FOV vertical 42°: compromisso entre enquadrar a bancada e evitar grande distorção. Para t = tempo/1,2 s limitado a [0,1], u=t²(3−2t). P=(1−u)P0+uP1, T=(1−u)T0+uT1; lookAt(T) calcula orientação. Em Z soma-se min(1,7;0,19|ΔX|)sin(πu), em Y 0,18sin(πu), preservando os extremos e mantendo o corredor frontal. Redirecionar captura a pose atual: continuidade posicional, não garantia de velocidade contínua. Resize ajusta aspect e matriz de projeção; movimento reduzido aplica a pose final. A apresentação opcional (4,2 s) usa uma envolvente sin²(πt) e regressa à vista geral.

**Iteração e medidas:** a Fase 1 tinha câmara estática; a Fase 2 introduziu seleção e interpolação. Em vez de usar Euler diretamente, escolheu-se alvo interpolado para simplificar orientação. Oito testes confirmaram poses, redirecionamento, NDC e raycasting; testes Chromium das Fases 6/7 confirmaram rotas, teclado, histórico e movimento reduzido. Duração de 1,2 s é parâmetro, não uma medição cronológica no equipamento do autor. Não se mediu continuidade de velocidade nem usabilidade com toque físico.

## 2. Ativação GLSL e fluxos que respondem ao estado
**Onde:** /experience?station=photo-organizer; Pré-visualizar, Executar organização; em GI&AS retirar/adicionar; em Portfolio selecionar Interface React. Código: effects/stationScan.js, effects/flowModel.js, effects/dataFlow.js, demos/ e stations/.

**Distinção:** a faixa de ativação é um shader escrito no projeto com assistência de IA; as partículas correspondem ao resultado das demonstrações e não são uma animação de rede fictícia apresentada como real.

**Nota técnica.** Vertex shader: gl_Position = projectionMatrix · modelViewMatrix · vec4(position,1). UV varia entre 0 e 1, interpolado nos fragmentos. No fragment shader, h=mix(−0,15;1,15;uProgress), d=abs(U−h), beam=1−smoothstep(0,015;0,16;d); duas smoothstep em V mascaram as bordas. uColor distingue as estações; uStrength controla alpha. A banda percorre a superfície em 1,35 s e termina discreta; depthWrite=false impede que o transparente escreva profundidade. Os seis cartões têm fingerprints fictícios; um duplicado é separado, sem apagar ficheiros. A posição é interpolada com smoothstep e arco 0,48sin(πu); 0,9 s por cartão, desfasamento 0,09 s. Stock usa quantidade inteira entre 0 e 6; o grafo tem duas arestas conceptuais. Eventos do estado determinam cor, direção e contagem de partículas, com pool de nove por estação. P(t)=(1−t)A+tB e y+=0,22sin(πt). Não há compute shader nem simulação de partículas na GPU; o movimento é CPU, com rendering WebGL. Pausa e movimento reduzido evitam movimento decorativo.

**Iteração e medidas:** começou-se com sinalização e modelos estáticos, evoluiu-se para demos com estado e depois shader próprio. Separação React/Three evita recriar geometrias e alterar estado React em cada frame. Cinco testes de efeitos e oito testes das demos confirmam lógica, duração, limites, pausa e relações. WebGL 2 e ausência de erros de shader foram verificadas em Chromium. Não se mediu isoladamente o custo GPU do shader. Na Fase 6, Photo Organizer registou 18,39 FPS numa janela durante alterações e 16 atualizações de sombra; não extrapolar para hardware físico.

## 3. Qualidade gráfica adaptável e medição
**Onde:** /experience; Mostrar métricas e mudar Qualidade gráfica. Código: performance/quality.js, performance/metrics.js, performance/frameLoop.js, scene/primitives.js e environment/createLabEnvironment.js.

**Distinção:** o visitante pode escolher o custo gráfico e consultar valores observados no seu browser. A otimização não sacrifica as regras das demos.

**Nota técnica.** 30 teclas e 13 marcas de chão foram substituídas por dois InstancedMesh. Cada instância usa matriz de escala e translação; mesma geometria unitária e material. 43 → 2 meshes nesses grupos (−95,3% estrutural; não redução total medida de draw calls). Só uma DirectionalLight projeta sombra; PCFSoftShadowMap 2048²/1024² ou desligada. O mapa é recalculado quando muda geometria relevante, tema ou qualidade; deslocar apenas a câmara não muda a iluminação da cena. DPR efetivo = min(DPR dispositivo; teto do perfil; sqrt(orçamentoPíxeis/(w·h)); limiteGPU/w; limiteGPU/h). Tetos 1/1,25/1,5, orçamentos 0,9/1,6/2,6 milhões; automático usa largura e memória reportada, não benchmark da GPU. Visibility API cancela RAF no separador oculto; retoma com delta zero. FPS=N·1000/Δt_ms, ms/frame=Δt_ms/N; CPU mede submissão de renderer.render, não GPU. renderer.info conta chamadas, triângulos, texturas e geometrias, não bytes.

**Iteração e medidas:** antes havia objetos repetidos e atualização contínua das sombras; a Fase 6 agrupou e invalidou sob pedido. Run 49271191303 em Chromium headless: vista geral elevada 26,25 FPS, 160 chamadas, 2934 triângulos; reduzida 15,74 FPS, mesmos contadores; GI&AS 38,36 FPS; Portfolio 60. Janelas curtas, estados e carga diferentes, SwiftShader solicitado. Resultado contraintuitivo (reduzida inferior) impede concluir ganho de FPS; não houve benchmark A/B controlado da Fase 5. Sete testes cobrem limites, instancing, RAF, métricas e descarte de mapas. Ciclos SPA confirmam um canvas e recuperação de contexto, não ausência absoluta de fugas de memória.

As referências exatas, logs e limitações encontram-se em EVIDENCIA.md e nas notas de cada fase.

## Atualização experimental 2.0 (complemento aos mesmos três destaques)
1. Câmara: novas poses na Fase 9.5 e alvo com subida suave na intro; parâmetros FOV e duração mantidos. A vista ampla aumenta a resolução; compacta preserva as dimensões anteriores. Ver data/stations.js.
2. Identidade e shader: o shader de ativação mantém-se; arquitetura modular, três zonas de iluminação sem sombras adicionais e sinalética em atlas procedural 512×128 reforçam narrativa. Não há rede real nem novos dados dos projetos.
3. Otimização: instancing da bancada reduz 172→153 chamadas na comparação 9.2/9.3; 9.4 chegou a 163 chamadas/4082 triângulos high. Perfis controlam luzes, mapas procedurais e detalhe de fundo. Comparação F8/9.5 e capturas na CI, sem alegar ganho de FPS antes do resultado. O aumento do palco pode ter custo. Consultar docs/FASE9_AMBIENTE_IMERSIVO.md.
