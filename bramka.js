/* Tablica powitalna „tylko dla dorosłych”.
   Klasę .bramka na <html> ustawia krótki skrypt w <head>, zanim strona się narysuje.
   Ten plik obsługuje przyciski. Zgoda jest zapamiętywana na 30 dni w localStorage.
   Odmowa nie jest zapamiętywana: po odświeżeniu znów widać pytanie. */
(function () {
  var root = document.documentElement;
  var ekran = document.getElementById("bramka");
  if (!ekran || !root.classList.contains("bramka")) return;

  var pytanie = document.getElementById("bramka-pytanie");
  var odmowa = document.getElementById("bramka-odmowa");
  var tak = document.getElementById("bramka-tak");
  var nie = document.getElementById("bramka-nie");

  // Reszta strony jest niedostępna z klawiatury, dopóki tablica jest otwarta.
  var reszta = Array.prototype.filter.call(document.body.children, function (el) {
    return el !== ekran && el.tagName !== "SCRIPT";
  });
  reszta.forEach(function (el) { el.inert = true; });

  // Strzałki itp. nie przewijają pokazu prac pod spodem.
  function klawisze(e) {
    if (["Tab", "Shift", "Enter", " "].indexOf(e.key) === -1) e.stopPropagation();
  }
  window.addEventListener("keydown", klawisze, true);

  tak.addEventListener("click", function () {
    try { localStorage.setItem("pelnoletni", String(Date.now())); } catch (e) { /* bez zapamiętania */ }
    root.classList.remove("bramka");
    reszta.forEach(function (el) { el.inert = false; });
    window.removeEventListener("keydown", klawisze, true);
    ekran.remove();
  });

  nie.addEventListener("click", function () {
    pytanie.hidden = true;
    odmowa.hidden = false;
    odmowa.focus();
  });

  tak.focus();
})();
