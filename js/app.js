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
