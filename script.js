//les objets 
//object.entries 
const personnages = {
    nom : "valerie",
    power : "rouge à lévres mortel",
    city : "Absurdia",
    sexe : "feminin",
    age : 34 
};
let awesomePers = " ";
for (let [person, valeur] of Object.entries((personnages))) {
    awesomePers += `${person} : ${valeur} <br>`;
}
document.getElementById("test").innerHTML = awesomePers;
//constructeur 
function Personnage (nom, power, city, sexe, age) {
    this.nom = nom; 
    this.power = power;
    this.city =  city;
    this.sexe = sexe;
    this.age = age;
    this.getInfo = function() {
        return `${this.nom} a le pouvoir de ${this.power} et vit à ${this.city}.`;
    };
}
//creation d'instances de l'objet Personnage
let Absurdia = new Personnage("Hortense", "voix qui brise les verres", "Absurdia", "feminin", 22);
let Absurdia2 = new Personnage("Luck", "métamorphose en papier toilette", "Absurdia", "male", 16);
document.getElementById("test").innerHTML += `<br> 👩🏾‍🦰 ${Absurdia.nom} a le pouvoir de ${Absurdia.power} et vit à ${Absurdia.city}.<br>`;
document.getElementById("test").innerHTML += `<br> 👱🏾‍♂️${Absurdia2.nom} a le pouvoir de ${Absurdia2.power} et vit à ${Absurdia2.city}.<br>`;
//Prototypes
Personnage.prototype.mission = "Rendre plus absurde Absurdia";
document.getElementById("test").innerHTML += `<br> La mission de ${Absurdia.nom}, ${Absurdia2.nom} et ${personnages.nom} est de ${Absurdia.mission}.<br>`;
Personnage.prototype.changerInfo = function(getInfo) {
    this.getInfo = getInfo;
}
Absurdia2.changerInfo = ("Grace à moi , les Absurdiens ne manquent plus de papier toilette !");
document.getElementById("test").innerHTML += `<br> ${Absurdia2.nom} a déclarer lors d'une fete au palais : ${Absurdia2.changerInfo}.<br>`;


