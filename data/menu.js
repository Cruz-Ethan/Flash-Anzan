import { saveAmount } from "./amount.js"
import { saveDigits } from "./digit.js"
import { saveInterval } from "./interval.js"

saveDigits(1)
saveAmount(5)
saveInterval(1.5)

const buttonOne = document.getElementById('one-digit')
const buttonTwo = document.getElementById('two-digit')
const buttonThree = document.getElementById('three-digit')

const buttonFive = document.getElementById('five-number')
const buttonTen = document.getElementById('ten-number')
const buttonFifteen = document.getElementById('fifteen-number')

const intervalElement = document.getElementById('time-interval')
const submitButton = document.querySelector('.submit')

function resetActiveDigits() {
    buttonOne.classList.remove('active')
    buttonTwo.classList.remove('active')
    buttonThree.classList.remove('active')
}

buttonOne.addEventListener('click', () => {
    saveDigits(1)
    resetActiveDigits()
    buttonOne.classList.add('active')
})

buttonTwo.addEventListener('click', () => {
    saveDigits(2)
    resetActiveDigits()
    buttonTwo.classList.add('active')
})

buttonThree.addEventListener('click', () => {
    saveDigits(3)
    resetActiveDigits()
    buttonThree.classList.add('active')
})

function resetActiveAmount() {
    buttonFive.classList.remove('active')
    buttonTen.classList.remove('active')
    buttonFifteen.classList.remove('active')
}

buttonFive.addEventListener('click', () => {
    saveAmount(5)
    resetActiveAmount()
    buttonFive.classList.add('active')
})

buttonTen.addEventListener('click', () => {
    saveAmount(10)
    resetActiveAmount()
    buttonTen.classList.add('active')
})

buttonFifteen.addEventListener('click', () => {
    saveAmount(15)
    resetActiveAmount()
    buttonFifteen.classList.add('active')
})

intervalElement.addEventListener('change', () => {
    saveInterval(intervalElement.value)
})

submitButton.addEventListener('click', () => {
    if(intervalElement.value < 0.2) return
    window.location.href = './practice.html'
})