document.addEventListener("DOMContentLoaded", () => {
    console.log("Portfolio Website Loaded Successfully!");

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Message sent successfully!");
        });
    }
});
