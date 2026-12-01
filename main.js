// Lancer ce fichier dans le terminal : node main.js
<<<<<<< HEAD

console.log("=== Garage du de Lyon et du Rhône ===");

=======
console.log("=== Garage de Lyon ===");
>>>>>>> feature/titre
import { vehicules } from "./vehicules.js";

//console.log(vehicules);

// ===== Partie 1 · Afficher un véhicule =====
const premier = vehicules[0];
console.log(`1.1 ${premier.marque} ${premier.modele} (${premier.annee}) · ${premier.prix} €`);

const etat = premier.disponible ? "Disponible" : "Vendu";
console.log(`1.2 ${etat}`);

premier.annee >= 2020 && console.log("1.3", "Récent");

vehicules[6].annee >= 2020 && console.log("1.3","Récent");

console.log("1.4", premier.entretien?.garage ?? "Aucun entretien");
console.log("1.4", vehicules[1].entretien?.garage ?? "Aucun entretien");

console.log("1.5", vehicules[4].km ?? "Non concerné");
console.log("1.5", vehicules[5].km ?? "Non concerné");

// || agit sur les valeurs falsy donc tout cequi vaut zero ou est vide etc
/*console.log("1.5", vehicules[4].km || "Non concerné");
console.log("1.5", vehicules[5].km || "Non concerné");*/

// ===== Partie 2 · Fonctions =====
const decrire = (vehicule) => `${vehicule.marque} ${vehicule.modele} (${vehicule.annee})`;
console.log("2.1", decrire(premier));

const estAbordable = (vehicule) => vehicule.prix < 15000  ? true : false;
console.log("2.2", estAbordable(premier));
console.log("2.2", estAbordable(vehicules[2]));

const appliquerRemise = (prix, pourcentage = 10) => prix - (prix * pourcentage / 100);
console.log("2.3", appliquerRemise(6900));
console.log("2.3", appliquerRemise(6900, 20));

const creerVehicule = (type, marque, modele) => ({ type, marque, modele, disponible: true });
const kawasaki = creerVehicule("moto", "Kawasaki", "Z650");
console.log("2.4", kawasaki);

const action = (vehicule) => decrire(vehicule);


const pourChaque = (vehicules, action) => {
    for (let i = 0; i < vehicules.length; i++) {
        console.log("2.5", action(vehicules[i]));
    }
};

pourChaque(vehicules, action);

const appliquerSi =(liste, test, action) => {
    for (let i = 0; i < liste.length; i++) {
        if (test(liste[i]) === true) {
            console.log("2.6", action(liste[i]));
        }
    }
};

appliquerSi(vehicules,estAbordable, action );

// ===== Partie 3 · Destructuring, spread et immutabilité =====

const {marque, modele, prix} = vehicules[2];
console.log("3.1", marque, modele, prix);

const etiquette = ({ type, marque, modele }) => `[${type}] ${marque} ${modele}`;
console.log("3.2", etiquette(vehicules[2]) );

const [v1, v2, ...reste] = vehicules;
console.log("3.3", v1.modele, v2.modele, reste.length);

const vendu = {...premier, disponible : false }
console.log("3.4", vendu.disponible, vehicules[0].disponible);


const teslaRemisee = { ...vehicules[2], prix: vehicules[2].prix - 2000 };
console.log("3.5", teslaRemisee.prix, vehicules[2].prix);

const avecNouveau = [...vehicules, kawasaki];
console.log("3.6", avecNouveau.length, vehicules.length);

// ===== Partie 4 · Interroger la collection =====


// ===== Partie 5 · Modules =====
// (créez utils.js, puis importez ici)


// ===== Bonus =====
