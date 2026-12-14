# Developer Lab 2.1.0

Versão estável do portefólio João Fernandes Carvalho, com integração da experiência imersiva Three.js no portefólio React existente.

## Destaques

- Três estações interativas, navegação em tempo real, shader GLSL, fluxos conceptuais, apresentação cinematográfica.
- Arquitetura imersiva, iluminação adaptada à qualidade, acabamentos procedurais, sinalética e placas 3D de alta resolução.
- Tema persistente partilhado, vista ampla/compacta, acessibilidade por teclado, redução de movimento e fallback WebGL.
- Portefólio clássico preservado. 58 testes unitários, regressão Chromium, auditoria npm, comparação de desempenho e empacotamento automatizado.

## Execução

Node.js 24.x, npm, browser atual com WebGL 2. Na pasta do projeto: `npm start`. Abrir http://127.0.0.1:5173/experience.

## Validação pré-integração

[Run 49400749574](https://github.com/Jojo4000/portfolio/actions/runs/49400749574) aprovou todos os jobs da versão 2.1. 163 draw calls e 4508 triângulos em vista geral compacta elevada, dentro de 185/6000; mediana 9,23 FPS em Chromium headless com software solicitado, não desempenho de GPU física. Vídeo 83,17 s; ZIP validado de 2 488 013 bytes. Os resultados da integração serão associados ao workflow desta release.

A release publica o código-fonte, não uma submissão académica. O ZIP e o vídeo permanecem nos artifacts do workflow; descarregar e conservar localmente. Rever pessoalmente vídeo, autoria, licenças e dados dos CVs antes da submissão. Assistência substancial de ChatGPT declarada em docs/ENTREGA/AUTORIA_E_LICENCAS.md.

[Portefólio online](https://portfolio-tau-virid-09t9khf8hz.vercel.app/) · [Developer Lab](https://portfolio-tau-virid-09t9khf8hz.vercel.app/experience)
