import {useEffect,useState} from "react";
import {useNavigate} from "react-router-dom";
export default function Home(){
    const [invoices, setInvoices]=useState([]);
    const [filter, setFilter]=useState("All");
    const navigate=useNavigate();
    useEffect(()=>{
        fetch("https://localhost:5000/invoices")
          .then(res=>res.json())
          .then(data=>setInvoices(data));

    }, []);
    const filtered=filter==="All"?invoices:invoices.filter(i=>i.status===filter);
    return(
        <>
          <h2>Invoices</h2>
          <button onClick={()=>navigate("/add")}>Add Invoice</button>
          <select onChange={e=>setFilter(e.target.value)}>
            <option>All</option>
            <option>Paid</option>
            <option>Unpaid</option>
            <option>Pending</option>
          </select>
          <ul>
            {filtered.map(i=>(
                <li key={i.id}>
                    {i.invoiceNumber}-{i.clientName}-{i.status}
                </li>
            ))}
          </ul>
        </>
    );
}
