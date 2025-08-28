"use client"
import Link from "next/link"
import "./component.css"

export const ProductCard =({product}:any)=>{
 if (!product) return null;
  const { title, price, description, images, category  , id } = product;
  return (
    <Link href={`/products/${id}`} className="product-card">
      <div className="product-images">
        {images && images.length > 0 && (
          <img src={images[0]} alt={title} className="main-image" />
        )}
        <div className="thumbnail-row">
          {images.slice(1).map((img:any, idx:number) => (
            <img key={idx} src={img} alt={`${title} ${idx + 1}`} className="thumbnail" />
          ))}
        </div>
      </div>
      <div className="product-details">
        <h2>{title}</h2>
        <p className="price">${price}</p>
        <p className="description">{description}</p>
        <p className="category">
          <strong>Category:</strong> {category.name}
        </p>
      </div>
    </Link>
  )
}