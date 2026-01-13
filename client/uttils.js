import readline, { keyIn } from "readline-sync"

export function input(print = "") {

    let input = readline.question(print)

    return input
}


export function input_int(print = "") {

    let input = readline.questionInt(print)

    return input
}


export function foundObject(array, permetr, object) {

    const found = array.filter((element) => element[object] == permetr)

    if (found !== undefined) {
        return found;
    } else {
        return "The person was not found"
    }
}



export function calculateDenger(message) {
    let objectupper = message.toLowerCase()

    const word = ["death", "knife", "bomb", "attack"]
    let denger = 0
    word.forEach(element => {
        const count = (objectupper.match(new RegExp("\\b" + element + "\\b", "g")) || []).length
        denger += count
    });
    return denger
}



function averageDenger(array) {

    let average = array.reduce((a, b) => a + b) / array.length;
    return average
}

export function mostdenger(data) {
    const averageData = {}
    let datakeys = Object.keys(data)

    datakeys.forEach(element => {
        
        let average = averageDenger(data[element])
        averageData[element] = average
    });
    return averageData
} 

