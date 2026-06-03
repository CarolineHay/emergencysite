document.querySelector("#numse").addEventListener("mouseover", mouseoverTop);
function mouseoverTop() {
  console.log("mouseoverTop");
  document.querySelector("#numse").style.fill = "blue";
}

document.querySelector("#numse").addEventListener("mouseout", mouseoutTop);
function mouseoutTop() {
  console.log("mouseoutTop");
  document.querySelector("#numse").style.fill = "#b5e3ef";
}

document.querySelector("#numse").addEventListener("click", clickTop);
function clickTop() {
  console.log("clickTop");
  document.querySelector(".info-text h2").textContent = "Padehat";
  document.querySelector(".info-text .placeholder").textContent =
    "Padehat kjflemj kef nvkfk kldopfop aksalsl saslka";
  document.querySelector("#efficiency").textContent =
    "Åh nej nisdjao jdok jodpw";
  document.querySelector("#requirement").textContent = "Det er fredaggggggg";
}
