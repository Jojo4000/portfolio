# Preparação para eventual defesa oral (5–10 minutos)

Usar estas perguntas para estudar o código; não decorar respostas sem executar a aplicação. O professor avalia a compreensão e as decisões do autor.

1. **Porque uma bancada?** Metáfora escolhida para três fluxos: organizar fotografias, controlar inventário, apresentar informação. A navegação é a interação principal, não decoração.
2. **O que fazem X/Y/Z?** X é posição lateral, Y altura, Z frente; grupos transformam filhos por hierarquia. Distinguir coordenadas locais, mundo, vista e clip.
3. **Porque perspetiva e FOV 42°?** Profundidade e leitura dos volumes; FOV vertical em graus, resize recalcula aspect e projection. Valores de design, não métricas.
4. **Como o clique seleciona?** Converter CSS para NDC, inverter Y, Raycaster da câmara, interseções por distância, subir pai até raiz. Por que ignorar objetos invisíveis? Para não selecionar caixas ausentes.
5. **Como se move a câmara?** Lerp posição e alvo, smoothstep t²(3−2t), lookAt, arco sin(πu) em Z/Y; interromper na pose atual. Não garante continuidade de velocidade.
6. **O que é RAF e delta time?** requestAnimationFrame agenda frames; segundos decorridos controlam movimento, render desenha. Separador oculto cancela loop; retoma sem somar tempo oculto.
7. **O que é o shader?** Vertex transforma posição com matrizes; fragment calcula cor/alpha com UV e uniforms. Explicar smoothstep e máscara. O shader não cria partículas; CPU calcula trajetórias.
8. **Como o estado afeta o 3D?** React reducers, efeitos enviam estados ao controlador. Meshes reutilizados; preview não move cartões; duplicado identificado por fingerprint sintético; não faz EXIF/hash real.
9. **Como as caixas e o grafo funcionam?** Capacidade [0,6], visibilidade, alerta ≤2; seleção de nó altera escala/cor e ligações relevantes. Sem ligação a C# ou API em tempo real.
10. **O que é instancing?** Uma geometria e material, matrizes por instância; 43→2 nos dois grupos. Não alegar redução de 95% de toda a cena.
11. **Como são calculadas as sombras?** Projeção ortográfica da luz, mapa de profundidade e PCF, bias/normalBias; recalcular se os objetos físicos mudarem, não apenas por movimento da câmara.
12. **Porque limitar DPR?** Píxeis crescem com DPR²; perfis e limites de buffer. Automático usa heurística, não potência GPU medida.
13. **O que mediste?** FPS e contadores em janelas de cerca de 1 s, Chromium software; explicar valores contraintuitivos e ausência de benchmark controlado. Tempo CPU não é GPU.
14. **Que erros aconteceram?** 403 remoto inicial; limitação DNS/Node local; variável não usada na Fase 3; 10 vulnerabilidades em auditoria, correção compatível e nova auditoria zero; WebGL real inicialmente pendente, depois validado.
15. **Como garantiste fallback?** Error Boundary, context lost, reconstrução com estado React, alternativa HTML. Testes verificam um canvas, não ausência absoluta de leaks.
16. **Que parte fizeste e que parte a IA fez?** Descrever decisões reais, código compreendido, aprovação e assistência substancial, datas/papéis anteriores a confirmar. Não atribuir a si trabalho que não realizou.

## Exercício de preparação
Abrir cameraController.js, stationScan.js e quality.js. Explicar em voz alta as equações, alterar localmente um parâmetro de cada (e voltar ao original), observar efeito e testar navegação. Experimentar modo reduzido e uma operação de cada estação. Só depois fechar notas e submeter.
