import { loadAmount } from "./amount.js"
import { loadDigits } from "./digit.js"

const numberOfNumbers = loadAmount()

function generateNumber(min, max) {
    return Math.trunc(Math.random() * (max - min + 1)) + min
}

function generateNumbers() {
    const digits = loadDigits()
    const min = Math.pow(10, digits - 1)
    const max = 10 * min - 1
    const numbers = []

    for(let i = 0; i < numberOfNumbers; i++) {
        const num = generateNumber(min, max)
        numbers.push(num)
    }

    return numbers
}

export default generateNumbers