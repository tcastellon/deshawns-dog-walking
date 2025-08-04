import { getWalkers, getCities } from "./database.js"

const walkers = getWalkers()

const cities = getCities()

document.addEventListener(
    "click",
    (clickEvent) => {
        const cityTarget = clickEvent.target

        if (cityTarget.dataset.type === "city") {
            window.alert(`${cityTarget.dataset.walkername} services this city`)
        }
    }
)

//define empty array, for fo loop to iterate through walkers array and push the cityId into the empty array if 
export const CityList = () => {
    let citiesHTML = "<ol>"
    // let cityId = []

    // for (const walker of walkers) {
    //     if(!cityId.includes(walker.cityId)) {
    //         cityId.push(walker.cityId)
    //     }
        
    // }



    for (const city of cities) {
        // const walkerFilter = walkers.filter((walker) => walker.cityId === city.id)
        // const walkerNames = walkerFilter.map(walker => walker.name)
        // const nameString = walkerNames.join(", ")
        const nameString = walkers.filter((walker) => walker.cityId === city.id)
        .map(walker => walker.name).join(" and ")
        citiesHTML += `<li data-type="city" 
                       data-walkername="${nameString}"
                       >${city.name}</li>`
    }

    citiesHTML += "</ol>"

    return citiesHTML
}

