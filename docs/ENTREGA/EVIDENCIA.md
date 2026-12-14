# Evidência e resultados

## Execuções confirmadas (14/12/2026)
| Fase | Run GitHub Actions | Resultado confirmado |
|---|---|---|
| 1 | [49191534983](https://github.com/Jojo4000/portfolio/actions/runs/49191534983) | npm ci, lint, build |
| 2 | [49192649364](https://github.com/Jojo4000/portfolio/actions/runs/49192649364) | 8 testes |
| 3 | [49194618458](https://github.com/Jojo4000/portfolio/actions/runs/49194618458) | 16 testes após correção de variável não usada |
| 4 | [49245051602](https://github.com/Jojo4000/portfolio/actions/runs/49245051602) | 19 testes |
| 5 | [49268298217](https://github.com/Jojo4000/portfolio/actions/runs/49268298217) | 24 testes |
| 6 | [49271191303](https://github.com/Jojo4000/portfolio/actions/runs/49271191303) | 31 testes; Chromium WebGL2; métricas e capturas |
| 7 | [49297930670](https://github.com/Jojo4000/portfolio/actions/runs/49297930670) | verify, browser, security concluídos com sucesso |

Fase 7: npm audit full e produção zero entradas conhecidas. Antes 10 (3 moderadas, 6 altas, 1 crítica); produção 1 alta. Correção compatível, não forçada. Testes clássicos, API offline simulada, CVs, 404, filtros, deep links, teclado, histórico, movimento reduzido, 320/390/768/1280 px, tema, perda e reconstrução de contexto, montagem SPA, fallback sem WebGL. Os 31 testes são testes Node, não 31 testes gráficos. A regressão Chromium complementa-os.

## Valores da Fase 6 (logs do job 151589573555)
| Cena/perfil | FPS | ms/frame | CPU ms | Chamadas | Triângulos | Geometrias | Texturas | Atualizações sombra |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Geral elevada | 26,25 | 38,10 | 1,71 | 160 | 2934 | 160 | 32 | 0 |
| Geral reduzida | 15,74 | 63,54 | 1,93 | 160 | 2934 | 160 | 31 | 0 |
| Photo equilibrada | 18,39 | 54,38 | 13,12 | 119 | 1668 | 163 | 32 | 16 |
| GI&AS equilibrada | 38,36 | 26,07 | 3,19 | 144 | 2596 | 165 | 32 | 1 |
| Portfolio equilibrada | 60,00 | 16,67 | 1,44 | 101 | 2116 | 169 | 32 | 0 |

Buffer 1211×440, DPR 1 em todas. Janelas aproximadamente 1 s; Chromium headless, SwiftShader solicitado. Medições não controladas, não comparação A/B nem previsão para portátil. Não medimos GPU time, heap/leaks ou antes/depois em hardware constante.

## Fase 8
O workflow verifica novamente lint/build/test, browser e auditoria e gera uma gravação real automatizada, o ZIP e relatórios. Consultar o resultado efetivo da execução referente ao commit da entrega. Os ficheiros gerados, se presentes no ZIP, são evidência da respetiva execução; não são capturas imaginadas. A revisão visual humana, autoria individual e aceitação final são responsabilidade do autor.

## Extensão imersiva 2.0
F9.1 run 49368312138; F9.2 run 49370585313; F9.3 run 49371529988; F9.4 run 49372885327. Todos verify/browser/security/compare aprovados; 36/41/46/51 testes. F9.4: 163 chamadas e 4082 triângulos high; 159/3494 low. Consulte docs/FASE9_AMBIENTE_IMERSIVO.md para amostras e limitações. F9.5 revalida com 54 testes, comparação F8 e captura de vista ampla; resultados efetivos no run associado ao commit do ZIP. Não comparar FPS absolutos entre runners.

## Versão 2.1 — validação final pré-integração

| Versão | Run | Testes | Entrega |
|---|---|---:|---|
| 2.0 / 9.5 | [49397540697](https://github.com/Jojo4000/portfolio/actions/runs/49397540697) | 54 | [ZIP 2 459 237 bytes, vídeo 80,625 s](https://github.com/Jojo4000/portfolio/actions/runs/49397540697/artifacts/16810578709) |
| 2.1 / 9.6 | [49400749574](https://github.com/Jojo4000/portfolio/actions/runs/49400749574) | 58 | [ZIP 2 488 013 bytes, vídeo 83,166667 s](https://github.com/Jojo4000/portfolio/actions/runs/49400749574/artifacts/16814380358) |

Todos os jobs verify/browser/security/compare/delivery concluídos com sucesso. npm start executado em cópia limpa extraída do commit, lint/build/test/audit repetidos, duração MP4 validada e ZIP testado. Auditoria full e production zero vulnerabilidades conhecidas. A gravação é automatizada, não foi revista visualmente na íntegra pelo assistente.

| Métrica — mesmo runner, 1211×440, DPR 1 | 2.0 | 2.1 |
|---|---:|---:|
| Draw calls high | 163 | 163 |
| Triângulos high | 4082 | 4508 |
| Texturas high | 36 | 33 |
| FPS mediano high | 10,65 | 9,23 |
| Draw calls low | 159 | 159 |
| Triângulos low | 3494 | 3920 |
| FPS mediano low | 20,95 | 21,29 |

Três amostras curtas por perfil em Chromium software, não benchmark controlado de hardware. Orçamento 185 chamadas/6000 triângulos cumprido. Não se afirma ganho de FPS global: high caiu nesta comparação. O aumento de resolução das placas também aumenta os dados de textura apesar da redução da contagem. A fase de integração não altera código de runtime ou versões de dependências; ajusta versionamento, documentação e workflow. O commit publicado é validado novamente na main. Revisão humana e autoria anterior continuam por confirmar.

## Release oficial 2.1.0
Run [49409970561](https://github.com/Jojo4000/portfolio/actions/runs/49409970561): verify, browser, security, compare, delivery e release aprovados. Merge ec7f973d5790bc94b623577746ddeebed693bc1a. [ZIP integrado](https://github.com/Jojo4000/portfolio/actions/runs/49409970561/artifacts/16816178465), 2 563 603 bytes, vídeo 74,875 s, instalação limpa e teste ZIP aprovados. A revisão de âmbito e dos três destaques é exclusivamente documental; não modifica o runtime nem a tag v2.1.0. A nova gravação, se criada, terá os próprios tempos em video-timeline.json.
