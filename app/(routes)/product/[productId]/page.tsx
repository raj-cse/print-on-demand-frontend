"use client";
import PopularProudcts, { Product } from "@/app/_components/PopularProudcts";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import axios from "axios";
import { Palette } from "lucide-react";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useContext, useEffect, useState } from "react";
import { ProductImageCustomizeStudio } from "../_components/ProductImageCustomizeStudio";
import { CartContext } from "@/context/CartContext";
import { UserDetailContext } from "@/context/UserDetailContext";

function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState<Product>();
  const [loading, setLoading] = useState(false);
  const [enableCustomizeStudio, setEnableCustomizeStudio] = useState(false);
  const { cart, setCart } = useContext(CartContext);
  const { UserDetail, setUserDetail } = useContext(UserDetailContext);
  const [designUrl, setDesignUrl] = useState<string>();

  useEffect(() => {
    if (productId) {
      GetProductById();
    }
  }, [productId]);

  const GetProductById = async () => {
    try {
      setLoading(true);
      const result = await axios.get("/api/products?productId=" + productId);
      setProduct(result.data);
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const AddToCart = async () => {
    try {
      const result = await axios.post("/api/cart", {
        product: product,
        designUrl: designUrl,
        userEmail: UserDetail?.email,
      });
      console.log(result.data);

      const created = result.data?.data;

      setCart((prev: any) => [
        ...(Array.isArray(prev) ? prev : []),
        {
          id: created?.id,
          documentId: created?.documentId,
          design: designUrl,
          products: product,
          userEmail: UserDetail?.email,
        },
      ]);
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 my-20">
        <div className="flex items-center justify-center border rounded-2xl p-4">
          {product ? (
            !enableCustomizeStudio ? (
              <Image
                src={product?.productimage?.[0]?.url || "/placeholder.png"}
                alt={product?.title || "Product Image"}
                width={400}
                height={400}
                style={{ width: "100%", height: "auto" }}
                className="object-contain max-w-[400px]"
              />
            ) : (
              <ProductImageCustomizeStudio
                product={product}
                setDesignUrl={(url: string) => setDesignUrl(url)}
              />
            )
          ) : (
            <Skeleton className="w-full h-[300px]" />
          )}
        </div>

        <div>
          {product ? (
            <div className="flex flex-col gap-3">
              <h2 className="font-bold text-3xl">{product?.title}</h2>
              <h2 className="font-bold text-3xl">${product?.pricing}</h2>
              <p className="text-gray-500">{product?.description}</p>
              <div>
                <h2 className="text-lg">Size</h2>
                <div className="flex gap-3">
                  <Button variant={"outline"}>S</Button>
                  <Button variant={"outline"}>M</Button>
                  <Button variant={"outline"}>L</Button>
                  <Button variant={"outline"}>XL</Button>
                </div>
              </div>

              {!enableCustomizeStudio && (
                <Button size={"lg"} onClick={() => setEnableCustomizeStudio(true)}>
                  <Palette />
                  Customize
                </Button>
              )}

              <Button
                size={"lg"}
                onClick={() => AddToCart()}
                variant={!enableCustomizeStudio ? "outline" : "default"}
              >
                Add To Cart
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              <Skeleton className="w-full h-[20px]" />
              <Skeleton className="w-full h-[30px]" />
              <Skeleton className="w-full h-[50px]" />
            </div>
          )}
        </div>
      </div>

      <div className="mt-10">
        <h2 className="font-bold text-lg">Product Description</h2>
        <p className="text-gray-500">{product?.description}</p>
      </div>

      <PopularProudcts />
    </div>
  );
}

export default ProductDetail;