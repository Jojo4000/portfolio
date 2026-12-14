# DEVLOG — Developer Lab

## 13/12/2026 — Fase 0
Registo da auditoria anterior: commit 29e2f39105a1946c7b08bb5ed593d99f5748a735, lint e build relatados como aprovados, cinco verificações auxiliares. Conceitos A/B/C e plantas; proposta de rota independente e Three.js direto. Estes resultados são históricos.

## 14/12/2026 — Fase 1: base gráfica
- O autor escolheu a opção B (Bancada de fluxos) e aprovou visualmente o ambiente da prévia autónoma.
- Cena Three.js com Photo Organizer, GIAS e Portfolio; geometria procedural, texturas Canvas2D, bancada, iluminação, indicadores animados e ponte de tema.
- FOV 42 graus, DPR limitado a 1,5; movimento reduzido desativa pulsação. Valores iniciais, não resultados de medições.
- Rota lazy /experience fora do MainLayout; entrada na homepage, regresso e detalhes clássicos via catálogo por ID.
- Primeira tentativa de escrita remota bloqueada com 403. Após autorização e alteração das permissões pelo autor, criação da branch feature/interactive-3d-portfolio confirmada.
- Three.js 0.180.0 (MIT), igual à prévia. Manifesto e lockfile atualizados mantendo as versões existentes; entrada do lockfile verificada em lockfiles públicos, não gerada por npm neste ambiente.
- Testes estruturais do pacote de prévia repetidos: 5/5. Clone e acesso ao npm registry continuam bloqueados por DNS; Node local 22.16.0, o projeto exige 24.x. npm ci, lint/build da aplicação completa e WebGL integrado pendentes até validação real.
- Não houve merge para main nem publicação em produção autorizada. A eventual prévia automática depende da configuração Vercel existente.
- A Fase 1 não cumpre ainda a navegação gráfica interativa mínima do e-fólio; Fase 2 tratará raycasting, câmara, teclado/toque e vista geral. Fase 3 tratará demonstrações.
- Assistência de ChatGPT declarada na auditoria, arquitetura, código, documentação e testes. O autor escolheu o conceito e aprovou a prévia; papel individual nos restantes projetos e compreensão técnica a confirmar.

## 14/12/2026 — Fase 2: navegação cinematográfica
- CI da Fase 1 confirmado: npm ci, lint e build aprovados (run 49191534983).
- Seleção por raycasting nos meshes e por botões HTML; URL partilhado como fonte única, contorno 3D, vista geral e painel complementar.
- Câmara com smoothstep de 1,2 s, posição e alvo interpolados, recuo frontal e redirecionamento a partir da pose atual. Pausa da sinalização e movimento reduzido. Sem novas dependências.
- Oito testes Node de navegação/raycasting acrescentados à CI; resultados a verificar no GitHub Actions. Teste visual WebGL e interação real ainda não confirmados.
- Geometrias e materiais das três estações preservados. Demonstrações adiadas para a Fase 3. ChatGPT assistiu na implementação, documentação e testes.

## 14/12/2026 — Fase 3: demonstrações
- CI da Fase 2 (run 49192649364) aprovada: npm ci, lint, build e oito testes.
- Photo Organizer: seis fotografias, regra ano/local, preview, duplicado separado, execução animada e reset.
- GI&AS: stock fictício 0–6, caixas visíveis, contador dinâmico, alerta e histórico de movimentos.
- Portfolio: grafo de três módulos e duas relações conceptuais, seleção em 3D ou HTML e informação complementar.
- Estado React separado das representações Three.js; recursos reutilizados, pausa e movimento reduzido respeitados. Sem dependências novas. Ajustámos as pastas da estação Photo e o indicador de stock para tornar as demonstrações legíveis.
- Acrescentados oito testes Node, incluindo construção de geometrias com Canvas2D simulado. Resultados a confirmar na CI; inspeção real WebGL, vídeo e medições pendentes. ChatGPT assistiu na implementação, documentação e testes.

