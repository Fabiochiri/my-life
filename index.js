<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>My Life</title>

<link rel="manifest" href="manifest.json">
<link rel="stylesheet" href="style.css">

<meta name="theme-color" content="#0a84ff">
<link rel="apple-touch-icon" href="icon.png">

</head>
<body>

<header>
  <button id="menuBtn">☰</button>
  <h1>My Life</h1>
</header>

<nav id="sideMenu">
  <ul>
    <li onclick="openSection('home')">Home</li>
    <li onclick="openSection('organizzazione')">Organizzazione settimanale</li>
    <li onclick="openSection('obbiettivi')">Obbiettivi</li>
    <li onclick="openSection('calcio')">Calcio</li>
    <li onclick="openSection('corsa')">Corsa</li>
    <li onclick="openSection('fisico')">Fisico</li>
  </ul>
</nav>

<main>
  <section id="home" class="page active">
    <h2>Bentornato Fabio 💙</h2>
    <p class="subtitle">Forza Napoli sempre</p>
  </section>

  <section id="organizzazione" class="page">
    <h2>Organizzazione settimanale</h2>
    <input type="date" id="eventDate">
    <input type="text" id="eventTitle" placeholder="Titolo evento">
    <textarea id="eventNote" placeholder="Note"></textarea>
    <button onclick="addEvent()">Aggiungi evento</button>
    <ul id="eventList"></ul>
  </section>

  <section id="obbiettivi" class="page">
    <h2>Obbiettivi</h2>
    <button class="plus" onclick="addGoal()">＋</button>
    <ul id="goalList"></ul>
  </section>

  <section id="calcio" class="page">
    <h2>⚽ Calcio</h2>
    <p>Esercizi • Presenze • Obbiettivi</p>
  </section>

  <section id="corsa" class="page">
    <h2>🏃 Corsa</h2>
  </section>

  <section id="fisico" class="page">
    <h2>💪 Fisico</h2>
  </section>
</main>

<script src="app.js"></script>
</body>
</html>
