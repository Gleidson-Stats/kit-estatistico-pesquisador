# Confere a calculadora (js/amostra.js) contra funções do R.
# Uso: node tests/casos.mjs > casos.json && Rscript tests/conferir.R casos.json
args <- commandArgs(trailingOnly = TRUE)
js <- jsonlite::fromJSON(args[1])
ok <- TRUE
checar <- function(nome, esperado, obtido, tol = 0) {
  dif <- abs(esperado - obtido)
  falhas <- which(dif > tol)
  cat(sprintf("%-28s %2d casos  maior diferença: %g  %s\n", nome, length(esperado),
              max(dif), if (length(falhas)) "FALHOU" else "ok"))
  if (length(falhas)) ok <<- FALSE
}

checar("qnorm", qnorm(js$qnorm[, 1]), js$qnorm[, 2], tol = 1e-8)

m <- js$medias
ref <- mapply(function(d, pw, a) ceiling(power.t.test(delta = d, sd = 1, sig.level = a, power = pw)$n),
              m$d, m$pw, m$a)
checar("duas médias (power.t.test)", ref, m$n, tol = 1)

p <- js$props
ref <- mapply(function(p1, p2, pw) ceiling(power.prop.test(p1 = p1, p2 = p2, power = pw)$n),
              p$p1, p$p2, p$pw)
checar("duas proporções (power.prop.test)", ref, p$n)

r <- js$corr
ref <- ceiling(((qnorm(0.975) + qnorm(0.8)) / atanh(r$r))^2 + 3)
checar("correlação (z de Fisher)", ref, r$n)

p1 <- js$prop1
n0 <- qnorm(0.975)^2 * p1$p * (1 - p1$p) / p1$e^2
ref <- ceiling(ifelse(p1$N > 0, n0 / (1 + (n0 - 1) / p1$N), n0))
checar("uma proporção", ref, p1$n)

m1 <- js$media1
n0 <- (qnorm(0.975) * m1$s / m1$e)^2
ref <- ceiling(ifelse(m1$N > 0, n0 / (1 + (n0 - 1) / m1$N), n0))
checar("uma média", ref, m1$n)

if (!ok) quit(status = 1)
