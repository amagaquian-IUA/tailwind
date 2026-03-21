import { useState, useEffect } from 'react'
import Card from './components/common/Card'
import ErrorMessage from './components/common/ErrorMessage'

function App() {
  const products = [
    {
      id: 1,
      title: "Caffè Latte",
      desc: "Rich, full-bodied espresso in steamed milk with a light layer of foam.",
      price: 4.75
    },
    {
      id: 2,
      title: "Caramel Macchiato",
      desc: "Freshly steamed milk with vanilla-flavored syrup marked with espresso and topped with caramel drizzle.",
      price: 5.45
    },
    {
      id: 3,
      title: "Cappuccino",
      desc: "Dark, rich espresso lies in wait under a smoothed and stretched layer of thick milk foam.",
      price: 4.95
    },
    {
      id: 4,
      title: "Java Chip Frappuccino",
      desc: "We blend mocha sauce and Frappuccino chips with coffee, milk and ice, then top it off with whipped cream and mocha drizzle.",
      price: 5.95
    },
    {
      id: 5,
      title: "Caffè Mocha",
      desc: "We combine our rich, full-bodied espresso with bittersweet mocha sauce and steamed milk, then top it off with sweetened whipped cream.",
      price: 5.25
    },
    {
      id: 6,
      title: "Iced Brown Sugar Oatmilk Shaken Espresso",
      desc: "We shake Starbucks® Blonde espresso, brown sugar and cinnamon together, and then top it off with oatmilk and ice.",
      price: 6.25
    },
    {
      id: 7,
      title: "Flat White",
      desc: "Smooth ristretto shots of espresso get just the right amount of steamed whole milk to create a not-too-strong, not-too-creamy, just-right flavor.",
      price: 5.25
    },
    {
      id: 8,
      title: "Matcha Tea Latte",
      desc: "Smooth and creamy matcha sweetened just right and served with steamed milk.",
      price: 5.45
    },
    {
      id: 9,
      title: "Cold Brew",
      desc: "Slow-steeped in cool water for 20 hours, without touching heat.",
      price: 4.45
    },
    {
      id: 10,
      title: "Chai Tea Latte",
      desc: "Black tea infused with cinnamon, clove and other warming spices is combined with steamed milk and topped with foam.",
      price: 4.95
    }
  ]
  const [prod, setProd] = useState([])

  useEffect(() => {
    /*Simulación de consumo de API/base de datos/backend */

    setProd(products)
  }, [])


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-10">
      {
        prod.length > 0 ? prod.map((e) => (
          <Card key={e.id} title={e.title} price={e.price} desc={e.desc} img={`./src/assets/productos/prod_${e.id}.png`} />
        )) : <div className="col-span-full">
          <ErrorMessage message="No hay productos :/" />
        </div>
      }
    </div>
  )
}

export default App
