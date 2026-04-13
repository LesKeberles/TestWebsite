const fakten = [
  "Kuhreiher folgen oft Traktoren statt Kühen.",
  "Sie können sehr weite Strecken fliegen.",
  "Während der Brutzeit bekommen sie orangefarbene Federn.",
  "Sie gehören zu den am weitesten verbreiteten Reihern weltweit."
];

function zeigeFakt() {
  const randomIndex = Math.floor(Math.random() * fakten.length);
  document.getElementById("fakt").textContent = fakten[randomIndex];
}