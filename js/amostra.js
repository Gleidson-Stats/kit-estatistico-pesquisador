// Cálculos de tamanho amostral usados pela calculadora do site.
// As fórmulas são conferidas contra funções do R em tests/conferir.R.

// Quantil da normal padrão (algoritmo de Acklam, erro relativo < 1,2e-9).
export function qnorm(p) {
  if (p <= 0 || p >= 1) throw new RangeError("p deve estar entre 0 e 1");
  const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02,
             1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
  const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02,
             6.680131188771972e+01, -1.328068155288572e+01];
  const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00,
             -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
  const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00,
             3.754408661907416e+00];
  const pl = 0.02425, ph = 1 - pl;
  let x;
  if (p < pl) {
    const q = Math.sqrt(-2 * Math.log(p));
    x = (((((c[0]*q + c[1])*q + c[2])*q + c[3])*q + c[4])*q + c[5]) /
        ((((d[0]*q + d[1])*q + d[2])*q + d[3])*q + 1);
  } else if (p <= ph) {
    const q = p - 0.5, r = q * q;
    x = (((((a[0]*r + a[1])*r + a[2])*r + a[3])*r + a[4])*r + a[5])*q /
        (((((b[0]*r + b[1])*r + b[2])*r + b[3])*r + b[4])*r + 1);
  } else {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    x = -(((((c[0]*q + c[1])*q + c[2])*q + c[3])*q + c[4])*q + c[5]) /
         ((((d[0]*q + d[1])*q + d[2])*q + d[3])*q + 1);
  }
  return x;
}

const zAlfa = (alfa, bilateral = true) => qnorm(1 - (bilateral ? alfa / 2 : alfa));
const zBeta = (poder) => qnorm(poder);

// Correção para população finita
function corrigirFinita(n0, N) {
  return N && N > 0 ? n0 / (1 + (n0 - 1) / N) : n0;
}

// Ajuste para perdas (não resposta, abandono)
export function ajustarPerdas(n, perda) {
  return Math.ceil(n / (1 - perda));
}

// 1. Estimar uma proporção com margem de erro e
export function nProporcao({ p, e, conf, N }) {
  const z = qnorm(1 - (1 - conf) / 2);
  const n0 = z * z * p * (1 - p) / (e * e);
  return Math.ceil(corrigirFinita(n0, N));
}

// 2. Estimar uma média com margem de erro e, dado o desvio-padrão s
export function nMedia({ s, e, conf, N }) {
  const z = qnorm(1 - (1 - conf) / 2);
  const n0 = (z * s / e) ** 2;
  return Math.ceil(corrigirFinita(n0, N));
}

// 3. Comparar duas médias (teste t para amostras independentes), por grupo.
// Aproximação normal com a correção de Guenther (1981) para a distribuição t.
export function nDuasMedias({ delta, s, alfa, poder, bilateral = true }) {
  const za = zAlfa(alfa, bilateral), zb = zBeta(poder);
  const d = delta / s;
  return Math.ceil(2 * (za + zb) ** 2 / (d * d) + za * za / 4);
}

// 4. Comparar duas proporções, por grupo (mesma fórmula de power.prop.test do R)
export function nDuasProporcoes({ p1, p2, alfa, poder, bilateral = true }) {
  const za = zAlfa(alfa, bilateral), zb = zBeta(poder);
  const pm = (p1 + p2) / 2;
  const num = za * Math.sqrt(2 * pm * (1 - pm)) + zb * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2));
  return Math.ceil(num * num / ((p1 - p2) ** 2));
}

// 5. Detectar uma correlação r diferente de zero (transformação z de Fisher)
export function nCorrelacao({ r, alfa, poder, bilateral = true }) {
  const za = zAlfa(alfa, bilateral), zb = zBeta(poder);
  const C = 0.5 * Math.log((1 + r) / (1 - r));
  return Math.ceil(((za + zb) / C) ** 2 + 3);
}
