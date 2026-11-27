
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;

    alert("Terima kasih, " + nama + "! Pesan berhasil disimulasikan.");

    contactForm.reset();
});
