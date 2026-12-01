abstract class Piece {
    superficie: number;
    etage: number;

    constructor(superficie: number, etage: number) {
        this.superficie = superficie;
        this.etage = etage;
    }
}

class Chambre extends Piece {}
class Cuisine extends Piece {}
class Salon extends Piece {}
class SalleDeBain extends Piece {}
class WC extends Piece {}

class Maison {
    pieces: Piece[] = [];

    ajouterPiece(piece: Piece) {
        this.pieces.push(piece);
    }

    superficieTotale(): number {
        let superficieTotale = 0;
        for (const piece of this.pieces) {
            superficieTotale += piece.superficie;
        }
        return superficieTotale;
    }

    superficieParEtage(etage: number): number {
        let superficieEtage = 0;
        for (const piece of this.pieces) {
            if (piece.etage === etage) {
                superficieEtage += piece.superficie;
            }
        }
        return superficieEtage;
    }
}

let maison1 = new Maison();
maison1.ajouterPiece(new Chambre(20, 1));
maison1.ajouterPiece(new Cuisine(15, 0));
maison1.ajouterPiece(new Salon(30, 0));
maison1.ajouterPiece(new SalleDeBain(10, 1));
maison1.ajouterPiece(new WC(5, 0));
maison1.ajouterPiece(new Chambre(20, 2));
maison1.ajouterPiece(new Chambre(15, 2));
maison1.ajouterPiece(new WC(5, 2));

console.log("Superficie totale de la maison : " + maison1.superficieTotale() + " m²");
console.log("Superficie du RDC : " + maison1.superficieParEtage(0) + " m²");
console.log("Superficie du 1er étage : " + maison1.superficieParEtage(1) + " m²");
console.log("Superficie du 2ème étage : " + maison1.superficieParEtage(2) + " m²");
console.log("Superficie du 3ème étage : " + maison1.superficieParEtage(3) + " m²");
