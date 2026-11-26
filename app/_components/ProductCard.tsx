
import React from "react";
import { Product } from "./PopularProudcts";
import Image from "next/image";

import { Link, Palette } from "lucide-react";
import NextLink from "next/link";

type Props = {
  product: Product;
};

const ProductCard = ({ product }: Props) => {
  return (
    <div className="p-5 border rounded-xl flex flex-col items-center hover:border-primary cursor-pointer">
      <Image
        src={product.productimage[0]?.url}
        alt={product.title}
        width={100}
        height={100}
        loading="eager"
        className="h-[150px] w-full aspect-square object-contain"
      />
      <h2 className="font-medium text-lg">{product.title}</h2>

      <NextLink
        href={"/product/" + product?.documentId}
        className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground h-10"
      >
        <Palette size={18} />
        Customize
      </NextLink>
    </div>
  );
};

export default ProductCard;
