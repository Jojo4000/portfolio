# João Fernandes Carvalho — Portfolio | Developer Lab 2.1

Personal software engineering portfolio built with React, Vite and Three.js. Classic portfolio with projects, CVs and GitHub metadata, plus an interactive real-time 3D laboratory for exploring three conceptual demonstrations.

**Website:** [Portefólio](https://portfolio-tau-virid-09t9khf8hz.vercel.app/) · [Developer Lab](https://portfolio-tau-virid-09t9khf8hz.vercel.app/experience)

## E-fólio B — âmbito da avaliação (ler primeiro)

**A peça submetida para avaliação é o Developer Lab, em `/experience`.** Entrada local direta: [http://127.0.0.1:5173/experience](http://127.0.0.1:5173/experience). Entrada online complementar: [Developer Lab](https://portfolio-tau-virid-09t9khf8hz.vercel.app/experience). Para executar o ZIP, seguir as instruções abaixo e usar `npm start`.

**Trabalho anterior:** o portefólio pessoal clássico em React/Vite, incluindo apresentação, catálogo de projetos, competências, formação, CVs e contactos, já existia antes desta avaliação.

**Trabalho realizado no âmbito desta avaliação:** conceção e desenvolvimento incremental da experiência gráfica Developer Lab, com assistência do ChatGPT na implementação, testes e documentação. Inclui a rota independente, a cena tridimensional, navegação e interação, demonstrações conceptuais, iluminação, materiais, shaders, animações, otimização e integração no portefólio anterior.

**A navegação é computação gráfica em tempo real, não um fundo decorativo.** O visitante escolhe uma das três estações clicando na própria geometria 3D (raycasting) ou através dos controlos acessíveis. Essa escolha modifica a posição e a orientação da câmara, desloca-a pelo espaço e revela o projeto correspondente. As demonstrações alteram a posição, visibilidade e aparência dos objetos segundo as ações do visitante. O rendering é efetuado com `THREE.WebGLRenderer` e `renderer.render(scene, camera)` no ciclo de animação. Não é um vídeo nem um construtor de sites. Os controlos HTML e o fallback não substituem a experiência gráfica quando WebGL está disponível.

O portefólio clássico permanece como complemento profissional e alternativa acessível; não é a peça de navegação gráfica submetida. A escolha de manter as duas versões é intencional.

## Developer Lab — Do dado à interface

Computação Gráfica · Universidade Aberta · 2026/27. A bancada representa três fluxos: Organizar (Photo Organizer), Controlar (GI&AS) e Apresentar (Portfolio). A navegação é parte da peça gráfica: a seleção desloca e orienta uma câmara perspetiva em Three.js/WebGL. São maquetes conceptuais com dados sintéticos; não executam Python/C# nem transferem ficheiros reais.

- Arquitetura modular imersiva, iluminação por estação, materiais/texturas procedurais e placas metálicas com tipografia de alta resolução.
- Raycasting, navegação por teclado, deep links, animação cinematográfica opcional, redução de movimento e alternativa HTML se WebGL falhar.
- Três níveis de qualidade e diagnóstico gráfico; vista ampla/compacta e tema partilhado com a versão clássica.
- O portefólio clássico preserva filtros, páginas de projeto, CVs, metadados GitHub, cache e fallback.

## Executar localmente / Run locally

Requisitos: Node.js 24.x, npm, browser atual com WebGL 2 e ligação à Internet para a instalação inicial. Não são necessárias chaves API, credenciais, Python, .NET ou Git para correr a cópia ZIP.

Abrir o terminal na pasta que contém package.json e executar o único comando documentado:

```bash
npm start
```

Abrir http://127.0.0.1:5173/experience (clássico: http://127.0.0.1:5173/). O comando instala as dependências bloqueadas e inicia Vite. Ctrl+C termina o servidor. Após instalação, npm run dev é suficiente. Se 5173 estiver ocupada, fechar o outro servidor ou usar npm ci e npm run dev -- --port 5174. Sem WebGL, continuam disponíveis as demos HTML e as páginas clássicas. Internet não é necessária para as demos após instalar as dependências; a API GitHub é opcional.

## Explorar

- /experience: selecionar estações por clique/toque/teclado; Apresentar bancada é opcional; Vista geral regressa ao enquadramento inicial.
- /experience?station=photo-organizer: escolher Ano/Local, Pré-visualizar, Executar organização, Reiniciar. Seis cartões, um duplicado.
- /experience?station=gias: adicionar/retirar caixas, observar quantidade, alerta e histórico. Capacidade de seis.
- /experience?station=portfolio: selecionar um nó 3D ou botão; relações conceptuais entre dados, metadados e UI.
- Qualidade gráfica, Mostrar métricas, Vista compacta, Tema claro, Pausar animações. O diagnóstico é observado no browser, não garantia de FPS.

## Arquitetura e qualidade

src/features/experience3d/ contém cena, ambiente, navegação, picking, estações, modelos de dados, GLSL/partículas e desempenho. src/data/projects.js partilha identificadores do catálogo original. React controla estado; Three.js atualiza objetos por tempo decorrido e chama renderer.render(scene,camera). Sem backend próprio.

```bash
npm run lint
npm run build
npm test
```

58 testes Node. GitHub Actions valida instalação bloqueada, lint, build, Chromium WebGL2, regressões, segurança e orçamento gráfico. A main é a branch de publicação no Vercel. Em pushes à main e à branch imersiva, a comparação gráfica e o empacotamento são executados após os checks aplicáveis; pull requests para main verificam código, browser e segurança. A publicação da release 2.1.0 depende de todos os jobs bem-sucedidos da main.

## Entrega académica e documentação

- [Três destaques técnicos](docs/ENTREGA/DESTAQUES.md), [registo de desenvolvimento](docs/DEVLOG.md), [evidência](docs/ENTREGA/EVIDENCIA.md) e [evolução imersiva](docs/FASE9_AMBIENTE_IMERSIVO.md).
- [Autoria, IA e licenças](docs/ENTREGA/AUTORIA_E_LICENCAS.md) e [notas técnicas detalhadas](docs/ENTREGA/DESTAQUES_NOTAS_PROCESSO.md).
- [Último ZIP validado na main antes desta revisão documental](https://github.com/Jojo4000/portfolio/actions/runs/49421210423/artifacts/16823068471), commit 6beff4ab2a14cf0b7e030c42db43f37dedfd0a9b, vídeo automatizado de 74,875 s, 2 582 013 bytes. Para descarregar o pacote que inclui as últimas alterações à documentação, consultar a [execução mais recente na main](https://github.com/Jojo4000/portfolio/actions/workflows/developer-lab-checks.yml?query=branch%3Amain) e o respetivo artifact Efolio_B_Developer_Lab_2_1. Os artifacts têm retenção limitada; conservar cópia local.
- O ZIP inclui código, documentação, vídeo real automatizado sem narração, avisos de licenças, relatório de auditoria e identificação do commit. A autoria individual e as datas dos trabalhos anteriores precisam de confirmação pelo autor. Rever o vídeo e o conteúdo dos CVs antes de submeter. Nenhuma submissão académica é automática.

Histórico preservado: [Developer Lab 2.0](https://github.com/Jojo4000/portfolio/tree/cf32f1195eb8fca3951d3dc921ea1b2d71bd97ba) e [README anterior](docs/README_PORTFOLIO_ORIGINAL.md). [Notas da release](docs/RELEASE_2_1.md).
