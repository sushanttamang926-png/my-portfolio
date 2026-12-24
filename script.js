
console.log("Welcome to my Portfolio Website!");

// EmailJS Setup
emailjs.init({
    publicKey: "uTDRs5tSV8RIria3e",
});

// Contact Form
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm(
        "service_portfolio",
        "template_kbkwxru",
        this
    ).then(function() {
        alert("Message sent successfully!");
        contactForm.reset();
    }).catch(function(error) {
        alert("Message could not be sent. Please try again.");
        console.log(error);
    });
});
