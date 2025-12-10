'use client';


import { useContext } from "react";
import { CartContext } from "@/contexts/CartContext";
import Image from "next/image";
import Link from "next/link";
import { FaCartPlus, FaEye } from 'react-icons/fa';
import styles from './product.module.css';


export default function ProductItem({ elem }) {

   const {add} = useContext(CartContext);

    return (

    

        <div className={styles.product}>
            <Image
                src={elem.image}
                alt={elem.title}
                width={100}
                height={100}
                style={{objectFit: 'contain'}}
                loading="eager"
            />


            <div className={styles.content}>
                <h2>{elem.title.slice(0, 17)}...</h2>
                <h3>${elem.price.toFixed(2)}</h3>

                <div className={styles.btns}>
                    <button onClick={() => add(elem)}> <FaCartPlus /> add to cart </button>
                    <Link href={`/product/${elem.id}`}><FaEye /> view details </Link>
                </div>
            </div>
        </div>
    )
}