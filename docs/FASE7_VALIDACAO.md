# Fase 7 — Validação e segurança

## Evidência de base
Fase 6: run 49271191303, verify e browser aprovados; 31 testes, WebGL2 real em Chromium headless com SwiftShader solicitado, três demos e viewport móvel. Amostras do relatório: vista geral elevada 26,25 FPS, reduzida 15,74, Photo Organizer 18,39, GI&AS 38,36, Portfolio 60. Não são benchmarks controlados: janelas curtas, software, cenas/estados e carga do runner distintos; não se conclui que o perfil baixo seja mais lento. Draw calls na vista geral 160 nos dois perfis; 119/144/101 nas estações. Sem comparação medida com Fase 5.

## Segurança
Run 49297463094 auditou 10 entradas (3 moderadas, 6 altas, 1 crítica); árvore de produção 1 alta (react-router). Crítica em cross-spawn, ferramenta transitiva; não implica exploração efetiva do site. npm audit fix --package-lock-only --ignore-scripts sem force, no runner isolado, produziu zero entradas no relatório após fix. Aplicámos exatamente o diff do npm ao lockfile; package.json permanece igual. React Router 8.3.0 → 8.5.4, Vite 8.2.0 → 8.4.3, dependências transitivas atualizadas; Three.js 0.180.0 preservado. CI verifica novamente zero entradas nas duas árvores e executa todos os testes. Não é uma garantia de segurança absoluta.

## Correções e regressão
- Entrada 3D Lab no menu clássico, mantendo a entrada na homepage.
- Error boundary em torno da rota lazy; fallback de renderização React e recarga explícita.
- Perda de contexto WebGL permite reconstruir a cena sem perder seleção, regra, quantidade ou módulo. Estado React é reaplicado após nova montagem do controlador. lang pt-PT identifica conteúdo português.
- Testes Chromium: homepage, filtros, falha da API, três detalhes, 404, CVs, deep links, histórico e teclado, movimento reduzido, larguras 320/390/768/1280, alteração de tema, perda real de contexto, reconstrução, ciclos SPA e WebGL indisponível.
- Artifacts com métricas, capturas e relatório JSON. Testes de montagem contam canvas; não provam ausência de leaks de GPU/heap. Testes automatizados não equivalem a inspeção humana nem conformidade WCAG completa. Resultado efetivo nos logs.

## Matriz académica (briefing modelo)
1. Código executável: build e browser confirmados na Fase 6; repetir após atualização de dependências. ZIP final e comando verificado num ambiente limpo na Fase 8.
2. Navegação gráfica em tempo real: Three.js WebGLRenderer, RAF, seleção, câmara e estado; demonstrações interativas, shaders próprios assistidos por IA.
3. Autoria: DEVLOG regista decisões e assistência; o autor deve confirmar datas, papel nos projetos, licenças e compreensão dos destaques.
4. Entrega: vídeo real de 60–90 s, até três notas técnicas, processo, README, declaração de ferramentas/recursos e ZIP ainda a finalizar na Fase 8. Não se atribui nota nem se afirma cumprimento integral da entrega.

Assistência de ChatGPT declarada. As validações não autorizam merge nem publicação na main.
