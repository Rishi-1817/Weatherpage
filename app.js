
function getWeatherData(){
const inputData=document.getElementById("input").value
const jsDegrees=document.getElementById("degrees")
const jsPlace=document.getElementById("place")
const jsLat=document.getElementById("lat")
const jsLon=document.getElementById("lon")
const jsHum=document.getElementById("hum")
const jsPressure=document.getElementById("pressure")
const jsPopulation=document.getElementById("population")
const jsDescription=document.getElementById("des")
const cloud=document.getElementById("cloud-color")

const data=fetch(`https://wttr.in/${inputData||London}?format=j1`)
.then((data)=>{
   const originalData=data.json()
   return originalData
})
.then((originalData)=>{
    const temperature=originalData.current_condition[0].FeelsLikeC
    if(temperature>25){
        cloud.style.color="red"
    }
    else{
        cloud.style.color="blue"
    }
    const name=originalData.nearest_area[0].areaName[0].value
    const humidity=originalData.current_condition[0].humidity
    const pressure=originalData.current_condition[0].pressure
    const lattitude=originalData.nearest_area[0].latitude
    const longitude=originalData.nearest_area[0].longitude
    const population=originalData.nearest_area[0].population
    const description=originalData.current_condition[0].weatherDesc[0].value

    jsDegrees.innerText=temperature
    jsPlace.innerText=name
    jsLat.innerText=lattitude
    jsLon.innerText=longitude
    jsHum.innerText=humidity
    jsPressure.innerText=pressure
    jsPopulation.innerText=population;
    jsDescription.innerText=description;
}).catch(()=>{
    console.log("api calling failed")
})
}