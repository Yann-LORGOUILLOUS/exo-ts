class Rectangle {
    largeur: number;
    longueur: number;

    constructor(largeur: number, longueur: number) {
        this.largeur = largeur;
        this.longueur = longueur;
    }

    getSurface(): number {
        return this.largeur*this.longueur;
    }

    getPerimetre(): number {
        return this.largeur*2 + this.longueur*2;
    }
}

let rectangle1 = new Rectangle(5, 10);
console.log("Surface = " +rectangle1.getSurface());
console.log("Périmètre = " +rectangle1.getPerimetre());