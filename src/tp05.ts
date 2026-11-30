class Departement {
    code: string
    nom: string

    constructor(code: string, nom: string) {
        this.code = code
        this.nom = nom
    }
}

class Ville {
    nom: string
    population: number
    departement: Departement

    constructor(nom: string, population: number, departement: Departement) {
        this.nom = nom
        this.population = population
        this.departement = departement
    }
}

let departement1 = new Departement('34', 'Hérault')
let ville1 = new Ville('Montpellier', 310000, departement1)
console.log(ville1)