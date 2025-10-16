// Selecciona el formulario del HTML usando su clase "form"
const formulario = document.querySelector('.form');

// Selecciona el input del HTML usando su ID "cedula"
const inputCedula = document.getElementById('cedula');

// Selecciona el elemento donde se mostrará el mensaje de validación
const mensaje = document.querySelector('.mensaje');


// Agrega un evento que se ejecuta cuando el formulario es enviado (submit)
formulario.addEventListener('submit', function(evento) {
    // Evita que el formulario se envíe y la página se recargue
    evento.preventDefault();
  
    // Obtiene el valor del input y elimina cualquier carácter que no sea un dígito
  const cedula = inputCedula.value.replace(/\D/g, ''); // \D significa "no dígito"
  
    // Verifica si la cédula es válida usando la función esValido
  if (esValido(cedula)) {
     mensaje.textContent = 'ES CORRECTA';
    mensaje.style.color = 'green';
  } else {
    mensaje.textContent = 'ES INCORRECTA';
    mensaje.style.color = 'red';
  }
});

// Función que implementa el algoritmo de Luhn para validar la cédula
function esValido(numero) {
    // Convierte el número en una cadena, la divide en dígitos individuales y los invierte
  let digitos = String(numero).split('').reverse();
  let suma = 0;
  
    // Recorre cada dígito
  for (let i = 0; i < digitos.length; i++) {
    let digito = parseInt(digitos[i], 10); // Convierte el carácter a número entero
    
    // Si el índice es impar, se duplica el dígito (regla del algoritmo)
    if (i % 2 === 1) {
      digito *= 2;
        // Si el resultado es mayor que 9, se le resta 9   
      if (digito > 9) {
        digito = digito - 9;
      }
    }
    
    // Se suma el dígito a la suma total
    suma += digito;
  }
  
    // La cédula es válida si la suma total es múltiplo de 10
  return suma % 10 === 0;
}
