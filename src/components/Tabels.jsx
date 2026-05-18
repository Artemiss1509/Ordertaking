const Tabels = ({ orders = [], onDeleteOrder }) => {
    const table1 = orders.filter((order) => order.table === '1');
    const table2 = orders.filter((order) => order.table === '2');
    const table3 = orders.filter((order) => order.table === '3');

    return (
        <>
            <div>
                <h2>Table 1</h2>
                <ul>
                    {table1.map((order) => (
                        <li key={order.id}>One {order.foodItem} for Rs {order.cost}<button onClick={()=>{onDeleteOrder(order.id)}}>Delete</button></li>
                    ))}
                </ul>
            </div>
            <div>
                <h2>Table 2</h2>
                <ul>
                    {table2.map((order) => (
                        <li key={order.id}>One {order.foodItem} for Rs {order.cost}<button onClick={()=>{onDeleteOrder(order.id)}}>Delete</button></li>
                    ))}
                </ul>
            </div>
            <div>
                <h2>Table 3</h2>
                <ul>
                    {table3.map((order) => (
                        <li key={order.id}>One {order.foodItem} for Rs {order.cost}<button onClick={()=>{onDeleteOrder(order.id)}}>Delete</button></li>
                    ))}
                </ul>
            </div>
        </>
    );
};

export default Tabels;
