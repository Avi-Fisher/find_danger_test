const url = "https://spiestestserver.onrender.com"


export async function get_pepole_list(){

     const respons = await fetch(`${url}/people`)

    try {
        const resolt = await respons.json()
        return resolt

    } catch (error) {
        consol.error(error.message)
    }
}


export async function getCallRecords(){

     const respons = await fetch(`${url}/transcriptions`)

    try {
        const resolt = await respons.json()
        return resolt

    } catch (error) {
        consol.error(error.message)
    }
}

export async function sentDengerMen(array){

    const params = new URLSearchParams()

    array.forEach(item => params.append('data', item))

    const finalUrl = `${url}/report?${params.toString()}`

    try {
        const response = await fetch(finalUrl);
        const result = await response.json();

        return result
    } catch (error) {
        console.error(error.message);
    }    
}












