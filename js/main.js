function loginUser(event) {
    event.preventDefault();
    // Validación simple
    let usuario = document.getElementById("usuario").value.trim();
    let clave = document.getElementById("clave").value.trim();

    if (usuario === "" || clave === "") {
        alert("Por favor complete todos los campos");
        return false;
    }

    // Redirige al panel (simulado)
    window.location.href = "panel.html";
}

function registerUser(event) {
    event.preventDefault();
    alert("Usuario registrado correctamente (simulado)");
    window.location.href = "index.html";
}
