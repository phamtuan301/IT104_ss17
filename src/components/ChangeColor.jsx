import React, { useState } from 'react'

export default function ChangeColor() {
    const [color, setColor] = useState("black");
    const changecolor = () => {
        if (color === "black") {
            setColor("red");
        } else {
            setColor("black");
        }
    }
  return (
    <div>
      <h3 style={{color: color}}>Tieu de van ban</h3>
      <button onClick={changecolor}>Thay doi mau</button>
    </div>
  )
}
