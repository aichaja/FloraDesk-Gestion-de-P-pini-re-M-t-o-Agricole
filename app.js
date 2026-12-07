
let plantList = []
let idID = null

const buttonajout = document.getElementById("button-ajout")
const divform = document.getElementById("divform")
const form = document.getElementById("form")
const modiff = document.getElementById("modiff")
const cards = document.getElementById("cards")
const reference = document.getElementById("references")
const Quantite = document.getElementById("quantite")
const valeurdestock = document.getElementById("valeurdustock")
const annuler = document.getElementById("annuler")
const rechercher = document.getElementById("rechercherr")
const filtrcategori = document.getElementById("feltrecategori")
const tri = document.getElementById("tri")
const creer = document.getElementById("creer")
const erreurnom = document.getElementById("erreur-titre")
const erreurScientificName = document.getElementById("erreur-ScientificName")
const erreurcategorie = document.getElementById("erreur-categorie")
const erreurexposition = document.getElementById("erreur-exposition")
const erreurwatering = document.getElementById("erreur-watering")
const erreurprix = document.getElementById("erreur-prix")
const erreurquantite = document.getElementById("erreur-quantite")
const recherchcity = document.getElementById("recherch")
const city = document.getElementById("city")
const temperature = document.getElementById("temperature")
const humidite = document.getElementById("humidite")
const vent = document.getElementById("vent")


function chargerDemandes() {
    fetch('plants.json')
        .then(response => {
            if (response.ok) {
                return response.json()
            }
            else {
                throw new Error(`Erreur HTTP ${response.status}`)
            }
        })
        .then(data => {
            plantList = data.plants
            affichecard(plantList)
            console.log(plantList)
            affichrQuantite(plantList)
            affichValeurdustock(plantList)
            affichrreferences(plantList)
            recherchcard(plantList)
            filtercatégories(plantList)
            trier(plantList)
        })
        .catch(erreur => {
            console.error(erreur.message)
        })

}
chargerDemandes()


////////// ajoute ////////////////
function ajoute() {
    if (confirm("Tu peus ajoute cette plante ?")) {

        const id = Date.now()
        let plant = {
            id: id,
            name: form.name.value,
            scientificName: form.scientificName.value,
            category: form.category.value,
            exposition: form.exposition.value,
            watering: form.watering.value,
            price: Number(form.price.value),
            quantity: Number(form.quantity.value)
        }
        if (Validation(plant)) {
            console.log(plant)
            plantList.push(plant)
            console.log(plantList)
            affichecard(plantList)
            reference.innerHTML = ""
            affichrreferences(plantList)
            Quantite.innerHTML = ""
            affichrQuantite(plantList)
            valeurdestock.innerHTML = ""
            affichValeurdustock(plantList)
            divform.classList.add("hidden")
            form.reset()
        }
    }

}

