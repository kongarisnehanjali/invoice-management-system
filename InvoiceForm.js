import {useState} from "react";
import {useNavigate} from "react-router-dom";
export default function InvoiceForm(){
    const navigate=useNavigate();
    const [data, setData]=useState({
        invoiceNumber: "",
        clientName: "",
        date: "",
        amount: "",
        status: "Pending",
    });
    const save=()=>{
        fetch("https://localhost:5000/invoices",{
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(data),
        }).then(()=>navigate("/home"));
    };
    return(
        <>
          <h2>Add Invoice</h2>
          <input placeholder="Invoice Number" onChange={e=>setData({...data, invoiceNumber:e.target.value})}/>
          <input placeholder="Client Name" onChange={e=>setData({...data, clientName:e.target.value})}/>
          <input type="date" onChange={e=>setData({...data, date:e.target.value})}/>
          <input placeholder="Amount" onChange={e=>setData({...data, amount:e.target.value})}/>
          <select onChange={e=>setData({...data, status:e.target.value})}>
            <option>Paid</option>
            <option>Unpaid</option>
            <option>Pending</option>
          </select>
          <button onClick={save}>Save</button>
        </>
    );
}
