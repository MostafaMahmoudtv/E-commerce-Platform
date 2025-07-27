document.addEventListener("DOMContentLoaded", () => {
  // Inject header
  fetch("/header.html")
    .then((res) => res.text())
    .then((html) => {
      document.getElementById("header").innerHTML = html;
    });

  // Inject footer
  fetch("/footer.html")
    .then((res) => res.text())
    .then((html) => {
      document.getElementById("footer").innerHTML = html;
    });
});
