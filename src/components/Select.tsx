import React, {useState} from 'react'
export default function Select() {
    const [value, setValue] = useState("");
    const handleChange = (e) => {
        setValue(e.target.value);
    }
  return (
    <div>
      <p>Thanh pho: {value}</p>
      <select value={value} onChange={handleChange}>
        <option value="">--Chon thanh pho--</option>
        <option value="Ha Noi">Ha Noi</option>
        <option value="Ha Nam">Ha Nam</option>
        <option value="Ninh Binh">Ninh Binh</option>
        <option value="Thanh Hoa">Thanh Hoa</option>
        <option value="Nghe An">Nghe An</option>
        </select>
    </div>
  )
}
