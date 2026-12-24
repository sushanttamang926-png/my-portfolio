
console.log("Welcome to my Portfolio Website!");

// Initialize EmailJS
emailjs.init({
    publicKey: "uTDRs5tSV8RIria3e"
});

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contact-form");

    if (!contactForm) {
        console.log("Contact form not found!");
        return;
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        emailjs.sendForm(
           "service_portfolio",
            "template_kbkwxru",
            contactForm
        ).then(function () {
            alert("Message sent successfully!");
            contactForm.reset();
        }).catch(function (error) {
            alert("Message could not be sent!");
            console.error("EmailJS Error:", error);
        });

    });

});