## 14/12/2026 — Fase 4: identidade e acabamento
- CI da Fase 3 confirmada após correção de variável não utilizada (run 49194618458): npm ci, lint, build e 16 testes aprovados.
- Iluminação quente/fria, shadow map de 2048, temas coerentes, bancada detalhada, etiquetas e arestas 3D. Interface compacta com seleção de estações e anterior/seguinte. Sem mudanças nos modelos de estado ou dependências.
- Três testes novos de aparência estrutural. Inspeção WebGL e medições pendentes; sombras têm custo a medir. npm ci da Fase 3 reportou 10 vulnerabilidades, incluindo uma crítica; auditoria pendente antes de publicação.
- ChatGPT assistiu na implementação, comentários e testes. Escolhas estéticas e parâmetros devem ser revistos pelo autor.

## 14/12/2026 — Fase 5: efeitos gráficos
- CI da Fase 4 aprovada (run 49245051602): npm ci, lint, build e 19 testes.
- Shader GLSL próprio para a faixa de ativação, partículas pré-alocadas derivadas dos estados e apresentação cinematográfica opcional. Respeitam pausa e movimento reduzido; não simulam integrações reais.
- Cinco testes novos, sem dependências adicionais. Validação GPU/GLSL e inspeção visual ainda pendentes; auditoria das dependências continua pendente. ChatGPT assistiu na implementação, comentários e testes.

## 14/12/2026 — Fase 6: desempenho
- CI da Fase 5 aprovada (run 49268298217): npm ci, lint, build e 24 testes.
- Qualidade automática/manual, orçamento de píxeis, instancing, sombras invalidadas sob pedido, suspensão do RAF e diagnóstico medido. Sem alterações às dependências de runtime.
- Sete testes novos e job de browser Chromium com screenshots/JSON; ferramenta Playwright isolada no runner. Resultados a confirmar na execução. Auditoria de vulnerabilidades ainda pendente. ChatGPT assistiu na implementação e testes.

## 14/12/2026 — Fase 7: validação e segurança
- Fase 6: run 49271191303 aprovou 31 testes e Chromium WebGL2; métricas reais e capturas no artifact.
- Auditoria 49297463094: 10 entradas totais, 1 na produção. Fix compatível isolado produziu 0; lockfile atualizado a partir do diff do npm, sem force. Revalidação a confirmar.
- Entrada de navegação, error boundary e recuperação WebGL, lang pt-PT; regressão do clássico, API, CV, teclado, deep links, temas, larguras e ciclos SPA. Ver docs/FASE7_VALIDACAO.md. ChatGPT assistiu na implementação e testes. Fase 8 trata da entrega e confirmação de autoria.

## 14/12/2026 — Fase 8: preparação académica
- Fase 7 confirmada: run 49297930670, verify/browser/security concluídos com sucesso; 31 testes, regressão e auditoria zero conhecida.
- README consolidado e comando npm start para instalação bloqueada e execução; três destaques, evidência, autoria/IA/licenças, guião, defesa e checklist. Papel individual e data de projetos anteriores ainda a confirmar pelo autor; não inventados.
- Workflow prepara cópia limpa do commit, grava a aplicação WebGL real em Chromium, valida duração 60–90 s, recolhe avisos de licenças, executa lint/build/test/audit e cria ZIP sem node_modules/.git. Resultado depende da execução; não declarar vídeo/ZIP produzidos antes de confirmar. Gravação automatizada sem narração, revisão humana pendente.
- ChatGPT assistiu substancialmente na preparação. Sem merge para main e sem submissão na plataforma académica.

## 14/12/2026 — Fase 9.1 (branch experimental)
- Fase 8 confirmada: run 49311132156, todos os jobs aprovados, ZIP 2 079 029 bytes e vídeo 74,92 s. Preservada a entrega.
- Autor escolheu ambiente imersivo. Criada branch feature/immersive-lab-environment a partir da Fase 8; arquitetura modular posterior, pavimento, temas, instancing. Sem alteração de câmara, demos ou iluminação; próximos blocos 9.2–9.5.
- Cinco testes novos e comparação real no mesmo runner com a Fase 8; resultados a verificar no CI. ChatGPT assistiu na implementação e documentação.

## 14/12/2026 — Fase 9.2: iluminação imersiva
- CI 9.1 aprovada (run 49368312138), 36 testes, WebGL/regressão, auditoria zero e comparação. 168 chamadas/3234 triângulos; mediana 10,15 FPS contra 14,76 F8 em software, sem generalização. Custo motivou contenção de luzes e Lambert no fundo.
- Iluminação por zona, recorte, luminárias procedurais e perfis com 0/1/3 luzes de apoio, uma única sombra direcional. Câmara e demos preservadas. Cinco novos testes e comparação 9.1/9.2 em dois perfis; resultados a verificar. Assistência ChatGPT declarada.

