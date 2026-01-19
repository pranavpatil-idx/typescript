// we can declare default only once 

// import { type Person, Color } from "./types.js"
import type { Person, Color } from "./types.js"
export default class User implements Person {
    constructor(public userName: string, public email: string){}
    logout(){
        console.log(`${this.userName} logs out!!!`)
    }
}
 
export function userHelper() {
    console.log("Help me!")
}