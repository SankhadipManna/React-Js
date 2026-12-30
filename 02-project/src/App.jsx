import React, { useRef, useState } from 'react'
import {useEffect} from 'react'
export const App = () => {
  const [isOpen,setIsOpen] =useState(false)
  // let [color, setColor]=useState("Green")
  // let colorChanger = ()=>{
  //   setColor("Blue")
  // }
  // const [all,setAll]= useState({
  //   brand:"Sankha",
  //   name:"Sankhadip Manna",
  //   house:"Maju",
  //   room:"Lol"
  // })
  // const UpdateColor = ()=>{
  //   setAll((prev)=>{

  //     return {...prev, room:"Bot"}
  //   })
  // }
  // const [add,setAdd] = useState(0)
  // const incres = ()=>{
  //   setAdd(add +4)
  // }
  // const decres = ()=>{
  //   setAdd(add -1)
  // }
  // const [count,setCount] = useState(0)
  // useEffect(()=>{
  //   setTimeout(()=>{
  //     setCount(count=> count+1);
  //   },2000)
  // },[count])
  const [value, setValue] = useState(0)
  const count = useRef(0)
  useEffect(()=>{
    count.current = count.current+1;
  })
  return (
    <div className='w-full h-full absolute bg-gradient-to-r from-blue-400 to-emerald-400'>
    {/* //   <button onClick={()=>{ */}
    {/* //     setValue(prev=> prev-1) */}
    {/* //   }}>-1</button> */}
    {/* //   <h1>{value}</h1>
    //   <button onClick={()=>{ */}
    {/* //     setValue(prev => prev+1) */}
    {/* //   }}>+1</button> */}
    {/* //   <h1>Render.count :{count.current}</h1> */}
      {/* <h1>I have rendered {count} times!</h1> */}
      {/* <p>This is my fav Color {color}</p>
      \<button onClick={colorChanger}>Blue</button>
      <h1>My {all.brand}</h1>
      <h3>This {all.name} MY {all.house} {all.room} </h3>
      <button onClick={UpdateColor}>Blue</button>
      <h1>{add}</h1>
      <button onClick={incres}>Increment</button>
      <button onClick={decres}>Decrement</button> */}
        <header className='flex justify-between items-center text-black py-6 px-8 md:px-32 bg-white drop-shadow-md'>
          <a href="">
            <span className='text-3xl scale-105 transition-all'>LOGO</span>
          </a>


          <ul className='hidden xl:flex  items-center gap-12 font-semibold text-base'>
            <li className='p-3 hover:bg-sky-400 hover:text-white rounded transition-all cursor-pointer
            '>Home</li>
            <li className='p-3 hover:bg-sky-400 hover:text-white rounded transition-all cursor-pointer
            '>Product</li>
            <li className='p-3 hover:bg-sky-400 hover:text-white rounded transition-all cursor-pointer
            '>EMAIL</li>
            <li className='p-3 hover:bg-sky-400 hover:text-white rounded transition-all cursor-pointer
            '>Contact Us</li>
          </ul>
          <div className='relative hidden md:flex items-center justify-center gap-3'>
          <input type='text' placeholder='Search....' className='px-2 pl-10 rounded-xl border-blue-300 focus:bg-slate-100 focus:outline-blue-200'></input>
          </div>
          <span className='xl:hidden block text-3xl 
          font-bold p-3 bg-sky-400 border-e-slate-200
           hover:text-white hover:bg-black rounded-xl transition-all  ' onClick={()=>{
            setIsOpen(!isOpen)
           }}>OPEN</span>

           <div className={`absolute xl:hidden top-24 let-0 w-full bg-white flex flex-col  items-center font-semibold text-lg
            transform transition-transform ${isOpen ? "opacity-100" : "opacity-0"}`} style={{ 
              transition: " transition 0.3s ease,opacity 0.3s ease"}}>
                <li className='list-none w-full text-center p-4 hover:bg-sky-400
                 hover:text-white cursor-pointer'>Home</li>
                <li className='list-none w-full text-center p-4 hover:bg-sky-400
                 hover:text-white cursor-pointer'>Product</li>
                <li className='list-none w-full text-center p-4 hover:bg-sky-400
                 hover:text-white cursor-pointer'>Email</li>
                <li className='list-none w-full text-center p-4 hover:bg-sky-400
                 hover:text-white cursor-pointer'>Contact Us</li>
                 
              </div>
        </header>
    </div>
  )
}
export default App