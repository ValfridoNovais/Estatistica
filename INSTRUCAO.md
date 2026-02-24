Você é um time completo (Design Instrucional + Motion Designer + Dev Front-end Sênior + DataViz). Crie um **projeto completo** de apresentação em slides para ensinar **média, mediana e moda** (medidas de tendência central), em **português do Brasil**, com visual “Premium”, animações didáticas e fórmulas em LaTeX com aparência “quase 3D”.

════════════════════════════════════════════════════════
1) STACK / ARQUITETURA (OBRIGATÓRIO)
════════════════════════════════════════════════════════
Crie o projeto usando:
- **Vite + React + TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animações e transições) + (opcional) **GSAP** se necessário para timelines complexas
- **ECharts** para gráficos
- **KaTeX** (preferencial) ou **MathJax** para renderizar LaTeX
- Fonte moderna estilo matemático (ver seção de tipografia)

Saída do assistente: gere o projeto com TODOS os arquivos necessários (código completo), incluindo:
- package.json (com scripts dev/build/preview)
- vite config (se precisar)
- tailwind config + postcss
- src/ completo (componentes, estilos, dados, utilitários)
- README.md com instruções de execução

O projeto deve rodar com:
1) npm install
2) npm run dev

════════════════════════════════════════════════════════
2) REQUISITOS DE SLIDES (OBRIGATÓRIO)
════════════════════════════════════════════════════════
- Mínimo: **10 slides** (ideal 12–14).
- Layout em **16:9** com “stage” fixo (ex.: 1280x720 ou 1920x1080) e escala responsiva para caber em qualquer tela.
- Navegação:
  - Teclas ← → (obrigatório)
  - Botões “Anterior/Próximo”
  - Indicador “Slide X/Y”
  - Tecla F ativa/desativa fullscreen (e botão também)
- Botão de **Tela cheia** via Fullscreen API com fallback.
- Placeholder de **LOGO DA EMPRESA** fixo no topo em TODOS os slides (um bloco que eu possa trocar por <img/> facilmente).
- Estética premium:
  - background com gradiente discreto
  - cards com glassmorphism leve
  - sombras e bordas suaves
  - hierarquia tipográfica clara
  - animações sutis de entrada/saída ao trocar slide (sem exagero)

════════════════════════════════════════════════════════
3) TIPOGRAFIA (OBRIGATÓRIO)
════════════════════════════════════════════════════════
- Todas as fontes em tela devem estar em **tamanho mínimo equivalente a 22pt** (aprox. 29–32px). Padronize:
  - Texto normal: 30px
  - Títulos: 54–72px
  - Legendas: mínimo 28px
- Use fontes modernas:
  - Texto: Inter / Manrope / IBM Plex Sans (via Google Fonts)
  - Matemática: **STIX Two Math** ou **Latin Modern Math** (via Google Fonts quando possível; caso não, use KaTeX fonts embutidas + fallback).
- Defina tokens Tailwind (theme) para escalas, e NÃO use tamanhos menores que o mínimo.

════════════════════════════════════════════════════════
4) FÓRMULAS EM LaTeX COM “EFEITO 3D” (OBRIGATÓRIO)
════════════════════════════════════════════════════════
- Renderize fórmulas com KaTeX (ou MathJax).
- Crie um componente <Formula3D latex="..."/> que:
  - Renderiza LaTeX
  - Aplica um estilo “quase 3D” (sem ser cafona) com:
    - leve extrusão por text-shadow múltiplo
    - brilho sutil (glow) em destaque
    - perspectiva leve (transform: perspective + rotateX/rotateY muito suave)
    - fundo translúcido com borda
  - Opção de “highlight” para termos (ex.: n, Σ, x̄).
- As fórmulas devem aparecer nos slides necessários:
  - Média: x̄ = (Σ xᵢ) / n
  - Mediana (ímpar): posição (n+1)/2
  - Mediana (par): (x_(n/2) + x_(n/2 + 1)) / 2
  - Moda: valor com maior frequência (representação simples)

════════════════════════════════════════════════════════
5) INTERAÇÃO PREMIUM — MEDIANA COM ANIMAÇÃO “ARRASTADO” (OBRIGATÓRIO)
════════════════════════════════════════════════════════
Crie DOIS slides interativos (um para n ímpar, outro para n par) com a seguinte animação específica:

A) Conjunto ÍMPAR (mínimo 12 números; use 13):
- Mostre uma linha/grade de “chips” com números em ordem embaralhada (estado inicial).
- Ao clicar “Ordenar”, execute uma sequência VISUAL em que:
  1) Um número por vez é “selecionado” (pulso/realce).
  2) Esse chip **sai da posição original** (levanta alguns px), e então
  3) É “transportado” para uma **segunda linha** alguns centímetros abaixo (ex.: 140px abaixo) e
  4) É colocado no lugar correto **na ordem crescente**, como se estivesse sendo arrastado e encaixado.
