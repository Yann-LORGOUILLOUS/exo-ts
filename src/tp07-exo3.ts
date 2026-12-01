class CalculMoyenne {
    notes: number[];

    constructor(notes: number[]) {
        this.notes = notes;
    }

    ajoutNote(note: number): void {
        this.notes.push(note);
    }

    calculMoyenne(): number {
        let somme = 0;
        for (let note of this.notes) {
            somme += note;
        }
        return somme / this.notes.length;
    }
}

let calculMoyenne = new CalculMoyenne([12, 15, 18]);
console.log("Moyenne : " + calculMoyenne.calculMoyenne());

calculMoyenne.ajoutNote(20);
console.log("Nouvelle Moyenne : " + calculMoyenne.calculMoyenne());