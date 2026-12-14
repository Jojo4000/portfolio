# Developer Lab — Fase 1 (Bancada de fluxos)

A base gráfica fica isolada em /experience com carregamento diferido. As três estações representam os projetos reais Photo Organizer, GIAS e Portfolio. Os objetos e dados de demonstração são fictícios e não executam os programas originais.

## Execução
Node.js 24.x, npm e browser atual com WebGL 2. Na branch feature/interactive-3d-portfolio, executar npm ci, seguido de npm run dev. Abrir o endereço Vite e clicar em Explorar Developer Lab em 3D. A rota direta /experience também está disponível. O portefólio clássico permanece acessível. Na Fase 1 a câmara é fixa e o tema segue data-theme do clássico.

## Arquitetura e conceitos
- Experience3D.jsx: ciclo de vida, tratamento de erro, ligação ao clássico.
- components/ExperienceHUD.jsx: catálogo existente por ID, slugs reais.
- data/stations.js: X horizontal, Y vertical e Z frontal; posições e poses futuras. FOV vertical 42 graus, planos de corte 0,1 e 90.
- scene/createLabScene.js: WebGLRenderer, perspetiva, resize, animação por tempo decorrido, limpeza e perda de contexto. DPR máximo 1,5.
- environment/createLabEnvironment.js: bancada, chão, grelha, iluminação, tema.
- stations/: modelos procedurais distintos. CanvasTexture cria etiquetas e imagens fictícias; materiais standard respondem à luz, materiais básicos são usados para gráficos e indicadores.

## Recursos e autoria
- Código clássico anterior de João Fernandes Carvalho. O papel individual nos projetos deve ser confirmado pelo autor.
- Three.js 0.180.0, MIT: https://github.com/mrdoob/three.js/blob/r180/LICENSE.
- React, React DOM, React Router e Vite mantêm as versões e licenças existentes; confirmar declaração completa antes da submissão.
- Geometria e imagens sintéticas por código; sem modelos, fotografias, sons ou fontes externos na cena.
- ChatGPT: assistência na arquitetura, escrita, documentação e testes. Aprovação do conceito e compreensão técnica são responsabilidade do estudante.

## Limitações e testes
Cinco verificações estruturais da prévia aprovadas. Instalação npm, lint/build completos e validação em WebGL integrado não executados no ambiente local por DNS e versão Node incompatível. O lockfile foi atualizado manualmente com metadados verificados em lockfiles públicos. Executar npm ci, npm run lint e npm run build com Node 24. Não foram medidos FPS nem gravado vídeo final. A navegação gráfica e demonstrações serão acrescentadas nas fases seguintes.
