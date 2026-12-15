# Evidências e resultados — Developer Lab

Registo dos testes, comparações de desempenho e validação do pacote de entrega. O processo de desenvolvimento encontra-se no [DEVLOG](../DEVLOG.md).

## 1. Validação da aplicação

| Verificação | Resultado confirmado na versão 2.1.0 |
|---|---|
| Instalação e execução | npm start executado numa cópia limpa do projeto |
| Qualidade do código | Lint e build aprovados |
| Testes automatizados | 58 testes Node aprovados |
| Browser | Chromium com WebGL 2, navegação e interação verificadas |
| Compatibilidade | Teclado, histórico, temas, dimensões de ecrã, movimento reduzido e recuperação de contexto |
| Segurança | Auditoria npm sem vulnerabilidades conhecidas |
| Empacotamento | ZIP íntegro e duração do vídeo dentro dos 60–90 segundos |

Os testes Node são complementados pelos testes em browser. As validações podem ser consultadas na [execução da release oficial](https://github.com/Jojo4000/portfolio/actions/runs/49409970561).

## 2. Evolução dos testes

| Etapa | Testes Node aprovados | Execução |
|---|---:|---|
| Navegação | 8 | [49192649364](https://github.com/Jojo4000/portfolio/actions/runs/49192649364) |
| Demonstrações | 16 | [49194618458](https://github.com/Jojo4000/portfolio/actions/runs/49194618458) |
| Acabamento | 19 | [49245051602](https://github.com/Jojo4000/portfolio/actions/runs/49245051602) |
| Efeitos gráficos | 24 | [49268298217](https://github.com/Jojo4000/portfolio/actions/runs/49268298217) |
| Desempenho e validação | 31 | [49271191303](https://github.com/Jojo4000/portfolio/actions/runs/49271191303) |
| Ambiente imersivo 2.0 | 54 | [49397540697](https://github.com/Jojo4000/portfolio/actions/runs/49397540697) |
| Developer Lab 2.1 | 58 | [49400749574](https://github.com/Jojo4000/portfolio/actions/runs/49400749574) |

## 3. Medições de desempenho

O painel de métricas permite observar o desempenho durante a execução. Na fase 9.3, o agrupamento dos elementos reduziu as chamadas de desenho de 172 para 153 ([comparação](https://github.com/Jojo4000/portfolio/actions/runs/49371529988)).

Comparação das versões 2.0 e 2.1, no mesmo ambiente de teste, com vista compacta de 1211 × 440 píxeis:

| Métrica | 2.0 | 2.1 |
|---|---:|---:|
| Chamadas de desenho — elevada | 163 | 163 |
| Triângulos — elevada | 4082 | 4508 |
| Texturas — elevada | 36 | 33 |
| FPS mediano — elevada | 10,65 | 9,23 |
| Chamadas de desenho — reduzida | 159 | 159 |
| Triângulos — reduzida | 3494 | 3920 |
| FPS mediano — reduzida | 20,95 | 21,29 |

A versão 2.1 respeitou os limites de 185 chamadas de desenho e 6000 triângulos. O detalhe das placas aumentou sem acrescentar chamadas de desenho, mas com um custo no FPS observado em qualidade elevada. A diminuição do número de texturas não significa necessariamente menor utilização de memória. As amostras são curtas e foram recolhidas em Chromium com rendering por software solicitado; não representam uma avaliação de uma placa gráfica física nem demonstram um aumento geral de FPS.

[Resultados da comparação 2.0/2.1](https://github.com/Jojo4000/portfolio/actions/runs/49400749574).

## 4. Vídeo e pacote de entrega

| Versão | Duração | ZIP validado |
|---|---:|---|
| Release oficial 2.1.0 | 74,875 s | [2 563 603 bytes](https://github.com/Jojo4000/portfolio/actions/runs/49409970561/artifacts/16816178465) |
| Revisão documental anterior | 74,875 s | [2 603 891 bytes](https://github.com/Jojo4000/portfolio/actions/runs/49426267229/artifacts/16826483383) |

O vídeo é uma gravação automatizada da aplicação real, sem narração. A duração e a integridade do ZIP foram verificadas automaticamente; a revisão visual integral deve ser feita antes da submissão. Os tempos dos destaques constam de video-timeline.json.

[Validações e pacote da main](https://github.com/Jojo4000/portfolio/actions/workflows/developer-lab-checks.yml?query=branch%3Amain). Consultar a execução referente ao commit da entrega para obter o ZIP mais recente. A revisão documental não altera o código gráfico nem a release publicada.
