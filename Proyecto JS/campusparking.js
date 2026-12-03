const loginForm = document.getElementById('login-form');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    // Validación de credenciales
    if (user === "admin" && pass === "1234") {
        
        // OPCIONAL: Guardar el nombre en el navegador para usarlo en la otra página
        localStorage.setItem('usuarioLogueado', user);

        // REDIRECCIÓN: Cambia 'contenido_principal.html' por el nombre exacto de tu archivo
        window.location.href = 'contenidoprimcipal.html'; 

    } else {
        // Estilo gótico para la alerta (puedes usar un modal personalizado luego)
        alert("Las sombras rechazan tus credenciales. (Usa: admin / 1234)");
    }
});