





let input = document.querySelector("#countryInput")
let form = document.querySelector("#countryForm")


form.addEventListener("submit",async(e)=> {
    e.preventDefault();
    let response = await fetch(`https://restcountries.com/v3.1/name/${input.value}`)
    let data = await response.json();

    let country = data[0];
    console.log(country);
    // console.log(country.flags);
    // console.log(country.capital);
    // console.log(country.cca2);
    // console.log(country.cca3);
    // console.log(country.cioc);


    // flag
    let flag = document.querySelector("#flagImg")
    flag.src=country.flags.png

    // nameCommon
    document.querySelector("#nameCommon").textContent = country.name.common

    // nameOfficial
    document.querySelector("#nameOfficial").innerText = country.name.official



    // cca2
    let cca2 = document.querySelector("#cca2")
    cca2.textContent = country.cca2;

    // cca3
    document.querySelector("#cca3").textContent = country.cca3;

    // region
    document.querySelector("#regionChip").textContent = country.region;

    // sub region
    document.querySelector("#subregionChip").textContent = country.subregion;


    // capital
    document.querySelector("#capital").textContent = country.capital;

    // population
    document.querySelector("#population").textContent = country.population;

    // area
    document.querySelector("#area").textContent = country.area;
    
    // timezones
    document.querySelector("#timezones").textContent = country.timezones;

    // languages
    document.querySelector("#languages").textContent = Object.values(country.languages).join(", ");

    // currencies
    document.querySelector("#currencies").textContent = 
    Object.values(country.currencies)
    .map(curr => curr.name)
    .join(", ");

    // callingCode
    document.querySelector("#callingCode").textContent = country.ccn3;

    // tld
    document.querySelector("#tld").textContent = country.tld;

    // border
    document.querySelector("#borders").textContent = Object.values(country.borders).join(", ")

    // coatImg
    document.querySelector("#coatImg").src = country.coatOfArms.png

    // gmaps
    document.querySelector("#gmaps").src = country.maps.googleMaps

    // osmaps
    document.querySelector("#osmaps").src = country.maps.openStreetMaps

    // fifa
    document.querySelector("#fifa").textContent = country.fifa

    // carSide
    document.querySelector("#carSide").textContent = country.car.side

    // startOfWeek
    document.querySelector("#startOfWeek").textContent = country.startOfWeek






    document.querySelector("#resultCard").classList.remove("hidden");

})
