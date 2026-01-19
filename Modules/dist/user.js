// we can declare default only once 
export default class User {
    constructor(userName, email) {
        this.userName = userName;
        this.email = email;
    }
    logout() {
        console.log(`${this.userName} logs out!!!`);
    }
}
export function userHelper() {
    console.log("Help me!");
}
