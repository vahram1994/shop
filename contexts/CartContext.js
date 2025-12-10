'use client';

import { createContext, useState } from 'react';



export const CartContext = createContext();




export default function CartProvider({ children }) {


    const [orders, setOrders] = useState([]);

    const add = (product) => {

        const existingOrder = orders.find(elem => elem.id === product.id);

        if (existingOrder) {

            const Orders = orders.map(elem => {
                if (elem.id === product.id) {
                    return { ...elem, quantity: elem.quantity + 1 };
                }

                return elem;

            });

            setOrders(Orders);
        }

        else {
            const newOrder = { ...product, quantity: 1 };
            setOrders([...orders, newOrder]);
        }
    };

    return (

        <CartContext.Provider value={{ orders, add }}>
            {children}
        </CartContext.Provider>
    )
}




