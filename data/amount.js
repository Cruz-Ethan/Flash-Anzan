export function loadAmount() {
    const possibleAmount = localStorage.getItem('amount')
    return possibleAmount ? JSON.parse(possibleAmount) : 5
}

export function saveAmount(amount) {
    localStorage.setItem('amount', JSON.stringify(amount))
}