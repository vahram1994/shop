'use client';

import { useContext } from 'react';
import { SidebarContext } from '@/contexts/SidebarContext';
import {CartContext} from '@/contexts/CartContext';
import styles from './style.module.css'
import { FaArrowRight } from 'react-icons/fa6'


export default function Basket(){
   
    const {show, setShow} = useContext(SidebarContext);

     const {orders} = useContext(CartContext);


    return(

        <div className={`${styles.basket} ${show ? styles.active : ''}`}>

            <div className={styles.head}>

                <h2>R Basket (0)</h2>

                 <FaArrowRight onClick={() => setShow(false)}/>

            </div>

           
            
         
        
        </div>
    )
}