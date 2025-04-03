document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let valid = true;
        let firstInvalidField = null;

        const fields = [
            { id: "service", type: "select", message: "Seleccione un servicio." },
            { id: "type", type: "select", message: "Seleccione un tipo." },
            { id: "name", type: "input", message: "Ingrese su nombre." },
            { id: "last_name", type: "input", message: "Ingrese su apellido." },
            { id: "email", type: "email", message: "Ingrese un correo electrónico válido. P. ej. ccgconcretos@domain.com" },
            { id: "phone", type: "tel", message: "Ingrese un número de teléfono válido (mínimo 10 dígitos, sin espacios, puede incluir '+')." },
            { id: "company", type: "input", message: "Ingrese el nombre de la empresa u organización." },
            { id: "state", type: "select", message: "Seleccione un estado." }
        ];

        fields.forEach(field => {
            const element = document.getElementById(field.id);
            if (!element) return;

            let isFieldValid = validateField(element, field.type);

            if (!isFieldValid) {
                valid = false;
                element.classList.add("is-invalid");
                element.classList.remove("is-valid");
                showErrorMessage(element, field.message);

                if (!firstInvalidField) {
                    firstInvalidField = element;
                }
            } else {
                element.classList.remove("is-invalid");
                element.classList.add("is-valid");
                removeErrorMessage(element);
            }
        });

        if (!valid && firstInvalidField) {
            scrollToField(firstInvalidField);
        } else {
            sendToWhatsApp();
        }
    });

    function validateField(element, type) {
        let value = element.value.trim();

        if (type === "select") {
            return value !== "";
        }

        if (type === "email") {
            const emailPattern = /^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)*@[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)*[.][a-zA-Z]{1,5}$/;
            return emailPattern.test(value);
        }

        if (type === "tel") {
            const phonePattern = /^\+?[0-9]{10,15}$/;
            return phonePattern.test(value) && !/\s/.test(value);
        }

        return value !== "";
    }

    function showErrorMessage(element, message) {
        removeErrorMessage(element);
        const errorMessage = document.createElement("div");
        errorMessage.className = "invalid-feedback";
        errorMessage.textContent = message;
        element.parentNode.appendChild(errorMessage);
    }

    function removeErrorMessage(element) {
        const errorMessage = element.parentNode.querySelector(".invalid-feedback");
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    function scrollToField(element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.focus();
    }

    // ✅ Mejor validación en tiempo real para email y teléfono
    document.querySelectorAll("input, select").forEach(element => {
        element.addEventListener("input", () => {
            if (element.type === "email" || element.type === "tel") {
                if (element.value.trim() === "") {
                    element.classList.remove("is-invalid", "is-valid");
                    removeErrorMessage(element);
                } else if (validateField(element, element.type)) {
                    element.classList.remove("is-invalid");
                    element.classList.add("is-valid");
                    removeErrorMessage(element);
                } else {
                    element.classList.remove("is-valid");
                    element.classList.add("is-invalid");
                    const errorMessage = element.type === "email" ? "Ingrese un correo electrónico válido. P. ej. ccgconcretos@domain.com" : "Ingrese un número de teléfono válido (mínimo 10 dígitos, sin espacios, puede incluir '+').";
                    showErrorMessage(element, errorMessage);
                }
            } else {
                if (validateField(element, element.type)) {
                    element.classList.remove("is-invalid");
                    element.classList.add("is-valid");
                    removeErrorMessage(element);
                } else {
                    element.classList.remove("is-valid");
                    element.classList.add("is-invalid");
                    showErrorMessage(element, "Este campo es obligatorio.");
                }
            }
        });
    });
});
