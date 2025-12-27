import generateNumbers from "./generate-numbers.js"
import { loadInterval } from "./interval.js"
import { loadAmount } from "./amount.js"
import playAudio from "./play-audio.js"

const numberForm = document.getElementById('number-form')
const numberElement = document.getElementById('number')
const homeButton = document.getElementById('home-button')
const answerElement = document.getElementById('answer')
const responseElement = document.getElementById('response')

const numberOfNumbers = loadAmount()

function getSum(numbers) {
    return numbers.reduce((sum, num) => sum + num, 0)
}

const intervalMilliseconds = loadInterval() * 1000
const numbers = generateNumbers()
let index = 0

numberForm.addEventListener('submit', () => {
    event.preventDefault()
    numberForm.classList.add('invisible')
    homeButton.classList.remove('invisible')

    const sum = document.getElementById('sum')
    responseElement.innerHTML = `Your Answer: ${sum.value}`
    answerElement.innerHTML = `Answer: ${getSum(numbers)}`
})

homeButton.addEventListener('click', () => {
    document.location.href = './menu.html'
})

const intervalId = setInterval(() => {
    if(index == numberOfNumbers * 2) {
        clearInterval(intervalId)
        numberElement.classList.add('invisible')
        numberForm.classList.remove('invisible')
    }
    else {
        numberElement.innerHTML = index % 2 == 0 ? numbers[index/2] : ''
        if(index % 2 == 0) playAudio(numbers[index/2])
        index++;
    }
}, intervalMilliseconds / 2)