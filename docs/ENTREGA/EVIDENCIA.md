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
