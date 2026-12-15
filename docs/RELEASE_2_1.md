# Developer Lab 2.1.0 — versão final

Integração de uma experiência tridimensional interativa, desenvolvida no âmbito da unidade curricular de Computação Gráfica, no portefólio pessoal anteriormente existente.

## Funcionalidades

- Laboratório tridimensional organizado em três estações: Photo Organizer, GI&AS e Personal Developer Portfolio.
- Navegação em tempo real através da seleção de objetos 3D e do movimento suave da câmara.
- Demonstrações interativas, shaders GLSL e animações associadas aos fluxos de informação.
- Ambiente imersivo com iluminação diferenciada, materiais procedurais, sinalética e placas tridimensionais.
- Modos de qualidade gráfica, painel de métricas, temas claro e escuro, vista ampla e compacta e navegação por teclado.
- Preservação do portefólio clássico e integração da nova experiência na rota /experience.

## Validação e entrega

- Instalação e execução através de npm start.
- Compilação, 58 testes automatizados, testes em Chromium com WebGL 2 e auditoria das dependências aprovados.
- Comparação de desempenho entre versões e validação automática do vídeo e do pacote ZIP.
- Documentação académica consolidada: README, três destaques, notas técnicas complementares, registo de desenvolvimento, evidências e declaração de autoria e licenças.

A [release oficial v2.1.0](https://github.com/Jojo4000/portfolio/releases/tag/v2.1.0) foi publicada após as validações da main. As revisões documentais posteriores não alteram a aplicação. O pacote académico atualizado encontra-se nos artifacts da [execução correspondente na main](https://github.com/Jojo4000/portfolio/actions/workflows/developer-lab-checks.yml?query=branch%3Amain).

## Execução

Node.js 24.x, npm, ligação à Internet para a instalação inicial e browser atual com WebGL 2. Extrair o ZIP, abrir o terminal na pasta que contém package.json e executar:

```bash
npm start
```

Abrir http://127.0.0.1:5173/experience.

[Developer Lab online](https://portfolio-tau-virid-09t9khf8hz.vercel.app/experience) · [Portefólio clássico](https://portfolio-tau-virid-09t9khf8hz.vercel.app/) · [Registo de desenvolvimento](DEVLOG.md) · [Evidências](ENTREGA/EVIDENCIA.md) · [Autoria e licenças](ENTREGA/AUTORIA_E_LICENCAS.md).
