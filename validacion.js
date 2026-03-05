

// lista de médicos con sus datos para mostrar en las cartas
const medicos = [
  {
    nombre: "Chin",
    apellido: "Chan Pung",
    especialidad: "Cardiología",
    motivacion: "mi corazón late por el tuyo",
    imagen: "https://images.pexels.com/photos/5722163/pexels-photo-5722163.jpeg"
  },
  {
    nombre: "Juliana",
    apellido: "Zuluaga Méndez",
    especialidad: "Pediatría",
    motivacion: "nustra infancia es la base de nuestro futuro",
    imagen: "https://images.pexels.com/photos/5998482/pexels-photo-5998482.jpeg"
  },
  {
    nombre: "Sofía",
    apellido: "Fernández Rosales",
    especialidad: "Pediatría",
    motivacion: "Cuidando a los más pequeños con amor y dedicación",
    imagen: "https://images.pexels.com/photos/6749773/pexels-photo-6749773.jpeg"
  },
  {
    nombre: "Carlos",
    apellido: "Ortega Caicedo",
    especialidad: "Dermatología",
    motivacion: "La piel es el reflejo de tu salud, cuidémosla juntos",
    imagen: "https://images.pexels.com/photos/8460157/pexels-photo-8460157.jpeg"
  },
  {
    nombre: "Ana",
    apellido: "Romero Galvis",
    especialidad: "Fisioterapia",
    motivacion: "Porque el cuerpo es el vehículo de tu bienestar, mantengámoslo en movimiento",
    imagen: "https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg"
  },
  {
    nombre: "Sebastian",
    apellido: "Pinto Molano",
    especialidad: "Nutrición y Dietética",
    motivacion: "Que lo que entre por tu boca sea tu mejor medicina",
    imagen: "https://images.pexels.com/photos/6235666/pexels-photo-6235666.jpeg"
  },
  {
    nombre: "Kedan",
    apellido: "Pocos Díaz",
    especialidad: "Quiropraxia",
    motivacion: "Alineando tu cuerpo para una vida sin dolor",
    imagen: "https://images.pexels.com/photos/8376329/pexels-photo-8376329.jpeg"
  },
  {
    nombre: "Alejandra",
    apellido: "Rocha Fernández",
    especialidad: "Terapia Neural",
    motivacion: "Regulando tu sistema nervioso naturalmente",
    imagen: "https://images.pexels.com/photos/5214958/pexels-photo-5214958.jpeg"
  }
];

// descripciones de las especialidades para mostrar al seleccionar cada una

const especialidadesDesc = {
  cardiologia: {
    nombre: "Cardiología",
    descripcion: "La cardiología es la especialidad médica dedicada al diagnóstico y tratamiento de enfermedades del corazón y del sistema circulatorio"
  },
  pediatria: {
    nombre: "Pediatría",
    descripcion: "La pediatría se enfoca en la salud integral de los niños, desde recién nacidos hasta adolescentes. "
  },
  dermatologia: {
    nombre: "Dermatología",
    descripcion: "Especialidad que trata las enfermedades de la piel, cabello y uñas."
  },
  fisioterapia: {
    nombre: "Fisioterapia",
    descripcion: "La fisioterapia utiliza técnicas de movimiento y ejercicio para recuperar la función física después de lesiones o enfermedades."
  },
  nutricion: {
    nombre: "Nutrición y Dietética Terapéutica",
    descripcion: "Proporcionamos planes nutricionales personalizados para mejorar la salud y el bienestar."
  },
  quiropraxia: {
    nombre: "Quiropraxia",
    descripcion: "La quiropraxia se dedica al diagnóstico y tratamiento de trastornos del sistema musculoesquelético, especialmente de la columna vertebral."
  },
  "terapia-neural": {
    nombre: "Terapia Neural",
    descripcion: "La terapia neural es una técnica reguladora que normaliza el sistema nervioso. Se utiliza para tratar diversos problemas de salud crónica y aguda mediante inyecciones en puntos específicos."
  },
  todas: {
    nombre: "Todas las Especialidades",
    descripcion: "En Clínica MediCare contamos con un equipo multidisciplinario de profesionales de la salud para atender tus necesidades médicas integrales."
  }
};

