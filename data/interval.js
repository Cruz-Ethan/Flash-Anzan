export function loadInterval() {
    const possibleInterval = localStorage.getItem('interval')
    return possibleInterval ? JSON.parse(possibleInterval) : 1.5
}

export function saveInterval(interval) {
    localStorage.setItem('interval', JSON.stringify(interval))
}