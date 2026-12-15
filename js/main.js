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

    // Делегування подій для колекції модулів (ЛР №6 Пункт 3)
    const modulesData = {
        "tensor-solver": {
            code: "MODULE 01 // CORE SOLVER",
            title: "Tensor Network Solver",
            description: "Обчислювальне ядро на основі квантово-натхненних тензорних мереж для розв'язання багатовимірних систем рівнянь без експоненційного зростання пам'яті.",
            specs: [
                "Підтримка матриць до 10^6 змінних",
                "Паралельне виконання на CPU та WebGPU",
                "Точність обчислень із плаваючою комою 128-bit"
            ]
        },
        "symbolic-ai": {
            code: "MODULE 02 // NEURAL ALGEBRA",
            title: "Symbolic AI Engine",
            description: "Гібридний модуль символьної алгебри та машинного навчання, який аналізує структуру формули та підбирає оптимальний метод аналітичного перетворення.",
            specs: [
                "Автоматичне спрощення тригонометричних та інтегральних виразів",
                "Покрокове пояснення ходу доведення",
                "Розпізнавання рукописних та LaTeX-формул"
            ]
        },
        "topology-3d": {
            code: "MODULE 03 // VISUAL ENGINE",
            title: "3D Topology Renderer",
            description: "Графічний рушій для побудови інтерактивних тривимірних поверхонь, векторних полів та графів залежностей у реальному часі.",
            specs: [
                "Частота оновлення 60 FPS при зміні параметрів",
                "Експорт моделей у форматах SVG, WebGL та JSON",
                "Інтерактивний переріз багатовимірних поверхонь"
            ]
        },
        "quantum-bridge": {
            code: "MODULE 04 // INTEGRATION",
            title: "Hybrid Q-Bridge API",
            description: "Програмний шлюз для підключення Quantum Form до зовнішніх дослідницьких пайплайнів та експорту результатів обчислень.",
            specs: [
                "REST та WebSocket API для інтеграції з Python / NumPy",
                "Асинхронна черга обчислювальних задач",
                "Підтримка командної роботи над проєктами"
            ]
        }
    };

    const modulesCollection = document.getElementById("modulesCollection");
    const moduleModal = document.getElementById("moduleModal");
    const moduleModalTitle = document.getElementById("moduleModalTitle");
    const moduleModalCode = document.getElementById("moduleModalCode");
    const moduleModalDesc = document.getElementById("moduleModalDesc");
    const moduleModalSpecs = document.getElementById("moduleModalSpecs");
    const closeModuleModalBtn = document.getElementById("closeModuleModalBtn");
    const confirmModuleModalBtn = document.getElementById("confirmModuleModalBtn");

    if (modulesCollection && moduleModal) {
        // Один слухач події click на батьківському контейнері (делегування подій)
        modulesCollection.addEventListener("click", (event) => {
            const card = event.target.closest(".module-card");
            if (!card || !modulesCollection.contains(card)) return;

            const moduleId = card.dataset.moduleId;
            const info = modulesData[moduleId];
            if (!info) return;

            moduleModalTitle.textContent = info.title;
            moduleModalCode.textContent = info.code;
            moduleModalDesc.textContent = info.description;
            moduleModalSpecs.innerHTML = info.specs.map((item) => `<li>${item}</li>`).join("");

            moduleModal.hidden = false;
            console.log(`[Delegation] Відкрито картку елемента: ${info.title} (id=${moduleId})`);
        });

        const closeModuleModal = () => {
            moduleModal.hidden = true;
        };

        closeModuleModalBtn.addEventListener("click", closeModuleModal);
        confirmModuleModalBtn.addEventListener("click", closeModuleModal);
        moduleModal.addEventListener("click", (event) => {
            if (event.target === moduleModal) {
                closeModuleModal();
            }
        });
    }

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