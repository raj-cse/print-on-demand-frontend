"use client";

import axios from "axios";
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
export type Product={
    id:number;
    title:string;
    pricing:number;
    description:string;
    longDescription:string;
    isFeatured:boolean;
    size:any;
    productimage:Array<{
   url:string;
    }>;
    documentId:string;


}

const PopularProudcts = () => {
    const[productList,setProductList]=useState<Product[]>()
  useEffect(() => {
    const GetPopularProducts = async () => {
      try {
        const result = await axios.get("/api/products?isPopular=1");
        console.log("Popular Products:", result.data);
        setProductList(result.data)
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.error("Status:", error.response?.status);
          console.error("Error:", error.response?.data);
        } else {
          console.error(error);
        }
      }
    };

    GetPopularProducts();
  }, []);

  return <div className="mt-10">
    <h2 className="font-bold  text-2xl">Popular Products</h2>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-5">
        {productList?.map((product:Product,index:number)=>(
    <ProductCard  key={index} product={product}/>
        ))}
    </div>
  </div>;
};

export default PopularProudcts;