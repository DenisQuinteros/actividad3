// Referencias a los campos
const form = document.getElementById('formulario');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const edad = document.getElementById('edad');
const password = document.getElementById('password');

// Función de validación en tiempo real
function validarCampo(input, condicion, mensaje) {
  const error = input.nextElementSibling;
  if (!condicion) {
    error.textContent = mensaje;
    input.style.borderColor = "red";
    return false;
  } else {
    error.textContent = "";
    input.style.borderColor = "green";
    return true;
  }
}

// Escuchar cambios en cada campo
correo.addEventListener('input', () => {
  validarCampo(correo, correo.value.includes('@'), 'El correo debe contener "@"');
});

edad.addEventListener('input', () => {
  validarCampo(edad, parseInt(edad.value) > 18, 'Debes tener más de 18 años');
});

password.addEventListener('input', () => {
  validarCampo(password, password.value.length > 6, 'La contraseña debe tener más de 6 caracteres');
});

// Validación al enviar el formulario
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const vCorreo = validarCampo(correo, correo.value.includes('@'), 'El correo debe contener "@"');
  const vEdad = validarCampo(edad, parseInt(edad.value) > 18, 'Debes tener más de 18 años');
  const vPass = validarCampo(password, password.value.length > 6, 'La contraseña debe tener más de 6 caracteres');

  if (vCorreo && vEdad && vPass) {
    alert('Formulario enviado correctamente 🎉');
    form.reset();
    document.querySelectorAll('input').forEach(i => i.style.borderColor = '#ccc');
  }
});
