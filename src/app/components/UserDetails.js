// export default function UserDetails({name}) {
//   return (
//     <div>
//         <h1>Welcome to the user details page</h1>

//     </div>
//   )
// }
"user client";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
export default function UserDetails() {
    const {name, setName}=useContext(UserContext)
    return(
        <div>
            <h2>Profile:</h2>
            <p>Student Name:{name}</p>
            <button onClick={()=>setName("Madhav")}>Change Name</button>
        </div>
    );
}