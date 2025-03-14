function sendToWhatsApp() {
    let name = document.getElementById('name').value.trim();
    let lastName = document.getElementById('last_name').value.trim();
    let email = document.getElementById('email').value.trim();
    let phone = document.getElementById('phone').value.trim();
    let company = document.getElementById('company').value.trim();
    let state = document.getElementById('state').selectedOptions[0]?.text || '';
    let message = document.getElementById('message').value.trim();

    let services = [];
    let firstService = document.getElementById('service')?.value;
    let firstType = document.getElementById('type')?.value;

    if (firstService && firstType) {
        services.push(`${firstService} - ${firstType}`);
    }

    document.querySelectorAll('.service-group').forEach(group => {
        let service = group.querySelector('.service-select')?.value;
        let type = group.querySelector('.type-select')?.value;

        if (service && type) {
            services.push(`${service} - ${type}`);
        }
    });

    let whatsappMessage = `Hola, he visitado su sitio web CCG Concretos y me gustaría solicitar una cotización con los siguientes datos, por favor:

*Datos Personales*:
- Nombre: ${name} ${lastName}
- Correo: ${email}
- Teléfono: ${phone}
- Empresa: ${company}
- Estado: ${state}

*Servicios Requeridos*:
${services.map(s => `- ${s}`).join('\n')}

*Detalles adicionales*:
${message || 'Sin detalles adicionales.'}

Muchas gracias.`;

    let encodedMessage = encodeURIComponent(whatsappMessage);
    let whatsappNumber = "7713813543"; 

    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');

    // 🔄 Refrescar la página después de enviar los datos
    setTimeout(() => {
        location.reload();
    }, 1000); // Espera 1 segundo antes de recargar
}
