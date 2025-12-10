 
 'use client';

 import { createContext, useState } from "react";

 export const SidebarContext =createContext();


 export default function SidebarProvider({children}){

    const[show, setShow] = useState(false);

    return (
        
        <SidebarContext.Provider value={{show, setShow}}>
             
             {children}

        </SidebarContext.Provider>
    )
 }