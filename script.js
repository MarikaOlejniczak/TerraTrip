document.getElementById("contactForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        // Zdarzenie Google Analytics 4
        gtag('event', 'demo_form_submit');

        document.getElementById("formMessage").textContent =
            "Dziękujemy! Formularz testowy został wypełniony poprawnie.";

        this.reset();
    });
