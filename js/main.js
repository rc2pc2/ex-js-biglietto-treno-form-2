// $ Recupero gli elementi interessati

const pricePerKm = 0.21;
const elderDiscount = 0.6;
const minorDiscount = 0.8;

const buttonElement = document.getElementById("bottone");

const inputName = document.getElementById("nome");
const inputDistance = document.getElementById("km");
const inputAge = document.getElementById("fascia-eta");

// 
const ticketWrapperEl = document.getElementById("biglietto");
const nameOutputEl = document.getElementById("nome-passeggero");
const offerOutputEl = document.getElementById("offerta-applicata");
const veichleOutputEl = document.getElementById("carrozza");
const uidOutputEl = document.getElementById("codice-cp");
const priceOutputEl = document.getElementById("costo");

buttonElement.addEventListener("click", function(){
  console.log(`Nome: ${inputName.value}`, `Distanza: ${inputDistance.value}km`, `Fascia di eta': ${inputAge.value}`);

  let offerContent = "Nessuna";
  let price = parseInt(inputDistance.value, 10) * pricePerKm;

  if (inputAge.value === "minorenne") {
    price = price * minorDiscount;
    offerContent = "20%";
  } else if ( inputAge.value === "over65"){
    price = price * elderDiscount;
    offerContent = "40%";
  } 
  
  offerOutputEl.textContent = offerContent;
  veichleOutputEl.textContent = getRandomInt(1,5);
  uidOutputEl.textContent = generateUid(7);
  nameOutputEl.textContent = inputName.value.trim();
  priceOutputEl.textContent = price.toFixed(2);
  
  
  ticketWrapperEl.classList.remove("hidden");
});

function getRandomInt(min, max){
  return Math.floor( Math.random() * (max - min + 1) + min);
}

function generateUid(length){
  if (length > 20 ){
    length = 20;
  }

  let result = "";

  for (let index = 0; index < length; index++) {
    result = result + String.fromCharCode(getRandomInt(65,90));
  }

  return result;
}