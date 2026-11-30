type Apprenant = {
    nom: string
    age: number
    moyenne: number
}

const apprenants: Apprenant[] = [
    {nom: 'Alice', age: 22, moyenne: 15},
    {nom: 'Bob', age: 17, moyenne: 9},
    {nom: 'Charlie', age: 25, moyenne: 12},
    {nom: 'Diana', age: 19, moyenne: 18},
    {nom: 'Eric', age: 16, moyenne: 14},
]

///Méthode Filter + boucle for
const admisFilter = 
    apprenants.filter(apprenant => apprenant.moyenne >= 10);

for (const apprenantAdmisFilter of admisFilter) {
    console.log(apprenantAdmisFilter.nom)
}

///Méthodes Map et Filter + boucle for
const admisMap = apprenants
    .filter(apprenant => apprenant.moyenne >= 10)
    .map(apprenant => apprenant.nom)

for (const apprenantAdmisMap of admisMap) {
    console.log(apprenantAdmisMap)
}