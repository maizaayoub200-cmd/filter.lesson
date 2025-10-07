import"./MenuCard.css"


export default function ShopingCard({title, category, price, img, desc}) {
  return (
    <div>
      <h1>{title}</h1>
      <h2>{category}</h2>
      <h3>{price}</h3>
      <img src={img} alt="productImg" />
      <p>{desc}</p>
    </div>
  )
}
