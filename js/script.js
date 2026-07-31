document.addEventListener("DOMContentLoaded", () => {
    console.log("Portfolio Website Loaded Successfully!");

    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Message sent successfully!");
        });
    }

    const toggle = document.getElementById("theme-toggle");

    if (toggle) {
        toggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");

            if(document.body.classList.contains("dark-mode")){
                toggle.innerHTML = "☀️ Light Mode";
            } else {
                toggle.innerHTML = "🌙 Dark Mode";
            }
        });
    }
});
