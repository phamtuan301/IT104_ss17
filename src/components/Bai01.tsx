import React from 'react'
import { useState } from 'react'
export default function Bai01() {
    const [name, setName] = useState("Tuan");
  return (
    <div>
      <h2>{name}</h2>
    </div>
  )
}
