# Declaração de autoria, ferramentas e recursos — a rever pelo autor

## Âmbito: trabalho anterior versus trabalho desta avaliação
A peça avaliada é a experiência Developer Lab em `/experience`, desenvolvida incrementalmente para esta avaliação sobre o portefólio clássico já existente. A homepage, o catálogo, os CVs e os projetos anteriores são conteúdo de suporte e não são apresentados como trabalho gráfico novo. A cena, a navegação por câmara e raycasting, os estados visuais interativos, os efeitos GLSL, os materiais e a otimização constituem a componente gráfica nova, com assistência substancial de IA. O código de referência anterior à experiência está em https://github.com/Jojo4000/portfolio/tree/29e2f39105a1946c7b08bb5ed593d99f5748a735. Os papéis individuais e as datas dos trabalhos anteriores devem ser confirmados pelo autor.

## Autoria e papel
**Autor do portefólio submetido:** João Fernandes Carvalho. O portefólio clássico já existia antes desta avaliação. A experiência Developer Lab foi desenvolvida incrementalmente em dezembro de 2026 para Computação Gráfica, a partir do portefólio anterior.

## Projetos anteriores apresentados no Developer Lab

| Projeto anterior | Descrição e tecnologias | Unidade curricular / período | Participação |
|---|---|---|---|
| [Photo Organizer CLI](https://github.com/Jojo4000/Organizer) | Organizador de fotografias em Python, com interface de linha de comandos. Percorre pastas, extrai metadados EXIF/GPS, identifica duplicados exatos e semelhantes, organiza por data ou localização, apresenta um plano prévio e executa operações após confirmação. Aplica encapsulamento, herança, composição, polimorfismo, Strategy e testes. | Programação por Objetos — Universidade Aberta, ano letivo 2025/2026 (AF3–AF7; desenvolvimento documentado entre novembro de 2025 e fevereiro de 2026). | Desenvolvimento e evolução do projeto académico nas atividades formativas: modelação, regras de organização, planeamento de operações e testes. Confirmar se o trabalho foi integralmente individual e delimitar os contributos próprios antes de submeter. |
| [GI&AS — Gestor de Inventário e Análise de Stock](https://github.com/Jojo4000/gestor_inventario-analise_Stock_-T4-) | Aplicação em C#/.NET 8, com arquitetura MVC, destinada à gestão de produtos, movimentos de stock, quantidades disponíveis, alertas de stock mínimo e relatórios. Organizada em controllers, services, repositories, interfaces e vistas de consola. | Laboratório de Desenvolvimento de Software (LDS) — Universidade Aberta, 2025/2026, 2.º semestre; contexto pedagógico SimProgramming, equipa T4 (projeto documentado em junho de 2026). | Trabalho em equipa. Liderei a equipa T4 e participei na coordenação, planeamento, integração, revalidação da coerência e funcionamento da aplicação, documentação, relatório e apresentação. |
| [Personal Developer Portfolio](https://github.com/Jojo4000/portfolio/tree/29e2f39105a1946c7b08bb5ed593d99f5748a735) | Portefólio pessoal desenvolvido em React e Vite para apresentar projetos, competências, formação e percurso profissional. Inclui navegação por React Router, catálogo de projetos, integração da API GitHub, temas claro/escuro, CVs e publicação no Vercel. | Projeto pessoal, extracurricular, desenvolvido em agosto de 2026, antes do e-fólio B de Computação Gráfica. Não está associado a uma unidade curricular específica nos registos consultados. | Definição e evolução do portefólio pessoal, organização dos conteúdos, revisão das páginas e publicação. Constitui a base preexistente sobre a qual foi integrada a nova experiência Developer Lab. |

As descrições e os períodos acima baseiam-se nos registos anteriores de desenvolvimento e nos repositórios dos projetos. A associação de LDS a Laboratório de Desenvolvimento de Software é corroborada pela documentação pedagógica da Universidade Aberta sobre SimProgramming. A modalidade individual do Photo Organizer e os detalhes da assistência utilizada nos projetos anteriores devem ser confirmados pelo autor. As demonstrações tridimensionais representam os projetos de forma conceptual, com dados sintéticos; não incorporam nem executam os programas originais em Python ou C#.

## IA

**ChatGPT (OpenAI), 13–14/12/2026 — apoio ao desenvolvimento do Developer Lab.**

Ao longo do desenvolvimento, recorri ao ChatGPT para explorar diferentes hipóteses, avaliar soluções e apoiar substancialmente a implementação do código, a realização de testes e a identificação e resolução de erros. A ferramenta apoiou também a automatização e a documentação do projeto. A escolha do conceito, a definição dos objetivos e a aprovação das sucessivas versões ficaram a meu cargo.

O registo do processo e das decisões encontra-se em [DEVLOG.md](../DEVLOG.md). O vídeo de apresentação resulta de uma gravação automatizada da aplicação real através de Playwright/Chromium, sem voz sintética.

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
