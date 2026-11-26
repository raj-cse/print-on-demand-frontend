"use client"
import { UserDetailContext } from '@/context/UserDetailContext';
import React, { useState } from 'react'
import { User } from './_components/Header';
import { CartContext } from '@/context/CartContext';

const Provider = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    const [userDetail, setUserDetail] = useState<User | undefined>(undefined);
    const [cart, setCart] = useState<any>([]);

    return (
        <div>
            {/*@ts-ignore*/}
            <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
                <CartContext.Provider value={{ cart, setCart }}>
                    {children}
                </CartContext.Provider>
            </UserDetailContext.Provider>
        </div>
    )
}

export default Provider