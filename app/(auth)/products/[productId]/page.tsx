import { getProductDetails, getRelatedProducts } from "@/api";
import { ProductCard } from "@/components/Products";

export default async function Product({ params }: any) {
  const id = params.productId;
  const product = await getProductDetails(id);
  const relatedProducts = await getRelatedProducts(id);

  if (product) {
    return (
      <>
        <div>
          <ProductCard product={product} />
        </div>
        <div>
          {relatedProducts?.length > 0 && (
            <>
              <h1>Products you may like</h1>
              {
                relatedProducts.map((product: any) => <div key={product.id}>
                  <ProductCard product={product} />
                </div>
                )
              }
            </>
          )
          }
        </div>
      </>
    )

  }

  return (<h1>Product not found</h1>)
}
