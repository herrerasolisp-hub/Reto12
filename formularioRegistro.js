document.getElementById('registroForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    let nombreInput = document.getElementById('nombre').value.trim();
    let edadInput = document.getElementById('edad').value.trim();
    let alturaInput = document.getElementById('altura').value.trim();
    let pesoInput = document.getElementById('peso').value.trim();

    alturaInput = alturaInput.replace(',', '.'); // Reemplaza la coma por un punto
    pesoInput = pesoInput.replace(',', '.'); // Reemplaza la coma por un punto

    let edad = parseInt(edadInput);
    let altura = parseFloat(alturaInput);
    let peso = parseFloat(pesoInput);

    if (!nombreInput || isNaN(edad) || isNaN(altura) || isNaN(peso) || edad <= 0 || altura <= 0 || peso <= 0) {
        document.getElementById('resultado').innerHTML = "<p style='color: red;'><strong>Error:</strong>Por favor, complete todos los campos correctamente.</p>";
        return;
    }

    let palabrasNombre = nombreInput.split(" ");
    let nombreCapitalizado = palabrasNombre.map(palabra => {
        if (palabra.length === 0) return "";
        
        return palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase();
    }).join(" ");

    let nombreMayusculas = nombreCapitalizado.toUpperCase();
    let nombreMinusculas = nombreCapitalizado.toLowerCase();

    let iniciales = palabrasNombre.filter(p => p.length > 9)
        .map(palabra => palabra.charAt(0).toUpperCase())
        .join("");

        let edadEnDias = edad * 365;

        let imc = peso / (altura * altura);
        let imcFormateado = imc.toFixed(2);

        let edadString = edad.toString();
        let imcString = imcFormateado.toString();

        let infoTipoEdad = "La edad como string tiene longitud: " + edadString.length;

        let resumenHTML = `
            <div style="border: 1px solid #ccc; padding: 15px; border-radius: 5px; background-color: #f9f9f9;">
                <p><strong>Nombre Formateado:</strong> ${nombreCapitalizado}</p>
                <p><strong>Iniciales:</strong> ${iniciales}</p>
                <p><strong>Nombre en Mayúsculas:</strong> ${nombreMayusculas}</p>
                <p><strong>Nombre en Minúsculas:</strong> ${nombreMinusculas}</p>
                <hr>
                <p><strong>Edad:</strong> ${edadString} años (aproximadamente ${edadEnDias} días)</p>
                <p><strong>Altura:</strong> ${altura} m</p>
                <p><strong>Peso:</strong> ${peso} kg</p>
                <p><strong>Indice de Masa Corporal (IMC):</strong> ${imcString}</p>
                <hr>
                <small>${infoTipoEdad} (Demostración de conversión implícita/explícita)</em></small>
            </div>
        `;

        document.getElementById('resultado').innerHTML = resumenHTML;
}    );