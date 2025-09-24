let coins = document.getElementById("coins")
let tapBtn = document.getElementById("tapBtn")
let combo = document.getElementById("combo")

function btnCounter() {
  let value = Number(coins.innerText)

  if (value < 10) {
    value++
    coins.innerText = value
    combo.innerText = 1
  } else if (value >= 10 && value < 100) {
    value = value + 5
    coins.innerText = value
    combo.innerText = 5
    combo.style.color = "red"
  } else if (value >= 100 && value < 1000) {
    value = value + 20
    coins.innerText = value
    combo.innerText = 20
    combo.style.color = "#008000"
  } else if (value >= 1000) {
    value = value + 50
    coins.innerText = value
    combo.innerText = 50
    combo.style.color = "blue"

  }

}




tapBtn.addEventListener("click", btnCounter)
