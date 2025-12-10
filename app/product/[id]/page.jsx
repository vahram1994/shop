'use client';

import Image from "next/image";
import { useContext } from "react";
import { useParams } from "next/navigation";
import { ProductContext } from "@/contexts/ProductContext";
import { FaCartPlus } from "react-icons/fa";
import styles from './page.module.css';

export default function Detail() {

    const { id } = useParams();

    const { findProductById } = useContext(ProductContext);

    const product = findProductById(id);

    return product && (

        <div className={styles.product}>

            <Image
                src={product.image}
                alt={product.title}
                width={300}
                height={300}
                loading="eager"
                style={{ objectFit: 'contain' }}
            />

            <div className={styles.content}>
                <h1>{product.title}</h1>
                <p className={styles.descr}>{product.description}</p>
                <p className={styles.tags}>#{product.category}</p>
                <p className={styles.price}>{product.price.toFixed(2)}</p>
                <button className={styles.addBtn}><FaCartPlus /> add to cart</button>

            </div>

        </div>

    )
}