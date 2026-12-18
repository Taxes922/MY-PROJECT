// Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Open and close the menu on phones
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", function () {
  menu.classList.toggle("open");
});

// Contact form (only on contact.html)
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    // Demo only: the message is not sent anywhere
    document.getElementById("status").textContent =
      "Thank you, " + name + "! (Demo form: your message was not sent.)";
    form.reset();
  });
}
