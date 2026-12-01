class Facture {
  consommation: number;
  prixKwh: number;

  constructor(consommation: number, prixKwh: number) {
    this.consommation = consommation;
    this.prixKwh = prixKwh;
  }

  coutTotalFacture(): number {
    return this.consommation * this.prixKwh;
  }
}

let facture1 = new Facture(100, 0.15);
console.log("Facture 1 : " + facture1.coutTotalFacture() + " €");

let facture2 = new Facture(200, 0.20);
console.log("Facture 2 : " + facture2.coutTotalFacture() + " €");
