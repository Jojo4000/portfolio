# Declaração de autoria, ferramentas e recursos — a rever pelo autor

## Âmbito: trabalho anterior versus trabalho desta avaliação
A peça avaliada é a experiência Developer Lab em `/experience`, desenvolvida incrementalmente para esta avaliação sobre o portefólio clássico já existente. A homepage, o catálogo, os CVs e os projetos anteriores são conteúdo de suporte e não são apresentados como trabalho gráfico novo. A cena, a navegação por câmara e raycasting, os estados visuais interativos, os efeitos GLSL, os materiais e a otimização constituem a componente gráfica nova, com assistência substancial de IA. O código de referência anterior à experiência está em https://github.com/Jojo4000/portfolio/tree/29e2f39105a1946c7b08bb5ed593d99f5748a735. Os papéis individuais e as datas dos trabalhos anteriores devem ser confirmados pelo autor.

## Autoria e papel
**Autor do portefólio submetido:** João Fernandes Carvalho. O portefólio clássico já existia antes desta avaliação. A experiência Developer Lab foi desenvolvida incrementalmente em dezembro de 2026 para Computação Gráfica, a partir do portefólio anterior.

Participação confirmada pela conversa: seleção da opção B (bancada de fluxos), aprovação da prévia inicial, definição do âmbito das três peças, pedido de comentários explicativos, autorização das alterações à branch, decisões de prosseguir fase a fase. O ChatGPT prestou assistência substancial, incluindo implementação do código gráfico e React, testes, CI, documentação e preparação da gravação/ZIP. Não declarar que todo o código foi escrito manualmente. A validação e explicação pessoal das decisões e do código são necessárias.

| Projeto anterior | Informação verificável | Papel e data a completar pelo autor antes da entrega |
|---|---|---|
| Photo Organizer CLI | Repositório Organizer; README identifica AF3–AF7 de Programação por Objetos. | Indicar ano/semestre, módulos e testes concretamente realizados, se individual ou equipa. |
| GI&AS | Catálogo original descreve C#/.NET, MVC, movimentos de stock e inventário. | Indicar ano/semestre, composição da equipa se aplicável e responsabilidade individual concreta. |
| Personal Developer Portfolio | Portefólio pessoal React/Vite, repositório de João, existente antes de 14/12/2026. | Indicar data de desenvolvimento anterior e assistência utilizada nessa versão. |

Não foram inferidos papéis individuais pelo facto de um repositório estar na conta do autor. Não assinar esta declaração como completa sem preencher os pontos acima. A maquete 3D não incorpora os programas Python/C# nem bibliotecas dessas aplicações; liga às páginas do catálogo e aos projetos reais.

## IA
ChatGPT (OpenAI), 13–14/12/2026: apoio à auditoria, conceito, arquitetura, implementação incremental de Three.js/GLSL e React, comentários, testes, integração GitHub, correção de dependências, notas técnicas, guião e automatização da gravação. Decisões do utilizador e limitações estão no DEVLOG. Não se declara utilização de outras ferramentas de IA sem confirmação. O vídeo automatizado, quando gerado, grava a aplicação real com Playwright/Chromium, sem voz sintética.

## Dependências diretas (versões do lockfile)
| Biblioteca | Versão bloqueada | Licença declarada no pacote | Uso |
|---|---|---|---|
| react | 19.2.8 | MIT | Runtime |
| react-dom | 19.2.8 | MIT | Runtime |
| react-router | 8.5.4 | MIT | Runtime |
| three | 0.180.0 | MIT | Runtime |
| @eslint/js | 10.0.1 | MIT | Desenvolvimento |
| @types/react | 19.2.18 | MIT | Desenvolvimento |
| @types/react-dom | 19.2.4 | MIT | Desenvolvimento |
| @vitejs/plugin-react | 6.0.5 | MIT | Desenvolvimento |
| eslint | 10.17.0 | MIT | Desenvolvimento |
| eslint-plugin-react-hooks | 7.1.1 | MIT | Desenvolvimento |
| eslint-plugin-react-refresh | 0.5.3 | MIT | Desenvolvimento |
| globals | 17.9.0 | MIT | Desenvolvimento |
| vite | 8.4.3 | MIT | Desenvolvimento |

O relatório de licenças do ZIP (THIRD_PARTY_NOTICES.md) é gerado a partir dos pacotes instalados com npm ci e inclui avisos LICENSE/COPYING/NOTICE disponíveis. As dependências transitivas são inventariadas a partir do lockfile; pacotes opcionais de outras plataformas podem não estar instalados e são assinalados. Não se atribui uma licença nova ao código pessoal sem autorização.

## Ferramentas e recursos
- Node.js (MIT, com componentes de terceiros), npm CLI (Artistic-2.0), Git (GPL-2.0), GitHub e GitHub Actions (serviços sujeitos aos respetivos termos), Vercel (serviço de deployment), VS Code (produto Microsoft; Code - OSS MIT, binário sob termos Microsoft). Não distribuímos estes executáveis.
- Playwright 1.58.2 (Apache-2.0), Chromium (BSD-3-Clause e várias licenças de terceiros), FFmpeg (licença dependente da configuração da build, LGPL/GPL; libx264 pode implicar GPL), Python 3 (PSF), zip (Info-ZIP) usados no runner para testes/empacotamento; executáveis não distribuídos.
- Geometrias da bancada e demonstrações geradas por código; cartões/imagens sintéticos Canvas2D, etiquetas CanvasTexture e shader GLSL do projeto assistido por IA. Não foram importados modelos, texturas fotográficas, áudio ou fontes externas para a experiência 3D. Fontes de sistema; nenhuma fonte do sistema é redistribuída.
- Portefólio clássico conserva favicon e CVs existentes. Confirmar autoria/permissões dos recursos anteriores, incluindo qualquer conteúdo pessoal dos CVs, antes da submissão. Os PDFs são materiais do portefólio, não novos recursos gráficos.
- Referências do briefing (bruno-simon.com, itomdev.com, paodao.fr): referências propostas pelo professor; não se afirma copiar código ou ativos destes sites nem ter realizado uma análise que não foi comprovada.

A declaração enumera ferramentas utilizadas e fontes de licenças; não constitui parecer jurídico. O autor deve rever, completar as contribuições anteriores e confirmar o conteúdo antes de submeter.

## Extensão experimental Developer Lab 2.0 — 14/12/2026
O autor escolheu a direção ambiente imersivo e autorizou as subfases 9.1–9.5. ChatGPT implementou e testou arquitetura modular, luzes por qualidade, acabamentos procedurais, atlas de glifos 5×7 e sinalética, racks, composição de câmara, interface e preparação do novo pacote. Não foram importados ativos externos nem adicionadas dependências de runtime. A sinalética decorativa é texto/bitmap criado por código, não fonte de terceiros. O autor deve rever o resultado, declarar a assistência e confirmar papéis/datas anteriores.

## Placas 2.1
Referência visual gerada pelo ChatGPT/ImageGen a pedido de melhoria das placas; não integrada como imagem/textura no código. ChatGPT implementou geometria e tipografia procedurais com fontes do sistema e testes. Sem ativos externos novos.

## Integração estável 2.1.0
O utilizador aprovou o acabamento e autorizou a integração na main. ChatGPT assistiu na revisão de documentação, configuração CI e integração. As contribuições/datas dos projetos anteriores continuam a requerer preenchimento pelo autor; não foram inferidas nem assinadas.
