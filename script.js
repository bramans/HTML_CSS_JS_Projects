document.addEventListener("DOMContentLoaded", () => {
    const btnEL = document.querySelector(".btn");
    const copyIcon = document.querySelector(".fa-copy");
    const inputElement = document.getElementById("input");
    const alertContainerEl = document.querySelector(".alert-container");

    btnEL.addEventListener("click", createPassword);
    copyIcon.addEventListener("click", copyPassword);

    function createPassword() {
        const chars =
            "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        let password = "";

        for (let i = 0; i < 14; i++) {
            const rand = Math.floor(Math.random() * chars.length);
            password += chars[rand];
        }

        inputElement.value = password;
    }

    function copyPassword() {
        if (!inputElement.value) return;

        navigator.clipboard.writeText(inputElement.value);

        showAlert();
    }

    function showAlert() {
        alertContainerEl.classList.add("active");

        setTimeout(() => {
            alertContainerEl.classList.remove("active");
        }, 2000);
    }
});