- Regras da animação:
  - Deve ser “um por vez” (sequencial), com timing controlado.
  - Os chips restantes na linha de cima refluem (layout animado) enquanto os selecionados descem.
  - Use Framer Motion com layoutId / layout animations, ou GSAP FLIP, para dar a sensação real de movimentação.
- Ao finalizar a ordenação, iniciar automaticamente o “corte dos extremos”:
  - Em passos: riscar/atenuar o menor e o maior simultaneamente (ou um passo de cada vez).
  - Continue até restar o elemento central.
  - Destaque o central como “Mediana”.
- Exibir também:
  - Regra: “n ímpar → mediana é o elemento da posição (n+1)/2”
  - Mostre n, a posição calculada, e o valor encontrado.

B) Conjunto PAR (mínimo 12; use 12 ou 14):
- Mesma animação de ordenação (um por vez, descendo para uma linha inferior ordenada).
- Mesma eliminação dos extremos, até restarem 2 centrais.
- Destaque os 2 centrais e calcule:
  - mediana = (a + b)/2
  - Mostrar substituição numérica e resultado (com <Formula3D/>).

Observações cruciais:
- A animação deve ser estável e previsível (sem jitter).
- Deve existir botão “Reiniciar” e “Reproduzir animação”.
- Deve existir controle de velocidade (ex.: 0.75x, 1x, 1.5x) — opcional, mas altamente desejável para “Premium”.

════════════════════════════════════════════════════════
6) DADOS NUMÉRICOS OBRIGATÓRIOS
════════════════════════════════════════════════════════
- Mediana Ímpar: 13 valores (exemplo fixo e didático; não use números repetidos em excesso).
- Mediana Par: 12 (ou 14) valores.
- Média: outro conjunto (8–12 valores) com conta completa.
- Moda: conjunto com moda clara e um exemplo breve de multimodal/amodal (pode ser no mesmo slide).

════════════════════════════════════════════════════════
7) ECHARTS — GRÁFICOS OBRIGATÓRIOS
════════════════════════════════════════════════════════
- Pelo menos 2 slides com ECharts:
  1) Frequências (barras) com indicação visual de moda + linha/label para mediana e média.
  2) Exemplo com outlier (antes/depois) mostrando como a média se desloca mais que a mediana.
- Use cores e legendas claras (tamanho de fonte adequado ao mínimo).

════════════════════════════════════════════════════════
8) ROTEIRO RECOMENDADO DE SLIDES (mínimo 10)
════════════════════════════════════════════════════════
Sugestão (você pode melhorar mantendo cobertura):
1. Capa (título + subtítulo + logo)
2. Objetivos (o que o aluno aprenderá)
3. Conceito geral (tendência central e quando usar)
4. Média: teoria + <Formula3D/>
5. Média: exemplo passo a passo (Σ e divisão) + mini gráfico
6. Mediana: teoria + regra (ordenar e achar centro) + <Formula3D/>
7. Mediana Ímpar: interação “arrastado” + cortes
8. Mediana Ímpar: conclusão + posição (n+1)/2 + valor
9. Mediana Par: interação “arrastado” + cortes
10. Mediana Par: cálculo final (média dos centrais) + <Formula3D/>
11. Moda: teoria + exemplos (uni/multi/amodal) + gráfico
12. Comparativo (tabela premium) + quando usar cada medida
13. Exercícios rápidos (3 questões) + botão “Mostrar gabarito”
14. Encerramento: resumo + próximos passos

════════════════════════════════════════════════════════
9) COMPONENTIZAÇÃO (OBRIGATÓRIO)
════════════════════════════════════════════════════════
Implemente ao menos estes componentes:
- <Deck/>: controla slide atual, teclado, fullscreen, progress
- <Slide/>: base visual do slide
- <LogoSlot/>: placeholder do logo
- <NavControls/>
- <Formula3D/>
- <MedianAnimator mode="odd" | "even"/>:
  - recebe array de números
  - controla estados (shuffle → sorting → trimming → done)
  - executa animação de “arrastar para baixo em ordem”
- <EChartPanel option={...}/>

════════════════════════════════════════════════════════
10) QUALIDADE / “PREMIUM CHECKLIST” (OBRIGATÓRIO)
════════════════════════════════════════════════════════
- Tipografia mínima respeitada (>=22pt equivalente).
- Alto contraste e legibilidade para projetor.
- Animações suaves e coerentes (sem excesso).
- Fórmulas LaTeX muito bonitas e com efeito 3D discreto.
- Placeholder de logo em todos os slides.
- Código limpo, comentado, com organização e nomes claros.
- Sem dependências desnecessárias.
- Entregar o PROJETO COMPLETO (todos arquivos), pronto para rodar.

════════════════════════════════════════════════════════
11) SAÍDA (OBRIGATÓRIO)
════════════════════════════════════════════════════════
Retorne:
- Estrutura de pastas (tree)
- Conteúdo completo de cada arquivo (em blocos de código separados por caminho)
- README.md com instruções

Agora gere o projeto completo conforme todos os requisitos.