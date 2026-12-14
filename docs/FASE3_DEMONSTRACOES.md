# Fase 3 — Demonstrações funcionais

As demonstrações são maquetes conceptuais em JavaScript/Three.js. Não executam o Python ou C# originais, não leem dados pessoais, não calculam hashes/EXIF reais e não efetuam pedidos à API. O conteúdo de projetos e ligações continua no catálogo original.

## 3.1 Photo Organizer
Selecionar a estação, escolher Ano ou Local, pré-visualizar e executar. O dry-run percorre seis registos fictícios, identifica a segunda ocorrência do fingerprint a como duplicado e calcula destinos. Ano: 2/3/1; Local: 3/2/1. O duplicado fica separado (cartão vermelho e pasta própria); nada é eliminado. Alterar a regra invalida o plano, Reiniciar restaura os seis cartões. As trajetórias partem da posição atual, interpolam posição e rotação com smoothstep durante 0,9 s, desfasadas 0,09 s por cartão; arco vertical 0,48 × sin(pi*u). A pausa congela movimentos e a preferência de movimento reduzido aplica as poses finais sem animação. Os totais indicam o estado lógico imediatamente, ainda que os cartões estejam em trânsito.

## 3.2 GI&AS
Cinco unidades iniciais, seis posições físicas. Adicionar/retirar uma unidade e manter os últimos cinco movimentos. Quantidade limitada a [0,6]; alerta baixo em 1–2, vazio em 0. As caixas são pré-alocadas, e visibility representa o saldo. O contador é uma CanvasTexture reutilizada, sem criar texturas a cada alteração. Dados fictícios.

## 3.3 Portfolio
Três nós: dados locais, serviços/metadados e UI. Duas ligações conceptuais alimentam a interface. Selecionar pelo botão ou pelo próprio nó 3D após a chegada da câmara. Destacar módulo, vizinhos e ligações; painel apresenta o papel do módulo. Repor grafo completo. Não afirma relações de execução em tempo real nem faz chamadas de rede.

## Arquitetura e testes
React mantém três reducers independentes; cada efeito envia o estado ao controlador Three.js. Cada estação tem setState e, quando necessário, update. O render loop não altera estado React por frame. Raycasting ignora hierarquias invisíveis e permite selecionar módulos internos apenas na estação ativa, após a viagem. Os modelos de estado não dependem de React/WebGL. Oito testes novos verificam regras, contagem, reset, geometrias e seleção com Three.js real e Canvas2D simulado. CI executa também os oito testes de Fase 2, lint e build. Falta validar visualmente em WebGL e com toque/teclado real, medir desempenho e gravar vídeo. As escolhas de seis fotografias/caixas, limites, duração e cores foram feitas para manter a maquete pequena e legível. Assistência de ChatGPT declarada.
