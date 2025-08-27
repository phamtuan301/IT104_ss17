import {useState} from 'react'

export default function CounText() {
    const [count, setCount] = useState(0);
    const handleIncrease = (e) => {
        setCount(e.target.value.length);
    }
  return (
    <div>
      <textarea onChange={handleIncrease}></textarea>
      <p>So ky tu: {count}</p>
    </div>
  )
}
