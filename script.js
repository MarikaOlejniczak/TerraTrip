// 1. Wysłanie formularza
document.getElementById("contactForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        gtag('event', 'demo_form_submit');

        document.getElementById("formMessage").textContent =
            "Dziękujemy! Formularz testowy został wypełniony poprawnie.";

        this.reset();
    });


// 2. Kliknięcie kontaktu
document.querySelector('nav a[href="#kontakt"]')
    .addEventListener("click", function () {

        gtag('event', 'contact_click');
    });


// 3. Kliknięcie oferty wycieczki
document.querySelectorAll('#oferty button, #oferty a')
    .forEach(function (button) {

        button.addEventListener("click", function () {

            gtag('event', 'offer_click');
        });
    });
