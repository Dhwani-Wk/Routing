"use client"
import { useEffect, useState } from "react";
import { getProducts } from "@/api";
export default function Products() {

  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [nameSearch, setNameSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [price, setPrice] = useState();
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const getProduct = async () => {
    setIsLoading(true)
    const p = await getProducts();
    setProducts(p);
    setIsLoading(false)
  }

  // Fetch categories
  const getCategories = async () => {
    const res = await fetch("https://api.escuelajs.co/api/v1/categories");
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    getProduct()
    getCategories()
  }, [])

  useEffect(() => {
    let result = products;
    if (nameSearch) {
      result = result.filter((p: any) => p?.title.toLowerCase().startsWith(nameSearch.toLowerCase()))
    }
    if (price) {
      result = result.filter((p: any) => p?.price == price)
    }
    if (selectedCategory) {
      result = result.filter((p: any) => p?.category?.id == selectedCategory)
    }
    setFilteredProducts(result)
  }, [nameSearch, price, selectedCategory, products])

  const handleNameChange = (e: any) => {
    setNameSearch(e.target.value)
  }
  const handlePriceChange = (e: any) => {
    setPrice(e.target.value)
  }
  const handleCategoryChange = (e: any) => {
    setSelectedCategory(e.target.value)
  }

  return (
    <>
      <h1>
        Product Listing
      </h1>
      {
        isLoading ? <h1>Loading...</h1>
          :

          (<div>
            <div className="overflow-x-auto">
              <table className="table">
                {/* head */}
                <thead>
                  <tr>
                    <th>
                      <label>
                        <input type="checkbox" className="checkbox" />
                      </label>
                    </th>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td></td>
                    <td></td>
                    <td><input type="text" placeholder="Enter name" className="input" onChange={handleNameChange} /></td>
                    <td> <input type="text" placeholder="Enter price" className="input" onChange={handlePriceChange} /></td>
                    <td>
                      <select className="input" onChange={handleCategoryChange} value={selectedCategory}>
                        <option value="">All Categories</option>
                        {categories.map((cat: any) => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </td>
                  </tr>

                  {
                    filteredProducts.length > 0 ?
                      filteredProducts.map(({ title, price, description, images, category, id }: any) => {
                        return (
                          <tr key={id}>
                            <th>
                              <label>
                                <input type="checkbox" className="checkbox" />
                              </label>
                            </th>
                            <td>
                              <div className="flex items-center gap-3">
                                <div className="avatar">
                                  <div className="mask mask-squircle h-12 w-12">
                                    <img
                                      src={images[0]}
                                      alt="Avatar Tailwind CSS Component" />
                                  </div>
                                </div>

                              </div>
                            </td>
                            <td>
                              <div>
                                <div className="font-bold">{title}</div>
                              </div>
                            </td>
                            <td>{price}</td>
                            <td>{category.name}</td>
                            <td>{description}</td>
                            <th>
                              <button className="btn btn-ghost btn-xs">details</button>
                            </th>
                          </tr>
                        )
                      }
                      )
                      :

                      products.map(({ title, price, description, images, category, id }: any) => {
                        return (
                          <tr key={id}>
                            <th>
                              <label>
                                <input type="checkbox" className="checkbox" />
                              </label>
                            </th>
                            <td>
                              <div className="flex items-center gap-3">
                                <div className="avatar">
                                  <div className="mask mask-squircle h-12 w-12">
                                    <img
                                      src={images[0]}
                                      alt="Avatar Tailwind CSS Component" />
                                  </div>
                                </div>

                              </div>
                            </td>
                            <td>
                              <div>
                                <div className="font-bold">{title}</div>
                              </div>
                            </td>
                            <td>{price}</td>
                            <td>{category.name}</td>
                            <td>{description}</td>
                            <th>
                              <button className="btn btn-ghost btn-xs">details</button>
                            </th>
                          </tr>
                        )
                      }
                      )
                  }
                </tbody>
              </table>
            </div>

          </div>)
      }

    </>

  );
}