'use client';

import { useContext } from 'react';
import { ProductContext } from '@/contexts/ProductContext';
import styles from './search.module.css';



export default function Search() {

   const { search, setSearch } = useContext(ProductContext);


   return (
      
      <div className={styles.search}>
         <input
            type="search"
            placeholder='search here... '
            value={search}
            onChange={e => setSearch(e.target.value)}
         />
      </div>
   )
}