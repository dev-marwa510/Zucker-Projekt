"use strict";
window.addEventListener("load", function () { //cookies fenster 
  var cookies = confirm('Liebe Besucher, Wir möchten Sie darüber informieren, dass unsere Website Cookies verwendet.\nSie helfen uns dabei, Ihre Erfahrung auf unserer Website zu verbessern.\nMit dem Fortfahren der Nutzung unserer Website erklären Sie sich mit der Verwendung von Cookies einverstanden.');
}); //'confirm' ensteht, um eine Ja- oder Nein-Antwort vom Benutzer zu erhalten.

var submitButton = document.getElementById('submitButton');
//ruft das HTML-Element und speichert es in der Variable submitButton

submitButton.addEventListener('click', submitComment);
//die reagierung auf des Buttons 'submitButton' um 'submitComment' aufzurufen

function submitComment(event) {
  event.preventDefault(); //verhindert das Standardverhalten des Submit-Buttons, um das Formular nicht tatsächlich zu senden.

  var name = document.getElementById('nameInput').value;
  var message = document.getElementById('messageInput').value;
  // diese beiden Variablen werden mit den gegebenen werte abgerufen

  if (name && message) {  //überprüft ob 'name' und 'massage' einen Wert enthalten
    var commentSection = document.getElementById('comments'); // wenn ja dann wird es mit der ID 'comments' in 'commentsection' gespeichert

    var comment = document.createElement('div'); //neue Elemenet wird erstellt und wird der Variablen 'comment' zugewiesen
    comment.classList.add('comment'); //fügt der Klassenliste des HTML-Elements comment die Klasse comment hinzu.

    comment.innerHTML = `
      <div class="name">${name}</div>
      <div class="timestamp">${getCurrentTimestamp()}</div> 
      <div class="message">${message}</div>
    `;
    //ersätzt die gegebene name in den Feld
    //Zeight den Aktuellen Zeitpunkt
    //ersätzt den gegebene Text im Feld

    commentSection.appendChild(comment); //Um die Kommentare auf der Webseite zu zeigen

    document.getElementById('nameInput').value = ''; //um die Felder zu leeren und eine neue Kommentar schreiben zu können
    document.getElementById('messageInput').value = '';
  }
}

function getCurrentTimestamp() { //den aktuellen Zeitstempel zu erhalten
  return new Date().toLocaleString('de-DE', {
    year: 'numeric', // gibt das Jahr in numerischer Form zurück
    month: 'long', // gibt den Monat in vollständigem Namen zurück
    day: 'numeric', // gibt den Tag des Monats als Zahl zurück
    hour: 'numeric', // gibt die Stunde im 12-Stunden-Format zurück
    minute: 'numeric' // gibt die Minuten zurück
  });
}
