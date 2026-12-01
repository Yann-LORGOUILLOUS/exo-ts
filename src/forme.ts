abstract class Forme {
    abstract getPerimetre(): number;
    abstract getSurface(): number;
}

class Rectangle extends Forme {
    largeur: number;
    longueur: number;

    constructor(largeur: number, longueur: number) {
        super();
        this.largeur = largeur;
        this.longueur = longueur;
    }

    getPerimetre(): number {
        return 2 * (this.largeur + this.longueur);
    }

    getSurface(): number {
        return this.largeur * this.longueur;
    }
}

class Cercle extends Forme {
    rayon: number;

    constructor(rayon: number) {
        super();
        this.rayon = rayon;
    }

    getPerimetre(): number {
        return 2 * Math.PI * this.rayon;
    }

    getSurface(): number {
        return Math.PI * this.rayon ** 2;
    }
}

let rectangle1 = new Rectangle(4, 6);
console.log("Périmètre du rectangle : " + rectangle1.getPerimetre());
console.log("Surface du rectangle : " + rectangle1.getSurface());

let cercle1 = new Cercle(3);
console.log("Périmètre du cercle : " + cercle1.getPerimetre());
console.log("Surface du cercle : " + cercle1.getSurface());