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

var carrusel = document.querySelector("[data-carrusel]");
if (carrusel) {
  var pista = carrusel.querySelector(".carrusel-pista");
  var total = pista.children.length;
  var indice = 0;
  var puntos = carrusel.querySelectorAll(".carrusel-punto");
  var inicioX = null;

  function mostrar(n) {
    indice = (n + total) % total;
    pista.style.transform = "translateX(" + (-indice * 100) + "%)";
    for (var i = 0; i < puntos.length; i++) {
      if (i === indice) puntos[i].setAttribute("aria-current", "true");
      else puntos[i].removeAttribute("aria-current");
    }
  }

  carrusel.querySelector(".carrusel-antes").addEventListener("click", function () {
    mostrar(indice - 1);
  });
  carrusel.querySelector(".carrusel-sigue").addEventListener("click", function () {
    mostrar(indice + 1);
  });
  for (var i = 0; i < puntos.length; i++) {
    (function (pos) {
      puntos[pos].addEventListener("click", function () { mostrar(pos); });
    })(i);
  }

  carrusel.addEventListener("pointerdown", function (evento) {
    if (evento.target.closest("button")) return;
    inicioX = evento.clientX;
  });
  carrusel.addEventListener("pointerup", function (evento) {
    if (inicioX === null) return;
    var delta = evento.clientX - inicioX;
    if (delta > 48) mostrar(indice - 1);
    else if (delta < -48) mostrar(indice + 1);
    inicioX = null;
  });
}

instalar.addEventListener("click", function () {
  if (!espera) return;
  espera.prompt();
  espera.userChoice.finally(function () {
    instalar.hidden = true;
    espera = null;
  });
});
