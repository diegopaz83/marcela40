// =====================================================================
//  CONFIGURACIÓN — todo lo que cambia de un cumpleaños a otro está aquí
// =====================================================================
export const CONFIG = {
  festejada: 'Marcela',
  edad: 40,
  organizador: 'Diego',
  whatsapp: '573218262462',            // con indicativo, sin + ni espacios

  // Invitación — deja hora o mapa en '' y salen como «Por confirmar»
  fechaTexto: 'Sábado 12 de diciembre de 2026',
  fechaCorta: 'SÁB 12 DIC · CALI',
  hora: '5:30 p. m.',
  lugar: 'Sabor Molido Rooftop · Ciudad Jardín, Cali',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Sabor%20Molido%20Rooftop%20Cra.%20105%20%2314-89%20Cali&query_place_id=ChIJbYxAZQChMI4RqoWxkPggwGY',

  // Saludos
  duracion: 40,                        // segundos al grabar en la página
  duracionSubida: 70,                  // segundos máximos al subir un video ya grabado
  maxMB: 200,
  fechaLimite: 'viernes 11 de diciembre',

  // El juego: clave (sin espacios) → texto del botón
  apodos: { Marcela: 'Marcela', Marzo: 'Marzo', Marzito: 'Marzito', Marce: 'Marce' },
  tiempos: {
    toda_la_vida: 'Toda la vida',
    uuu: 'Uuuuuuuuu',
    mas_de_10: 'Más de 10 años',
    poquito: 'Hace poquito',
  },
  reacciones: {
    toda_la_vida: 'Eso es amor del bueno.',
    uuu: 'Ya ni las cuentas, ¿cierto?',
    mas_de_10: 'Una década larga de historias juntas.',
    poquito: '¡Bienvenido al club de Marcela!',
  },

  // 'simulado' = todo funciona sin Firebase (para probar)
  // 'firebase' = guarda de verdad (llena el bloque firebase)
  modo: 'firebase',
  firebase: {
    apiKey: 'AIzaSyD-WPSa7wamOm5VvZRzMEIqpbH1iRVXFGY',
    authDomain: 'cumplemarcela.firebaseapp.com',
    projectId: 'cumplemarcela',
    storageBucket: 'cumplemarcela.firebasestorage.app',
    appId: '1:276741601702:web:f45abfc71da92f2eb13767',
  },
};
