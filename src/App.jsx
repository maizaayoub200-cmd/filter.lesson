import {useState} from 'react'
import data from "./data"
import MenuCard from './MenuCard'
import "./App.css"
export default function App() {
  const [products, setProducts] = useState(data)
  return (
    <div className='container'>
      {products.map(product => (
        <MenuCard 
          key={product.id}
          title={product.title}
          category={product.category}
          price={product.price}
          img={product.img}
          desc={product.desc}
        />

      ))}
      
      
      </div>
  )
}
