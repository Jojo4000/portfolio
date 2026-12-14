# Fase 5 — Diferenciação gráfica

## Shader próprio GLSL
A faixa da estação ativa é uma malha PlaneGeometry com ShaderMaterial. O vertex shader calcula gl_Position = projectionMatrix × modelViewMatrix × vec4(position,1); os UV são interpolados para o fragment shader. uProgress varia de 0 a 1 durante 1,35 s. A cabeça da banda percorre U de -0,15 a 1,15; abs e smoothstep definem o brilho e a máscara das bordas. uColor é a cor da estação e uStrength controla a opacidade. A faixa usa depthWrite=false, respeita profundidade da cena e não interfere com picking. No fim permanece uma faixa discreta; movimento reduzido aplica diretamente o estado final. Pausa congela o progresso. Não há pós-processamento externo.

## Fluxo de informação
Nove partículas pré-alocadas por estação, com geometria partilhada localmente. Eventos dos reducers determinam os trajetos: Photo Organizer por destino e contagem do plano, GI&AS pela variação do stock e direção do movimento, Portfolio pelas arestas que alimentam a interface. Cada partícula interpola entre vetores locais e soma um arco vertical 0,22 sin(pi*t). O efeito dura no máximo 1,65 s, não representa pedidos de rede ou ficheiros reais. Pausa congela; movimento reduzido e saída da estação limpam o efeito. Não altera modelos de estado nem cria objetos a cada frame.

## Apresentação cinematográfica
Botão Apresentar bancada, opcional na vista geral. Duração 4,2 s. A câmara parte da pose atual de vista geral, percorre um arco frontal fechado e regressa à pose inicial, mantendo o alvo. A envolvente sin²(pi*t) anula o deslocamento nas extremidades; as três faixas acendem em sequência. A seleção de uma estação interrompe a apresentação e começa na pose atual. Pausa congela a apresentação; movimento reduzido impede o início e termina imediatamente uma apresentação em curso. URL permanece na vista geral durante a apresentação. Não há reprodução automática ao abrir deep links.

## Verificação
Cinco novos testes Node verificam material e uniforms, trajetos derivados dos modelos, pool e pausa, percurso e interrupção da apresentação. Estes testes não compilam GLSL na GPU. CI mantém npm ci, lint, build e os 19 testes anteriores. Renderização real, compilação GLSL em WebGL e desempenho visual ainda precisam de verificação em browser. Nenhuma dependência nova. Parâmetros de tempo, cor e geometria são decisões de design, não medições. Assistência de ChatGPT declarada.