// Función para cargar y mostrar los médicos
function cargarMedicos() {
  const contenedor = document.getElementById('contenedorMedicos');
  medicos.forEach(medico => {
    const cartaMedico = document.createElement('div');
    // acomodams las columnas responsivas:  sm=6 (2 per row ≥576px), md=4 (3 per row ≥768px), lg=3 (4 per row ≥992px)
    cartaMedico.className = 'col-12 col-sm-6 col-md-4 col-lg-3 mb-4';
    cartaMedico.innerHTML = `
      <div class="card h-100">
        <img src="${medico.imagen}" class="d-block w-100 img-fluid" alt="${medico.nombre} ${medico.apellido}">
        <div class="card-body">
          <h5 class="card-title">${medico.nombre} ${medico.apellido}</h5>
          <p class="card-text"><strong>Especialidad:</strong><br/>${medico.especialidad}</p>
          <p class="card-text"><em>"${medico.motivacion}"</em></p>
          <button class="btn btn-primary btn-sm ">Agendar Cita</button>
        </div>
      </div>
    `;
    contenedor.appendChild(cartaMedico);
  });
}


// función para mostrar la descripción de la especialidad seleccionada
function mostrarDescEspecialidad(especialidad) {
  const descDiv = document.getElementById('descEspecialidad');
  const nombreDiv = document.getElementById('nombreEspecialidad');
  const textoDiv = document.getElementById('textoEspecialidad');
  
  if (especialidad === 'todas') {
    descDiv.style.display = 'none';
  } else {
    const desc = especialidadesDesc[especialidad];
    if (desc) {
      nombreDiv.textContent = desc.nombre;
      textoDiv.textContent = desc.descripcion;
      descDiv.style.display = 'block';
    }
  }
}

// cargar médicos al cargar la página y agregar event listeners a las especialidades
document.addEventListener('DOMContentLoaded', function() {
  cargarMedicos();
  
  // Agregar event listeners a las especialidad para cargar la descripción al hacer clic
  const especialidadItems = document.querySelectorAll('.elemento-especialidad');
  especialidadItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Actualizar clase activa
      especialidadItems.forEach(i => i.classList.remove('active'));
      this.classList.add('active');
      
      const especialidad = this.dataset.especialidad;
      mostrarDescEspecialidad(especialidad);
    });
  });
});

//funciones para validar



