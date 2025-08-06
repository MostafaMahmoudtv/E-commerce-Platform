document.addEventListener("DOMContentLoaded", () => {
  // Inject header
  fetch("/header.html")
    .then((res) => res.text())
    .then((html) => {
      const headerEl = document.getElementById("header");
      if (headerEl) {
        headerEl.innerHTML = html;

        // Inject header.js script AFTER the header is loaded
        const headerScript = document.createElement("script");
        headerScript.type = "module";
        headerScript.src = "/js/header.js";
        document.body.appendChild(headerScript);
      }
    });
  // Inject footer
  fetch("/footer.html")
    .then((res) => res.text())
    .then((html) => {
      document.getElementById("footer").innerHTML = html;
    })
});
