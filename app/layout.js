
import "./globals.css";
import ProductProvider from "@/contexts/ProductContext";
import Header from '@/components/Header';
import Basket from "@/components/basket";
import SidebarProvider from "@/contexts/SidebarContext";
import  CartProvider  from "@/contexts/CartContext";



export default function RootLayout({ children }) {
  return (


    <CartProvider>
      <SidebarProvider>
        <ProductProvider>
          <html lang="en">
            <body>
              <Header />
              <Basket />
              {children}
            </body>
          </html>
        </ProductProvider>
      </SidebarProvider>
    </CartProvider>

);
}



















// import "./globals.css";
// import ProductProvider from "@/contexts/ProductContext";
// import Header from "@/components/Header";
// import Basket from "@/components/basket";
// import SidebarProvider from "@/contexts/SidebarContext";
// import { CartProvider } from "@/contexts/CartContext";

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body>
//         <CartProvider>
//           <SidebarProvider>
//             <ProductProvider>
//               <Header />
//               <Basket />
//               {children}
//             </ProductProvider>
//           </SidebarProvider>
//         </CartProvider>
//       </body>
//     </html>
//   );
// }