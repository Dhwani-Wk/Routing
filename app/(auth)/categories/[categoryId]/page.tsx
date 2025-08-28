import { ProductCard } from "@/components/Products";
export default async function Page({params}:any) {
  
  const categoryId = params.categoryId;
  console.log(categoryId)
  const res = await fetch(`https://api.escuelajs.co/api/v1/categories/${categoryId}/products`)
  const products = await res.json()

  return (
    <>
      <h1>
        Product Listing
      </h1>
      <div>
      {
        products.length > 0 && products.map((product: any) => {
          return (
            <div key={product.id} style={{width:"50%"}}>
              <ProductCard product={product} />
            </div>
          )
        })
      }
      </div>
    </>

  );
}
