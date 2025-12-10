'use client';

import { useContext } from "react";
import { SidebarContext } from '@/contexts/SidebarContext';
import { FaCartShopping } from "react-icons/fa6";
import Link from "next/link";
import styles from './index.module.css';


export default function Header() {

    const { setShow } = useContext(SidebarContext);

    return (
        <header className={styles.header}>

            <Link href={'/'} className={styles.logo}>Wildberris </Link>

            <div className={styles.cart} >

               
                 < FaCartShopping onClick={() => setShow(true)}/>

                <p>0</p>

               
            </div>

        </header>
    )
}

