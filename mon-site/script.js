function message(){

document.getElementById("amour").innerHTML =
"Je t'aime plus que tout ❤️";

}

function pluieCoeur(){

let coeur = document.createElement("div");

coeur.innerHTML = "❤️";

coeur.classList.add("coeur");

coeur.style.left = Math.random()*100 + "vw";

document.body.appendChild(coeur);

setTimeout(()=>{
coeur.remove();
},5000);

}
function message(){

document.getElementById("amour").innerHTML =
"Mon amour ❤️ merci d'entré dans ma vie. Chaque jour avec toi dois être un cadeau. je t'aime et je comprend maintenant";

}
setInterval(pluieCoeur,300);