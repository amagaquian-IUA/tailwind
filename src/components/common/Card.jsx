

export default function Card({ title, desc, price, img }) {
    return (
        <div className="bg-slate-300 rounded-2xl p-3 transition ease-linear duration-150 hover:shadow-xl hover:shadow-slate-500/40">
            <div className="py-5 flex justify-between px-10">

                <h1 className="text-2xl font-bold text-slate-950 ">{title}</h1>
                <p className="font-extrabold text-3xl text-slate-700">${price}</p>
            </div>

            <div className="bg-slate-100">
                <img className="rounded-3xl p-1" src={img} alt={title} onError={
                    (e) => {
                        e.target.src = './src/assets/productos/prod_1.png'
                        e.target.onerror = null
                    }
                } />
            </div>
            <div className=" px-10 ">
                <p className="text-sm text-slate-500">{desc}</p>

            </div>
        </div>
    )
}

/* b bottom
   t top
   r derecha
   l izquierda

   x horizontal
   y vertical
*/