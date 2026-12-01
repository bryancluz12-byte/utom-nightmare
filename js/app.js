if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  });
}

var instalar = document.getElementById("instalar");
var espera;

window.addEventListener("beforeinstallprompt", function (evento) {
  evento.preventDefault();
  espera = evento;
  instalar.hidden = false;
});

instalar.addEventListener("click", function () {
  if (!espera) return;
  espera.prompt();
  espera.userChoice.finally(function () {
    instalar.hidden = true;
    espera = null;
  });
});

var botonAcceso = document.getElementById("acceso-boton");
var panelAcceso = document.getElementById("acceso-panel");
var ajustes = { texto: false, contraste: false, enlaces: false, movimiento: false };

function aplicarAjustes() {
  document.documentElement.classList.toggle("texto-grande", ajustes.texto);
  document.documentElement.classList.toggle("contraste", ajustes.contraste);
  document.documentElement.classList.toggle("enlaces", ajustes.enlaces);
  document.documentElement.classList.toggle("menos-movimiento", ajustes.movimiento);
  var opciones = panelAcceso.querySelectorAll("button[data-ajuste]");
  for (var i = 0; i < opciones.length; i++) {
    var cual = opciones[i].getAttribute("data-ajuste");
    if (cual === "restablecer") continue;
    opciones[i].setAttribute("aria-pressed", ajustes[cual] ? "true" : "false");
  }
}

try {
  var guardado = JSON.parse(localStorage.getItem("utom-acceso") || "{}");
  ajustes.texto = !!guardado.texto;
  ajustes.contraste = !!guardado.contraste;
  ajustes.enlaces = !!guardado.enlaces;
  ajustes.movimiento = !!guardado.movimiento;
} catch (error) {}

aplicarAjustes();

function abrirAcceso(abrir) {
  panelAcceso.hidden = !abrir;
  botonAcceso.setAttribute("aria-expanded", abrir ? "true" : "false");
  if (abrir) panelAcceso.querySelector("button").focus();
}

botonAcceso.addEventListener("click", function () {
  abrirAcceso(panelAcceso.hidden);
});

panelAcceso.addEventListener("click", function (evento) {
  var opcion = evento.target.closest("button");
  if (!opcion) return;
  var cual = opcion.getAttribute("data-ajuste");
  if (cual === "restablecer") {
    ajustes = { texto: false, contraste: false, enlaces: false, movimiento: false };
  } else {
    ajustes[cual] = !ajustes[cual];
  }
  localStorage.setItem("utom-acceso", JSON.stringify(ajustes));
  aplicarAjustes();
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape" && !panelAcceso.hidden) {
    abrirAcceso(false);
    botonAcceso.focus();
  }
});
