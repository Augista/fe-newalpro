"use client"

import { useCart } from "@/context/CartContext"

export default function CartPage() {
  const { items, removeItem } = useCart()
  let total = 0;
  return (
    <div>
      <h1 className="text-2xl text-amber-500 ml-4 font-bold">Cart</h1>

      {items.map((item) => (
        <div key={item.id} className="flex justify-between border p-4 mt-2 text-amber-50">
          <div className="text-white">{item.title}</div>
          <div className="flex gap-4">
            <div className="text-white">${item.price}</div>
            <button onClick={() => removeItem(item.id)}>Remove</button>
          </div>
        </div>
      ), total = total + items.reduce((acc, item) => acc + item.price, 0))}
      
    </div>
  )
}