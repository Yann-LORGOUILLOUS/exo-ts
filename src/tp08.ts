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

let compteBancaire1 = new CompteBancaire("123456789", 1000);
console.log("Numéro de compte : " + compteBancaire1.getNumeroCompte());
console.log("Solde du compte : " + compteBancaire1.getSoldeCompte());

compteBancaire1.setSoldeCompte(1500);
console.log("Nouveau solde du compte : " + compteBancaire1.getSoldeCompte());
compteBancaire1.setNumeroCompte("987654321");
console.log("Nouveau numéro de compte : " + compteBancaire1.getNumeroCompte());
console.log(
  "Compte et solde du compte après modification : " + compteBancaire1.getNumeroCompte() + " - " + compteBancaire1.getSoldeCompte()
);
