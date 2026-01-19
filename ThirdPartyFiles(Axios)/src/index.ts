import axios from "axios"
import _ from "lodash"

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        }
    },
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string
    }
}

// axios
// .get<User>("https://jsonplaceholder.typicode.com/users/1")
// .then( (res) => {
//     console.log("Hello!!!")
    // const { data } = res
    // data
//     printUser(res.data)
// })
// .catch((e) => {
//     console.log("Error", e);
// })

axios
.get<User[]>("https://jsonplaceholder.typicode.com/users")
.then( (res) => {
    console.log("Hello!!!")
    res.data.forEach(printUser)
})
.catch((e) => {
    console.log("Error", e);
})

function printUser(data: User) {
    console.log(data.name);
    console.log(data.phone);
    console.log(data.email)
}