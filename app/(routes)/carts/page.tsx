"use client"
import { Product } from '@/app/_components/PopularProudcts'
import { CartContext } from '@/context/CartContext'
import { UserDetailContext } from '@/context/UserDetailContext'
import axios from 'axios'
import React, { useContext } from 'react'

type CartItem = {
  documentId: string,
  products: Product | any,
  design: string,
  id: number
}

export const Carts = () => {
  const { cart, setCart } = useContext(CartContext)
  const { userDetail } = useContext(UserDetailContext)
  console.log(cart)

  const removeFromCart = async (documentId: string) => {
    if (!documentId) {
      console.error("Missing documentId for delete");
      return;
    }
    try {
      const result = await axios.delete('/api/cart', {
        data: {
          documentId: documentId
        }
      })
      setCart((prev: any) =>
        Array.isArray(prev)
          ? prev.filter((item: any) => item.documentId !== documentId && String(item.id) !== documentId)
          : prev
      )
      console.log(result.data)
      await GetCartList()
    } catch (error: any) {
      console.error("Delete failed:", error?.response?.status, error?.response?.data || error?.message)
    }
  }

  const GetCartList = async () => {
    if (!userDetail?.email) return;
    try {
      const result = await axios.get('/api/cart?email=' + encodeURIComponent(userDetail.email))
      console.log(result.data)
      setCart(result.data)
    } catch (error) {
      console.error("Failed to fetch cart list:", error)
    }
  }

  const GetTotalCartAmount = () => {
    if (!Array.isArray(cart)) return "0.00"

    const totalPrice = cart.reduce((total: number, cartItem: CartItem) => {
      if (Array.isArray(cartItem?.products)) {
        const itemTotal = cartItem.products.reduce(
          (sum: number, product: any) => sum + Number(product?.pricing || 0),
          0
        )
        return total + itemTotal
      }

      return total + Number(cartItem?.products?.pricing || 0)
    }, 0)

    return totalPrice.toFixed(2)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <ul className="space-y-4">
        {Array.isArray(cart) && cart.map((cartItem: CartItem, index: number) => (
          <li key={index} className="flex items-center gap-4">
            <img
              src={
                cartItem?.products?.productimage?.[0]?.url ||
                cartItem?.products?.productImage?.[0]?.url ||
                cartItem?.design
              }
              alt=""
              className="size-16 rounded-sm object-contain"
            />
            {cartItem?.design && (
              <img
                src={cartItem.design}
                alt=""
                className="size-16 rounded-sm object-contain"
              />
            )}

            <div>
              <h3 className="text-sm text-gray-900">{cartItem?.products?.title}</h3>

              <dl className="mt-0.5 space-y-px text-[10px] text-gray-600">
                <div>
                  <dt className="inline">Size:</dt>
                  <dd className="inline">XXS</dd>
                </div>

                <div>
                  <dt className="inline">Color:</dt>
                  <dd className="inline">White</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-1 items-center justify-end gap-2">
              <form>
                <label htmlFor="Line1Qty" className="sr-only">
                  Quantity
                </label>

                <input
                  type="number"
                  min="1"
                  defaultValue="1"
                  id="Line1Qty"
                  className="h-8 w-12 rounded-sm border-gray-300 bg-white p-0 text-center text-xs text-gray-700 [-moz-appearance:textfield] focus:outline-hidden [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none"
                />
              </form>

              <button
                onClick={() =>
                  removeFromCart(
                    cartItem?.documentId ||
                    (cartItem as any)?.attributes?.documentId ||
                    String(cartItem?.id || '')
                  )
                }
                className="text-gray-600 transition hover:text-red-600"
              >
                <span className="sr-only">Remove item</span>

                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                  />
                </svg>
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 space-y-6 border-t border-gray-100 pt-8">
        <dl className="ml-auto max-w-sm space-y-1 text-sm text-gray-700">
          <div className="flex justify-between font-semibold">
            <dt>Total</dt>
            <dd>${GetTotalCartAmount()}</dd>
          </div>
        </dl>

        <div className="flex items-center justify-end gap-4">
          <a
            href="#"
            className="block rounded-sm border border-gray-300 bg-gray-50 px-5 py-3 text-sm text-gray-700 transition-colors hover:text-gray-900"
          >
            View my cart ({Array.isArray(cart) ? cart.length : 0})
          </a>

          <a
            href="#"
            className="block rounded-sm border border-blue-600 bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-blue-700 hover:bg-blue-700"
          >
            Checkout
          </a>
        </div>

        <div className="text-right">
          <a
            href="#"
            className="inline-block text-sm text-gray-600 underline underline-offset-4 transition-colors hover:text-gray-700"
          >
            Continue shopping
          </a>
        </div>
      </div>
    </div>
  )
}

export default Carts