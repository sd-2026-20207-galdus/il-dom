// const titolo = document.querySelector("h1")
// titolo.innerText = "questo titolo è in js"

// const elementiListati = document.querySelectorAll("li")
// console.log(elementiListati)

// // parametri forniti da forEach: elementoCorrente, indiceElementoCorrente, AarrayOriginale
// elementiListati.forEach((elementoCorrente, indiceElementoCorrente, AarrayOriginale) => {
//     console.log(elementoCorrente, indiceElementoCorrente, AarrayOriginale)

//     elementoCorrente.innerHTML = "questo è un testo <b>formattato<b/>"
// })
import './style.css'

const ore = document.querySelector(".hour-hand")
const minuti = document.querySelector(".minute-hand")
const secondi = document.querySelector(".second-hand")

function impostaOra() {
    // console.log("orA")

    const adesso = new Date()

    const sec = adesso.getSeconds()
    const gradiSec = ((sec / 60) * 360) + 90
    secondi.style.transform = `rotate(${gradiSec}deg)`

    const min = adesso.getMinutes()
    const gradiMin = ((min / 60) * 360) + ((sec / 60) * 6) + 90
    minuti.style.transform = `rotate(${gradiMin}deg)`

    const h = adesso.getHours()
    const gradiOre = ((h % 12 + m / 60) / 12) * 360 + 90;
    ore.style.transform = `rotate(${gradiOre}deg)`;

}

setInterval(impostaOra, 1000)
impostaOra()