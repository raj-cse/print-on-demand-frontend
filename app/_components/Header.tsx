"use client";

import React, { useContext, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { UserDetailContext } from "@/context/UserDetailContext";
import { CartContext } from "@/context/CartContext";

const menu = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "Products",
    path: "/products",
  },
  {
    id: 3,
    name: "AboutUs",
    path: "/",
  },
  {
    id: 4,
    name: "ContactUs",
    path: "/",
  },
];

export type User = {
  email: string;
  name: string;
  picture: string;
};

const Header = () => {
  const [user, setUser] = useState<User>();

  const { setUserDetail } = useContext(UserDetailContext);
  const{cart,setCart}=useContext(CartContext)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("tokenResponse");

      if (!token) {
        return;
      }

      try {
        const tokenResponse = JSON.parse(token);

        if (tokenResponse?.access_token) {
          GetUserProfile(tokenResponse.access_token);
        }
      } catch (error) {
        console.error("Invalid tokenResponse:", error);
        localStorage.removeItem("tokenResponse");
      }
    }
  }, []);

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      console.log("Google Login Response:", tokenResponse);

      localStorage.setItem(
        "tokenResponse",
        JSON.stringify(tokenResponse)
      );

      await GetUserProfile(tokenResponse.access_token);
    },

    onError: (errorResponse) => {
      console.log("Google Login Error:", errorResponse);
    },
  });

  const GetUserProfile = async (access_token: string) => {
    try {
      const userInfo = await axios.get(
        "https://www.googleapis.com/oauth2/v3/userinfo",
        {
          headers: {
            Authorization: `Bearer ${access_token}`,
          },
        }
      );

      console.log("User Info:", userInfo.data);

      setUser(userInfo.data);
      setUserDetail(userInfo.data);

      await SaveNewUser(userInfo.data);
    } catch (error: any) {
      console.error(
        "Get User Profile Error:",
        error.response?.data || error.message
      );

      localStorage.removeItem("tokenResponse");
    }
  };

  const SaveNewUser = async (user: User) => {
    try {
      const result = await axios.post("/api/users", {
        name: user.name,
        email: user.email,
        picture: user.picture,
      });

      console.log("Saved User:", result.data);
    } catch (error: any) {
      console.error(
        "Save User Error:",
        error.response?.data || error.message
      );
    }
  };

  useEffect(()=>{
user&&GetCartList()
  },[user])

const GetCartList=async()=>{
  const result=await axios.get('/api/cart?email='+user?.email)
  console.log(result.data)
  setCart(result)
}

  return (
    <div className="flex items-center justify-between p-4">
      <Image
          src="/loogo.svg"
  alt="Logo"
  width={180}
  height={60}
  loading="eager"
  style={{
    width: "180px",
    height: "auto",
  }}
      />

      <ul className="flex gap-5">
        {menu.map((item) => (
          <li key={item.id} className="text-lg">
            {item.name}
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-3">
        <Link href={'/carts'} className="flex gap-2 items-center">
        <ShoppingCart /> <span className="p-1 bg-gray-100 px-2 rounded-xl">{cart?.length??0}</span>
</Link>
        {!user ? (
          <Button onClick={() => googleLogin()}>
            Sign / SignUp
          </Button>
        ) : (
          <Image
            src={user.picture}
            alt={user.name}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full"
          />
        )}
      </div>
    </div>
  );
};

export default Header;