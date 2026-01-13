import { get_pepole_list, getCallRecords, sentDengerMen } from "../server/fetch.js";
import { readfiles, writedata } from "./IO.js";
import { calculateDenger, foundObject, input, input_int, mostdenger } from "./uttils.js"

function printCli() {
    console.log(`    === Menu ===
        1. get pepole list
        2. Get Call Records/Transcriptions
        3. Search People by Name
        4. Search People by Age
        5. Find Dangerous People 
        0. exit\n`);
}


export async function menu() {
    let flag = true
    while (flag) {
        printCli()
        let choice = input("please enter your choice from menu: ")
        let data

        switch (choice) {
            case "1":

                data = await get_pepole_list()

                writedata("PEOPLE.json", data)
                break

            case "2":
                data = await getCallRecords()
                writedata("TRANSCRIPTIONS.json", data)
                break

            case "3":
                data = readfiles("PEOPLE.json")
                const name = input("Enter name: \n")

                console.log(foundObject(data, name, "name"))
                break

            case "4":
                data = readfiles("PEOPLE.json")
                const age = input_int("Enter age: \n")

                console.log(foundObject(data, age, "age"))
                break

            case "5":
                data = readfiles("TRANSCRIPTIONS.json")
                const dengerage = {}
                data.forEach(element => {
                    let denger = calculateDenger(element.content)

                    if (denger !== 0) {
                        try {
                            dengerage[element.age].push(denger)
                        } catch {
                            dengerage[element.age] = [denger]
                        }
                    }
                })


                const average = (mostdenger(dengerage))
                const arr = Object.entries(average)

                arr.sort((a, b) => b[1] - a[1])
                
                const top3 = arr.slice(0, 3)
                const pepoleDanger = []
                
                

                top3.forEach(e =>{
                    pepoleDanger.push(foundObject(data,e[0],"age"))
                })

                sentDengerMen(pepoleDanger)
                
                break

            case "0":
                flag = false
                break
            default:
                console.log("\ninvalid input please enter from menu!\n ");

        }
    }
}




