/* ------------------------------------------------------------------
   Configuration UNOVYTEK — modifiez uniquement cette section.
   Renseignez l'e-mail professionnel : la ligne e-mail et le formulaire
   de contact apparaîtront automatiquement sur le site.
------------------------------------------------------------------- */
const CONFIG = {
  email: "unovytek@gmail.com"
};

(function () {
  // Menu mobile
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Année du pied de page
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // E-mail et formulaire (affichés seulement si l'e-mail est renseigné)
  if (CONFIG.email) {
    var line = document.getElementById("mail-line");
    var link = document.getElementById("mail-link");
    var form = document.getElementById("contact-form");
    if (line && link) {
      link.href = "mailto:" + CONFIG.email;
      link.querySelector("strong").textContent = CONFIG.email;
      line.hidden = false;
    }
    if (form) {
      form.hidden = false;
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var d = new FormData(form);
        var subject = "Demande de devis — " + (d.get("org") || d.get("nom"));
        var body = "Nom : " + d.get("nom") + "\nOrganisation : " + (d.get("org") || "-") +
          "\nContact : " + d.get("contact") + "\n\n" + d.get("message");
        window.location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
      });
    }
  }
})();
