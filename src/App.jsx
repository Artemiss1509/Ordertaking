import { useState } from 'react';
import './App.css'
import Orders from './components/Oders';
import Tabels from './components/Tabels';

function App() {
  const [orders, setData] = useState([])
  const callback = (data)=>{
    setData((prev)=>[...prev, data]);
  }
  const deleteItem = (id)=>{
    setData((prev)=>prev.filter((order)=> order.id != id));
    localStorage.removeItem(id)

  }

  return (
    <>
      <Orders orderSubmit={callback}></Orders>
      <Tabels orders={orders} onDeleteOrder={deleteItem}></Tabels>
    </>
  );
}

export default App
