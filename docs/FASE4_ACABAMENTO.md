# Fase 4 — Identidade visual e acabamento

Mantemos a bancada contínua, três estações e todas as regras e poses anteriores. A estética de laboratório usa grafite, metal acetinado, âmbar e violeta. Escolhas de projeto: contraste maior, hierarquia tipográfica sem fontes externas, navegação compacta sempre acima do canvas, botões anterior/seguinte, legendas de duas linhas e indicadores de estação. A interface segue o tema persistente do portefólio clássico.

## Luz e sombras
Uma luz direcional quente projeta sombras; HemisphereLight preenche o ambiente e outra direcional fria separa os volumes. O shadow map PCFSoftShadowMap tem 2048×2048 texels e câmara ortográfica limitada a ±10 em X e ±8 em Y na referência da luz. A comparação de profundidades determina a oclusão; PCF filtra amostras para suavizar a fronteira. Bias -0,00015 e normalBias 0,035 reduzem artefactos de auto-sombra. Apenas materiais standard opacos projetam/recebem sombras; etiquetas transparentes e indicadores básicos não projetam silhuetas. O chão recebe mas não projeta. São parâmetros iniciais, não medições. O render target da sombra é libertado no cleanup. A exposição ACES é 1,03.

## Detalhes
Travessa, frisos, pés, marcas de escala, parafusos e placas técnicas reforçam a leitura do espaço. Fotografias têm ID; pastas têm suporte de etiqueta; caixas têm SKU fictício; monitor tem cabeçalho; arestas do grafo usam cilindros orientados pelo vetor entre nós. Não alterámos os reducers, regras de stock, deteção de duplicados ou navegação por raycasting. As arestas decorativas são ignoradas na seleção.

## Validação
Três testes novos verificam configuração da sombra, mudança de tema sem reconstrução de objetos e exclusão de materiais inadequados. CI mantém npm ci, lint, build e os 16 testes anteriores. A inspeção visual real, legibilidade em dispositivos, custo das sombras e eventual modo reduzido serão validados nas próximas etapas. Não há capturas reais nem FPS medidos nesta fase. O npm ci da Fase 3 sinalizou 10 vulnerabilidades (3 moderadas, 6 altas, 1 crítica); não houve alteração de dependências. Investigar npm audit e resolver antes de publicar. Assistência de ChatGPT declarada.
