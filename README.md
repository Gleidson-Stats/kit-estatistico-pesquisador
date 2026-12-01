# Kit Estatístico do Pesquisador

[![Testar e publicar](https://github.com/Gleidson-Stats/kit-estatistico-pesquisador/actions/workflows/publish.yml/badge.svg)](https://github.com/Gleidson-Stats/kit-estatistico-pesquisador/actions/workflows/publish.yml)
[![Site](https://img.shields.io/badge/site-online-1F4E79)](https://gleidson-stats.github.io/kit-estatistico-pesquisador/)

Ferramentas gratuitas, em português, para quem está planejando ou analisando um TCC, uma
dissertação, uma tese ou um artigo. Tudo roda no navegador, sem cadastro e sem servidor.

🔗 **[Acessar o kit](https://gleidson-stats.github.io/kit-estatistico-pesquisador/)**

## Ferramentas

### 🧮 Calculadora de tamanho amostral
Cinco cenários, todos com ajuste para perdas:

| Cenário | Método | Conferido contra |
|---|---|---|
| Estimar uma proporção | Normal, com correção para população finita | Fórmula clássica em R |
| Estimar uma média | Normal, com correção para população finita | Fórmula clássica em R |
| Comparar duas médias | Aproximação normal com correção de Guenther | `power.t.test()` |
| Comparar duas proporções | Fórmula de Fleiss (sem correção de continuidade) | `power.prop.test()` |
| Detectar uma correlação | Transformação z de Fisher | Fórmula clássica em R |

Cada resultado vem com o **código em R equivalente** e um **parágrafo pronto para a seção
de métodos**.

### 🧭 Qual teste usar?
Guia interativo que, a partir de três ou quatro perguntas, indica o teste adequado, a
alternativa não paramétrica, as suposições a verificar e o código em R. Cobre comparação
de grupos (independentes e pareados), correlação e modelos de regressão (linear,
logística, Poisson, ordinal, Cox e modelos mistos).

## Como os resultados são garantidos

As fórmulas ficam em [`js/amostra.js`](js/amostra.js). A cada push, o CI:

1. gera os resultados da calculadora para uma grade de casos (`tests/casos.mjs`);
2. compara cada um com as funções do R (`tests/conferir.R`);
3. só publica o site se todos os casos baterem.

## Tecnologia

- [Quarto](https://quarto.org) com Observable JS para a interatividade, sem servidor
- JavaScript puro para os cálculos (quantil da normal pelo algoritmo de Acklam)
- R para a validação automática
- GitHub Actions e GitHub Pages para testes e publicação

Para rodar localmente: `quarto preview`.

---

**Gleidson Soares · [G Soares Analytics](https://gleidson-stats.github.io)**: análise
estatística para pesquisadores e soluções de dados para pequenas empresas.
