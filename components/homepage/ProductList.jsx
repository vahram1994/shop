 'use client';

 import { useContext } from "react";
 import { ProductContext } from "@/contexts/ProductContext";
 import ProductItem from './ProductItem';
 import styles from './products.module.css'



 export default function ProductList() {

    const { search, products} = useContext(ProductContext);

    const filtered = products?.filter(elem => 
        elem.title.toLowerCase().includes(search.toLowerCase())
    );

    return(
        <div className={styles.products}>
            {
                filtered.map(elem => <ProductItem elem={elem} key={elem.id}/>)
            }
        </div>
    )
 }