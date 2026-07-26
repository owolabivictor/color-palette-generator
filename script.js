const generateBtn = document.getElementById("generate-btn")
const paletteContainer = document.querySelector(".palette-container")
const copiedMsg = document.querySelector(".copied-msg")

generateBtn.addEventListener("click", generatePalette)

// COPY TO CLIPBOARD. UNDERSTAND THE CODE LATER
paletteContainer.addEventListener("click", function(e){
    if(e.target.classList.contains("copy-btn")){
        const hexValue = e.target.previousElementSibling.textContent

        navigator.clipboard.writeText(hexValue)
        showCopySuccess()
    }else if (e.target.classList.contains("color")){
        const hexValue = e.target.nextElementSibling.querySelector(".hex-value").textContent

        navigator.clipboard.writeText(hexValue)
        showCopySuccess()
    }
})

function showCopySuccess(){
    copiedMsg.classList.add("show")

    setTimeout(() => copiedMsg.classList.remove("show"), 2500)
}

function generatePalette(){
    const colors = []

    for (let i = 0; i < 5; i++){
        colors.push(generateRandomColor())
    }

    updatePaletteDisplay(colors)
}

function generateRandomColor(){
    const letters = "0123456789ABCDEF"
    let color = "#"

    for (let i = 0; i < 6; i++){
        color += letters[Math.floor(Math.random() * 16)]
    }

    return color
}

function updatePaletteDisplay(colors){
    const colorBoxes = document.querySelectorAll(".color-box")

    colorBoxes.forEach((box, index) => {
        const colorDiv = box.querySelector(".color")
        const hexValue = box.querySelector(".hex-value")

        colorDiv.style.backgroundColor = colors[index]
        hexValue.textContent = colors[index]
    })
}

generatePalette() // Generate palette upon page refresh