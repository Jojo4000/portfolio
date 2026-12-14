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

## 9.2 — Iluminação imersiva
Fase 9.1 confirmada (run 49368312138): 36 testes, segurança zero entradas, Chromium e comparação aprovados. Vista geral, mesmo runner, 1211×440, DPR 1, high: F8 160 chamadas/2934 triângulos, mediana 14,76 FPS; F9.1 168/3234, mediana 10,15 FPS. Custo estrutural dentro do orçamento, mas FPS observado caiu cerca de 31%. Três janelas curtas em software, comparação sequencial, não generalizar a hardware físico.

- Separação da iluminação em createLabLighting.js: hemisférica, direcional principal, recorte traseiro e luzes de apoio. Uma única shadow map. Intensidade ambiente escura 1,22 (era 1,55), recorte 1,32 (era 1,15); tema claro mantém leitura suave.
- Zonas âmbar, branco técnico e violeta. Luzes pontuais em Y=4,65, Z=-0,85, alcance 6, decay 2. Elevada três luzes reais adicionais; equilibrada uma luz neutra central, reduzida nenhuma. Difusores Basic visíveis em todos os níveis: não projetam luz e não usam Bloom. Intensidades e cores são hipóteses estéticas; não unidades de iluminância medidas.
- Luminárias traseiras agrupadas em quatro InstancedMesh, sem oclusão da câmara/picking e sem sombras. Tema modifica materiais e intensidades em lugar, perfis não recriam luzes.
- Fundo passa para MeshLambertMaterial (iluminação mais simples por vértice, sem PBR) para conter o custo observado. Peças da bancada preservam MeshStandardMaterial; revisão de superfícies da bancada reservada para 9.3. Não há texturas ou dependências adicionais.
- Cinco novos testes e comparação da 9.1 com 9.2 no mesmo runner, perfis elevado e reduzido, três amostras cada, capturas de poses e tema claro. Resultados a verificar no CI; metas continuam 185 chamadas e 6000 triângulos. Sem prova de ganho de FPS nem inspeção visual humana ainda. ChatGPT assistiu na implementação e testes.
