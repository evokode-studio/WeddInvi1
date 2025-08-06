import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

// 🔐 Tu configuración REAL de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDIpTeKhalxt1cEaVYgHWvMutaJjqJaFcA",
  authDomain: "weddinginvite1-573d2.firebaseapp.com",
  databaseURL: "https://weddinginvite1-573d2-default-rtdb.firebaseio.com",
  projectId: "weddinginvite1-573d2",
  storageBucket: "weddinginvite1-573d2.appspot.com",  // corregí esto, antes decía ".firebasestorage.app"
  messagingSenderId: "699048207039",
  appId: "1:699048207039:web:0a66c7a5ba0848cb7c9c0a",
  measurementId: "G-9DQWZ6S0Z4"
};

// Inicializar Firebase y base de datos
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const messagesRef = ref(db, 'messages');

// Elementos HTML
const input = document.querySelector('.message__input');
const button = document.querySelector('.message__button');
const container = document.querySelector('.message__messages');

// Guardar nuevo mensaje al hacer clic
button.addEventListener('click', () => {
  const text = input.value.trim();
  if (text) {
    push(messagesRef, {
      text,
      timestamp: Date.now()
    });
    input.value = '';
  }
});

// Mostrar nuevos mensajes automáticamente
onChildAdded(messagesRef, (snapshot) => {
  const msg = snapshot.val();
  const div = document.createElement('div');
  div.className = 'message__message';
  div.innerHTML = `
  <p class="message__text">${msg.text}</p>
  <span class="message__timestamp">${new Date(msg.timestamp).toLocaleString()}</span>
`;
  container.appendChild(div);
});
