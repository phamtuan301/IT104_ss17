import React, { useState } from 'react'

export default function CheckBox() {
    const [hobbies, setHobbies] = useState<string[]>([]);  
    const handleCheckboxChange = (e) => {
        const {value, checked} = e.target;
        if (checked) {
            setHobbies([...hobbies, value]);
        } else {
            setHobbies(hobbies.filter((hobby) => hobby !== value));
        }
    }
    return (
    <div>
        <input type="checkbox" value="Di choi" onChange={handleCheckboxChange} />Di choi<br/>
        <input type="checkbox" value="Code" onChange={handleCheckboxChange} />Code<br/>
        <input type="checkbox" value="Boi loi" onChange={handleCheckboxChange} />Boi loi<br/>
        <input type="checkbox" value="Nhay day" onChange={handleCheckboxChange} />Nhay day<br/>
        <p>So thich: {hobbies.join(", ")}</p>
    </div>
        
      
    
  )
}
