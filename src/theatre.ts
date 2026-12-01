class Theatre {
  nom: string;
  capaciteMax: number;
  inscrits: number;
  recette: number;

  constructor(
    nom: string,
    capaciteMax: number,
    inscrits: number,
    recette: number,
  ) {
    this.nom = nom;
    this.capaciteMax = capaciteMax;
    this.inscrits = inscrits;
    this.recette = recette;
  }

  inscrire(nombreClients: number) {
    if (this.inscrits + nombreClients <= this.capaciteMax) {
      this.inscrits += nombreClients;
      console.log(
        nombreClients +
          " clients ont été inscrits. Nombre total d'inscrits : " +
          this.inscrits,
      );
    } else {
      console.log(
        "Impossible d'inscrire " +
          nombreClients +
          " clients. La capacité maximale de la salle ne le permet pas.",
      );
    }
  }

  calculerRecette(prixPlace: number): number {
    return this.inscrits * prixPlace;
  }
}

let theatre1 = new Theatre("Théâtre Molière", 250, 0, 0);
theatre1.inscrire(100);
theatre1.inscrire(148);
theatre1.inscrire(3);
theatre1.inscrire(2);

let prixPlace = 35;
console.log("Recette du théâtre : " + theatre1.calculerRecette(prixPlace) + "€");