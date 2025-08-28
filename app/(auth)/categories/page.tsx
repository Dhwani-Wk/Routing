import Link from "next/link";
export default async function Page() {

  const res = await fetch('https://api.escuelajs.co/api/v1/categories')
  const categories = await res.json()

  return (
    <>
    <br/>
      <h1>
        Category Listing
      </h1>
      <div>
        {
          categories.length > 0 && categories.map((category: any) => {
            return (
              <div key={category.id}>
                <Link href={`categories/${category.id}`} className="product-card">
                  <div className="product-images">
                    <div className="thumbnail-row">
                      <img src={category.image} alt={`${category.name}`} className="thumbnail" />
                    </div>
                  </div>
                  <div className="product-details">
                    <p className="category">
                      <strong>Category:</strong> {category.name}
                    </p>
                  </div>
                </Link>
              </div>
            )
          })
        }
      </div>
    </>

  );
}
