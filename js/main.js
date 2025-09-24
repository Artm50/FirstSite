const danceMan1 = document.getElementById("dance-man1")
const danceMan2 = document.getElementById("dance-man2")

const sliderPhoto1 = document.getElementById("box-slider1")
const sliderPhoto2 = document.getElementById("box-slider2")
const sliderPhoto3 = document.getElementById("box-slider3")
const sliderPhoto4 = document.getElementById("box-slider4")
const sliderPhoto5 = document.getElementById("box-slider5")
const sliderPhoto6 = document.getElementById("box-slider6")

sliderPhoto1.onclick = function () {
    danceMan1.src = "img/danceManFirst.png"
}

sliderPhoto2.onclick = function () {
    danceMan1.src = "img/danceWomanBlueGallery.png"
}

sliderPhoto3.onclick = function () {
    danceMan1.src = "img/legSplitGallery.png"
}

sliderPhoto4.onclick = function () {
    danceMan2.src = "img/danceManFirst.png"
}

sliderPhoto5.onclick = function () {
    danceMan2.src = "img/danceWomanBlueGallery.png"
}

sliderPhoto6.onclick = function () {
    danceMan2.src = "img/legSplitGallery.png"
}

// slider bar
let start = 1

const partner1 = document.getElementById("partner1")
const partner2 = document.getElementById("partner2")
const partner3 = document.getElementById("partner3")
const partner4 = document.getElementById("partner4")

const listPartner = [partner1, partner2, partner3, partner4]

clickNext = function () {
    if (start < 4) {
        start += 1
    }
    listPartner.forEach((elem) => elem.style.background = "#000")
    document.getElementById(`partner${start}`).style.background = "#F84435"
}

clickBack = function () {
    if (start > 1) {
        start -= 1
    }
    listPartner.forEach((elem) => elem.style.background = "#000")
    document.getElementById(`partner${start}`).style.background = "#F84435"
}