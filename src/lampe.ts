class Lampe {
    allumee: boolean;

    constructor() {
        this.allumee = false;
    }

    allumer(): void {
        this.allumee = true;
    }

    eteindre(): void {
        this.allumee = false;
    }

    estAllumee(): boolean {
        return this.allumee;
    }
}

let lampe = new Lampe;
lampe.allumer();

if (lampe.estAllumee()) {
    console.log("La lampe est allumée");
} else {
    console.log("La lampe est éteinte");
}