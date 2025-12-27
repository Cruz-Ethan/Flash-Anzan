export function loadDigits() {
    const possibleDigits = localStorage.getItem('digits')
    return possibleDigits ? JSON.parse(possibleDigits) : 1
}

export function saveDigits(digits) {
    localStorage.setItem('digits', JSON.stringify(digits))
}