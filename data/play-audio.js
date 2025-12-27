import { loadInterval } from "./interval.js"

const audioElement = document.getElementById('audio')
const intervalMilliseconds = loadInterval() * 1000

function getDigitsArray(num) {
    const arr = []
    while(num) {
        arr.unshift(num % 10)
        num = Math.trunc(num / 10)
    }
    return arr
}

function playAudio(num) {
    const arr = getDigitsArray(num)
    const length = arr.length
    let index = 0

    audioElement.src = `./audio/${Math.trunc(arr[index])}.wav`
    audioElement.playbackRate = Math.max(1, length / loadInterval())
    audioElement.play()
    index++

    const intervalId = setInterval(() => {
        if(index == length) {
            clearInterval(intervalId)
            return
        }
        audioElement.src = `./audio/${Math.trunc(arr[index])}.wav`
        audioElement.playbackRate = Math.max(1, length / loadInterval())
        index++
    }, intervalMilliseconds / (length + 1))
}

export default playAudio