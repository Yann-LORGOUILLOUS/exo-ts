class Departement {
    code: string
    nom: string

    constructor(code: string, nom: string) {
        this.code = code
        this.nom = nom
    }

    afficher(): void {
        console.log(this.code + ' ' + this.nom.toUpperCase());
    }

    setCode(newCode: string): void {
        this.code = newCode;
    }

    getCode(): string {
        return this.code;
    }

    setNom(newNom: string): void {
        this.nom = newNom;
    }

    getNom(): string {
        return this.nom;
    }
}

let departement1 = new Departement('34', 'Hérault')
departement1.afficher()
departement1.setCode('34 - Test')
console.log(departement1.getCode())
departement1.setNom('Hérault - Test')
console.log(departement1.getNom())
departement1.afficher()
