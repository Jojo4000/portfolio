# Fase 6 — Desempenho e otimização

## Qualidade gráfica
Automática escolhe reduzida abaixo de 600 px ou memória reportada ≤2 GB, equilibrada abaixo de 1000 px ou ≤4 GB, elevada nos restantes casos. É uma heurística, não uma deteção da potência GPU. Escolha manual sempre disponível. Reduzida: DPR até 1, sombras desligadas, 0,9 M píxeis; equilibrada: 1,25, 1024, 1,6 M; elevada: 1,5, 2048, 2,6 M. DPR efetivo = min(DPR do dispositivo, limite do perfil, sqrt(orçamento/(largura×altura)), limite GPU por dimensão). A memória de dispositivo, quando indisponível, é ignorada. O tamanho do mapa de sombras respeita maxTextureSize.

## Otimizações
- InstancedMesh para 30 teclas e 13 marcas no chão. Uma geometria unitária, um material e matrizes individuais; 43 meshes tornam-se 2, uma redução estrutural de 41 chamadas potenciais por passe quando todos são visíveis (não uma medição de draw calls). Não agrupamos objetos com estado independente.
- Shadow map não é recalculada a cada frame. Invalidação inicial, mudanças de perfil, tema, estado e fotogramas em que as fotografias se movem. A câmara não altera as sombras da luz direcional. Render targets anteriores libertados quando o tamanho muda ou as sombras são desligadas.
- Visibility API cancela RAF quando o separador é oculto; retoma com delta time zero e reinicia a janela de métricas. A pausa existente continua a afetar efeitos e apresentação.
- Cleanup de InstancedMesh, geometrias, materiais, texturas, shadow map, listeners, observer e RAF; não há caches globais de geometrias. Corrigido o botão Terminar apresentação para funcionar também em pausa.

## Diagnóstico
Mostrar métricas ativa amostragem de cerca de 1 s. FPS = intervalos de frame/segundos; tempo médio de frame = janela/intervalos; CPU = média do tempo JS de submissão de renderer.render, não GPU. Draw calls, triângulos, geometrias e texturas vêm de renderer.info (contagens, não memória em bytes). Buffer e DPR são reais; atualizações de sombra contam pedidos na janela. Nenhum FPS alvo ou garantia universal.

## Testes
Sete novos testes Node (presets, limites, RAF, métricas, instâncias, sombra). CI mantém os 24 anteriores. Job de browser separado usa Chromium Playwright fixado e instalado numa pasta temporária do runner, sem alterar dependências da aplicação. Solicita SwiftShader (software); os números do CI não representam o computador do utilizador. Testa WebGL2, interações básicas, perfis, viewport móvel, erros de shader e gera screenshots e JSON no artifact developer-lab-browser. Consultar execução efetiva para resultados. Inspeção humana, GPU física, toque real e auditoria de segurança continuam pendentes. Parâmetros são decisões iniciais de projeto. Assistência de ChatGPT declarada.
