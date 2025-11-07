// Función para desplazarse suavemente a una sección
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Manejo del formulario de contacto
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Gracias por tu mensaje 💜 Nos pondremos en contacto pronto.");
  e.target.reset();
});

// --- NUEVA FUNCIÓN: abrir WhatsApp con mensaje personalizado ---
document.getElementById("btn-whatsapp").addEventListener("click", () => {
  // Tu número de WhatsApp (sin + ni espacios)
  const telefono = "573243260867"; // ← cámbialo por tu número real (57 = Colombia)
  
  // Mensaje que quieres que aparezca en el chat
  const mensaje = "¡Hola! Estoy interesado en las flores eternas de Eternal Happiness.";
  
  // Codificar el mensaje para la URL
  const textoCodificado = encodeURIComponent(mensaje);
  
  // Construir el enlace
  const url = `https://wa.me/${telefono}?text=${textoCodificado}`;
  
  // Abrir WhatsApp en nueva pestaña
  window.open(url, "_blank");
});