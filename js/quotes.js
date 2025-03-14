document.addEventListener("DOMContentLoaded", () => {
    const serviceSelect = document.getElementById('service');
    const typeSelect = document.getElementById('type');
    const addServiceButton = document.getElementById('addService');
    const removeServiceButton = document.getElementById('removeService');
    const servicesContainer = document.getElementById('servicesContainer');

    if (!serviceSelect || !typeSelect || !addServiceButton || !servicesContainer) {
        console.error("Error: Algún elemento del formulario no se encuentra en el DOM.");
        return;
    }

    const types = {
        'Piso': ['Texturizado', 'Industrial', 'Arquitectónico', 'Pulido'],
        'Bombeo': ['Estacionario', 'Pluma'],
        'Concreto': [
            'Convencional', 'Estructural', 'Alta Resistencia', 'MR Concreto a la flexión', 
            'Lanzado (Húmedo y Seco)', 'Fibras Estructurales', 'Antibacteriano', 
            'Relleno Fluido', 'Con diseño', 'Con color'
        ]
    };

    // Lógica inicial para el primer servicio y tipo
    serviceSelect.addEventListener('change', () => updateTypes(serviceSelect, typeSelect));

    // Función para actualizar tipos según el servicio seleccionado
    function updateTypes(serviceSelect, typeSelect) {
        const selectedService = serviceSelect.value.trim();
        
        typeSelect.innerHTML = '<option value="" selected disabled>-- Escoja aquí el tipo --</option>';
        
        if (types[selectedService]) {
            types[selectedService].forEach(type => {
                const option = document.createElement('option');
                option.value = type;
                option.textContent = type;
                typeSelect.appendChild(option);
            });
        }
    }

    // Función para añadir otro servicio/tipo
    addServiceButton.addEventListener('click', () => {
        const newGroup = document.createElement('div');
        newGroup.classList.add('row', 'quote__form', 'space__label__service', 'service-group');
        
        // Crear el select para el servicio
        const serviceCol = document.createElement('div');
        serviceCol.classList.add('col-md-6', 'mb-3');
        serviceCol.innerHTML = `
            <label class="form-label">Elija otro servicio</label>
            <select class="form-select service-select" aria-label="Elija el servicio">
                <option value="" selected disabled>-- Escoja aquí su servicio --</option>
                <option value="Piso">Piso</option>
                <option value="Bombeo">Bombeo</option>
                <option value="Concreto">Concreto</option>
            </select>
        `;
        
        // Crear el select para el tipo
        const typeCol = document.createElement('div');
        typeCol.classList.add('col-md-6', 'mb-3');
        typeCol.innerHTML = `
            <label class="form-label">Elija el tipo para el nuevo servicio</label>
            <select class="form-select type-select" aria-label="Elija el tipo">
                <option value="" selected disabled>-- Escoja aquí el tipo --</option>
            </select>
        `;

        // Crear el contenedor para el botón de eliminar
        const removeButtonCol = document.createElement('div');
        removeButtonCol.classList.add('col-md-12', 'mb-3');
        removeButtonCol.innerHTML = `
            <button type="button" class="button__md button__md--rem" style="display: inline-block;">Eliminar servicio</button>
        `;

        // Crear y agregar el <hr> para separar los servicios (antes de los campos)
        const separator = document.createElement('hr');

        // Añadir el nuevo grupo de servicio
        servicesContainer.appendChild(separator);
        servicesContainer.appendChild(newGroup);
        newGroup.appendChild(serviceCol);
        newGroup.appendChild(typeCol);
        newGroup.appendChild(removeButtonCol);
        
        // Lógica para actualizar tipos en el nuevo grupo
        const newServiceSelect = newGroup.querySelector('.service-select');
        const newTypeSelect = newGroup.querySelector('.type-select');
        newServiceSelect.addEventListener('change', () => updateTypes(newServiceSelect, newTypeSelect));

        // Función para eliminar el servicio actual y el <hr>
        const newRemoveButton = removeButtonCol.querySelector('button');
        newRemoveButton.addEventListener('click', () => {
            newGroup.remove();
            separator.remove();

            // Ocultar el botón de eliminar si ya no hay más servicios
            if (servicesContainer.querySelectorAll('.service-group').length === 0) {
                removeServiceButton.style.display = 'none';
            }
        });

        // Mostrar el botón de eliminar si hay al menos un servicio agregado
        removeServiceButton.style.display = 'inline-block';
    });
});
