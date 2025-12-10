'use client';

import { createContext, useEffect, useState } from "react";


export const ProductContext = createContext();


export default function ProductProvider({ children }) {

    const [products, setProducts] = useState([]);
    
    const [search, setSearch] = useState('');

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.log(err));
    }, []);


    const findProductById = (id) => {
        if(products.length){
            const res = products.find(elem => elem.id === parseInt(id));
            return res;
        }
    };


    return (
        <ProductContext.Provider value={{ products, findProductById, search, setSearch }}>
            {children}
        </ProductContext.Provider>
    )
}





