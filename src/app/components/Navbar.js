// export default function Navbar({name}) {
//   return (
//     <div>
//         <h1>Welcome to the Navbar page</h1>
//           <UserDetails name={name}/>
//     </div>
//   )
// }
"use client"
import {useContext} from "react"
import {UserContext} from "../context/UserContext"
export default function Navbar() {
    const {name}=useContext(UserContext)
    return (
        <h2>Welcome, {name}!</h2>
    )
}