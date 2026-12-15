# DEVLOG — Developer Lab

Registo cronológico da evolução da experiência gráfica integrada no portefólio pessoal. O desenvolvimento contou com assistência do ChatGPT, conforme a [declaração de autoria, ferramentas e licenças](ENTREGA/AUTORIA_E_LICENCAS.md). As medições e resultados das validações encontram-se em [EVIDENCIA.md](ENTREGA/EVIDENCIA.md) e nas notas técnicas de cada fase.

## 13/12/2026 — Fase 0: análise e conceção
- Análise da estrutura do portefólio existente em React/Vite, dos projetos a apresentar e das possibilidades de integração de uma experiência tridimensional.
- Foram consideradas várias abordagens de navegação gráfica e identidade visual. De entre as opções, foi escolhida uma bancada de fluxos, organizada em três estações: Organizar, Controlar e Apresentar.
- Definição de uma rota independente, /experience, com Three.js, mantendo o portefólio clássico.

## 14/12/2026 — Fase 1: base gráfica
- Criação da estrutura da bancada e das três estações (Photo Organizer, GI&AS e Portfolio), com geometria procedural, texturas Canvas2D, iluminação e indicadores animados.
- Configuração da câmara perspetiva com campo de visão de 42°, resolução limitada e respeito pela preferência de movimento reduzido.
- Integração da rota gráfica com carregamento independente, ligação na página inicial e possibilidade de regressar ao portefólio clássico.
- Integração de Three.js 0.180.0 e preparação das dependências bloqueadas. Primeiras verificações estruturais e criação da branch de desenvolvimento.

## 14/12/2026 — Fase 2: navegação cinematográfica
- A câmara inicialmente fixa evoluiu para um sistema de seleção por raycasting nos objetos 3D, complementado por botões de navegação acessíveis.
- Implementação do movimento suave de 1,2 s, com interpolação da posição e do alvo, percurso frontal e redirecionamento a partir da posição atual.
- Integração da vista geral, destaque da estação selecionada, navegação pelo URL e movimento reduzido.
- Oito testes de navegação e seleção acrescentados; validação no GitHub Actions (run 49192649364).

## 14/12/2026 — Fase 3: demonstrações
- Photo Organizer: seis fotografias fictícias, seleção da regra ano/local, pré-visualização, organização animada, separação do duplicado e reposição.
- GI&AS: representação de stock de zero a seis unidades, caixas, contador, alerta e histórico de movimentos.
- Portfolio: grafo de três módulos e duas relações conceptuais, com seleção de objetos e informação complementar.
- Evolução das maquetes estáticas para demonstrações dependentes do estado da aplicação. Reutilização de recursos gráficos e separação da lógica React e da representação Three.js.
- Validação de 16 testes (run 49194618458).

## 14/12/2026 — Fase 4: identidade e acabamento
- Exploração de contrastes entre iluminação quente e fria, temas claro e escuro, sombras e materiais coerentes.
- Detalhe da bancada, etiquetas, arestas tridimensionais e controlos de seleção anterior/seguinte.
- Preservação da lógica das demonstrações; validação de 19 testes (run 49245051602).

## 14/12/2026 — Fase 5: efeitos gráficos
- Criação de um shader GLSL para assinalar a estação ativa e de partículas associadas aos fluxos de informação.
- Introdução de uma apresentação cinematográfica opcional, com controlo de pausa e respeito pelo movimento reduzido.
- Validação de 24 testes (run 49268298217).

## 14/12/2026 — Fase 6: desempenho
- Substituição de objetos repetidos por grupos de instâncias e atualização das sombras apenas quando necessária.
- Criação de níveis de qualidade, limites de resolução, suspensão do ciclo gráfico quando a página está oculta e painel de métricas.
- Integração de testes de browser com Chromium e Playwright, capturas e medições; validação de 31 testes (run 49271191303).

