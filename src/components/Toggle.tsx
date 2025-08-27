
import React, {useState}from 'react'
export default function Toggle() {
    const [toggle, setToggle] = useState(true);
    const handleToggle = () => {
        setToggle(!toggle);
    }
  return (
    <div>
      <button onClick={handleToggle}>
        {toggle ? "An" : "Hien"}
      </button>
      {toggle && <p>Hien thi doan van ban</p>}
    </div>
  )
}
