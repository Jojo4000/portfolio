# Developer Lab 2.1 — Do dado à interface

**João Fernandes Carvalho · Computação Gráfica · Universidade Aberta · segunda avaliação, 2026/27**

Portefólio de engenharia informática em tempo real: uma bancada contínua com três estações — Organizar (Photo Organizer), Controlar (GI&AS) e Apresentar (Portfolio). A navegação é parte da peça gráfica: a seleção de objetos ou de botões desloca e orienta uma câmara perspetiva em Three.js/WebGL. As três demonstrações são maquetes conceptuais com dados sintéticos; não executam Python/C# nem transferem ficheiros reais.

## Executar a entrega

**Requisitos:** Node.js 24.x com npm, ligação à Internet para a instalação inicial das dependências e browser atual com WebGL 2 e aceleração gráfica disponível. Não são necessárias chaves API, credenciais, Python, .NET nem o Git instalado. O acesso aos metadados GitHub é opcional.

1. Extrair o ZIP para uma pasta e abrir um terminal nessa pasta (a que contém package.json).
2. Executar este único comando, que instala as versões bloqueadas e inicia o servidor:

```bash
npm start
```

3. Abrir **http://127.0.0.1:5173/experience**. A página inicial clássica está em http://127.0.0.1:5173/. Se a porta 5173 estiver ocupada, fechar o outro servidor ou executar npm ci e npm run dev -- --port 5174. Manter o terminal aberto; Ctrl+C termina o servidor.

Depois da primeira instalação, npm run dev é suficiente. Se o browser não suportar WebGL, permanece disponível a alternativa HTML e o portefólio clássico. Internet não é necessária para as demonstrações após instalar as dependências; a API GitHub pode falhar sem impedir a consulta dos projetos.

## Explorar

- /experience: vista geral. Clicar/tocar numa estação 3D ou usar os botões (Tab/Enter). Apresentar bancada é opcional; Vista geral regressa ao enquadramento inicial.
- /experience?station=photo-organizer: escolher Ano/Local, Pré-visualizar, Executar organização, Reiniciar. Seis cartões, cinco originais e um duplicado.
- /experience?station=gias: adicionar/retirar caixas, observar quantidade, alerta e histórico. Capacidade de seis.
- /experience?station=portfolio: selecionar um nó 3D ou um botão; relações entre dados locais, metadados e UI.
- Escolher qualidade automática/reduzida/equilibrada/elevada; Mostrar métricas ativa diagnóstico. Pausar animações e preferência de movimento reduzido limitam efeitos; a seleção explícita continua disponível.
- Portefólio clássico preserva projetos, filtros, temas persistentes, metadados com cache/fallback e CVs. Não confundir a ligação de produção na main com a versão desta entrega.

## Estrutura e verificação

- src/features/experience3d/: cena e ambiente, navegação, picking, estações, modelos de dados, GLSL/partículas e desempenho.
- src/data/projects.js: catálogo original; a UI clássica e o laboratório partilham os identificadores.
- npm run lint; npm run build; npm test (58 testes Node). npm run preview permite servir a compilação, após build.
- CI em Node 24, Chromium headless com WebGL 2, testes de regressão e npm audit. Ver [validação](docs/FASE7_VALIDACAO.md) e [evidência](docs/ENTREGA/EVIDENCIA.md).
- Sem backend próprio. React controla o estado; Three.js atualiza os objetos por tempo decorrido e chama renderer.render(scene,camera). As métricas são do browser real, não FPS garantidos.

## Entrega e leitura

- [Três destaques técnicos](docs/ENTREGA/DESTAQUES.md): navegação, shader/fluxos, otimização.
- [Registo do processo](docs/DEVLOG.md) e [evidência de testes](docs/ENTREGA/EVIDENCIA.md).
- [Autoria, IA, recursos e licenças](docs/ENTREGA/AUTORIA_E_LICENCAS.md). A contribuição individual e data dos projetos anteriores requerem confirmação do autor antes da submissão.
- [Guião de vídeo](docs/ENTREGA/GUIAO_VIDEO.md), [preparação oral](docs/ENTREGA/DEFESA_ORAL.md) e [checklist](docs/ENTREGA/CHECKLIST.md).
- O ZIP preparado pelo workflow inclui VIDEO_APRESENTACAO.mp4, avisos de licenças extraídos das dependências, manifestos e relatórios. A gravação é uma demonstração automatizada da aplicação real, sem voz, não um vídeo gerado por IA nem uma filmagem de interação humana. Rever antes de submeter.

Branch experimental: feature/immersive-lab-environment. A main e a entrega F8 continuam intactas. [README do portefólio anterior](docs/README_PORTFOLIO_ORIGINAL.md).

## Branch experimental — Fase 9.1

Esta versão explora a arquitetura imersiva posterior e pavimento técnico. A entrega académica validada permanece na branch feature/interactive-3d-portfolio (commit 67f129704422b6847e985e23052956558bbf7c29). Nesta branch, npm test inclui cinco testes de arquitetura adicionais; CI compara as poses com a Fase 8. Ver [notas da Fase 9](docs/FASE9_AMBIENTE_IMERSIVO.md).

### Fase 9.2 experimental

Iluminação localizada por estação, luminárias traseiras, paletas claro/escuro e luzes de apoio ajustadas à qualidade. O fundo usa Lambert para controlar o custo; a bancada permanece PBR. Ver notas da Fase 9. Testes e comparação em CI.

### Fase 9.3 experimental

Materiais PBR centralizados, texturas procedurais pequenas controladas por qualidade, frisos e instancing da bancada. O modo reduzido não usa os novos mapas. Ver documentação da Fase 9 e comparação no GitHub Actions.

### Fase 9.4 experimental

Sinalética integrada em 3D (atlas procedural), racks passivos e diagramas de fundo, detalhes ajustáveis ao perfil gráfico. A narrativa INPUT / PROCESS / OUTPUT é conceptual. Sem mudanças nas demos ou luzes. Ver documentação da Fase 9 e comparação no GitHub Actions.

### Fase 9.5 — acabamento final

A vista ampla é predefinida; Vista compacta repõe a altura anterior. Tema claro usa a mesma preferência persistente do portefólio clássico. Câmara ajustada à arquitetura e sinalética; FOV 42°, navegação 1,2 s e apresentação 4,2 s mantidos. CI compara F8 e F9.5 em resolução igual, guarda capturas e métricas, e só após aprovação de verify/browser/security/compare gera o novo ZIP Efolio_B_Developer_Lab_2_0.zip com vídeo real. O pacote anterior continua disponível. Não substituir nem submeter automaticamente. Rever vídeo e completar declaração de autoria antes de entrega.

### Fase 9.6 — placas premium

Placas tridimensionais chanfradas e inclinadas com tipografia procedural de alta resolução, faixa cromática e fixações. A entrega 2.1 será gerada após validação; a 2.0 e a Fase 8 permanecem disponíveis.