## 14/12/2026 — Fase 7: validação e segurança
- Revisão das dependências, atualização compatível do lockfile e auditoria de segurança.
- Implementação de mecanismos de recuperação WebGL e alternativa HTML.
- Verificação de navegação, histórico, teclado, temas, dimensões de ecrã, CVs, API e páginas clássicas.
- Validação de 31 testes e regressões em browser, auditoria sem vulnerabilidades conhecidas (run 49297930670).

## 14/12/2026 — Fase 8: preparação académica
- Consolidação do README, comando único npm start, três destaques técnicos, registo de processo e declaração de ferramentas e licenças.
- Automatização da instalação numa cópia limpa, gravação real da aplicação, validação do vídeo, recolha de licenças e criação do ZIP.
- Primeiro pacote académico validado, com vídeo de 74,92 s (run 49311132156).

## 14/12/2026 — Fase 9.1: arquitetura imersiva
- A bancada inicial evoluiu para um ambiente de laboratório mais envolvente, desenvolvido numa branch independente.
- Introdução de paredes modulares, pavimento técnico, temas e elementos estruturais instanciados.
- Validação de 36 testes e comparação gráfica com a versão anterior (run 49368312138).

## 14/12/2026 — Fase 9.2: iluminação imersiva
- Desenvolvimento de zonas de iluminação diferenciadas, luminárias traseiras e luzes de apoio ajustáveis à qualidade gráfica.
- Utilização de materiais Lambert no fundo para conter o custo gráfico e de materiais PBR na bancada.
- Validação de 41 testes e comparação de desempenho (run 49370585313).

## 14/12/2026 — Fase 9.3: materiais e superfícies
- Criação de acabamentos metálicos e compósitos com texturas procedurais.
- Agrupamento de elementos repetidos da bancada, dos marcadores e dos frisos.
- Redução de 172 para 153 chamadas de desenho na comparação entre as duas fases; 46 testes aprovados (run 49371529988).

## 14/12/2026 — Fase 9.4: fundo e narrativa
- Integração de sinalética tridimensional procedural, racks, diagramas e elementos decorativos de fundo.
- Consolidação da narrativa Organizar → Controlar → Apresentar; detalhe ambiental adaptado aos níveis de qualidade.
- Validação de 51 testes e comparação gráfica (run 49372885327).

## 14/12/2026 — Fase 9.5: composição e interface
- Ajuste das posições da câmara e da apresentação cinematográfica para enquadrar o laboratório e a sinalética.
- Introdução de vista ampla e compacta, tema persistente e revisão da interface.
- Validação de 54 testes, orçamento gráfico e pacote Developer Lab 2.0 com vídeo de 80,625 s (run 49397540697).

## 14/12/2026 — Fase 9.6: placas tridimensionais
- Refinamento das etiquetas das estações com placas inclinadas, geometria chanfrada, fixações e tipografia de alta resolução.
- Reposicionamento do shader de ativação nas placas e adaptação do contraste. Referência visual gerada por IA utilizada apenas como inspiração.
- Validação de 58 testes. A comparação registou 163 chamadas de desenho e 4508 triângulos no perfil elevado, dentro dos limites definidos. Pacote 2.1 e vídeo de 83,17 s (run 49400749574).

## 14/12/2026 — Fase 10: integração e publicação
- Consolidação da versão 2.1.0, revisão da documentação e sincronização dos manifestos, preservando o código gráfico e as versões das dependências.
- Integração na main por pull request, publicação no Vercel e configuração da release automática após as validações.
- Release oficial v2.1.0 publicada após a aprovação de todos os jobs (run 49409970561). Mantido o histórico das versões anteriores.

## Revisão documental final
- Clarificação do âmbito do e-fólio: o Developer Lab é a componente gráfica desenvolvida para a avaliação; o portefólio clássico é anterior.
- Organização dos três destaques, atualização da declaração de autoria e simplificação da documentação de entrega.
- Registo das explicações técnicas e medições nos documentos complementares. Sem alteração da aplicação ou da release publicada.