/////////// Suppression /////////
function supprimercard(event) {
    if (confirm("Tu peus supprimer cette plante ?")) {


        let id = event.currentTarget.dataset.id
        let index = plantList.findIndex(plant => plant.id == id)
        if (index != -1) {
            plantList.splice(index, 1)
            affichecard(plantList)
            reference.innerHTML = ""
            affichrreferences(plantList)
            Quantite.innerHTML = ""
            affichrQuantite(plantList)
            valeurdestock.innerHTML = ""
            affichValeurdustock(plantList)
        }
    }

}
//////// Modification ////////
function modifiercard(event) {
    let id = event.currentTarget.dataset.id
    let plant = plantList.find(plan => plan.id == id)
    console.log(plant)
    if (plant) {
        idID = plant.id
        form.name.value = plant.name
        form.scientificName.value = plant.scientificName
        form.category.value = plant.category
        form.exposition.value = plant.exposition
        form.watering.value = plant.watering
        form.price.value = plant.price
        form.quantity.value = plant.quantity
    }
}
/////// affichage ////////////
function affichecard(data) {
    cards.innerHTML = ""
    data.forEach(element => {
        const card = document.createElement("div")
        card.className = " border border-gray-500 rounded-xl"

        const img = document.createElement("img")
        img.src = `${element.image}`
        card.appendChild(img)
        img.className = "h-48 w-[100%] object-cover"

        const Name = document.createElement("h2")
        Name.textContent = element.name
        card.appendChild(Name)
        Name.className = "font-bold text-[#063B28] text-xl px-3"

        const scientificname = document.createElement("p")
        scientificname.textContent = element.scientificName
        card.appendChild(scientificname)
        scientificname.className = "text-xs text-gray-500 mb-4 px-3"

        const CEW = document.createElement("div")
        CEW.className = "flex items-center justify-between px-3"

        const Category = document.createElement("p")
        Category.textContent = element.category
        CEW.appendChild(Category)
        Category.className = "text-base font-semibold border-r-2 pr-1 "

        const Exposition = document.createElement("p")
        Exposition.textContent = element.exposition
        CEW.appendChild(Exposition)
        Exposition.className = "text-base font-semibold border-r-2 pr-1 "

        const Watering = document.createElement("p")
        Watering.textContent = element.watering
        CEW.appendChild(Watering)
        Watering.className = "text-base font-semibold  pr-3 px-3"

        card.appendChild(CEW)

        const PQ = document.createElement("div")
        PQ.className = "flex items-center justify-between"

        const Price = document.createElement("p")
        Price.textContent = element.price + " DH"
        PQ.appendChild(Price)
        Price.className = "text-base font-bold text-[#087443] px-3 "

        const Quantity = document.createElement("p")
        Quantity.textContent = element.quantity
        PQ.appendChild(Quantity)
        if (element.quantity <= 5) {
            Quantity.className = "text-base  bg-red-700 text-white mr-6 border-2 px-2"
            const stockcritiq = document.createElement("span")
            stockcritiq.textContent = "stock critique"
            stockcritiq.className = " bg-red-600 text-white text-xs font-bold px-2 py-1 "
            card.appendChild(stockcritiq)
        }
        else {
            Quantity.className = "text-base  bg-[#063B28] text-white mr-6 border-2 px-2"
        }

        card.appendChild(PQ)

        const divbutton = document.createElement("div")
        divbutton.className = "flex gap-3 items-center justify-center"

        const buttonmodifier = document.createElement("button")
        buttonmodifier.textContent = "modifier"
        buttonmodifier.className = " bg-green-300 border rounded-xl w-full ml-4 my-4 flex items-center justify-center"
        buttonmodifier.dataset.id = element.id

        buttonmodifier.addEventListener("click", (e) => {

            divform.classList.remove("hidden")
            modiff.classList.remove("hidden")
            creer.classList.add("hidden")
            modifiercard(e)
        })

        divbutton.appendChild(buttonmodifier)

        const buttonsupprimer = document.createElement("button")
        buttonsupprimer.textContent = "supprimer"
        buttonsupprimer.className = " suppr bg-red-300 border rounded-xl w-full mr-4 my-4 flex items-center justify-center"

        buttonsupprimer.dataset.id = element.id
        buttonsupprimer.addEventListener("click", supprimercard)
        divbutton.appendChild(buttonsupprimer)

        card.appendChild(divbutton)

        cards.appendChild(card)
    });


}
///////////////////////
function emptystate() {

    cards.className = "grid sm:grid-cols-1 lg:grid-cols-3 gap-2 border rounded-xl border-2-gray-500"
    cards.innerHTML = ""
    const divempty = document.createElement("div")
    divempty.textContent = "Aucune plante trouvéé !"
    divempty.className = "font-bold w-full text-center p-8"
    cards.appendChild(divempty)
}
/////////////   références   //////////////////
function affichrreferences(plants) {
    const refe = document.createElement("h3")
    const references = plants.length
    refe.textContent = references
    reference.appendChild(refe)
}
/////////////   Quantité    //////////////
function affichrQuantite(plants) {
    const quan = document.createElement("h3")
    const q = plants.reduce((total, plant) => total + plant.quantity, 0)
    quan.textContent = q
    Quantite.appendChild(quan)
}
///////////  Valeur financière totale de l'inventaire  ///////////
function affichValeurdustock(plants) {
    const value = document.createElement("h3")
    const stocks = plants.reduce((total, plant) => total + plant.quantity * plant.price, 0)
    value.textContent = stocks + "DH"
    valeurdestock.appendChild(value)

}
/////////// Recherche /////////
function recherchcard(plantList) {
    rechercher.addEventListener("input", () => {
        const recherchplantnom = plantList.filter(plants => plants.name.toLowerCase().includes(rechercher.value.toLowerCase()))
        console.log(recherchplantnom)
        if (recherchplantnom.length === 0) {
            emptystate()
        }
        else {
            affichecard(recherchplantnom)
        }

    })
}
///////////////  Filtrage //////////////
function filtercatégories(plantList) {
    filtrcategori.addEventListener("change", () => {
        const result = plantList.filter(plants => plants.category == filtrcategori.value)
        trier(result)
        affichecard(result)
    })

}
//////////////// tri ////////////////
function trier(plantList) {
    tri.addEventListener("change", () => {
        if (tri.value == "A-Z") {
            plantList.sort((plant1, plant2) => plant1.name.localeCompare(plant2.name))
        }
        else if (tri.value == "Z-A") {
            plantList.sort((plant1, plant2) => plant2.name.localeCompare(plant1.name))
        }
        else if (tri.value == "prixcroissant") {
            plantList.sort((plant1, plant2) => plant1.price - plant2.price)
        }
        else if (tri.value == "prixdécroissant") {
            plantList.sort((plant1, plant2) => plant2.price - plant1.price)
        }
        else if (tri.value == "quantitécroissant") {
            plantList.sort((plant1, plant2) => plant1.quantity - plant2.quantity)
        }
        else if (tri.value == "quantitédécroissant") {
            plantList.sort((plant1, plant2) => plant2.quantity - plant1.quantity)
        }
        affichecard(plantList)
    })
}
////////// validation ///////////
function Validationname(name) {
    let Regex = /^[a-z ,.'-]+$/i;
    if (!Regex.test(name)) {
        erreurnom.textContent = "name is not valid"
        throw new Error("name is not valid");
    }
}
function ValidationscientificName(scientificName) {
    let Regex = /^[a-z ,.'-]+$/i;
    if (!Regex.test(scientificName)) {
        erreurScientificName.textContent = "scientificName is not valid"
        throw new Error("scientificName is not valid");
    }
}
function Validationcategory(category) {
    if (category) return
    throw new Error("category is not valid")
}
function Validationexposition(exposition) {
    if (exposition) return
    throw new Error("exposition is not valid")
}
function Validationwatering(watering) {
    if (watering) return
    throw new Error("watering is not valid")
}
function ValidaPrix(price) {
    let Regex = /^\d+(\.\d{1,2})?$/
    if (!Regex.test(price)) {
        erreurprix.textContent = "Prix is not valid"
        throw new Error("Prix is not valid")
    }
}
function ValidaQuantite(quantity) {
    let Regex = /^(0|[1-9]\d*)$/;
    if (!Regex.test(quantity)) {
        erreurquantite.textContent = "Quantité is not valid"
        throw new Error("Quantité is not valid")
    }
}
function Validation(plant) {
    try {
        Validationname(plant.name)
        ValidationscientificName(plant.scientificName)
        Validationcategory(plant.category)
        Validationexposition(plant.exposition)
        Validationwatering(plant.watering)
        ValidaPrix(plant.price)
        ValidaQuantite(plant.quantity)
        return true
    }
    catch (erreur) {
        console.error(erreur.message)
        return false
    }
}

// evenements
form.addEventListener("submit", (e) => {
    e.preventDefault()

    ajoute()

})

annuler.addEventListener("click", () => {
    form.reset()
    divform.classList.add("hidden")
})

buttonajout.addEventListener("click", () => {
    divform.classList.remove("hidden")
    modiff.classList.add("hidden")
    creer.classList.remove("hidden")

})

modiff.addEventListener("click", () => {
    let plant = plantList.find(plan => plan.id == idID)
    if (plant) {
        plant.name = form.name.value,
            plant.scientificName = form.scientificName.value,
            plant.category = form.category.value,
            plant.exposition = form.exposition.value,
            plant.watering = form.watering.value,
            plant.price = Number(form.price.value),
            plant.quantity = Number(form.quantity.value)
        cards.innerHTML = ""
        affichecard(plantList)
        Quantite.innerHTML = ""
        affichrQuantite(plantList)
        valeurdestock.innerHTML = ""
        affichValeurdustock(plantList)
        idID = null
        form.reset()
        modiff.classList.add("hidden")
        creer.classList.remove("hidden")
        divform.classList.add("hidden")
    }
})

/////////////// MÉTÉO LOCALE ///////////
let villList = []
let dataweather = []
recherchcity.addEventListener("input", () => {
    let namee = recherchcity.value
    console.log(namee)
    city.textContent = namee
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${namee}&count=1&language=en&format=json`)
        .then(response => {
            if (response.ok) {
                return response.json()
            }
            else {
                throw new Error(`Erreur HTTP ${response.status}`)
            }
        })
        .then(data => {
            villList = data.results
            console.log(villList)
            // console.log(villList[0].latitude)
            // console.log(villList[0].longitude)
            if (!villList) {
                city.textContent = "Ville introuvable"
            }
            let lat = villList[0].latitude
            let lan = villList[0].longitude
            console.log(lat)
            console.log(lan)
            affi(lat, lan)
            // console.log(lat)

        })
        .catch(erreur => {
            console.error(erreur.message)
        })
})
function affi(lat, lan) {
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lan}&current=temperature_2m,wind_speed_10m,relative_humidity_2m`)
        .then(response => {
            if (response.ok) {
                return response.json()
            }
            else {
                throw new Error(`Erreur HTTP ${response.status}`)
            }
        })
        .then(data => {
            dataweather = data.current
            console.log(data)
            temperature.textContent = dataweather.temperature_2m + "°C"
            humidite.textContent = dataweather.relative_humidity_2m + "%"
            vent.textContent = dataweather.wind_speed_10m + "Km/h"
        })
        .catch(erreur => {
            console.error(erreur.message)
        })
}
