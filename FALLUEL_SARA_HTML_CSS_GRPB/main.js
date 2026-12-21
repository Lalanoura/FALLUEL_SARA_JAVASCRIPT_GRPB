const boutonMenu = document.querySelector("#menu")
const liens = document.querySelector("#liens")
const boutonTheme = document.querySelector("#theme")

function afficherMenu(ouvert) {
    liens.hidden = !ouvert
    boutonMenu.setAttribute("aria-expanded", ouvert)
}

boutonMenu.addEventListener("click", function () {
    afficherMenu(liens.hidden)
})

liens.addEventListener("click", function () {
    afficherMenu(false)
})


const button = document.getElementById('toggle-light-mode')
const lightModeEnabled = localStorage.getItem('theme') === 'light'

document.body.classList.toggle('light-mode', lightModeEnabled)
button.textContent = lightModeEnabled ? 'Activer le Dark Mode' : 'Activer le Light Mode'

button.addEventListener('click', function() {
    const isLightMode = document.body.classList.toggle('light-mode')
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark')
    button.textContent = isLightMode ? 'Activer le Dark Mode' : 'Activer le Light Mode'
})

