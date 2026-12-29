
document.getElementById("contactForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        document.getElementById("formMessage").textContent =
            "Dziękujemy! Formularz testowy został wypełniony poprawnie.";

        this.reset();
    });
