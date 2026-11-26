import { axiosClient } from "@/lib/axiosClient";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");
  try {
    const result = await axiosClient.get(
      "/carts?filters[userEmail][$eq]=" +
        encodeURIComponent(email || "") +
        "&populate[products][populate][0]=productImage"
    );
    console.log(result.data.data);
    return NextResponse.json(result.data.data);
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.response?.data || e?.message || "Failed to fetch cart" },
      { status: e?.response?.status || 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const { userEmail, designUrl, product } = await req.json();
  const data = {
    data: {
      userEmail: userEmail,
      design: designUrl,
      products: {
        connect: product?.documentId ? [product.documentId] : [],
      },
    },
  };
  try {
    const result = await axiosClient.post("/carts", data);
    console.log(result.data);
    return NextResponse.json(result.data);
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.response?.data || e?.message || "Failed to add to cart" },
      { status: e?.response?.status || 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { documentId } = await req.json();

    if (!documentId) {
      return NextResponse.json(
        { error: "documentId is required" },
        { status: 400 }
      );
    }

    const result = await axiosClient.delete("/carts/" + documentId);
    return NextResponse.json(result.data);
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.response?.data || e?.message || "Failed to delete cart item" },
      { status: e?.response?.status || 500 }
    );
  }
}