function validarCampoObligatorio(campo, errorElement, mensaje) {
    if (campo.value.trim() === '') {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarLongitud(campo, errorElement, min, max, mensaje) {
    if (campo.value.length < min || campo.value.length > max) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarCorreo(campo, errorElement,mensaje) {
    const correoRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!correoRegex.test(campo.value)) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarGenero(genero, errorElement, mensaje) {
    let seleccionado = false;
    for (let i = 0; i < genero.length; i++) {
        if (genero[i].checked) {
            seleccionado = true;
            break;
        }
    }

    if (!seleccionado) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function mostrarMensajeExito() {
    Toastify({
        text: "✅ ¡Registro exitoso!",
        duration: 3000,            // Duración: 3 segundos
        gravity: "top",             // Posición: arriba
        position: "right",          // Alineación: derecha
        style: {
            background: "rgba(0, 128, 0, 0.8)",  // Verde con transparencia
            color: "#fff",                      // Texto blanco
            borderRadius: "12px",               // Esquinas redondeadas
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", // Sombra ligera
            padding: "12px 20px"               // Más relleno
        },
        stopOnFocus: true, // No desaparecer al pasar el mouse
    }).showToast();
}

// Función principal que valida todo el formulario
function validarFormulario() {

    const inputTipoIdentificacion = document.getElementById('identificacion');
    const inputIdentificacion = document.getElementById('numero-identificacion');
    const inputNombres = document.getElementById('nombres');
    const inputApellidos = document.getElementById('apellidos');
    const inputCorreoElectronico = document.getElementById('correo-electronico');
    const inputGenero = document.getElementsByName('genero');
    const inputFechaNacimiento = document.getElementsByName('fecha-nacimiento');

    const labelErrorTipoIdentificacion=document.getElementById('errorTipoIdentificacion');
    const labelErrorNumeroIdentificacion=document.getElementById('errorNumeroIdentificacion');
    const labelErrorNombres=document.getElementById('errorNombres');
    const labelErrorApellidos=document.getElementById('errorApellidos');
    const labelErrorCorreo=document.getElementById('errorCorreo');
    const labelErrorGenero=document.getElementById('errorGenero');
    const labelErrorFechaNacimiento=document.getElementById('errorFechaNacimiento');

    const tipoIdentificacionValida=validarCampoObligatorio(inputTipoIdentificacion,labelErrorTipoIdentificacion,"El tipo de identificación es obligatorio");
    const identificacionValida = validarCampoObligatorio(inputIdentificacion,labelErrorNumeroIdentificacion, 'La identificación es obligatoria');
    const nombresValidos = validarLongitud(inputNombres,labelErrorNombres , 1, 20, 'El nombre debe tener entre 1 y 20 caracteres');
    const apellidosValidos = validarLongitud(inputApellidos,labelErrorApellidos , 1, 20, 'El apellido debe tener entre 1 y 20 caracteres');
    const correoValido = validarCorreo(inputCorreoElectronico, labelErrorCorreo,'El correo debe tener el dominio @gmail.com');
    const generoValido = validarGenero(inputGenero,labelErrorGenero,'El género es obligatorio' );
    const fechaNacimientoValida = validarCampoObligatorio(inputFechaNacimiento[0], labelErrorFechaNacimiento, 'La fecha de nacimiento es obligatoria');

    // Si todas las validaciones son correctas, se devuelve true y se puede enviar el formulario al servidor
    if (tipoIdentificacionValida && identificacionValida && nombresValidos && apellidosValidos && correoValido && generoValido && fechaNacimientoValida) {
        mostrarMensajeExito(); 
        const formulario = document.getElementById('formularioContacto'); 
        formulario.scrollIntoView({ behavior: "smooth", block: "start" });  
        formulario.classList.add("was-validated");      
        setTimeout(() => {
            formulario.reset();
        }, 2000);
        return false; // Evita el envío del formulario
    } else {
       
        alert('Por favor, complete correctamente el formulario.');
        return false; // Bloquea el envío del formulario
    }
}

function validarCamposAlCambiarFoco()
{
    const inputTipoIdentificacion = document.getElementById('identificacion');
    const inputIdentificacion = document.getElementById('numero-identificacion');
    const inputNombres = document.getElementById('nombres');
    const inputApellidos = document.getElementById('apellidos');
    const inputCorreoElectronico = document.getElementById('correo-electronico');
    const inputGenero = document.getElementsByName('genero');
    const inputFechaNacimiento = document.getElementsByName('fecha-nacimiento');

    const labelErrorTipoIdentificacion=document.getElementById('errorTipoIdentificacion');
    const labelErrorNumeroIdentificacion=document.getElementById('errorNumeroIdentificacion');
    const labelErrorNombres=document.getElementById('errorNombres');
    const labelErrorApellidos=document.getElementById('errorApellidos');
    const labelErrorCorreo=document.getElementById('errorCorreo');
    const labelErrorGenero=document.getElementById('errorGenero');
    const labelErrorFechaNacimiento=document.getElementById('errorFechaNacimiento');

    inputTipoIdentificacion.addEventListener('blur',()=> validarCampoObligatorio(
        inputTipoIdentificacion,
        labelErrorTipoIdentificacion,
        "El tipo de identificación es obligatorio"));
        
    inputIdentificacion.addEventListener('blur', () => validarCampoObligatorio(inputIdentificacion, labelErrorNumeroIdentificacion, 'El número de id es obligatorio.'));
    inputNombres.addEventListener('blur', () => validarLongitud(inputNombres, labelErrorNombres, 1, 20, 'El nombre debe tener entre 1 y 20 caracteres.'));
    inputApellidos.addEventListener('blur', () => validarLongitud(inputApellidos, labelErrorApellidos, 1, 20, 'El apellido debe tener entre 1 y 20 caracteres.'));
    inputCorreoElectronico.addEventListener('blur', () => validarCorreo(inputCorreoElectronico, labelErrorCorreo,'El correo debe tener el dominio @gmail.com'));
    Array.from(inputGenero).forEach(input => input.addEventListener('blur', () => validarGenero(inputGenero, labelErrorGenero,'El género es obligatorio')));
    inputFechaNacimiento.addEventListener('blur', () => validarCampoObligatorio(inputFechaNacimiento[0], labelErrorFechaNacimiento, 'La fecha de nacimiento es obligatoria'));
}

document.addEventListener('DOMContentLoaded', validarCamposAlCambiarFoco);


