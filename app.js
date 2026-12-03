
let plantList = []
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
            const plantss = data.plants
            plantList = plantss
            console.log(plantss)
            affichecard(plantss)
            affichrQuantite(plantss)
            affichValeurdustock(plantss)
            affichrreferences(plantss)
            recherchcard(plantss)
            filtercatégories(plantss)
            trier(plantss)


        })


}
chargerDemandes()



const buttonajout = document.getElementById("button-ajout")
const form = document.getElementById("form")

buttonajout.addEventListener("click", () => {
    form.classList.toggle("hidden")

})



function affichecard(data) {

    const cards = document.getElementById("cards")
    cards.innerHTML = ""
    data.forEach(element => {

        const card = document.createElement("div")
        card.className = "border border-gray-500 rounded-xl"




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
        Price.textContent = element.price + " MAD"
        PQ.appendChild(Price)
        Price.className = "text-base font-bold text-[#087443] px-3 "


        const Quantity = document.createElement("p")
        if (element.quantity <= 5) {
            Quantity.className = "text-base  bg-red-700 text-white mr-6 border-2 px-2"
        }
        else {
            Quantity.className = "text-base  bg-[#063B28] text-white mr-6 border-2 px-2"
        }
        Quantity.textContent = element.quantity
        PQ.appendChild(Quantity)
        card.appendChild(PQ)


        const divbutton = document.createElement("div")
        divbutton.className = "flex gap-3 items-center justify-center"

        const buttonmodifier = document.createElement("button")
        buttonmodifier.textContent = "modifier"
        buttonmodifier.className = " bg-green-300 border rounded-xl w-full ml-4 my-4 flex items-center justify-center"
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


const reference = document.getElementById("references")
function affichrreferences(plants) {
    

    const refe = document.createElement("h3")

    const references = plants.length

    refe.textContent = references
    reference.appendChild(refe)
}



const Quantite = document.getElementById("quantite")
function affichrQuantite(plants) {
    

    const quan = document.createElement("h3")

    const q = plants.reduce((total, plant) => total + plant.quantity, 0)

    quan.textContent = q
    Quantite.appendChild(quan)
}

const valeurdestock = document.getElementById("valeurdustock")
function affichValeurdustock(plants) {
    

    const value = document.createElement("h3")

    const stocks = plants.reduce((total, plant) => total + plant.quantity * plant.price, 0)

    value.textContent = stocks + "DH"
    valeurdestock.appendChild(value)

}


// validation
function Validationname(name) {
    let Regex = /^[a-z ,.'-]+$/i;
    if (!Regex.test(name)) throw new Error("name is not valid");
}

function ValidationscientificName(scientificName) {
    let Regex = /^[a-z ,.'-]+$/i;
    if (!Regex.test(scientificName)) throw new Error("scientificName is not valid");
}

// function ValidaReference(refironce) {
//     let Regex = /^plt-\d{3}$/;
//     if (!Regex.test(refironce)) throw new Error("Référence is not valid");
// }



function ValidaPrix(price) {
    let Regex = /^\d+(?:,\d{1,2})?$/
    if (!Regex.test(price)) throw new Error("Prix is not valid")
}

function ValidaQuantite(quantity) {
    let Regex = /^(0|[1-9]\d*)$/;
    if (!Regex.test(quantity)) throw new Error("Quantité is not valid")
}

function Validation(plant) {

    try {
        Validationname(plant.name)
        console.log("jhgj")
        ValidationscientificName(plant.scientificName)
        // ValidaReference(plant.id)

        ValidaPrix(plant.price)
        ValidaQuantite(plant.quantity)
        console.log("vgggggggg")
        return true
    }
    catch (erreur) {
        console.error(erreur.message)
        return false

    }
}




const name = document.getElementById("ajouttitre")
const scientificName = document.getElementById("ajoutScientificName")
const category = document.getElementById("ajoutcategorie")
const exposition = document.getElementById("ajoutexposition")
const wartering = document.getElementById("ajoutwartering")

const price = document.getElementById("ajoutprix")
const quantity = document.getElementById("ajoutquantite")





function ajoute(name, scientificName, category, exposition, wartering, price, quantity) {
    const id = Date.now()
    let plant = {
        id: id,
        name: name.value,
        scientificName: scientificName.value,
        category: category.value,
        exposition: exposition.value,
        watering: wartering.value,
        price: price.value,
        quantity: quantity.value
    }
    if (Validation(plant)) {
        console.log(plant)

        plantList.push(plant)
        console.log(plantList)
        affichecard(plantList)
        console.log("hghjcf")


    }

    form.classList.add("hidden")

}


form.addEventListener("submit", (e) => {
    e.preventDefault()


    ajoute(name, scientificName, category, exposition, wartering, price, quantity)
})

const annuler = document.getElementById("annuler")

annuler.addEventListener("click", () => {
    name.value = "";
    scientificName.value = "";
    price.value = "",
    quantity.value = ""
})



function supprimercard(event) {
    let id = event.currentTarget.dataset.id

    let index = plantList.findIndex(plant => plant.id == id)

    if (index != -1) {
        plantList.splice(index, 1)
        console.log("supprime")
        affichecard(plantList)
        reference.innerHTML = ""
        affichrreferences(plantList)
        Quantite.innerHTML = ""
        
        affichrQuantite(plantList)
        valeurdestock.innerHTML = ""
        affichValeurdustock(plantList)
    }

}

// function modifiercard(){

// }

function emptystate(){
    const cards = document.getElementById("cards")
    cards.className = "border rounded-xl border-2-gray-500"
    cards.innerHTML = ""
    const divempty = document.createElement("div")
    divempty.textContent = "Aucune plante trouvéé !"
    divempty.className = "font-bold w-full text-center p-8 "
    cards.appendChild(divempty)
} 

const rechercher = document.getElementById("rechercherr")
function recherchcard(plantList){
    

    rechercher.addEventListener("input", () =>{
        const recherchplant = plantList.filter(plants => plants.name.toLowerCase().includes(rechercher.value.toLowerCase()))
        console.log("jfdhkjdf")
        if(recherchplant.length === 0){
            emptystate()
        }
        else{
            affichecard(recherchplant)
        }
        
    })
}


const filtrcategori = document.getElementById("feltrecategori")
function filtercatégories(plantList){
    filtrcategori.addEventListener("change", () =>{
        const result  = plantList.filter(plants => plants.category == filtrcategori.value)
        trier(result)
        affichecard(result)
    })

}

const tri = document.getElementById("tri")
function trier(plantList){
    tri.addEventListener("change", () => {
        
        if( tri.value == "A-Z"){
            plantList.sort((plant1 , plant2) => plant1.name.localeCompare(plant2.name))
        }
        else if( tri.value == "Z-A"){
            plantList.sort((plant1 , plant2) => plant2.name.localeCompare(plant1.name))
        }
        else if( tri.value == "prixcroissant"){
            plantList.sort((plant1 , plant2) => plant1.price - plant2.price)
        }
        else if( tri.value == "prixdécroissant"){
            plantList.sort((plant1 , plant2) => plant2.price - plant1.price)
        }
        else if( tri.value == "quantitécroissant"){
            plantList.sort((plant1 , plant2) => plant1.quantity - plant2.quantity)
        }
        else if( tri.value == "quantitédécroissant"){
            plantList.sort((plant1 , plant2) => plant2.quantity - plant1.quantity)
        }
        affichecard(plantList)
        
    })
}
 








