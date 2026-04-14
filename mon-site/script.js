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

setInterval(pluieCoeur,300);