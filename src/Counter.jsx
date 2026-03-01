import React, { useState } from 'react'
import { IoMdAdd } from "react-icons/io";
import { RiSubtractFill } from "react-icons/ri";
import { GrPowerReset } from "react-icons/gr";
import bg from "./assets/bg.png"

const Counter = () => {

    const [num,setNum] = useState(0)

  return (
    <section>
         <h1>Counter App</h1>
         <div className='container'>
            <h3>Count :</h3>
            <div className='number'>
                <h1>{num}</h1>
            </div>
            <div className='btn'>
                <button onClick={()=>setNum(val=>val+1)}> <IoMdAdd style={{paddingTop:"3px"}} />Increment</button>
                <button onClick={()=>setNum(val=>(val>0 ? val-1 : 0))}><RiSubtractFill  style={{paddingTop:"3px"}} /> Decrement</button>
                <button onClick={()=>setNum(val=>val=0)}><GrPowerReset  style={{paddingTop:"3px" , paddingRight:"3px"}} />Reset</button>
            </div>
         </div>
    </section>
  )
}

export default Counter