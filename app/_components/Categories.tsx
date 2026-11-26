"use client";

import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";

type Category = {
  name: string;
  icon: {
    url: string;
  };
  documentId: string;
  id: number;
  slug:string
};

const Categories = () => {
  const [categoriesList, setCategoriesList] = useState<Category[]>([]);

  useEffect(() => {
    const getCategoryList = async () => {
      try {
        const result = await axios.get("/api/categories");
        console.log(result.data);
        setCategoriesList(result?.data?.data ?? []);
      } catch (error) {
        console.error("Categories API Error:", error);
      }
    };

    getCategoryList();
  }, []);

  return (
    <div>
      <h2 className="font-bold text-2xl">Popular Categories</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mt-5">
        {categoriesList.map((category) => (
          <Link
            href={`/category/${category.slug}`}
        key={category.documentId}
            className="p-4 border rounded-lg flex flex-col items-center hover:border-primary cursor-pointer"
          >
            {category.icon?.url && (
              <Image
                src={category.icon.url}
                width={80}
                height={80}
                alt={category.name}
              />
            )}

            <h2 className="text-lg font-medium">{category.name}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;