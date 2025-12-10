import Search from '@/components/homepage/Search';
import styles from './page.module.css';
import ProductList from '@/components/homepage/ProductList';



export default function Home() {
    return (

        <div className={styles.page}>

            <Search />
            <ProductList />

        </div>
    )
}