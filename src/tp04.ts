class Departement {
    code!: string
    nom!: string
}

class Ville {
    nom!: string
    population!: number
    departement!: Departement
}

let departement1 = new Departement()
departement1.code = '34'
departement1.nom = 'Hérault'

let ville1 = new Ville()
ville1.nom = 'Montpellier'
ville1.population = 310000
ville1.departement = departement1

console.log(ville1)