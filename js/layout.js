document.addEventListener("DOMContentLoaded", () => {
  // Inject header
  fetch("/header.html")
    .then((res) => res.text())
    .then((html) => {
      document.getElementById("header").innerHTML = html;

      // Inject header.js script AFTER the header is loaded
      const headerScript = document.createElement("script");
      headerScript.src = "/js/header.js";
      document.body.appendChild(headerScript);
    });

  // Inject footer
  fetch("/footer.html")
    .then((res) => res.text())
    .then((html) => {
      document.getElementById("footer").innerHTML = html;

      // Inject footer.js script AFTER the footer is loaded
      const footerScript = document.createElement("script");
      footerScript.src = "/js/footer.js"; 
      document.body.appendChild(footerScript);
    });
});
