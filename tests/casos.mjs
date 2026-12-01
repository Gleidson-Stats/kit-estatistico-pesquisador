// Gera os resultados da calculadora para uma grade de casos (comparados com o R).
import * as A from "../js/amostra.js";
const out = { qnorm: [0.001, 0.025, 0.05, 0.2, 0.5, 0.8, 0.95, 0.975, 0.999].map(p => [p, A.qnorm(p)]),
  medias: [], props: [], corr: [], prop1: [], media1: [] };
for (const d of [0.2, 0.5, 0.8]) for (const pw of [0.8, 0.9]) for (const a of [0.05, 0.01])
  out.medias.push({ d, pw, a, n: A.nDuasMedias({ delta: d, s: 1, alfa: a, poder: pw }) });
for (const [p1, p2] of [[0.1, 0.2], [0.3, 0.5], [0.5, 0.6], [0.05, 0.15]]) for (const pw of [0.8, 0.9])
  out.props.push({ p1, p2, pw, n: A.nDuasProporcoes({ p1, p2, alfa: 0.05, poder: pw }) });
for (const r of [0.1, 0.3, 0.5]) out.corr.push({ r, n: A.nCorrelacao({ r, alfa: 0.05, poder: 0.8 }) });
for (const [p, e, N] of [[0.5, 0.05, 0], [0.5, 0.05, 1000], [0.2, 0.03, 0]]) out.prop1.push({ p, e, N, n: A.nProporcao({ p, e, conf: 0.95, N }) });
for (const [s, e, N] of [[10, 2, 0], [15, 3, 500]]) out.media1.push({ s, e, N, n: A.nMedia({ s, e, conf: 0.95, N }) });
console.log(JSON.stringify(out));
