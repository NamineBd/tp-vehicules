// Collection de véhicules du garage (ne pas modifier ce fichier)
// prix en euros, km = kilométrage (null pour les bateaux), puissance en chevaux
export const vehicules = [
  { id: 1, type: "moto", marque: "Yamaha", modele: "MT-07", annee: 2021, prix: 6900, km: 12000, puissance: 73, disponible: true, entretien: { date: "2025-03", garage: "MotoPlus" } },
  { id: 2, type: "voiture", marque: "Peugeot", modele: "208", annee: 2019, prix: 13500, km: 58000, puissance: 100, disponible: false, entretien: null },
  { id: 3, type: "voiture", marque: "Tesla", modele: "Model 3", annee: 2022, prix: 38900, km: 31000, puissance: 283, disponible: true, entretien: { date: "2025-06", garage: "Tesla Service" } },
  { id: 4, type: "camion", marque: "Renault", modele: "Master", annee: 2018, prix: 21000, km: 142000, puissance: 150, disponible: true, entretien: null },
  { id: 5, type: "bateau", marque: "Beneteau", modele: "Flyer 7", annee: 2020, prix: 54000, km: null, puissance: 200, disponible: false, entretien: null },
  { id: 6, type: "moto", marque: "Ducati", modele: "Monster", annee: 2023, prix: 12900, km: 0, puissance: 111, disponible: true, entretien: { date: "2025-09", garage: "Ducati Lyon" } },
  { id: 7, type: "voiture", marque: "Renault", modele: "Clio", annee: 2016, prix: 8900, km: 96000, puissance: 90, disponible: true, entretien: null },
  { id: 8, type: "camion", marque: "Iveco", modele: "Daily", annee: 2021, prix: 34500, km: 67000, puissance: 180, disponible: false, entretien: { date: "2024-11", garage: "PL Services" } },
  { id: 9, type: "bateau", marque: "Zodiac", modele: "Medline 5.8", annee: 2017, prix: 29000, km: null, puissance: 115, disponible: true, entretien: null },
  { id: 10, type: "moto", marque: "Honda", modele: "CB500F", annee: 2019, prix: 5200, km: 27000, puissance: 48, disponible: false, entretien: null },
];
