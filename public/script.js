console.log("🚀  E-tontine Bakéli !");

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");
    const message = document.getElementById("message");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("email").value;
            // Affiche un message Bootstrap
            message.classList.remove("d-none", "alert-danger", "alert-success", "alert-info");
            message.classList.add("alert", "alert-info");
            message.textContent = `Tentative de connexion avec ${email}...`;
        });
    }
});
