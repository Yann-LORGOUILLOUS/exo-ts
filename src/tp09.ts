class CompteBancaire {
  private numeroCompte: string;
  private soldeCompte: number;

  constructor(numeroCompte: string, soldeCompte: number) {
    this.numeroCompte = numeroCompte;
    this.soldeCompte = soldeCompte;
  }

  getNumeroCompte(): string {
    return this.numeroCompte;
  }

  getSoldeCompte(): number {
    return this.soldeCompte;
  }

  setSoldeCompte(solde: number): void {
    this.soldeCompte = solde;
  }

  setNumeroCompte(numero: string): void {
    this.numeroCompte = numero;
  }
}

class CompteTaux extends CompteBancaire {
  private tauxRemuneration: number;

  constructor(
    numeroCompte: string,
    soldeCompte: number,
    tauxRemuneration: number,
  ) {
    super(numeroCompte, soldeCompte);
    this.tauxRemuneration = tauxRemuneration;
  }

  getInteretAnnuels(): number {
    return (this.getSoldeCompte() * this.tauxRemuneration) / 100;
  }
}

let tableau = [
  new CompteBancaire("ABC123456789", 10000),
  new CompteBancaire("XYZ987654321", 789000),
  new CompteTaux("LIVRETZ000123", 456000, 7),
  new CompteTaux("LIVRETZ000789", 50000000, 15),
];

for (let compte of tableau) {
  if (compte instanceof CompteTaux) {
    console.log(
      "Numéro de compte : " +
        compte.getNumeroCompte() +
        " - Solde du compte : " +
        compte.getSoldeCompte() +
        "€" +
        " - Intérêts annuels : " +
        compte.getInteretAnnuels() +
        "€",
    );
  } else {
    console.log(
      "Numéro de compte : " +
        compte.getNumeroCompte() +
        " - Solde du compte : " +
        compte.getSoldeCompte() +
        "€",
    );
  }
}
