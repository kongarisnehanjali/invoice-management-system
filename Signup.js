import {useState} from "react";
export default function Signup(){
    const [name, setName]=useState("");
    const [email, setEmail]=useState("");
    const [password, setPassword]=useState("");
    const signup=()=>{
        fetch("https://localhost:5000/signup",{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({name, email, password}),
        });
    };
    return (
        <>
          <h2>Signup</h2>
          <input placeholder="Name" onChange={e=>setName(e.target.value)}/>
          <input placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
          <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)}/>
          <button onClick={signup}>Register</button>
        </>
    );
}
