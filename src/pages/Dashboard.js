import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {

const { currentUser, logout } = useContext(AuthContext);

return(

<div
style={{
padding:"40px"
}}
>

<h1>

Welcome

</h1>

<h2>

{currentUser?.email}

</h2>

<button

onClick={logout}

>

Logout

</button>

</div>

)

}

export default Dashboard;