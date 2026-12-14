document.addEventListener("DOMContentLoaded", () => {
    // Модальне вікно авторизації з валідацією (ЛР №4 Завдання 10)
    const openAuthBtn = document.getElementById("openAuthModalBtn");
    const closeAuthBtn = document.getElementById("closeAuthModalBtn");
    const authModal = document.getElementById("authModal");
    const authForm = document.getElementById("authForm");
    const authEmail = document.getElementById("authEmail");
    const authPassword = document.getElementById("authPassword");
    const authEmailError = document.getElementById("authEmailError");
    const authPasswordError = document.getElementById("authPasswordError");
    const authFeedback = document.getElementById("authFeedback");
    const burgerBtn = document.getElementById("burgerBtn");
    const mainNav = document.getElementById("mainNav");
    const navLinks = document.querySelectorAll(".nav-list a");

    if (openAuthBtn && authModal && authForm) {
        openAuthBtn.addEventListener("click", () => {
            authModal.hidden = false;
            authEmail.focus();
        });

        closeAuthBtn.addEventListener("click", () => {
            authModal.hidden = true;
        });

        authModal.addEventListener("click", (e) => {
            if (e.target === authModal) {
                authModal.hidden = true;
            }
        });

        authForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let isValid = true;
            authFeedback.hidden = true;

            const emailVal = authEmail.value.trim();
            const passVal = authPassword.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailVal) {
                authEmailError.textContent = "Поле Email є обов'язковим для заповнення.";
                authEmail.classList.add("input-invalid");
                authEmail.classList.remove("input-valid");
                isValid = false;
            } else if (!emailRegex.test(emailVal)) {
                authEmailError.textContent = "Введіть коректну електронну адресу (наприклад, user@domain.com).";
                authEmail.classList.add("input-invalid");
                authEmail.classList.remove("input-valid");
                isValid = false;
            } else {
                authEmailError.textContent = "";
                authEmail.classList.remove("input-invalid");
                authEmail.classList.add("input-valid");
            }

            const hasDigit = /\d/.test(passVal);
            if (!passVal) {
                authPasswordError.textContent = "Поле пароля є обов'язковим.";
                authPassword.classList.add("input-invalid");
                authPassword.classList.remove("input-valid");
                isValid = false;
            } else if (passVal.length < 6 || !hasDigit) {
                authPasswordError.textContent = "Пароль повинен містити щонайменше 6 символів та хоча б 1 цифру.";
                authPassword.classList.add("input-invalid");
                authPassword.classList.remove("input-valid");
                isValid = false;
            } else {
                authPasswordError.textContent = "";
                authPassword.classList.remove("input-invalid");
                authPassword.classList.add("input-valid");
            }

            if (isValid) {
                authFeedback.hidden = false;
                authFeedback.textContent = `Успішна авторизація! Вітаємо, ${emailVal}.`;
                console.log(`[Complex Studio Auth] Успішний вхід користувача: ${emailVal}`);
                openAuthBtn.textContent = "ACCOUNT";
            }
        });
    }

    if (burgerBtn && mainNav) {
        burgerBtn.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("is-open");
            burgerBtn.classList.toggle("is-open", isOpen);
            burgerBtn.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("is-open");
                burgerBtn.classList.remove("is-open");
                burgerBtn.setAttribute("aria-expanded", "false");
            });
        });
    }
});