## 14/12/2026 — Fase 9.3: materiais e superfícies
- Fase 9.2 validada após correção lint, run 49370585313: 41 testes, Chromium, segurança e comparação aprovados. Medianas em software high 6,36→6,18, low 13,55→15,74; 172 chamadas/3378 triângulos.
- Materiais PBR centralizados, três texturas pequenas procedurais, qualidade controla mapas, descarte inclui mapas desligados. Instancing de bancada/marcadores e frisos finos adicionais sem alterar poses nem iluminação.
- Cinco testes novos, comparação 9.2/9.3 em CI; resultados a verificar. Sem dependências novas. Assistência ChatGPT declarada.

## 14/12/2026 — Fase 9.4: fundo e narrativa
- Fase 9.3 aprovada (run 49371529988): 46 testes, Chromium, segurança e comparação; 172→153 chamadas, 3378→3414 triângulos. Medianas high 8,85→8,70, low 21,29→22,00 em software.
- Sinalética 3D procedural partilhada, racks e diagramas passivos, detalhe conforme perfil e cores por tema. Sem novas dependências/luzes ou alteração de navegação/demos. Cinco testes novos, comparação e capturas 9.3/9.4 em CI; confirmação pendente. ChatGPT assistiu na implementação e testes.

## 14/12/2026 — Fase 9.5: polimento e preparação 2.0
- 9.4 validada (run 49372885327), 51 testes, segurança zero, Chromium e comparação aprovados; 163 chamadas/4082 triângulos high. Câmara ajustada, palco amplo/compacto, tema persistente e interface revista. Três testes novos e regressão UI; comparação F8/9.5, orçamento gráfico e capturas. Documentação académica complementada e entrega 2.0 condicionada aos checks. Revisão/autoria pelo autor ainda necessárias. ChatGPT assistiu na implementação e testes.

## 14/12/2026 — Fase 9.6: placas premium
- 9.5 validada, pacote 2.0 e vídeo 80,625 s preservados. Utilizador pediu melhoria da qualidade das placas. Implementadas faces procedurais de alta resolução e geometria chanfrada inclinada, parafusos instanciados, shader reposicionado. Referência visual gerada por IA usada apenas para inspiração. Quatro testes, comparação e pacote 2.1 condicionados à CI. ChatGPT assistiu na implementação.

## 14/12/2026 — Fase 10: preparação da publicação estável
- Utilizador aprovou o acabamento 2.1 e autorizou integrar na main. F9.6 confirmada run 49400749574: 58 testes, browser, segurança, comparação e entrega; 163 chamadas/4508 triângulos high, ZIP 2 488 013 bytes e vídeo 83,17 s. Mediana software high 9,23 e low 21,29; limites conhecidos.
- Revisão das diferenças main→branch: sem divergências e sem alterações aos CVs/ativos ou dados dos projetos. Mantido runtime e versões de dependências. Versão 2.1.0 sincronizada no manifesto/lockfile, README e documentos revistos com evidência real; autoria pessoal continua por confirmar. CI reutiliza npm test, valida main e PRs para main, e release 2.1.0 condicionada aos checks da main com permissão de escrita isolada. Pacotes anteriores preservados. Sem submissão académica automática; ChatGPT assistiu na revisão e integração.

## 14/12/2026 — Revisão final do enquadramento académico
- Release 2.1.0 publicada, run 49409970561, vídeo 74,875 s e pacote 2 563 603 bytes. O utilizador solicitou tornar explícita a distinção entre o portefólio clássico preexistente e a navegação gráfica real desenvolvida para o e-fólio. README, autoria e checklist esclarecem a entrada /experience, seleção tridimensional, movimento da câmara e estados interativos. Três destaques reorganizados segundo o enunciado, notas anteriores preservadas como registo do processo. ChatGPT assistiu nesta revisão documental. Sem alterações à aplicação, dependências ou tag publicada. Datas/papéis anteriores, revisão visual e submissão continuam a cargo do autor.
