import { useState, useEffect } from 'react'


function App() {

  const [prendido, setPrendido] = useState(true)

  useEffect(() => {
    console.log(prendido)
  }, [prendido])
  return (
    <div className="flex justify-center items-center">
      <div className="p-10">

        <button className="bg-rose-500 p-2 
        rounded-xl text-neutral-50 
        hover:bg-rose-400
        hover:text-lime-500
        focus:bg-mauve-600
        transition delay-150 duration-300 ease-in-out
        "
          onClick={() => { setPrendido(!prendido) }}

        >Click</button>
      </div>

      <div className={`${prendido ? 'bg-neutral-200 text-rose-600' : 'bg-neutral-800 text-lime-500'}  p-5 flex justify-center`}>

        <p className="font-black ">{prendido ? "prendido" : "apagado"}</p>
      </div>
      <div className={`${prendido ? 'bg-neutral-200 text-rose-600' : 'bg-neutral-800 text-lime-500'}  p-5 flex justify-center`}>

        <p className="font-black ">{prendido ? "prendido" : "apagado"}</p>
      </div>
      <div className={`${prendido ? 'bg-neutral-200 text-rose-600' : 'bg-neutral-800 text-lime-500'}  p-5 flex justify-center`}>

        <p className="font-black ">{prendido ? "prendido" : "apagado"}</p>
      </div>
      <div className={`${prendido ? 'bg-neutral-200 text-rose-600' : 'bg-neutral-800 text-lime-500'}  p-5 flex justify-center`}>

        <p className="font-black ">{prendido ? "prendido" : "apagado"}</p>
      </div>
      <div className={`${prendido ? 'bg-neutral-200 text-rose-600' : 'bg-neutral-800 text-lime-500'}  p-5 flex justify-center`}>

        <p className="font-black ">{prendido ? "prendido" : "apagado"}</p>
      </div>
    </div>
  )
}

export default App
