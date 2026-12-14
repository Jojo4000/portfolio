# Fase 9 — Ambiente imersivo | 9.1 Arquitetura

## Base preservada
Branch feature/immersive-lab-environment criada do commit 67f129704422b6847e985e23052956558bbf7c29. A main e a branch da entrega académica permanecem intactas. Entrega F8: run 49311132156, artifact 16764271806, vídeo 74,92 s e ZIP 2 079 029 bytes; jobs concluídos com sucesso. A experiência experimental não substitui essa entrega.

## Decisões de arquitetura
- Parede posterior 20 × 5,8 × 0,25 em Z=-5,2; laterais em X=±9,9, Z=-3,2, profundidade 4. Toda a arquitetura fica atrás de Z=0, deixando o corredor da câmara livre. Sem parede frontal nem teto opaco.
- Cinco módulos rebaixados, seis pilares e frisos horizontais/laterais. Geometria procedural, seis InstancedMesh (24 instâncias) e uma parede principal. Grupos fora das raízes de picking, com ignorePicking e noCastShadow. Uma luz principal continua a projetar sombras; decoração não altera os mapas.
- Pavimento 42 × 30, juntas espaçadas 2 unidades desenhadas em LineSegments e perímetro em U aberto à frente. As juntas estão ligeiramente acima do chão e dentro dos limites, sem cobrir os marcadores. Chão recebe sombras; sem texturas novas.
- Temas claro/escuro alteram cores nos materiais existentes, não recriam geometrias. Mantidos iluminação, fog, materiais da bancada, poses, FOV, estados, UI e perfis de qualidade. Sem dependências novas.
- Dimensões e paleta são propostas iniciais de design; não são medidas reais nem validação visual. Fases 9.2–9.5 ainda pendentes.

## Validação
Cinco testes novos: limites e instâncias, juntas, trajetórias/linhas de visão, tema e sombras, descarte único. Linhas de visão testadas para os centros das estações e poses/amostras do percurso em seis proporções; não é teste completo de oclusão de todos os objetos. CI mantém 31 testes, lint, build, regressão WebGL e auditoria. Job comparativo faz builds da fase 8 e desta versão no mesmo runner, Chromium headless SwiftShader solicitado, 1280×800, DPR 1, perfil elevado, movimento reduzido, aquecimento e três amostras da vista geral. Gera imagens reais das quatro poses e tema claro e relatório JSON. Meta inicial ≤185 draw calls e ≤6000 triângulos, medida e reportada; não implica FPS garantido. Comparação sequencial não elimina efeitos da carga do runner. Revisão visual humana necessária. Não há novo ZIP académico nesta subfase. Assistência ChatGPT declarada.
