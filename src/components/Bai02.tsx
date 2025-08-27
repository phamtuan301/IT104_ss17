import React, { useState } from 'react'

export default function Bai02() {
    const [product, setProduct] = useState({id: 1, name: "Iphone 14", price: 2000, quantity: 10});
  return (
    <div>
        <h2>Thong tin san pham</h2>
      <p>id:{product.id}</p>
      <p>name:{product.name}</p>
      <p>price:{product.price}</p>
      <p>quantity:{product.quantity}</p>
    </div>
  )
}
