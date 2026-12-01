class Commande {
  article: string;
  nombre: number;
  prixUnitaire: number;

  constructor(article: string, nombre: number, prixUnitaire: number) {
    this.article = article;
    this.nombre = nombre;
    this.prixUnitaire = prixUnitaire;
  }

  coutTotalCommande(): number {
    return this.nombre * this.prixUnitaire;
  }
}

let commande1 = new Commande("Serveur IA", 1, 5000);
console.log(commande1.article + " : " + commande1.coutTotalCommande() + " €");

let commande2 = new Commande("Carte Graphique", 2, 600);
console.log(commande2.article + " : " + commande2.coutTotalCommande() + " €");
