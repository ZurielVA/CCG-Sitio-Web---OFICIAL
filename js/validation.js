document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector("form");

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let valid = true;

        const fields = [
            { id: "service", type: "select" },
            { id: "type", type: "select" },
            { id: "name", type: "input" },
            { id: "last_name", type: "input" },
            { id: "email", type: "input" },
            { id: "phone", type: "input" },
            { id: "company", type: "input" },
            { id: "state", type: "select" }
        ];

        fields.forEach(field => {
            const element = document.getElementById(field.id);
            if (!element) return;

            let isFieldValid = field.type === "select" ? element.value !== "" : element.value.trim() !== "";

            if (!isFieldValid) {
                valid = false;
                element.classList.add("is-invalid");
                showErrorMessage(element, "Por favor, complete este campo.");
            } else {
                element.classList.remove("is-invalid");
                removeErrorMessage(element);
            }
        });

        if (valid) {
            sendToWhatsApp(); 
        }
    });

    function showErrorMessage(element, message) {
        removeErrorMessage(element); // Elimina mensajes previos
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
});
